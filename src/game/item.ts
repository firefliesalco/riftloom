import { setWild } from '../data/hymn.ts'; import { setMods } from '../data/fever.ts'; import { wakeMods } from './waking.ts'; import { Rng, R, uid, clamp } from '../core/rng.ts';
import { INTERVAL, M, STAT, WHOLE, modText, type Mod } from '../core/stats.ts';
import { AFFIX, AFFIX_LIST, BASES, BASE_LIST, TIER_LVL, TWO_HAND, affixVal, stepVal, type Affix, type Base, type EqSlot } from '../data/items.ts';
import { ECHOES, UNIQUES, type Unique } from '../data/uniques.ts'; import { eclipsed } from '../data/eclipse.ts';
import { FOLD, METALS } from '../data/smith.ts'; import { coralMods } from '../data/coral.ts'; import { RUNES, runewordOf } from '../data/runes.ts';
import { quirkMods } from '../data/lodge.ts'; import { STARS, starOf } from '../data/stars.ts'; import type { Aff, Item, Save } from './state.ts';
export const RAR = ['Common', 'Magic', 'Rare', 'Unique']; export const RAR_COL = ['#c8c8d0', '#7a9cff', '#ffe066', '#ff8a3a']; export const ECHO_COL = '#ff5ad0';
export const GRADE_COL = ['#ff8a3a', '#ff4d6d', '#7dfff0']; /** 0 Unique, 1 Fabled, 2 Mythic; -1 for anything else */ export const gradeOf = (i: Item) => i.uniq ? UNIQUES[i.uniq]?.g ?? 0 : -1;
export const MW_COL = '#ff9a4a'; export const MEND_COL = '#ffcf5a'; export const itemCol = (i: Item) => i.mend ? MEND_COL : i.mw ? MW_COL : i.uniq ? GRADE_COL[gradeOf(i)] : i.echo ? ECHO_COL : RAR_COL[i.rar];
const ROLL = .16; // rolls span value*(1-ROLL) .. value
export function affMods(a: Aff): Mod[] {
  const d = AFFIX[a.id]; return M(d.mods).map(m => { let v = d.step ? stepVal(m.v, a.t) : m.v * affixVal(d, a.t) * (1 - ROLL + ROLL * a.r); if (!d.step) v = v >= 10 ? Math.round(v) : Math.round(v * 10) / 10; return { ...m, v: v || .1 }; });
}
export function affRange(a: Aff): string { const d = AFFIX[a.id]; if (d.step) return ''; const f = (r: number) => affMods({ ...a, r }).map(m => m.v).join('/'); return `${f(0)}–${f(1)}`; }
export const affText = (a: Aff) => affMods(a).map(modText).join(', ');
const rollMods = (src: string, rolls: number[]): Mod[] => M(src).map((m, i) => { if (m.v2 === undefined) return m; const { v2, ...r } = m; const x = m.v + (v2 - m.v) * (rolls[i] ?? .5); return { ...r, v: Math.abs(v2 - m.v) >= 4 ? Math.round(x) : Math.max(Math.abs(v2), Math.abs(m.v)) < 2 ? Math.round(x * 100) / 100 : Math.round(x * 10) / 10 }; });
/** the lines a copy drew from the pool of its Unique */ export const drawn = (i: Pick<Item, 'uniq' | 'var'>): string[] => { const p = i.uniq ? UNIQUES[i.uniq]?.pool : null; if (!p) return []; const l = (i.var || '').split('+').map(k => p.find(q => q.id === k)?.mods).filter((q): q is string => !!q); return l.length ? l : p.slice(0, UNIQUES[i.uniq!].lines || 2).map(q => q.mods); };
/** how much stronger each drawn line is for the others of its suit */ const suited = (i: Pick<Item, 'uniq' | 'var'>, ms: Mod[]): Mod[] => { const u = UNIQUES[i.uniq!], v = ms.find(m => m.s === 'm_suit')?.v; if (!v) return ms; const own = M(u.mods).length, g = (i.var || '').split('+').map(k => u.pool?.find(q => q.id === k)?.g); return ms.map((m, k) => { const n = k < own ? 0 : g.filter(q => q && q === g[k - own]).length - 1; if (n <= 0) return m; const x = m.v * (1 + v * n / 100); return { ...m, v: Math.abs(x) >= 10 ? Math.round(x) : +x.toFixed(1) }; }); };
export const uniqMods = (i: Item) => i.uniq ? eclipsed(suited(i, rollMods([UNIQUES[i.uniq].mods, ...drawn(i)].join('; '), i.rolls || [])), i.ecl) : [];
export const echoMods = (e: { id: string; r: number }, f = 1): Mod[] => rollMods(ECHOES[e.id].mods, M(ECHOES[e.id].mods).map(() => e.r)).map(m => { const v = INTERVAL.has(m.s) ? m.v / f : m.v * f, big = Math.abs(v) >= 20 || WHOLE.has(m.s); return { ...m, v: big ? Math.max(1, Math.round(v)) : +v.toFixed(Math.abs(v) < 2 ? 2 : 1) }; });
const RULE = new Set(['nocrit', 'noailment', 'physonly', 'chaosinoc', 'resolute', 'evatoarmour']), BADUP = new Set(['taken', 'cost', 'reserve']);
/** a modifier the player would rather not have */ export const harms = (m: Mod) => !RULE.has(m.s) && (BADUP.has(m.s) ? m.v > 0 : m.v < 0);
/** the same modifiers, stronger. Whole counts stay whole, rules stay rules, and drawbacks only change by `worse` */
export const boost = (ms: Mod[], f: number, worse = 1): Mod[] => f === 1 && worse === 1 ? ms : ms.map(m => { if (RULE.has(m.s)) return m; if (harms(m)) return worse === 1 ? m : { ...m, v: +(m.v * worse).toFixed(1) }; if (f === 1) return m; if (INTERVAL.has(m.s)) return { ...m, v: +(m.v / f).toFixed(2) }; const v = m.v * f, t = STAT[m.s]?.txt; return { ...m, v: m.k === 'flat' && t && !t.includes('%') && Number.isInteger(m.v) && Math.abs(m.v) <= 12 ? Math.floor(v + 1e-6) : WHOLE.has(m.s) ? Math.round(v) : +v.toFixed(Math.abs(v) < 2 ? 2 : 1) }; });
/** how much of an Echo's power this item carries */ export const echoFactor = (b: Base) => b.slot === 'amulet' ? 1.4 : TWO_HAND.has(b.cls) ? 1.6 : 1;
/** the same Echo on two items counts once: the strongest wins. Returns the slots whose Echo sleeps, with a + for an item's second Echo */
export function sleeping(eq: Partial<Record<string, Item | null>>): Set<string> { const best: Record<string, [string, number]> = {}, out = new Set<string>(); for (const slot in eq) for (const two of [false, true]) { const i = eq[slot], e = two ? i?.echo2 : i?.echo, sl = two ? slot + '+' : slot; if (!i || !e || !ECHOES[e.id]) continue; const m = echoMods(e, echoFactor(BASES[i.base]))[0], v = INTERVAL.has(m.s) ? -m.v : m.v, b = best[e.id]; if (!b) best[e.id] = [sl, v]; else if (v > b[1]) { out.add(b[0]); best[e.id] = [sl, v]; } else out.add(sl); } return out; }
/** all modifiers this item grants, except weapon-local ones which go through weaponOf */
const LOCAL = new Set(['wdmg', 'wspeed', 'wcrit']);
/** one half of a fold. A count never falls below one */ export const folded = (a: Aff): Mod[] => affMods(a).map(m => ({ ...m, v: AFFIX[a.id].step ? Math.max(1, Math.floor(m.v * FOLD)) : m.v >= 10 ? Math.round(m.v * FOLD) : +(m.v * FOLD).toFixed(1) }));
/** Quality speaks for the affixes its Finish cares about */ export const shines = (i: Item, a: Aff) => !!i.fin && i.q > 0 && AFFIX[a.id].tags.some(t => METALS[i.fin!].tags.includes(t)); const shone = (i: Item, a: Aff, ms: Mod[]) => shines(i, a) && !AFFIX[a.id].step ? boost(ms, 1 + i.q / 100) : ms;
export function allMods(i: Item, noEcho = false, /** what Mythics worn do to the rest */ me: Record<string, number> = {}, noSecond = false): Mod[] {
  const b = BASES[i.base]; const o: Mod[] = []; if (b.impl) o.push(...M(b.impl)); for (const a of i.affs) { const ms = shone(i, a, affMods(a)); o.push(...ms); if (a.k) o.push(...quirkMods(i, a, ms, 1 + (me.u_keys || 0) / 100)); } if (i.mw?.fold) for (const a of i.mw.fold) o.push(...shone(i, a, folded(a))); o.push(...uniqMods(i)); const ef = echoFactor(b) * (1 + (me.m_echo || 0) / 100); if (i.echo && !noEcho) o.push(...echoMods(i.echo, ef)); if (i.echo2 && !noSecond) o.push(...echoMods(i.echo2, ef)); if (i.cor) o.push(...M(i.cor)); if (i.coral && i.rar === 2) o.push(...coralMods(i.coral));
  if (i.runes) { const w = runewordOf(i.runes, b.slot, i.sock || 0); for (const r of i.runes) o.push(...M(RUNES[r].mods)); if (w) o.push(...boost(M(w.mods), 1 + (me.m_word || 0) / 100)); } if (i.wake) { const wk = i.uniq && UNIQUES[i.uniq]?.mods.includes('m_wake') ? 1 + (uniqMods(i).find(q => q.s === 'm_wake')?.v || 0) / 100 : 1; for (const q of wakeMods(i.wake)) o.push(...boost(M(q), wk)); } return o;
}
export const globalMods = (i: Item, noEcho = false, me?: Record<string, number>, noSecond = false) => allMods(i, noEcho, me, noSecond).filter(m => !LOCAL.has(m.s) && !isLocalAdded(i, m));
const isWeapon = (i: Item) => BASES[i.base].slot === 'weapon';
const isLocalAdded = (i: Item, m: Mod) => isWeapon(i) && m.s.startsWith('added_') && !!m.t?.includes('attack');
export interface Weapon { cls: string; dmg: Record<string, number>; aps: number; crit: number; dps: number }
export function weaponOf(i: Item): Weapon {
  const b = BASES[i.base]; const w: Weapon = { cls: b.cls, dmg: { phys: 0 }, aps: b.aps || 1.2, crit: b.crit || 5, dps: 0 }; let inc = 100 + i.q; const twoh = TWO_HAND.has(b.cls) ? 1.7 : 1;
  for (const m of allMods(i)) { if (m.s === 'wdmg') inc += m.v; else if (m.s === 'wspeed') w.aps *= 1 + m.v / 100; else if (m.s === 'wcrit') w.crit *= 1 + m.v / 100; else if (isLocalAdded(i, m)) { const e = m.s.slice(6); w.dmg[e] = (w.dmg[e] || 0) + m.v * twoh; } }
  w.dmg.phys += (b.dmg || 0) * inc / 100; w.dps = Object.values(w.dmg).reduce((a, c) => a + c, 0) * w.aps; return w;
}
export function defOf(i: Item) { const b = BASES[i.base]; const q = 1 + i.q / 100; return { arm: Math.round((b.arm || 0) * q), eva: Math.round((b.eva || 0) * q), ward: Math.round((b.ward || 0) * q), block: b.block || 0 }; }
export const affTokens = (b: Base): string[] => [b.slot, b.cls];
export const canAff = (a: Affix, b: Base) => a.slots.some(s => s === b.slot || (b.cls && s === b.cls));
export const maxAff = (i: Item) => BASES[i.base].slot === 'jewel' ? 2 : 3;
/** affixes an item has room taken by: what a Coral has eaten still takes up its place */ export const filled = (i: Item) => i.coral || i.mw?.fold ? [...i.affs, ...(i.coral?.eat || []), ...(i.mw?.fold ? [i.mw.fold[0]] : [])] : i.affs; export const nAff = (i: Item) => filled(i).length; export const nPre = (i: Item) => filled(i).filter(a => AFFIX[a.id].pre).length; export const nSuf = (i: Item) => nAff(i) - nPre(i);
export function rollTier(ilvl: number, r: Rng = R, bias = 0): number { let max = 1; for (let t = 1; t <= 10; t++) if (ilvl >= TIER_LVL[t - 1]) max = t; let t = 1; for (let k = 2; k <= max; k++) { const p = k >= 9 ? .16 : .62; if (r.chance(Math.min(.95, p + bias))) t = k; else if (k >= 9) break; } return Math.min(max, t); }
export function addAffix(i: Item, r: Rng = R, o: { tag?: string; bias?: number; id?: string; /** past the usual room */ over?: boolean } = {}): Aff | null {
  const b = BASES[i.base]; const mx = maxAff(i); const p = o.over || nPre(i) < mx, s = o.over || nSuf(i) < mx; const have = new Set([...filled(i), ...(i.mw?.fold || [])].map(a => AFFIX[a.id].group));
  let pool = AFFIX_LIST.filter(a => canAff(a, b) && !have.has(a.group) && (a.pre ? p : s)); if (o.id) pool = pool.filter(a => a.id === o.id); if (o.tag) { const q = pool.filter(a => a.tags.includes(o.tag!)); pool = q; }
  if (!pool.length) return null; const a = r.weighted(pool, x => x.w); const f: Aff = { id: a.id, t: rollTier(i.ilvl, r, o.bias || 0), r: r.next() }; i.affs.push(f); return f;
}
const N1 = ['Grim', 'Raven', 'Dusk', 'Hollow', 'Blood', 'Gallows', 'Storm', 'Ashen', 'Wyrm', 'Doom', 'Frost', 'Rune', 'Soul', 'Thorn', 'Night', 'Plague', 'Iron', 'Ember', 'Woe', 'Rift'];
const N2: Record<string, string[]> = { weapon: ['Bite', 'Song', 'Edge', 'Fang', 'Cry', 'Verdict', 'Thirst'], offhand: ['Ward', 'Veil', 'Pact', 'Barb'], helm: ['Brow', 'Crown', 'Gaze', 'Shroud'], body: ['Shell', 'Hide', 'Mantle', 'Carapace'], gloves: ['Grasp', 'Claw', 'Touch', 'Hold'], boots: ['Tread', 'Stride', 'Trail', 'Pace'], belt: ['Coil', 'Lash', 'Clasp', 'Bind'], amulet: ['Heart', 'Charm', 'Locket', 'Eye'], ring: ['Loop', 'Circle', 'Whorl', 'Band'], jewel: ['Knot', 'Tangle', 'Snarl', 'Splice'] };
export const rareName = (slot: string, r: Rng = R) => r.pick(N1) + ' ' + r.pick(N2[slot] || N2.ring);
export function pickBase(ilvl: number, r: Rng = R, slot?: string, prefer?: (b: Base) => number): Base {
  const pool = BASE_LIST.filter(b => b.lvl <= Math.max(1, ilvl) && (slot ? b.slot === slot : true) && (b.slot === 'jewel' || b.lvl >= Math.min(ilvl, 66) - 34)); const sw: Record<string, number> = { weapon: 1.1, offhand: 1.3, ring: 1.7, jewel: 1.1, belt: 1.6, amulet: 1.3, helm: 1.2, body: 1.2, gloves: 1.2, boots: 1.2 };
  const cnt: Record<string, number> = {}; for (const b of pool) cnt[b.slot] = (cnt[b.slot] || 0) + 1; return r.weighted(pool, b => (sw[b.slot] || 1) / cnt[b.slot] * (1 + b.lvl / 18) * (prefer ? prefer(b) : 1));
}
/** changes whenever crafting changes the item */ export const markOf = (i: Item) => i.id + i.affs.map(a => a.id + a.t + '/' + a.r).join() + (i.rolls || []).join() + (i.ecl ? i.ecl.n + i.ecl.d + i.ecl.r : '') + (i.echo ? i.echo.id + i.echo.r : '') + (i.echo2?.id || '') + (i.cor || '') + (i.runes || []).join() + (i.coral ? i.coral.c + i.coral.s : '') + (i.fin ? i.fin + i.q : '') + (i.mw ? 'mw' : '') + (i.mend ? 'md' + i.mend.g.join('') + i.mend.p.map(p => p.id).join() : '');
export function makeItem(ilvl: number, rar: 0 | 1 | 2 | 3, r: Rng = R, o: { slot?: string; base?: Base; uniq?: string; echo?: boolean | string; prefer?: (b: Base) => number; bias?: number } = {}): Item {
  if (rar === 3) { const u = o.uniq ? UNIQUES[o.uniq] : pickUnique(ilvl, r); if (u) return makeUnique(u, ilvl, r); rar = 2; }
  const b = o.base || pickBase(ilvl, r, o.slot, o.prefer);
  const i: Item = { id: uid(), base: b.id, rar, ilvl, name: '', affs: [], q: r.chance(.12) ? r.int(1, 12) : 0, isNew: true };
  if (b.slot === 'jewel' && rar === 0) i.rar = rar = 1; const n = rar === 0 ? 0 : rar === 1 ? r.int(1, 2) : Math.min(maxAff(i) * 2, r.weighted([3, 4, 5, 6], x => [0, 0, 0, 45, 33, 16, 6][x])); for (let k = 0; k < n; k++) addAffix(i, r, { bias: o.bias });
  if (rar === 2) i.name = rareName(b.slot, r); if (o.echo && b.slot !== 'jewel') { const e = typeof o.echo === 'string' ? ECHOES[o.echo] : pickEcho(b, ilvl, r); if (e) i.echo = { id: e.id, r: Math.pow(r.next(), 1.6) }; }
  if (ilvl >= 15 && b.slot !== 'jewel' && b.slot !== 'ring' && b.slot !== 'amulet' && b.slot !== 'belt' && r.chance(rar === 0 ? .55 : .16)) i.sock = r.int(1, ilvl >= 45 ? (b.slot === 'body' || b.slot === 'weapon' ? 4 : 3) : 2); return i;
}
export const pickEcho = (b: Base, ilvl: number, r: Rng = R) => { const p = Object.values(ECHOES).filter(e => e.slots.includes(b.slot) && e.lvl <= ilvl + 4); return p.length ? r.weighted(p, e => e.w) : null; };
export function pickUnique(ilvl: number, r: Rng = R, boss?: string): Unique | null { const p = Object.values(UNIQUES).filter(u => u.lvl <= ilvl && (u.boss ? u.boss === boss : !u.g)); return p.length ? r.weighted(p, u => u.w * (u.boss ? 3 : 1)) : null; }
export function makeUnique(u: Unique, ilvl: number, r: Rng = R): Item {
  const fm = BASE_LIST.filter(b => b.id.startsWith(u.base) && b.lvl <= Math.max(u.lvl, ilvl)); const b = fm[fm.length - 1] || BASE_LIST.find(x => x.id.startsWith(u.base))!;
  const i: Item = { id: uid(), base: b.id, rar: 3, ilvl, name: u.name, affs: [], uniq: u.id, rolls: M(u.mods).map(() => r.next()), q: 0, isNew: true }; if (STARS[u.id]) i.var = r.pick(STARS[u.id]).id; if (u.pool) { const o: string[] = [], take = (l: { id: string }[]) => o.push(l.splice(Math.floor(r.next() * l.length), 1)[0].id); if (u.each) for (const g of new Set(u.pool.map(q => q.g))) take(u.pool.filter(q => q.g === g)); const l = u.pool.filter(q => !o.includes(q.id)); for (let n = (u.each ? 0 : u.lines || 2) + (r.chance(u.third || 0) ? 1 : 0); n > 0; n--) take(l); i.var = o.join('+'); i.rolls = [...i.rolls!, ...o.map(() => r.next())]; } const p = r.next(); i.pot = p < .035 ? 3 : p < .13 ? 2 : p < .36 ? 1 : 0; return i;
}
export const itemName = (i: Item) => { const b = BASES[i.base]; if (i.uniq) { const v = starOf(i); return v ? `${i.name} ${v.name}` : i.name; } let n = i.rar === 2 ? i.name : b.name; if (i.rar === 1) { const p = i.affs.find(a => AFFIX[a.id].pre), s = i.affs.find(a => !AFFIX[a.id].pre); n = (p ? AFFIX[p.id].name + ' ' : '') + b.name + (s ? ' ' + AFFIX[s.id].name : ''); } if (i.runes && i.runes.length) { const w = runewordOf(i.runes, b.slot, i.sock || 0); if (w) n = w.name; } return i.echo ? (i.echo2 ? ECHOES[i.echo2.id].name + ', ' : '') + ECHOES[i.echo.id].name + ' ' + n : n; };
export const eqSlotsFor = (i: Item): EqSlot[] => { const s = BASES[i.base].slot; return s === 'ring' ? ['ring1', 'ring2'] : s === 'jewel' ? [] : [s as EqSlot]; };
export function offhandOk(wcls: string | undefined, ocls: string): boolean { if (!wcls) return true; if (wcls === 'bow') return ocls === 'quiver'; if (TWO_HAND.has(wcls)) return false; return ocls !== 'quiver'; }
/** equip; returns items displaced to the bag, or null if not allowed */
export function equip(s: Save, i: Item, slot?: EqSlot): Item[] | null {
  const b = BASES[i.base]; const sl = slot || eqSlotsFor(i)[0]; if (!sl || b.lvl > s.level) return null; const out: Item[] = [];
  if (b.slot === 'offhand' && !offhandOk(s.eq.weapon && BASES[s.eq.weapon.base].cls, b.cls)) return null; if (s.eq[sl]) out.push(s.eq[sl]!); s.eq[sl] = i;
  if (b.slot === 'weapon' && s.eq.offhand && !offhandOk(b.cls, BASES[s.eq.offhand.base].cls)) { out.push(s.eq.offhand); delete s.eq.offhand; }
  s.inv = s.inv.filter(x => x.id !== i.id); s.inv.push(...out); i.isNew = false; return out;
}
export const tierSum = (i: Item) => i.affs.reduce((a, b) => a + b.t, 0);
export const topTier = (i: Item) => i.affs.reduce((a, b) => Math.max(a, b.t), 0);
export const rollPct = (i: Item) => clamp(i.affs.length ? i.affs.reduce((a, b) => a + b.r, 0) / i.affs.length : 0, 0, 1);
setMods(i => uniqMods(i));
setWild(eq => { let v = 0; for (const i of Object.values(eq) as (Item | null)[]) if (i?.uniq) for (const q of uniqMods(i)) if (q.s === 'u_rest') v = Math.max(v, q.v); return v; });
