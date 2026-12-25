/** The Menagerie: pale beasts are run down in the zones, leashed, bred for their traits, and one walks at the hero's heel.
 *  What a beast is (form) decides how it fights. What it carries (traits) are laws of sim/beasts.ts. How strong both are is its vigor */
import type { Save } from '../game/state.ts'; import { M, modText, type El, type Mod } from '../core/stats.ts'; import { R, uid, type Rng } from '../core/rng.ts'; import type { Theme } from './world.ts';
export type FormId = 'wolf' | 'hound' | 'bat' | 'crawler' | 'wyrm' | 'hulk' | 'oak' | 'moth' | 'hart';
export interface Form { id: FormId; /** whose body it wears */ mon: string; name: string; el: El; col: string; col2: string; icon: string; size: number; life: number; /** percent of a Hit each attack deals at vigor 1 */ pow: number; rate: number; range: number; speed: number; txt: string }
export const FORMS: Record<FormId, Form> = {
  wolf: { id: 'wolf', mon: 'icewolf', name: 'Pale Wolf', el: 'cold', col: '#dfeaf2', col2: '#8fa9bd', icon: 'wolf', size: 1.15, life: 1, pow: 44, rate: .8, range: 1.5, speed: 7.6, txt: 'Leaps from one throat to the next, and goes for the weakest first.' },
  hound: { id: 'hound', mon: 'magmahound', name: 'Ash Hound', el: 'fire', col: '#d8b8a4', col2: '#5a3024', icon: 'hunt', size: 1.25, life: 1.1, pow: 64, rate: 1.5, range: 2.6, speed: 6.6, txt: 'Lands in the middle of a pack, and everything around it burns.' },
  bat: { id: 'bat', mon: 'bat', name: 'Moonwing', el: 'phys', col: '#e4dcec', col2: '#8a7a9c', icon: 'claw', size: 1.3, life: .7, pow: 50, rate: 1.1, range: 6, speed: 8, txt: 'Swoops straight through whatever stands in a line.' },
  crawler: { id: 'crawler', mon: 'crypter', name: 'Milk Crawler', el: 'void', col: '#e6e2d4', col2: '#8d8774', icon: 'web', size: 1.2, life: .9, pow: 36, rate: 1, range: 6.5, speed: 6, txt: 'Spits webs that slow and poison all they touch.' },
  wyrm: { id: 'wyrm', mon: 'cinderpede', name: 'Chalk Wyrm', el: 'fire', col: '#ece2d0', col2: '#a08a6c', icon: 'worm', size: 1.15, life: 1, pow: 58, rate: 1.4, range: 8, speed: 5.4, txt: 'Lobs fire from afar that bursts where it lands.' },
  hulk: { id: 'hulk', mon: 'icegolem', name: 'Old White Hulk', el: 'cold', col: '#d4e6f0', col2: '#7c9cb0', icon: 'golem', size: 1.35, life: 2.4, pow: 74, rate: 1.7, range: 3, speed: 6.2, txt: 'Enemies would rather hit it than you, and it does not mind.' },
  oak: { id: 'oak', mon: 'treant', name: 'Bone Oak', el: 'phys', col: '#e0d8c8', col2: '#b8c8a8', icon: 'antler', size: 1.3, life: 2, pow: 60, rate: 1.8, range: 7, speed: 5.4, txt: 'Its roots break the ground under Enemies far away and hold them fast.' },
  moth: { id: 'moth', mon: 'stormkin', name: 'Lantern Moth', el: 'light', col: '#f0ecd8', col2: '#9aa0c0', icon: 'spark', size: 1.1, life: .7, pow: 34, rate: .9, range: 7.5, speed: 6.4, txt: 'Lightning leaps from it to four Enemies in turn.' },
  hart: { id: 'hart', mon: 'hart', name: 'The White Hart', el: 'light', col: '#fbf7ec', col2: '#d9c9a0', icon: 'hart', size: 1.6, life: 1.7, pow: 92, rate: 1.7, range: 6.5, speed: 8.4, txt: 'Charges through whole crowds with its head down. Nobody has bred one yet.' },
};
export const FORM_IDS = Object.keys(FORMS) as FormId[];
/** where each form runs */
export const HAUNT: Record<Theme, FormId[]> = { moor: ['wolf', 'bat', 'oak'], crypt: ['crawler', 'bat', 'moth'], ember: ['hound', 'wyrm'], frost: ['wolf', 'hulk'], mire: ['oak', 'crawler', 'wyrm'], storm: ['moth', 'bat', 'hulk'] } as Record<Theme, FormId[]>;
/** `v` at vigor 1, `up` for each point after. `bred`: only comes of two others */
export interface Trait { id: string; name: string; v: number; up: number; bred?: boolean; col: string }
export const TRAITS: Record<string, Trait> = {}; const T = (id: string, name: string, v: number, up: number, bred = false) => { TRAITS[id] = { id, name, v, up, bred, col: bred ? '#ffcf6a' : '#cfe6ff' }; };
T('scent', 'Keen Nose', 9, 1.5); T('hide', 'Broad Back', 12, 1.8); T('maw', 'Borrowed Tongue', 28, 5); T('gore', 'Messy Eater', 45, 9); T('howl', 'Long Howl', 8, 1.3); T('devour', 'Growing Hunger', 2, .3); T('breath', 'Hot Breath', 55, 11);
T('spines', 'Spined', 90, 22); T('litter', 'Runs in a Pack', 28, 3.5); T('trail', 'Burning Tracks', 14, 3); T('crit', 'Goes for the Throat', 60, 12); T('feed', 'Shares Its Kill', 1.4, .22); T('heel', 'Never Far', 70, 14); T('mark', 'Marked Prey', 7, 1.2);
T('twohead', 'Two Heads', 30, 6, true); T('guard', 'Would Die for You', 30, 5, true); T('chimera', 'Chimera', 50, 6, true); T('alpha', 'Alpha', 3, .5, true); T('mirror', 'Knows Your Hand', 35, 6, true); T('ghost', 'Half Here', 25, 4, true);
export const WILD = Object.values(TRAITS).filter(t => !t.bred), BRED = Object.values(TRAITS).filter(t => t.bred);
export interface Beast { id: string; f: FormId; /** the other parent's form, for a Chimera */ f2?: FormId; t: string[]; /** vigor, 1 to 10 */ v: number; /** how many generations stand behind it */ g: number; name: string; keep?: boolean }
export interface Kennel { list: Beast[]; heel: string[]; caught: number; bred: number; /** let go what is weaker than this when it is caught */ min: number; seen: Record<string, 1> }
export const BEAST_LVL = 9, KENNEL_MAX = 24, VIGOR_MAX = 10, /** the best that runs wild */ VIGOR_WILD = 6;
export const kennel = (s: Save): Kennel => s.x.beasts ||= { list: [], heel: [], caught: 0, bred: 0, min: 0, seen: {} };
export const leashes = (n: Record<string, number> = {}) => 1 + (n.u_heel ? 1 : 0);
/** who walks with the hero */
export const heeled = (s: Save, n: Record<string, number> = {}): Beast[] => { const k = s.x.beasts as Kennel | undefined; return k ? k.heel.slice(0, leashes(n)).map(id => k.list.find(b => b.id === id)!).filter(Boolean) : []; };
export const vigor = (b: Beast, n: Record<string, number> = {}) => b.v + (n.u_vigor || 0);
export const traitVal = (id: string, v: number, more = 0) => { const t = TRAITS[id], q = (t.v + t.up * (v - 1)) * (1 + more / 100); return t.v < 5 ? Math.round(q * 10) / 10 : Math.round(q); };
export const beastMods = (s: Save, n: Record<string, number> = {}): Mod[] => { const o: Mod[] = []; const seen = new Set<string>(); for (const b of heeled(s, n)) for (const t of b.t) if (TRAITS[t] && !seen.has(t)) { seen.add(t); o.push(...M(`flat bt_${t} ${traitVal(t, vigor(b, n), n.u_blood || 0)}`)); } return o; };
export const traitText = (t: string, v: number, more = 0) => modText({ k: 'flat', s: 'bt_' + t, v: traitVal(t, v, more) });
const FIRST = ['Ash', 'Bram', 'Cinder', 'Dusk', 'Ember', 'Fen', 'Gale', 'Hollow', 'Ivy', 'Jet', 'Kestrel', 'Loam', 'Moss', 'Nettle', 'Oat', 'Pip', 'Quill', 'Rook', 'Sorrel', 'Tansy', 'Umber', 'Vesper', 'Wick', 'Yarrow', 'Burr', 'Clove', 'Drift', 'Flint'];
/** a beast as it runs wild at a monster level */
export function wild(lvl: number, theme: Theme, r: Rng = R, form?: FormId): Beast { const f = form || r.pick(HAUNT[theme] || HAUNT.moor), top = Math.min(VIGOR_WILD, 1 + Math.floor(lvl / 16)), v = Math.max(1, top - (r.chance(.45) ? 1 : 0) - (r.chance(.25) ? 1 : 0)); const a = r.pick(WILD).id; let b = r.pick(WILD).id; while (b === a) b = r.pick(WILD).id; return { id: uid(), f, t: r.chance(.35 + lvl / 200) ? [a, b] : [a], v, g: 0, name: r.pick(FIRST) }; }
/** how many traits a beast can hold */ export const holds = (v: number) => v >= 9 ? 4 : v >= 6 ? 3 : 2;
/** what two parents can have */
export interface Litter { v: number; max: number; pool: string[]; bred: number }
export function litter(a: Beast, b: Beast): Litter { const v = Math.min(VIGOR_MAX, Math.max(Math.floor((a.v + b.v) / 2) + 1, 1)); return { v, max: holds(v), pool: [...new Set([...a.t, ...b.t])], bred: Math.min(.6, .16 + .05 * (a.g + b.g) / 2 + (a.f !== b.f ? .06 : 0)) }; }
/** two are let go together, and one comes back. It takes after whichever parent is chosen, and one trait of the player's choice is certain */
export function breed(s: Save, a: Beast, b: Beast, after: FormId, sure: string | null, r: Rng = R): Beast | null {
  const k = kennel(s); if (a === b || !k.list.includes(a) || !k.list.includes(b)) return null; const L = litter(a, b), t: string[] = []; if (sure && L.pool.includes(sure)) t.push(sure); const rest = L.pool.filter(x => !t.includes(x)); const odd = r.chance(L.bred); const want = L.max - (odd ? 1 : 0);
  while (t.length < want && rest.length) { const x = rest.splice(r.int(0, rest.length - 1), 1)[0]; if (r.chance(TRAITS[x].bred ? .6 : .8) || t.length < 1) t.push(x); } if (odd) { const p = BRED.filter(q => !t.includes(q.id) && !(q.id === 'chimera' && a.f === b.f)); if (p.length) t.push(r.pick(p).id); }
  const c: Beast = { id: uid(), f: after, t, v: L.v, g: Math.max(a.g, b.g) + 1, name: r.pick(FIRST) }; if (t.includes('chimera')) { c.f2 = after === a.f ? b.f : a.f; if (c.f2 === c.f) c.f2 = a.f2 || b.f2 || 'wolf'; } const at = k.heel.findIndex(id => id === a.id || id === b.id); k.list = k.list.filter(q => q !== a && q !== b); k.heel = k.heel.filter(id => id !== a.id && id !== b.id); k.list.push(c); if (at >= 0) k.heel.splice(Math.min(at, k.heel.length), 0, c.id); k.bred++; for (const q of t) k.seen[q] = 1; return c;
}
/** room for one more: the weakest that nobody asked to keep goes */
export function takeIn(s: Save, b: Beast): 'kept' | 'free' { const k = kennel(s); k.caught++; for (const t of b.t) k.seen[t] = 1; if (b.v < k.min && b.f !== 'hart') return 'free'; if (k.list.length >= KENNEL_MAX) { const w = k.list.filter(q => !q.keep && !k.heel.includes(q.id) && q.f !== 'hart').sort((x, y) => x.v - y.v || x.t.length - y.t.length)[0]; if (!w || w.v > b.v && b.f !== 'hart') return 'free'; k.list.splice(k.list.indexOf(w), 1); } k.list.push(b); if (!k.heel.length) k.heel.push(b.id); return 'kept'; }
export const setFree = (s: Save, b: Beast) => { const k = kennel(s); k.list = k.list.filter(q => q !== b); k.heel = k.heel.filter(q => q !== b.id); };
/** puts a beast at heel. With one leash it takes the place of whoever was there */
export const callHeel = (s: Save, b: Beast, n: Record<string, number> = {}) => { const k = kennel(s), m = leashes(n); k.heel = [b.id, ...k.heel.filter(q => q !== b.id)].slice(0, m); };
export const beastPow = (b: Beast, v: number, form = b.f) => FORMS[form].pow * (1 + .16 * (v - 1));
