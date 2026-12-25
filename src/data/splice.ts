import { M, type El } from '../core/stats.ts';
import { SKILLS } from './skills.ts';
/** ORIGINAL: Splicing. One skill is tied inside another and goes off where the host lands.
 *  Threads on the host that fit the inner skill apply to it as well, and the pair of elements reacts. */
export const SPLICE_LVL = [26, 48, 66];
export const SPLICE_POWER = 58; export const SPLICE_CD = .55;
const INNER = new Set(['proj', 'nova', 'meteor', 'chain', 'slam', 'slash', 'vortex', 'orb', 'wave', 'strike', 'rain', 'rot', 'brand', 'glaive', 'corpse', 'prism', 'storm', 'pillar', 'swarm', 'spray', 'lash', 'snare', 'barrage', 'pin', 'mill', 'coil']);
const HOST_NO = new Set(['aura', 'hex', 'rot', 'vortex', 'tether', 'swarm', 'tide']);
export const canInner = (id: string) => INNER.has(SKILLS[id]?.act);
export const canHost = (id: string) => !!SKILLS[id] && !HOST_NO.has(SKILLS[id].act);
export interface Reaction { name: string; mods: string; desc: string; col: string }
export const REACT: Record<string, Reaction> = {};
const ORD: El[] = ['fire', 'cold', 'light', 'void', 'phys'];
export const rkey = (a: El, b: El) => ORD.indexOf(a) <= ORD.indexOf(b) ? a + '_' + b : b + '_' + a;
const r = (k: string, name: string, col: string, mods: string, desc: string) => { M(mods); REACT[k] = { name, col, mods, desc }; };
r('fire_cold', 'Thermal Shock', '#ffc0a0', 'flat explode 18; flat explodepow 3', 'Heat and cold in the same instant. Things crack.');
r('fire_light', 'Plasma', '#ffb0f0', 'flat zap 20; flat shock 10', 'A flame that has learned to jump.');
r('fire_void', 'Hellrot', '#ff6aa0', 'flat spread 1; flat ignite 25', 'It burns and it spreads.');
r('fire_phys', 'Meteoric', '#ff9a5a', 'flat burst 16', 'Iron, thrown hot.');
r('cold_light', 'Superconductor', '#a0f0ff', 'flat pen 14; flat shock 18', 'At that temperature nothing resists.');
r('cold_void', 'Absolute Zero', '#8090ff', 'flat shatter 35; flat freeze 10', 'The cold between things.');
r('cold_phys', 'Brittle', '#c0e4ff', 'flat shatter 45; inc chilleff 25', 'Frozen first, then hit.');
r('light_void', 'Dark Current', '#c08aff', 'flat souls 1; flat shock 10', 'The arc finds something and brings it back.');
r('light_phys', 'Magnetised', '#fff0b0', 'flat pull 2; flat shock 15', 'Everything leans in.');
r('void_phys', 'Haemorrhage', '#e06080', 'flat bleed 30; flat poison 30', 'A wound with opinions.');
r('fire_fire', 'Conflagration', '#ff7a2a', 'flat prolif 2; flat ignite 25', 'One fire is never enough.');
r('cold_cold', 'Permafrost', '#5fd4ff', 'inc chilleff 40; flat freeze 12', 'Winter, then more winter.');
r('light_light', 'Resonance', '#ffe95c', 'inc shockeff 50; flat shock 20', 'The second bolt already knows the way.');
r('void_void', 'Event', '#b45cff', 'inc ailspeed 25; flat poison 30', 'Nothing, twice.');
r('phys_phys', 'Weight', '#e8d9c5', 'flat griton 15; flat stunhit 36', 'Hit it. Then hit it with something else.');
export const reaction = (a: El, b: El): Reaction => REACT[rkey(a, b)];
export const spliceMax = (lvl: number) => SPLICE_LVL.filter(l => lvl >= l).length;
