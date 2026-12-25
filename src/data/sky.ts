/** The Falling Sky. Stars are caught, and hung on a sky of one's own. The shape in which they touch decides what they do, and their colour decides when */
import { STAT, type El } from '../core/stats.ts'; import type { Save } from '../game/state.ts';
export const SKY_LVL = 36, SKY_COL = '#a8c0ff', /** cells from the middle to the rim */ SKY_R = 3, STORE = 40, BLACK = 'omen_firstdark', POLE = 1.25, PURE = 1.2, TWICE = .5; /** what a star is worth by its magnitude */ export const MAG = [0, .6, .8, 1], MAG_NAME = ['', 'Faint', 'Clear', 'Bright'];
export interface Hue { id: string; name: string; col: string; el: El; when: string; short: string; /** how much fills a Figure */ need: number }
export const HUES: Hue[] = [
  { id: 'red', name: 'Red', col: '#ff6a4a', el: 'fire', when: 'Fills when Enemies fall: 14 of them. A Rare Enemy counts as 5, and so does every 5% of a Boss\'s Life', short: 'Enemies fall', need: 14 },
  { id: 'blue', name: 'Blue', col: '#6ab8ff', el: 'cold', when: 'Fills when you move: 20 metres', short: 'you move', need: 20 },
  { id: 'gold', name: 'Gold', col: '#ffd45a', el: 'light', when: 'Fills with Critical Strikes: 14 of them, 5 a second at most', short: 'you strike critically', need: 14 },
  { id: 'violet', name: 'Violet', col: '#c07aff', el: 'void', when: 'Fills when you use a different skill than the last time: 7 times', short: 'you change skills', need: 7 },
  { id: 'white', name: 'White', col: '#f0f4ff', el: 'phys', when: 'Fills when Enemies strike at you: 5 times, Hit or miss', short: 'Enemies strike at you', need: 5 },
]; export const WANDER = 5; export const WANDER_COL = '#ff9ad8'; export const hueCol = (c: number) => c === WANDER ? WANDER_COL : HUES[c]?.col || '#fff';
export interface Fig { id: string; name: string; txt: string; v: number; /** rough worth in percent if it fires every 5 seconds */ w: number; cells: [number, number][]; lore: string }
export const FIGS: Record<string, Fig> = {}; const F = (id: string, name: string, v: number, w: number, cells: [number, number][], txt: string, lore: string) => { FIGS[id] = { id, name, v, w, cells, txt, lore }; };
const S = 'of a second\'s Damage';
F('arrow', 'The Arrow', 20, 8, [[0, 0], [1, 0], [2, 0]], `A star flies through everything in its way to the strongest Enemy near you, for #% ${S}`, 'It has been flying since before there was anything to hit.');
F('sickle', 'The Sickle', 18, 7, [[0, 0], [1, 0], [1, 1]], `Everyone within 5 metres of you takes #% ${S}`, 'It rises when the grain is ripe.');
F('cup', 'The Cup', 6, 3, [[0, 0], [1, 0], [0, 1]], 'You recover #% of your Life and of your Ward', 'Nobody has ever seen it empty.');
F('spear', 'The Spear', 16, 11, [[0, 0], [1, 0], [2, 0], [3, 0]], 'You deal #% more Damage for 2.5 seconds', 'Sailors steer by the point of it.');
F('serpent', 'The Serpent', 9, 12, [[0, 0], [1, 0], [1, 1], [2, 1]], `Leaps six times from Enemy to Enemy, for #% ${S} each time`, 'It has been chasing its tail for a very long time. It is patient.');
F('hook', 'The Hook', 23, 10, [[0, 0], [1, 0], [2, 0], [2, 1]], `Drags everyone within 8 metres of your target to it, for #% ${S}`, 'There used to be a fish.');
F('river', 'The River', 9, 10, [[0, 0], [1, 0], [2, 0], [0, 1]], 'Enemies within 8 metres of you are Chilled, and take #% more Damage from you for 4 seconds', 'It has no source. People have looked.');
F('shield', 'The Shield', 20, 5, [[0, 0], [1, 0], [0, 1], [1, -1]], `For 4 seconds you take #% less Damage from Hits, and whoever strikes at you takes 25% ${S}`, 'Somebody is still holding it.');
F('crow', 'The Crow', 7, 12, [[0, 0], [1, 0], [-1, 1], [0, -1]], `A crow made of stars stays with you for 5 seconds and strikes the strongest Enemy twice a second, for #% ${S}`, 'It only comes down for what shines.');
F('bow', 'The Bow', 90, 10, [[1, 0], [0, 1], [-1, 1], [-1, 0]], 'The last three skills that you used go off again, for #% Damage', 'Its string is not there. That is the clever part.');
F('mountain', 'The Mountain', 44, 19, [[0, 0], [1, 0], [2, 0], [0, 1], [1, 1], [0, 2]], `Comes down on your target. Everyone within 5 metres takes #% ${S}`, 'It is upside down. Do not think about it.');
F('crown', 'The Crown', 16, 19, [[1, 0], [0, 1], [-1, 1], [-1, 0], [0, -1], [1, -1]], 'For 5 seconds you deal #% more Damage, and your other Figures fill twice as fast', 'Six stars, and nothing in the middle of them. Kings have asked why.');
F('sun', 'The Sun', 14, 24, [[0, 0], [1, 0], [0, 1], [-1, 1], [-1, 0], [0, -1], [1, -1]], `A small sun stands over you for 6 seconds. Every second everyone within 7 metres takes #% ${S}`, 'You were told not to look straight at it. You made it yourself, so you may.');
export const FIG_IDS = Object.keys(FIGS);
export interface Star { id: string; /** 0 to 4 a colour, 5 Wandering */ c: number; m: number; isNew?: boolean }
export interface SkyState { st: Star[]; /** cell -> star */ at: Record<string, string>; /** arranges itself whenever a better star arrives */ auto: boolean; /** how often a second each colour is filled, as measured */ per: number[]; n: number; best: number }
export const skyOf = (s: Save): SkyState => (s.x.sky ??= { st: [], at: {}, auto: true, per: [.2, .2, .2, .2, .2], n: 0, best: 0 }); export const key = (q: number, r: number) => q + ',' + r;
export const CELLS: [number, number][] = []; for (let q = -SKY_R; q <= SKY_R; q++) for (let r = -SKY_R; r <= SKY_R; r++) if (Math.abs(q + r) <= SKY_R) CELLS.push([q, r]); export const DIRS: [number, number][] = [[1, 0], [0, 1], [-1, 1], [-1, 0], [0, -1], [1, -1]]; export const inSky = (q: number, r: number) => Math.max(Math.abs(q), Math.abs(r), Math.abs(q + r)) <= SKY_R;
const T = (id: string, txt: string) => { if (STAT[id]) throw new Error('named twice: ' + id); STAT[id] = { n: '', txt }; };
T('tw_pround', 'Goes round #% faster'); T('tw_pmax', '# more Comet{s} at a time'); T('tw_pnear', 'Where it passes closest it deals #% more Damage'); T('tw_ptail', 'Its tail deals #% of its Damage to whoever it passes over');
T('tw_etide', 'The Flood deals #% more Damage for each Enemy that the Ebb has drawn in, up to 8'); T('tw_edraw', 'The Ebb deals #% more Damage'); T('tw_espring', 'Every third Flood is a Spring Tide: twice as wide, for #% more Damage'); T('tw_eundertow', 'Whoever the Flood throws back is drawn in again, for #% Damage');
T('tw_guide', 'Each use fills your Figures by #%'); T('tw_conj', '#% more Damage for 3 seconds after one of your Figures has lit up'); T('tw_para', '#% more Damage to an Enemy that you Hit from another side than the last time'); T('tw_shift', '#% more Damage to Enemies that are moving');
/** where a comet is on its way round: `u` from 0 to 1, beginning far out. It is slow there, and fast close by, as Kepler says */ export function orbit(u: number, r: number, a: number): [number, number, number] { const e = .72, M0 = (u % 1) * 6.2831853 + 3.14159265; let E = M0; for (let i = 0; i < 5; i++) E -= (E - e * Math.sin(E) - M0) / (1 - e * Math.cos(E)); const x = r * (Math.cos(E) - e), y = r * .69 * Math.sin(E), c = Math.cos(a), s = Math.sin(a); return [x * c - y * s, x * s + y * c, Math.hypot(x, y)]; }
export interface Group { cells: [number, number][]; stars: Star[]; fig: string | null; c: number; pure: boolean; pole: boolean; /** how much of its value it has */ k: number; twin: boolean }
/** filled in by game/sky.ts. The laws are loaded before items are, so they cannot ask it themselves */ export const SKY: { figures: (s: Save) => Group[]; cap: (s: Save) => number } = { figures: () => [], cap: () => 0 };
