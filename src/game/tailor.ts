import { AFFIX_LIST, BASES, CLASS_NAME, SLOT_NAME, type Affix } from '../data/items.ts'; import { RUNEWORDS } from '../data/runes.ts';
import { power } from './advisor.ts'; import { bestTier, judge, placePct, setJewels, upgradePct, withItem } from './filter.ts'; import { leanKey, leaned, type Lean } from './lean.ts';
import { gradeOf, canAff, equip, eqSlotsFor, tierSum } from './item.ts'; import { rollAvg, salvage, salvageValue, shardsOf, teaches } from './craft.ts';
import { BAG, bagN, bagOf, ruleOf, type FilterRule, type Item, type Save, defaultFilter } from './state.ts'; import { passOn } from './waking.ts';
/** ORIGINAL: the tailor. It tries every affix on the living build, learns what each is worth, and writes filter rules from that. It writes them again as the hero grows */
export const AUTO = 'Made for your build'; export const STRICT = ['Relaxed', 'Balanced', 'Strict', 'Only upgrades'];
export const STRICT_TIP = ['Keeps new and better Uniques to look at, spare Jewels, and Rares with two affixes you want.', 'Keeps upgrades, better Jewels, Uniques that can absorb affixes, and Rares worth crafting on.', 'Keeps clear upgrades and only the best crafting Rares.', 'Keeps nothing but clear upgrades.'];
export interface Tailor { on: boolean; strict: number; key?: string; /** as measured, before the player's direction */ worth?: Record<string, number>; lvl?: number; /** what the player leans towards, by concept */ lean?: Record<string, Lean> }
export const tailorOf = (s: Save): Tailor => s.x.tailor ||= { on: false, strict: 1 };
const LOCAL = /wdmg|wspeed|wcrit|^flat added_\w+ [\d.~]+ attack/;
/** percent of build power each affix adds at the best tier the hero can find. Written as a generator so the game can spread it over many frames */
export function* measure(s: Save): Generator<void, Record<string, number>> {
  const out: Record<string, number> = {}; const lean: Save = { ...s, x: { ...s.x, vowMods: ((s.x.vowMods ? s.x.vowMods + '; ' : '') + 'flat res_all -35') } }; /* as if one piece were missing, or full resistances would look worthless */ const t = Math.min(8, bestTier(s.level));
  const host: Item = { id: '_t', base: 'ring_str_0', rar: 2, ilvl: s.level, name: '', affs: [], q: 0 }; const jew = { ...host }; const bare: Save = { ...lean, eq: { ...lean.eq, belt: { ...(lean.eq.belt || host), id: '_b' } } }; void jew; const p0 = power(bare), wp = s.eq.weapon;
  for (const a of AFFIX_LIST) { const f = { id: a.id, t, r: .5 }; let p = p0; if (LOCAL.test(a.mods) && !a.slots.includes('ring')) { if (wp && a.slots.includes(BASES[wp.base].cls)) p = power({ ...bare, eq: { ...bare.eq, weapon: { ...wp, affs: [...wp.affs, f] } } }); } else p = power({ ...bare, eq: { ...bare.eq, belt: { ...bare.eq.belt!, affs: [...bare.eq.belt!.affs, f] } } }); out[a.id] = Math.max(0, (p / p0 - 1) * 100); if (a.id === 'ms') out.ms = Math.max(out.ms, 2); yield; }
  return out;
}
export const measureNow = (s: Save) => { const g = measure(s); let r = g.next(); while (!r.done) r = g.next(); return r.value; };
/** the affixes this build wants on a base, best first */
export function wanted(worth: Record<string, number>, slot: string, cls = '', n = 9): Affix[] { const L = AFFIX_LIST.filter(a => canAff(a, { slot, cls } as any) && (worth[a.id] || 0) > .4).sort((a, b) => worth[b.id] - worth[a.id]); const top = L.length ? worth[L[0].id] : 0; return L.filter(a => worth[a.id] >= Math.min(top * .12, 3)).slice(0, n); }
/** what the rules depend on: when this changes they are written again */
export const buildKey = (s: Save) => [s.level, s.asc, ...s.slots.map(q => q.skill), s.eq.weapon && BASES[s.eq.weapon.base].cls, s.eq.offhand && BASES[s.eq.offhand.base].cls, tailorOf(s).strict, leanKey(s)].join('|');
export function rulesFor(s: Save, worth: Record<string, number>, k: number): FilterRule[] { worth = leaned(s, worth);
  const R = (p: Partial<FilterRule>) => ruleOf({ group: AUTO, auto: true, ...p }); const o: FilterRule[] = []; const best = Math.min(8, bestTier(s.level)); const up = [.5, 1.5, 4, 4][k];
  o.push(R({ name: 'Upgrades', upgrade: up, rar: [], slots: ['weapon', 'offhand', 'helm', 'body', 'gloves', 'boots', 'belt', 'amulet', 'ring'], max: [4, 2, 2, 1][k], col: '#6affb0', sound: 2, beam: true }));
  if (s.level >= 40) o.push(R({ name: 'Fabled and Mythic', grade: 1, max: [6, 3, 2, 1][k], col: '#ff4d6d', sound: 2, beam: true }));
  if (s.level >= 15) o.push(R({ name: 'Jewels that beat yours', slots: ['jewel'], upgrade: [.5, 1, 2, 3][k], max: [6, 3, 2, 1][k], col: '#b0ff7a', sound: 1, beam: true }));
  if (k === 0) o.push(R({ name: 'New or better Uniques', rar: [3], uniq: 'better', max: 3, col: '#ff8a3a', sound: 2, beam: true }));
  if (k <= 1 && s.level >= 30) o.push(R({ name: 'Uniques with room to weave', rar: [3], pot: 2, max: 1, col: '#ffb27a', sound: 1 }));
  if (k <= 2) {
    const want = (slot: string, cls = '') => wanted(worth, slot, cls).map(a => a.id); const need = [2, 3, 3][k], t = Math.max(1, best - [3, 2, 1][k]); const rule = (name: string, slots: string[], classes: string[], ids: string[], col: string) => { ids = [...new Set(ids)]; if (ids.length >= need) o.push(R({ name, rar: [2], slots, classes, affs: ids.map(id => ({ id, t })), affNeed: need, max: [3, 2, 1][k], col })); };
    const w = s.eq.weapon && BASES[s.eq.weapon.base].cls, f = s.eq.offhand && BASES[s.eq.offhand.base].cls;
    if (w) rule(`${w === 'staff' ? 'Staves' : CLASS_NAME[w] + 's'} worth crafting on`, ['weapon'], [w], want('weapon', w), '#7ad8ff'); if (f) rule(f === 'focus' ? 'Foci worth crafting on' : `${CLASS_NAME[f]}s worth crafting on`, ['offhand'], [f], want('offhand', f), '#7ad8ff');
    for (const sl of ['helm', 'body', 'gloves', 'boots', 'belt', 'amulet', 'ring']) rule(`${({ boots: 'Boots', gloves: 'Gloves', body: 'Body Armours', ring: 'Rings' } as Record<string, string>)[sl] || SLOT_NAME[sl] + 's'} worth crafting on`, [sl], [], want(sl), '#7ad8ff');
    // a base for the best Runeword the hero can spell right now
    if (s.level >= 15 && k <= 1) { const have = (r: string) => s.cur['rune_' + r] || 0; let bw = null as (typeof RUNEWORDS)[number] | null, bs = '', bg = 4; for (const q of RUNEWORDS) if (q.seq.every(r => have(r) >= q.seq.filter(z => z === r).length)) for (const sl of q.slots) { const cur = (s.eq as any)[sl] as Item | undefined; if (!cur || cur.uniq || cur.runes?.length) continue; const g = (power(withItem(s, { ...cur, sock: q.seq.length, runes: q.seq }, sl)) / power(s) - 1) * 100; if (g > bg) { bg = g; bw = q; bs = sl; } }
      if (bw) { const c = BASES[(s.eq as any)[bs].base]; o.push(R({ name: `Base for the Runeword ${bw.name}`, rar: [0, 1, 2], slots: [bs], classes: c.cls ? [c.cls] : [], sock: bw.seq.length, minIlvl: Math.max(1, s.level - 12), max: 1, col: '#ffd98a' })); } }
  }
  o.push(R({ name: 'Everything else', act: 'salvage', col: '#777788' })); return o;
}

/** puts the tailor's rules in, below the player's own */
/** a default rule the player never changed: only these step aside for the written ones */
const bare = (r: FilterRule) => { const { id, on, lock, col, sound, beam, ...q } = ruleOf(r) as any; return JSON.stringify(Object.entries(q).filter(e => e[1] !== undefined).sort((a, b) => a[0] < b[0] ? -1 : 1)); };
let stockSet: Set<string> | null = null; const stock = (r: FilterRule) => (stockSet ||= new Set([...defaultFilter(), /* a default from before Potential */ ruleOf({ name: 'Exceptional affixes (tier 7+)', group: 'Crafting', minTopTier: 7 })].map(bare))).has(bare(r));
export function install(s: Save, rules: FilterRule[]) {
  const had = new Map(s.filter.filter(r => r.auto).map(r => [r.name, r])); const first = !had.size; if (first) s.x.oldFilter = structuredClone(s.filter); for (const r of rules) { const o = had.get(r.name); if (o) { r.id = o.id; r.on = o.on; r.lock = o.lock; } }
  const rest = s.filter.filter(r => !r.auto && !(first && stock(r))); /* the player's own catch-all would hide the tailor's rules, so it goes last */ const open = (r: FilterRule) => r.act === 'salvage' && !r.rar.length && !r.slots.length && !r.classes.length && !r.affs.length && !r.names && !r.minIlvl && !r.maxIlvl && !r.attr.length && r.echo === 'any'; s.filter = [...rest.filter(r => !open(r)), ...rules, ...rest.filter(open)]; const last = s.filter.findIndex(r => r.auto && r.act === 'salvage'); const plans = s.filter.filter(r => r.plan); if (plans.length) { s.filter = s.filter.filter(r => !r.plan); s.filter.splice(last < 0 ? s.filter.length : s.filter.findIndex(r => r.auto && r.act === 'salvage'), 0, ...plans); }
}
export function applyTailor(s: Save, worth: Record<string, number>) { const t = tailorOf(s); t.worth = Object.fromEntries(Object.entries(worth).filter(q => q[1] > .05).map(([k, v]) => [k, +v.toFixed(2)])); t.lvl = s.level; t.key = buildKey(s); install(s, rulesFor(s, worth, t.strict)); }
export function dismiss(s: Save) { tailorOf(s).on = false; const old = s.x.oldFilter as FilterRule[] | undefined; const now = new Map(s.filter.map(r => [r.id, r])); s.filter = [...s.filter.filter(r => !r.auto && !old?.some(q => q.id === r.id)), ...(old || []).filter(q => now.has(q.id) || stock(q)).map(q => now.get(q.id) || q)]; delete s.x.oldFilter; }
// ---- clearing the bag
export interface Verdict { i: Item; keep: boolean; why: string; rule: FilterRule | null; forge?: boolean }
/** what no bulk clearing may ever take */ export const precious = (s: Save, i: Item) => i.loan ? 'Borrowed' : s.x.owed?.loans?.some((l: any) => l.was?.includes(i.id)) ? 'Waits for its place' : i.fav ? 'Locked' : gradeOf(i) === 2 ? 'Mythic' : i.echo2 || i.seven || i.copy ? 'Touched by a Wonder' : i.wake ? 'Carries a Waking' : i.mw ? 'A Masterwork' : i.mend ? 'It is mended' : i.coral ? 'A Coral grows on it' : s.x.bench === i.id ? 'On the Forge' : '';
/** what clearing leaves alone unless the player picks it out */ export const guarded = (s: Save, i: Item) => precious(s, i) || i.held || '';
const score = (s: Save, i: Item) => Math.max(-50, upgradePct(s, i)) * 10 + tierSum(i) + rollAvg(i.rolls) * 9 + (i.pot || 0) * 4 + Math.max(0, gradeOf(i)) * 20;
/** what the filter makes of the bag today, best finds first where a rule holds only a few */
export function sortBag(s: Save, L = s.inv): Verdict[] {
  const o: Verdict[] = L.map(i => { const g = guarded(s, i); if (g) return { i, keep: true, why: g, rule: null }; const v = judge(s, i); return { i, keep: v.keep, why: v.rule ? v.rule.name : v.keep ? 'No rule matches' : 'No rule matches', rule: v.rule, forge: v.forge }; });
  const by = new Map<string, Verdict[]>(); for (const v of o) if (v.keep && v.rule?.max) { const k = v.rule.id + BASES[v.i.base].slot; by.set(k, [...(by.get(k) || []), v]); } for (const l of by.values()) { const m = l[0].rule!.max!; if (l.length <= m) continue; const sc = new Map(l.map(v => [v, score(s, v.i)])); l.sort((a, b) => sc.get(b)! - sc.get(a)!); for (const v of l.slice(m)) { v.keep = false; v.why = `${v.rule!.name}: holds the best ${m} per slot`; } }
  return o;
}
export interface Haul { n: number; dust: number; shards: number; learnt: number }
export const haulOf = (s: Save, L: Item[]): Haul => ({ n: L.length, dust: L.reduce((a, i) => a + salvageValue(i), 0), shards: L.reduce((a, i) => a + shardsOf(i).reduce((x, q) => x + q.n, 0), 0), learnt: L.filter(i => teaches(s, i)).length });
/** without a list it goes by the filter, and leaves the Treasury alone: clearing that frees no room */ export function clearBag(s: Save, only?: Item[]): Haul { const L = (only || sortBag(s, bagOf(s)).filter(v => !v.keep && !v.forge).map(v => v.i)).filter(i => s.inv.includes(i) && !(only ? precious : guarded)(s, i)); const h = haulOf(s, L); const gone = new Set(L); for (const i of L) salvage(s, i); s.inv = s.inv.filter(i => !gone.has(i)); return h; }
/** puts on what is clearly better. Locked gear stays; a woken weapon hands its memory on only for a large gain */
export function autoWear(s: Save, i: Item): boolean {
  const min = s.rules.wear || 0; if (!min || i.fav || !s.inv.includes(i)) return false; if (BASES[i.base].slot === 'jewel') return setJewels(s, min) > 0; const g = upgradePct(s, i); if (g < min) return false; let sl = eqSlotsFor(i)[0], bp = -1; for (const x of eqSlotsFor(i)) { const o = s.eq[x]; if (o?.fav && !o.wake) continue; const p = placePct(s, i, x, power); if (p > bp) { bp = p; sl = x; } } if (bp < 0) return false;
  const old = s.eq[sl]; const w = old?.wake; if (w && (w.offer || w.picks.length && g < Math.max(min, 15))) return false; if (!equip(s, i, sl)) return false; if (w && old) passOn(old, i); return true;
}
// ---- the quiet work between frames
let job: Generator<void, Record<string, number>> | null = null, jobS: Save | null = null, last = 0, cur = 0, lastBag = '', lastTidy = 0;
export interface News { rules?: boolean; haul?: Haul }
export function tailorTick(s: Save, now: number): News | null {
  if (jobS !== s) { job = null; jobS = s; last = 0; cur = 0; lastBag = ''; }
  const t = tailorOf(s); if (t.on && !job && t.key !== buildKey(s) && now - last > 20000) { job = measure(s); last = now; }
  if (job) { const r = job.next(); if (r.done) { job = null; if (t.on) { applyTailor(s, r.value); return { rules: true }; } } return null; }
  const m = s.rules.tidy || 'off'; if (m === 'off' || now - lastTidy < 12000 || m === 'full' && bagN(s) < BAG - 5) { cur = 0; return null; } const k = s.inv.length + '|' + s.inv[s.inv.length - 1]?.id + '|' + t.key; if (k === lastBag) { cur = 0; return null; }
  { const L = bagOf(s); if (cur < L.length) { upgradePct(s, L[cur++]); return null; } } cur = 0; lastTidy = now; const haul = clearBag(s); lastBag = s.inv.length + '|' + s.inv[s.inv.length - 1]?.id + '|' + t.key; return haul.n ? { haul } : null;
}
