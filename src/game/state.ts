import { uid } from '../core/rng.ts';
import type { EqSlot } from '../data/items.ts';
import { CLASSES } from '../data/classes.ts';
import { UNIQUES } from '../data/uniques.ts'; import { START } from '../data/passives.ts';
export const uidOf = uid;
export interface Aff { id: string; t: number; r: number; /** a Quirk, from data/lodge.ts */ k?: string }
export interface Item { /** what is written on it */ line?: import('../data/lines.ts').Line; /** how often everything on it was rerolled */ tries?: number; /** how often somebody has been inside */ vis?: number; id: string; base: string; rar: 0 | 1 | 2 | 3; ilvl: number; name: string; affs: Aff[]; uniq?: string; rolls?: number[]; /** which kind of Lodestar or Kinstone it is */ var?: string; echo?: { id: string; r: number }; q: number; cor?: string; /** a second Echo, from a Second Voice */ echo2?: { id: string; r: number }; /** woven by a Seventh Thread */ seven?: boolean; /** eclipsed: which line was swallowed, and by what */ ecl?: import('../data/eclipse.ts').Ecl; /** a Masterwork: what it was made of, its Tempers and its fold */ mw?: import('../data/smith.ts').Master; /** what its Quality speaks for */ fin?: import('../core/stats.ts').El; /** what grows on it */ coral?: import('../data/coral.ts').Coral; /** how often */ ecln?: number; /** mended from three Sherds */ mend?: import('../data/seam.ts').Mended; /** made by a Loomheart: nothing can change it */ copy?: boolean; /** lent by the House, and has to go back */ loan?: 1; /** how far it is tuned from its own Note, and whether it is silent */ tune?: number; rest?: boolean; /** has had its one graft */ graft?: 1; /** its affixes before the last big change, for a Mending Loop */ prev?: Aff[]; /** corrupted twice */ cor2?: boolean; /** locked, and only ever by the player */ fav?: boolean; /** why automatic clearing leaves it alone. The player may do with it what they like */ held?: string; isNew?: boolean; sock?: number; runes?: string[]; pot?: number; tag?: string; /** a woken weapon's memory */ wake?: import('./waking.ts').Wake }
export interface Cond { type: string; op: '>' | '<' | '='; v: number }
export interface SkillRule { mode: 'auto' | 'custom'; all: boolean; conds: Cond[]; target: string; minGap: number; off?: boolean }
export interface SkillSave { lvl: number; xp: number; spec: Record<string, number> }
export interface SlotSave { /** the slot whose skill this one attends: it is not used itself, and lends that skill something (data/attend.ts) */ att?: number | null; skill: string | null; sup: (string | null)[]; rule: SkillRule; splice?: string | null }
export interface FilterRule { /** written by the tailor, and rewritten as the hero grows */ auto?: boolean; /** a Unique the Ledger lacks, or a better copy of one */ uniq?: 'any' | 'new' | 'better'; /** lowest grade of Unique: 1 Fabled, 2 Mythic */ grade?: number; /** Potential at least */ pot?: number; /** Rune sockets at least */ sock?: number; /** how many of its finds to hold per slot, best first. 0 is no limit */ max?: number; /** the Forge plan it feeds */ plan?: string; /** at least nearN affixes within nearD tiers of the best its item level allows. 0 is off */ nearN?: number; nearD?: number; id: string; name: string; on: boolean; group: string; act: 'keep' | 'salvage' | 'forge'; rar: number[]; slots: string[]; classes: string[]; minIlvl: number; maxIlvl: number; affs: { id: string; t: number }[]; affNeed: number; minTierSum: number; minTopTier: number; topCount: number; echo: 'any' | 'yes' | 'no' | 'better'; upgrade: number; col: string; sound: number; beam: boolean; lock: boolean; attr: string[]; names: string }
export interface HeroRules { stance: 'auto' | 'aggressive' | 'balanced' | 'cautious'; retreat: number; loot: 'all' | 'filtered' | 'rare' | 'none'; explore: 'fast' | 'normal' | 'full'; target: string; keep: number; dashUse: 'auto' | 'offense' | 'defense' | 'travel'; push: 'auto' | 'farm'; /** whom Minions and the Beast go for */ orders?: 'free' | 'focus' | 'guard'; maxDeaths: number; bossFirst: boolean; /** how far a guest strays from the host of the party */ party?: Stray; /** when the filter also clears the bag */ tidy?: 'off' | 'full' | 'always'; /** wear anything at least this many percent better by itself. 0 is never */ wear?: number; /** seeks out Fractures and closes them before the Rift ends */ frac?: boolean; detour?: 'all' | 'shrine' | 'none' }
export interface RiftMap { id: string; tier: number; theme: import('../data/world.ts').Theme; mods: { id: string; r: number }[]; name: string; boss: string; rar: number; pin?: string; /** a Paper that is being collected */ paper?: { id: string; k: string; age: number }; /** the Night Train as it left */ ride?: import('../data/train.ts').Ride; /** the inside of an item */ inside?: import('../data/lodge.ts').Inside; /** a Dinner: the Course, who sits there, and their Ranks */ dinner?: { c: number; g: string[]; r: number[] }; /** how much danger the hero asked for */ peril?: number; /** floors below the first, and what they have earned */ floor?: number; hoard?: number; /** the Long Road: which stretch of it, what the wagon carries, and how often the hero fell */ leg?: number; cargo?: string; falls?: number; /** a Foretelling, and whether it has come true */ fore?: string; told?: boolean; /** a place of the Blank Country */ cell?: { k: string; l: string; pay: number; fx: Record<string, number>; f?: string; lord?: 1; den?: 1; hand?: 1; white?: 1 }; /** what The Whole was put together from */ pieces?: { from: string; b: string; g: string; t?: number }[] }
/** how far a hero strays from the host of a party */ export type Stray = 'close' | 'roam';
export interface Settings { layout: 'side' | 'overlay' | 'top'; split: number; quality: number; vol: number; volFx: number; volAmb: number; mute: boolean; dmgNums: number; shake: number; labels: boolean; speed: number; bloom: number; fpsCap: number; /** interface size, 0 to suit the window */ ui?: number; /** how far off the camera stands, 1 is usual */ zoom?: number }
export interface Save {
  v: number; name: string; cls: string; asc: string | null; ascN: string[]; level: number; xp: number; passives: number[]; bonusPts: number; ascPts: number;
  skills: Record<string, SkillSave>; slots: SlotSave[]; auras: (string | null)[]; links: number[]; sup: Record<string, { rank: number; n: number }>; knots: string[];
  inv: Item[]; stash: Item[]; eq: Partial<Record<EqSlot, Item>>; jewels: Record<number, Item>; cur: Record<string, number>; codex: Record<string, number>; uniqSeen: Record<string, number>;
  zone: number; maxZone: number; mode: 'zone' | 'rift'; rift: RiftMap | null; maps: RiftMap[]; riftBest: number; atlas: string[]; atlasPts: number; atlasDone: Record<string, number>;
  filter: FilterRule[]; filterDefault: 'keep' | 'salvage'; rules: HeroRules; set: Settings; stats: Record<string, number>; seen: Record<string, number>; nemesis: Nemesis[]; time: number; last: number; loadouts: any[]; x: Record<string, any>;
}
export interface Nemesis { id: string; mon: string; name: string; rank: number; mods: string[]; kills: number; lvl: number; theme: string }
export const defRule = (): SkillRule => ({ mode: 'auto', all: true, conds: [], target: 'auto', minGap: 0 });
export const SLOT_LVL = [1, 3, 7, 14, 24, 40];
/** Auras open here. How many can be worn is up to Spirit alone */ export const AURA_FROM = 8;
export const BAG = 60; /** Fabled and Mythic Uniques lie in the same list as everything else, so that all of the game finds them, but they take no room in the bag and have a page of their own */ export const treasured = (i: Item) => !!i.uniq && (UNIQUES[i.uniq]?.g || 0) > 0; export const bagOf = (s: Save) => s.inv.filter(i => !treasured(i)); export const bagN = (s: Save) => s.inv.reduce((n, i) => n + (treasured(i) ? 0 : 1), 0);
export function ruleOf(p: Partial<FilterRule>): FilterRule { return { id: uid(), name: 'New rule', on: true, group: 'My rules', act: 'keep', rar: [], slots: [], classes: [], minIlvl: 0, maxIlvl: 0, affs: [], affNeed: 1, minTierSum: 0, minTopTier: 0, topCount: 1, nearN: 0, nearD: 1, echo: 'any', uniq: 'any', grade: 0, pot: 0, sock: 0, max: 0, upgrade: 0, col: '#ffd76a', sound: 0, beam: false, lock: false, attr: [], names: '', ...p }; }
export const defaultFilter = (): FilterRule[] => [
  ruleOf({ name: 'Fabled and Mythic', group: 'Essentials', grade: 1, col: '#ff4d6d', sound: 2, beam: true }),
  ruleOf({ name: 'All Uniques', group: 'Essentials', rar: [3], col: '#ff8a3a', sound: 2, beam: true }),
  ruleOf({ name: 'Echo better than my Codex', group: 'Essentials', echo: 'better', col: '#ff5ad0', sound: 2, beam: true }),
  ruleOf({ name: 'Upgrades for equipped gear', group: 'Essentials', upgrade: 1, col: '#6affb0', sound: 1, beam: true }),
  ruleOf({ name: 'Close to perfect for its level', group: 'Crafting', nearN: 4, nearD: 1, col: '#7ad8ff', sound: 1 }),
  ruleOf({ name: 'Good Jewels', group: 'Crafting', slots: ['jewel'], rar: [2], col: '#b0ff7a' }),
  ruleOf({ name: 'Everything else', group: 'Clean-up', act: 'salvage', col: '#777788' }),
];
/** nearest and furthest the camera goes */ export const ZOOM = [.6, 2.2];
export const defSettings = (): Settings => ({ layout: 'side', split: 42, quality: 2, vol: .6, volFx: .7, volAmb: .5, mute: false, dmgNums: 2, shake: 1, labels: true, speed: 1, bloom: 1, fpsCap: 0, ui: 0, zoom: 1 });
export function newSave(cls: string, name: string, starter: string): Save {
  const c = CLASSES[cls]; const it = (base: string): Item => ({ id: uid(), base, rar: 0, ilvl: 1, name: '', affs: [], q: 0 });
  const s: Save = {
    v: 1, name, cls, asc: null, ascN: [], level: 1, xp: 0, passives: [START[cls]], bonusPts: 0, ascPts: 0,
    skills: {}, slots: SLOT_LVL.map(() => ({ skill: null, sup: [null, null], rule: defRule() })), auras: [], links: SLOT_LVL.map(() => 2), sup: {}, knots: [],
    inv: [], stash: [], eq: { weapon: it(c.weapon) }, jewels: {}, cur: { dust: 0, kindle: 3, flux: 0 }, codex: {}, uniqSeen: {},
    zone: 0, maxZone: 0, mode: 'zone', rift: null, maps: [], riftBest: 0, atlas: [], atlasPts: 0, atlasDone: {},
    filter: defaultFilter(), filterDefault: 'keep', rules: { stance: 'auto', retreat: 35, loot: 'all', explore: 'normal', target: 'auto', keep: 0, dashUse: 'auto', push: 'auto', maxDeaths: 3, bossFirst: false, tidy: 'full', wear: 0, detour: 'all', frac: true }, set: defSettings(), stats: {}, seen: {}, nemesis: [], time: 0, last: Date.now(), loadouts: [], x: { tailor: { on: true, strict: 0 }, ownLocks: 1, treeV: 31 },
  };
  if (c.offhand) s.eq.offhand = it(c.offhand);
  for (const k of [starter]) s.skills[k] = { lvl: 1, xp: 0, spec: {} };
  s.slots[0].skill = starter; return s;
}
export const KEY = 'riftloom.save.v1', PRE = 'riftloom.hero.', ACTIVE = 'riftloom.active.v1';
/** every hero has a name tag of their own, given once */
export const idOf = (s: Save): string => s.x.hid ||= Date.now().toString(36) + Math.random().toString(36).slice(2, 8);
/** false if the browser had no room. When another tab has since brought out a different hero, this one is kept in their own place instead of over the other */
export function persist(s: Save): boolean { s.last = Date.now(); try { const on = localStorage.getItem(ACTIVE), id = s.x.hid; localStorage.setItem(on && id && on !== id ? PRE + id : KEY, JSON.stringify(s)); return true; } catch (e) { console.warn('save failed', e); return false; } }
/** a save that cannot be read is copied aside before anything can write over it */
export function load(): Save | null { const t = localStorage.getItem(KEY); if (!t) return null; try { let s = migrate(JSON.parse(t)); const id = idOf(s), twin = localStorage.getItem(PRE + id); /* a swap that was cut short leaves the same hero twice: the later one counts */ if (twin) { try { const q = migrate(JSON.parse(twin)); if ((q.last || 0) > (s.last || 0)) { s = q; localStorage.setItem(KEY, twin); } localStorage.removeItem(PRE + id); } catch { /* it stays where it is */ } } try { localStorage.setItem(ACTIVE, id); } catch { /* storage full */ } return s; } catch (e) { console.warn('save unreadable, kept as ' + KEY + '.unreadable', e); try { localStorage.setItem(KEY + '.unreadable', t); } catch { /* storage full */ } return null; } }
/** items and Forge plans saved when crafting still cost Stability. A plan's Stability conditions become what they now always are */
export function dropStab(s: Save) {
  for (const i of [...(s.inv || []), ...Object.values(s.eq || {}), ...Object.values(s.jewels || {})] as any[]) if (i) { delete i.stab; delete i.stab0; delete i.mended; }
  for (const p of s.x?.plans || []) for (const st of p.steps || []) { if (!st.until?.some((c: any) => c.k === 'stab')) continue; const o: any[] = []; for (const c of st.until) { if (c.k !== 'stab') { o.push(c); continue; } const always = c.op === '>='; if (always === !!st.all || st.act === 'polish' && !always) continue; o.push({ k: 'rar', op: always ? '>=' : '<=', v: always ? 0 : -1 }); } if (!o.length && st.act !== 'polish') o.push({ k: 'rar', op: st.all ? '>=' : '<=', v: st.all ? 0 : -1 }); st.until = o; }
}
/** the game used to lock what it thought precious. Those locks go, once; what may have been the player's own stays */
export function dropLocks(s: Save) {
  s.x ||= {}; if (s.x.ownLocks) return; s.x.ownLocks = 1; const made = new Set((s.x.plans || []).flatMap((p: any) => p.out || []));
  for (const i of [...(s.inv || []), ...Object.values(s.eq || {})] as Item[]) if (i?.fav && (i.copy || i.wake || made.has(i.id) || (i.uniq && (UNIQUES[i.uniq]?.g || 0) > 0))) { i.fav = false; i.held = made.has(i.id) ? 'Made by a Forge plan' : 'A rare find'; }
  for (const r of s.filter || []) if (r.name === 'Fabled and Mythic') r.lock = false;
}
export function migrate(s: Save): Save { dropStab(s); dropLocks(s); s.auras = (s.auras || []).filter(Boolean);
  const d = newSave(s.cls, s.name, Object.keys(s.skills)[0] || 'emberlance'); delete d.x.treeV; /* only a save begun with these trees has it */ for (const k in d) if ((s as any)[k] === undefined) (s as any)[k] = (d as any)[k];
  s.set = { ...d.set, ...s.set }; s.rules = { ...d.rules, tidy: 'off', ...s.rules }; s.filter = s.filter.map(f => ({ ...ruleOf({}), ...f })); while (s.slots.length < SLOT_LVL.length) { s.slots.push(d.slots[0]); s.links.push(2); } return s;
}
export const passivePoints = (s: Save) => s.level - 1 + s.bonusPts + Math.max(0, Math.floor((s.level - 45) / 5));
export const passiveSpent = (s: Save) => s.passives.length - 1;
export const specPoints = (s: Save, id: string) => (s.skills[id]?.lvl || 0) + (s.level >= 30 ? 1 : 0) + (s.level >= 50 ? 2 : 0) + (s.level >= 75 ? 2 : 0) + (s.level >= 120 ? 2 : 0) + (s.level >= 160 ? 2 : 0) + (s.level >= 200 ? 2 : 0) - 1;
export const specSpent = (s: Save, id: string) => Object.values(s.skills[id]?.spec || {}).reduce((a, b) => a + b, 0);
export const skillXp = (l: number) => Math.round(40 * Math.pow(1.52, l - 1));
export const maxSkillLvl = (heroLvl: number) => Math.min(40, 2 + Math.floor(heroLvl / 3.4));
export const stat = (s: Save, k: string, n = 1) => { s.stats[k] = (s.stats[k] || 0) + n; };
