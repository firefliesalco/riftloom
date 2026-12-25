import { AFFIX, AFFIX_LIST, BASES } from '../data/items.ts'; import type { Item, Save } from './state.ts';
/** ORIGINAL: the build's direction. Numbers cannot see every plan, so the player may tell the automation what to lean towards, and what to leave alone. It bends what each affix is worth, never the hero itself */
export type Lean = -1 | 0 | 1 | 2; export const LEAN_NAME: Record<number, string> = { [-1]: 'Skip', 0: 'As measured', 1: 'Lean', 2: 'Focus' };
export interface Concept { id: string; name: string; group: string; affs: string[] }
const C = (group: string, id: string, name: string, affs: string): Concept => ({ id, name, group, affs: affs.split(' ') });
export const CONCEPTS: Concept[] = [
  C('Defence', 'life', 'Life', 'life lifepct j_life'), C('Defence', 'ward', 'Ward', 'ward wardpct wardrec j_ward'), C('Defence', 'armour', 'Armour and Block', 'arm armpct blockc'), C('Defence', 'evasion', 'Evasion', 'eva evapct'), C('Defence', 'res', 'Resistances', 'rfire rcold rlight rvoid rall j_res'), C('Defence', 'recovery', 'Regeneration and Leech', 'regen leech lok'), C('Defence', 'thorns', 'Thorns', 'thorn'),
  C('Style', 'area', 'Area of Effect', 'iarea j_area'), C('Style', 'proj', 'Projectiles', 'bproj bpierce iproj j_proj'), C('Style', 'crit', 'Critical Strikes', 'wcrit scrit wcm gcrit gcm j_crit j_cm'), C('Style', 'speed', 'Attack and Cast Speed', 'wspeed scast atkspd castspd j_spd'), C('Style', 'dot', 'Damage over Time', 'sdot idot dur j_dot j_dur'), C('Style', 'ail', 'Ailments', 'ailch poich blch j_ail'), C('Style', 'minion', 'Minions', 'sminion iminion minspd minmax j_min'),
  C('Element', 'phys', 'Physical', 'wphys aphys iphys j_phys'), C('Element', 'fire', 'Fire', 'wfire sfire afire ifire j_fire'), C('Element', 'cold', 'Cold', 'wcold scold acold icold j_cold'), C('Element', 'light', 'Lightning', 'wlight slight alight ilight j_light'), C('Element', 'void', 'Void', 'wvoid svoid avoid ivoid j_void'),
  C('Utility', 'cdr', 'Cooldowns', 'cdr j_trig'), C('Utility', 'aura', 'Auras and Spirit', 'spirit auraf j_aur'), C('Utility', 'hex', 'Hexes', 'hexe'), C('Utility', 'move', 'Movement Speed', 'ms j_ms'), C('Utility', 'mana', 'Mana', 'mana manaregen'), C('Utility', 'attr', 'Attributes', 'sstr sdex sint'), C('Utility', 'loot', 'Rarity', 'raritys')];
export const CONCEPT = Object.fromEntries(CONCEPTS.map(c => [c.id, c])) as Record<string, Concept>; const OF: Record<string, string> = {}; for (const c of CONCEPTS) for (const a of c.affs) OF[a] = c.id;
export const conceptOf = (aff: string): Concept | undefined => CONCEPT[OF[aff]];
type L = Record<string, Lean>; const NONE: L = {}; export const leans = (s: Save): L => s.x.tailor?.lean || NONE; export const leanOf = (s: Save, aff: string): Lean => leans(s)[OF[aff]] || 0;
export const leanKey = (s: Save) => { const l = leans(s); return CONCEPTS.filter(c => l[c.id]).map(c => c.id + l[c.id]).join(','); }; export const leaning = (s: Save) => leanKey(s) !== '';
export function setLean(s: Save, id: string, v: Lean) { const t = s.x.tailor ||= { on: false, strict: 1 }, l = t.lean ||= {}; if (v) l[id] = v; else delete l[id]; if (!Object.keys(l).length) delete t.lean; }
/** affixes are only compared with their own kind: a weapon's are worth many times what a ring's are */
const ARMS = ['sword', 'axe', 'dagger', 'mace', 'greatsword', 'bow', 'staff', 'wand', 'focus', 'quiver', 'shield']; const kind = (id: string) => { const a = AFFIX[id]; return a.slots.includes('jewel') ? 'j' : a.slots.every(q => ARMS.includes(q)) ? 'w' : 'g'; };
const memo = new WeakMap<object, { k: string; v: Record<string, number> }>();
/** what each affix counts for once the player's direction is heard. A lean lifts a small number to a good one, a focus above nearly all others, and what is skipped counts for nothing */
export function leaned(s: Save, worth: Record<string, number>): Record<string, number> {
  const k = leanKey(s); if (!k) return worth; const had = memo.get(worth); if (had && had.k === k) return had.v; const ref: Record<string, number> = {}; for (const g of ['j', 'w', 'g']) { const v = AFFIX_LIST.filter(a => kind(a.id) === g).map(a => worth[a.id] || 0).sort((a, b) => b - a); ref[g] = Math.max(2, v[4] || 0); }
  const v: Record<string, number> = {}; for (const a of AFFIX_LIST) { const w = worth[a.id] || 0, l = leanOf(s, a.id), r = ref[kind(a.id)]; v[a.id] = l < 0 ? 0 : l === 1 ? r * .6 + w * 1.2 : l === 2 ? r * 1.6 + w * 1.5 : w; } memo.set(worth, { k, v }); return v;
}
/** the hero as the direction sees them: affixes of a skipped concept are taken off all gear, so nothing is judged by them, not even by a bonus they feed elsewhere */
export function sight(s: Save): Save { const l = leans(s); if (!Object.values(l).includes(-1)) return s; const off = (i: Item | undefined) => i && i.affs.some(a => leanOf(s, a.id) === -1) ? { ...i, affs: i.affs.filter(a => leanOf(s, a.id) !== -1) } : i; const all = (o: any) => Object.fromEntries(Object.entries(o).map(([k, i]) => [k, off(i as Item)])); return { ...s, eq: all(s.eq), jewels: all(s.jewels) as any }; }
/** Life and Ward that are skipped do not count as toughness either, whatever they come from */
const OUT = .02;
export function poolShare(s: Save, h: { life: number; ward: number }): number { const l = leans(s); const a = l.life === -1 ? OUT : 1, b = l.ward === -1 ? OUT : 1; if (a === 1 && b === 1) return 1; const w = h.ward * 1.15; return (h.life * a + w * b) / Math.max(1, h.life + w); }
/** percent an item gains in the eyes of the automation for what is leaned towards, on top of what its numbers do */
export function leanPct(s: Save, i: Item | undefined): number {
  const worth = s.x.tailor?.worth as Record<string, number> | undefined; if (!i || !worth || !leaning(s) || !BASES[i.base]) return 0; const v = leaned(s, worth); const top = s.level >= 76 ? 8 : s.level >= 66 ? 7 : s.level >= 54 ? 6 : s.level >= 42 ? 5 : s.level >= 30 ? 4 : s.level >= 18 ? 3 : s.level >= 8 ? 2 : 1;
  let n = 0; for (const a of i.affs) { const l = leanOf(s, a.id); if (l <= 0) continue; n += ((v[a.id] || 0) - (worth[a.id] || 0)) * (AFFIX[a.id].step ? 1 : Math.min(1.25, a.t / top)); } return n;
}
/** the same for all that changes between two sets of gear, so an offhand given up for a great weapon counts, and gear that cannot be held together changes nothing */
export function leanDiff(a: Save, b: Save): number { if (a === b || !leaning(a)) return 0; const x = a.eq as Record<string, Item | undefined>, y = b.eq as Record<string, Item | undefined>; let n = 0; for (const k of new Set([...Object.keys(x), ...Object.keys(y)])) if (x[k] !== y[k]) n += leanPct(a, y[k]) - leanPct(a, x[k]); return n; }
