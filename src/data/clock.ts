/** The Stopped Clock. A Movement is a train of Wheels. One Cause pushes the first Wheel by a tooth. A Wheel that has gone all the way round does its work and pushes the next */
import type { Save } from '../game/state.ts'; import { R, uid } from '../core/rng.ts';
export const CLOCK_LVL = 22, CLOCK_COL = '#f0c878', SLOT_AT = [22, 22, 35, 55, 75], WHEEL_MAX = 40, TEETH: [number, number] = [3, 20], /** teeth the next Wheel is pushed by a full turn */ MESH = 2;
export type EffKind = 'dmg' | 'use' | 'time' | 'pct' | 'idle';
export interface Eff { id: string; name: string; icon: string; col: string; kind: EffKind; /** worth of one unit of power */ k: number; max?: number; /** # is the value, @ a second one */ txt: string }
export const EFFS: Record<string, Eff> = {}; const E = (id: string, name: string, icon: string, col: string, kind: EffKind, k: number, txt: string, max?: number) => { EFFS[id] = { id, name, icon, col, kind, k, txt, max }; };
E('hammer', 'Hammer', 'hammer', '#d8c0a0', 'dmg', 15, 'A hammer falls on the strongest Enemy near for #% Damage');
E('chime', 'Chime', 'bell', '#ffe08a', 'dmg', 8, 'A chime rings out for #% Damage within 6 metres');
E('spring', 'Mainspring', 'burst', '#ff9a6a', 'dmg', 2.8, 'The spring lets go: 10 blades fly out for #% Damage each');
E('weights', 'Weights', 'anchor', '#a8b0c8', 'dmg', 6, 'Five weights drop among Enemies for #% Damage each');
E('spark', 'Escapement', 'chain', '#c8b0ff', 'dmg', 7, 'Lightning leaps through 6 Enemies for #% Damage');
E('repeat', 'Repeater', 'mirage', '#8ad0ff', 'dmg', 9, 'Your main skill is used once more, for #% of its Damage', 260);
E('robot', 'Automaton', 'golem', '#c8a068', 'dmg', 5, 'A brass giant works for you for 8 seconds, striking for #% Damage');
E('balance', 'Balance', 'haste', '#8affd0', 'time', .38, '18% increased Attack and Cast Speed for # seconds', 14);
E('drive', 'Overdrive', 'fire', '#ff7a5a', 'time', .34, 'You deal 24% more Damage for # seconds', 14);
E('key', 'Winding Key', 'clock', '#f0c878', 'time', .16, 'Takes # seconds off all of your Cooldowns', 12);
E('water', 'Water Clock', 'tide', '#6ad0ff', 'pct', .75, 'Restores #% of your Life, Mana and Ward', 60);
E('stop', 'Stopwork', 'freeze', '#c8f0ff', 'time', .11, 'Enemies within 7 metres stand still for # seconds, Rare Enemies and Bosses for less', 3);
E('casing', 'Casing', 'shield', '#b0b8c8', 'time', .3, 'You take 25% less Damage for # seconds', 12);
E('idler', 'Idler', 'gear', '#8a8078', 'idle', 0, 'Does nothing by itself. The Wheel after it has 45% more power');
export interface Cause { id: string; name: string; icon: string; txt: string; /** power against how often it comes */ k: number; /** teeth a second, in an ordinary fight */ rate: number }
export const CAUSES: Record<string, Cause> = {}; const C = (id: string, name: string, icon: string, txt: string, k: number, rate: number) => { CAUSES[id] = { id, name, icon, txt, k, rate }; };
C('use', 'The Hand', 'fist', 'Every skill you use pushes a tooth', 1, 1.5); C('second', 'The Pendulum', 'clock', 'Every second of a fight pushes a tooth', 1.45, 1); C('kill', 'The Reaper', 'skull', 'Every kill pushes a tooth, a Rare Enemy or a Boss five', .75, 2); C('crit', 'The Needle', 'crit', 'Critical Strikes push a tooth, up to four a second', .45, 3.2);
C('hurt', 'The Bruise', 'grit', 'Every Hit that reaches you pushes two teeth', 1.15, 1.2); C('shun', 'The Slip', 'swift', 'Every Hit you evade or Block pushes two teeth', 1.15, 1.2); C('walk', 'The Stride', 'running', 'Every 2 metres you move push a tooth', .85, 1.6); C('ail', 'The Rust', 'venom', 'Every second, each Enemy near you with an Ailment pushes a tooth, up to four', .62, 2.4);
C('mob', 'The Workshop', 'legion', 'Hits by your Minions and Totems push a tooth, up to four a second', .45, 3.2); C('cold', 'The Long Wait', 'still', 'A skill with a Cooldown pushes a tooth for each second of that Cooldown when you use it', 1, 1.5);
export const MATS = [{ name: 'Brass', col: '#d8a848', k: 1 }, { name: 'Silver', col: '#d8e4f0', k: 1.45 }, { name: 'Gold', col: '#ffd84a', k: 2 }], RAISE = [12, 36];
export const JEWELS: Record<string, { name: string; col: string; txt: string }> = { ruby: { name: 'Ruby', col: '#ff4a5a', txt: '25% more power' }, sapphire: { name: 'Sapphire', col: '#4a8aff', txt: 'Goes round 2 teeth sooner' }, emerald: { name: 'Emerald', col: '#4ae08a', txt: '22% chance to do its work twice' }, diamond: { name: 'Diamond', col: '#e8f4ff', txt: 'Pushes the next Wheel one tooth further' }, opal: { name: 'Black Opal', col: '#c86aff', txt: 'Makes the Wheel before it do its work again' } };
export interface Wheel { id: string; e: string; n: number; m: 0 | 1 | 2; j?: string; /** effects on offer when it is cut anew */ o?: string[] }
export interface ClockSave { l: Wheel[]; /** from the Cause outwards */ on: string[]; cause: string; fil: number; seen: number; /** how many hours the hero will fight, and with how many seconds to spare they go on */ hours: number; spare: number; beat: number }
export const clock = (s: Save): ClockSave => s.x.clock ||= { l: [], on: [], cause: 'use', fil: 0, seen: 0, hours: 4, spare: 3, beat: 0 };
export const COST = { file: 2, cut: 8, jewel: 14 }, MELT = [2, 7, 20];
export const trainMax = (s: Save, n: Record<string, number> = {}) => SLOT_AT.filter(l => s.level >= l).length + Math.round(n.u_train || 0);
export const train = (s: Save, n: Record<string, number> = {}): Wheel[] => { const k = s.x.clock as ClockSave | undefined; if (!k?.on.length) return []; const o: Wheel[] = []; for (const id of k.on) { const w = k.l.find(q => q.id === id); if (w) o.push(w); } return o.slice(0, trainMax(s, n)); };
const gcd = (a: number, b: number): number => b ? gcd(b, a % b) : a;
/** how two neighbours mesh. Without a common divisor every tooth meets every other and nothing wears. If one goes evenly into the other they help each other along */
export const fit = (a: Wheel, b: Wheel): 'hunt' | 'step' | null => a.n > 2 && b.n > a.n && b.n % a.n === 0 ? 'step' : gcd(a.n, b.n) === 1 ? 'hunt' : null;
/** teeth for one turn */ export const turnOf = (L: Wheel[], i: number) => { let n = L[i].n - (L[i].j === 'sapphire' ? 2 : 0); if (i && fit(L[i - 1], L[i]) === 'step') n *= .7; return Math.max(2, Math.ceil(n)); };
export const pushOf = (w: Wheel) => MESH + (w.j === 'diamond' ? 1 : 0);
/** pushes by the Cause for one turn of Wheel i */ export const stepsOf = (L: Wheel[], i: number) => { let t = turnOf(L, 0); for (let k = 1; k <= i; k++) t *= Math.max(.34, turnOf(L, k) / pushOf(L[k - 1])); return t; };
export const powerOf = (L: Wheel[], i: number, cause: string) => { const w = L[i], p = i ? L[i - 1] : null; return Math.pow(stepsOf(L, i), .85) * (CAUSES[cause]?.k || 1) * MATS[w.m].k * (w.j === 'ruby' ? 1.25 : 1) * (p && fit(p, w) === 'hunt' ? 1.2 : 1) * (p?.e === 'idler' ? 1.45 : 1); };
export const worth = (L: Wheel[], i: number, cause: string) => { const e = EFFS[L[i].e], v = e.k * powerOf(L, i, cause); return Math.min(e.max ?? 1e9, v); };
export const effText = (e: Eff, v: number) => e.txt.replace('#', v < 10 ? String(+v.toFixed(1)) : String(Math.round(v)));
export function newWheel(lift = 0): Wheel { const m = R.chance(.035 + lift * .03) ? 2 : R.chance(.2 + lift * .12) ? 1 : 0; const j = R.chance(.16 + lift * .1) ? R.pick(['ruby', 'sapphire', 'emerald', 'diamond']) : undefined; return { id: uid(), e: R.pick(Object.keys(EFFS)), n: R.int(4, 14), m, ...(j ? { j } : {}) }; }
export const hourWheel = (): Wheel => ({ id: uid(), e: R.pick(Object.keys(EFFS).filter(e => e !== 'idler')), n: 13, m: 2, j: 'opal' });
export function takeWheel(s: Save, w: Wheel): 'fitted' | 'kept' | 'melted' { const k = clock(s); k.seen++; if (k.l.length >= WHEEL_MAX) { k.fil += MELT[w.m]; return 'melted'; } k.l.push(w); if (k.on.length < Math.min(2, trainMax(s))) { k.on.push(w.id); return 'fitted'; } return 'kept'; }
export function melt(s: Save, id: string): boolean { const k = clock(s), w = k.l.find(q => q.id === id); if (!w || k.on.includes(id)) return false; k.l = k.l.filter(q => q !== w); k.fil += MELT[w.m]; return true; }
export function file(s: Save, w: Wheel, d: 1 | -1): boolean { const k = clock(s), n = w.n + d; if (k.fil < COST.file || n < TEETH[0] || n > TEETH[1]) return false; k.fil -= COST.file; w.n = n; return true; }
export function recast(s: Save, w: Wheel): boolean { const k = clock(s), c = RAISE[w.m]; if (c === undefined || k.fil < c) return false; k.fil -= c; w.m++; return true; }
export function setJewel(s: Save, w: Wheel, j: string): boolean { const k = clock(s); if (j === 'opal' || w.j === 'opal' || !JEWELS[j] || w.j === j || k.fil < COST.jewel) return false; k.fil -= COST.jewel; w.j = j; return true; }
export const offers = (w: Wheel): string[] => w.o ||= R.shuffle(Object.keys(EFFS).filter(e => e !== w.e)).slice(0, 3);
export function cut(s: Save, w: Wheel, e: string): boolean { const k = clock(s); if (!offers(w).includes(e) || k.fil < COST.cut) return false; k.fil -= COST.cut; w.e = e; delete w.o; return true; }
export function mendClock(s: Save): number { const k = s.x.clock as any; if (!k) return 0; let n = 0; const L = Array.isArray(k.l) ? k.l : []; k.l = L.filter((w: any) => { const ok = w && typeof w.id === 'string' && EFFS[w.e] && Number.isFinite(w.n); if (!ok) { n++; return false; } w.n = Math.max(TEETH[0], Math.min(TEETH[1], Math.round(w.n))); w.m = w.m === 1 || w.m === 2 ? w.m : 0; if (w.j && !JEWELS[w.j]) delete w.j; if (w.o && !(Array.isArray(w.o) && w.o.every((e: any) => EFFS[e]))) delete w.o; return true; }); k.on = [...new Set(Array.isArray(k.on) ? k.on : [])].filter(id => k.l.some((w: any) => w.id === id)); if (!CAUSES[k.cause]) { k.cause = 'use'; n++; } for (const [q, d] of [['fil', 0], ['seen', 0], ['hours', 4], ['spare', 3], ['beat', 0]] as const) if (!Number.isFinite(k[q]) || k[q] < 0) { k[q] = d; n++; } return n; }
