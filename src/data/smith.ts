/** The Cold Forge. Five metals, an alloy of ten shares, and a piece that is hammered one Blow at a time. What the alloy is made of decides what it takes to and what it can do in the end */
import { R, clamp } from '../core/rng.ts'; import type { El } from '../core/stats.ts'; import type { Save } from '../game/state.ts';
export const SMITH_LVL = 24, SMITH_COL = '#ff9a4a', PIECE_COST = 20, SHARES = 10, BLOWS = 14, LIMIT = 10, FOLD = .7, FIN_COST = 6, FIN_STEP = 5, FIN_MAX = 20;
export const MET: El[] = ['phys', 'fire', 'cold', 'light', 'void'];
export interface Metal { name: string; short: string; col: string; tags: string[]; /** heat it wants to be quenched at */ q: number; line: string }
export const METALS: Record<El, Metal> = {
  phys: { name: 'Plain Steel', short: 'Steel', col: '#c8d0dc', tags: ['phys', 'attack', 'armour', 'life'], q: 50, line: 'Physical, Attacks, Armour and Life' },
  fire: { name: 'Cinder Iron', short: 'Cinder', col: '#ff7a3a', tags: ['fire', 'crit', 'area', 'res'], q: 80, line: 'Fire, Critical Strikes, Area and Resistances' },
  cold: { name: 'Rime Silver', short: 'Rime', col: '#7adcff', tags: ['cold', 'spell', 'ward', 'mana'], q: 20, line: 'Cold, Spells, Ward and Mana' },
  light: { name: 'Storm Copper', short: 'Storm', col: '#ffe05a', tags: ['light', 'speed', 'projectile', 'evasion'], q: 65, line: 'Lightning, Speed, Projectiles and Evasion' },
  void: { name: 'Grave Lead', short: 'Grave', col: '#b07aff', tags: ['void', 'dot', 'minion', 'aura', 'attr'], q: 35, line: 'Void, Damage over Time, Minions, Auras and Attributes' },
};
export type Alloy = Partial<Record<El, number>>;
export const share = (a: Alloy, e: El) => (a[e] || 0) / SHARES;
export const total = (a: Alloy) => MET.reduce((n, e) => n + (a[e] || 0), 0);
const order = (a: Alloy): El[] => MET.filter(e => (a[e] || 0) > 0).sort((x, y) => (a[y] || 0) - (a[x] || 0) || MET.indexOf(x) - MET.indexOf(y));
export const targetHeat = (a: Alloy) => Math.round(MET.reduce((n, e) => n + share(a, e) * METALS[e].q, 0));
/** how much an affix with these tags is drawn to the metal */
export const pullOf = (a: Alloy, tags: string[]) => .15 + MET.reduce((n, e) => n + (tags.some(t => METALS[e].tags.includes(t)) ? share(a, e) * 5 : 0), 0);
// ------------------------------------------------------------ Tempers
export interface Temper { id: string; name: string; m: [El, El]; /** strength at a clean quench */ v: number }
export const TEMPERS: Record<string, Temper> = {}; const T = (a: El, b: El, name: string, v: number) => { const id = a === b ? 'te_' + a : 'te_' + a + '_' + b; TEMPERS[id] = { id, name, m: [a, b], v }; };
T('phys', 'phys', 'Damascene', 90); T('fire', 'fire', 'Emberheart', 120); T('cold', 'cold', 'Rimebound', 24); T('light', 'light', 'Stormwire', 85); T('void', 'void', 'Gravemetal', 11);
T('phys', 'fire', 'Forgebrand', 80); T('phys', 'cold', 'Winterhard', 18); T('phys', 'light', 'Lodeiron', 15); T('phys', 'void', 'Coffin Nail', 32); T('fire', 'cold', 'Contrary', 24);
T('fire', 'light', 'Arc-weld', 42); T('fire', 'void', 'Slow Burn', 20); T('cold', 'light', 'Frictionless', 15); T('cold', 'void', 'Dead Calm', 3); T('light', 'void', 'Marionette Wire', 22);
export const temperOf = (a: Alloy): { id: string; pure: number } | null => { const o = order(a); if (!o.length) return null; const [x, y] = o, n = a[x] || 0; if (n >= 7 || !y) return { id: 'te_' + x, pure: n / SHARES }; const p = [x, y].sort((p, q) => MET.indexOf(p) - MET.indexOf(q)); return { id: 'te_' + p[0] + '_' + p[1], pure: (n + (a[y] || 0)) / SHARES }; };
/** the second one, which only a Master's Mark brings out */
export const secondOf = (a: Alloy): string => { const o = order(a), one = temperOf(a)?.id; if (o.length < 2) return 'te_' + o[0] === one ? 'te_' + MET[(MET.indexOf(o[0]) + 1) % 5] : 'te_' + o[0]; const p = [o[0], o[2] || o[1]].sort((p, q) => MET.indexOf(p) - MET.indexOf(q)), id = 'te_' + p[0] + '_' + p[1]; return id === one ? 'te_' + o[1] : id; };
export const temperMods = (t: { id: string; r: number }) => { const v = (TEMPERS[t.id]?.v || 0) * t.r; return `flat ${t.id} ${v >= 10 ? Math.round(v) : +v.toFixed(1)}`; };
// ------------------------------------------------------------ Blows and Moods
export type BlowId = 'stoke' | 'draw' | 'upset' | 'twist' | 'punch' | 'fold' | 'planish' | 'pierce' | 'quench';
export interface Blow { id: BlowId; name: string; icon: string; /** lowest heat */ lo: number; hi: number; heat: number; strain: number; pick?: 1 | 2; txt: string }
export const BLOW: Record<BlowId, Blow> = {
  stoke: { id: 'stoke', name: 'Stoke', icon: 'fire', lo: 0, hi: 95, heat: 45, strain: 0, txt: 'Back into the coals. 45 more Heat' },
  draw: { id: 'draw', name: 'Draw Out', icon: 'spread', lo: 40, hi: 100, heat: -14, strain: 1, txt: 'A new affix, of a kind your alloy takes to' },
  upset: { id: 'upset', name: 'Upset', icon: 'hammer', lo: 50, hi: 100, heat: -18, strain: 2, pick: 1, txt: 'One affix gains a tier. White hot, at 85 Heat or more, it gains two' },
  twist: { id: 'twist', name: 'Twist', icon: 'dash', lo: 30, hi: 100, heat: -8, strain: 1, pick: 1, txt: 'Rolls the value of one affix again and keeps the better of the two' },
  punch: { id: 'punch', name: 'Punch Out', icon: 'pierce', lo: 25, hi: 100, heat: -8, strain: 1, pick: 1, txt: 'Knocks one affix out of the metal' },
  fold: { id: 'fold', name: 'Fold', icon: 'aura_war', lo: 70, hi: 100, heat: -25, strain: 3, pick: 2, txt: 'Two prefixes, or two suffixes, become one that does what both did at 70%. Once for each piece' },
  planish: { id: 'planish', name: 'Planish', icon: 'grit', lo: 10, hi: 100, heat: -10, strain: -3, txt: 'Light taps, all over. Takes 3 Strain out of it' },
  pierce: { id: 'pierce', name: 'Drift', icon: 'ring', lo: 45, hi: 100, heat: -10, strain: 2, txt: 'Opens a Rune socket' },
  quench: { id: 'quench', name: 'Quench', icon: 'tide', lo: 0, hi: 100, heat: 0, strain: 0, txt: 'Into the trough, and it is finished' },
};
export interface Mood { id: string; name: string; col: string; w: number; txt: string }
export const MOODS: Record<string, Mood> = {}; const D = (id: string, name: string, col: string, w: number, txt: string) => { MOODS[id] = { id, name, col, w, txt }; };
D('calm', 'Calm', '#a8a0b8', 34, 'Nothing out of the ordinary'); D('sing', 'Singing', '#8affc0', 13, 'This Blow puts no Strain on the metal'); D('brittle', 'Brittle', '#ff5a6a', 12, 'This Blow puts twice the Strain on the metal'); D('flow', 'Flowing', '#ffb05a', 11, 'This Blow costs no Heat'); D('stub', 'Stubborn', '#8a90a8', 10, 'This Blow costs twice the Heat'); D('bright', 'Bright', '#fff0a0', 11, 'An affix that is drawn out or upset comes out a tier higher'); D('ring', 'Ringing', '#7adcff', 9, 'This Blow is not counted');
export const rollMood = () => R.weighted(Object.values(MOODS), m => m.w).id;
// ------------------------------------------------------------ what a save holds
export interface Fold { id: string; t: number; r: number }
export interface Work { base: string; ilvl: number; a: Alloy; affs: Fold[]; fold?: [Fold, Fold]; heat: number; strain: number; blows: number; sock: number; /** this one and the next two */ moods: string[]; mark?: 1; log: string[]; n: number }
/** on the finished item */
export interface Master { a: Alloy; t: { id: string; r: number }[]; fold?: [Fold, Fold] }
export interface SmithSave { m: Record<El, number>; work: Work | null; marks: number; made: number; /** affixes the apprentice aims for */ want: string[]; alloy: Alloy; base?: string; best: number }
export const smith = (s: Save): SmithSave => s.x.smith ||= { m: { phys: 0, fire: 0, cold: 0, light: 0, void: 0 }, work: null, marks: 0, made: 0, want: [], alloy: { phys: 5, fire: 5 }, best: 0 };
export const heatName = (h: number) => h >= 85 ? 'White hot' : h >= 65 ? 'Yellow' : h >= 45 ? 'Orange' : h >= 25 ? 'Dull red' : 'Black';
export const heatCol = (h: number) => h >= 85 ? '#fff4d0' : h >= 65 ? '#ffd24a' : h >= 45 ? '#ff8a2a' : h >= 25 ? '#c83a1a' : '#5a4a50';
/** how good a quench is, from 0.4 to 1.15 */
export const quenchAt = (w: Work) => { const d = Math.abs(w.heat - targetHeat(w.a)), t = temperOf(w.a); if (!t) return 0; const near = d <= 5 ? 1.15 : clamp(1.05 - (d - 5) * .014, .4, 1.05); return +(near * (.55 + .45 * t.pure) * (1 - Math.min(LIMIT, w.strain) * .025)).toFixed(3); };
