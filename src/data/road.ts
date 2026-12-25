/** The Long Road: what the wagon can carry, and what it costs to carry it */
import type { Save } from '../game/state.ts';
export const ROAD_TIER = 10, OILS = 3, FALLS = 3; export const OIL = { id: 'oil', name: 'Lantern Oil', col: '#ffb45a', icon: 'drop' }; export const oils = (s: Save) => s.cur.oil || 0;
export interface Cargo { id: string; name: string; icon: string; col: string; pays: string; burden: string; mod: Record<string, number> }
export const CARGO: Record<string, Cargo> = {}; const C = (id: string, name: string, icon: string, col: string, pays: string, burden: string, mod: Record<string, number>) => { CARGO[id] = { id, name, icon, col, pays, burden, mod }; };
C('herbs', 'Apothecary Chests', 'essence', '#8dff6a', 'Reagents for the Still', 'You recover Life and Ward 25% slower', { noregen: 25 });
C('relics', 'Reliquaries', 'w_myth', '#ff9a4a', 'Uniques, now and then Fabled', 'You take 15% more Damage', { hurt: 15 });
C('wax', 'Votive Wax', 'candle', '#ffcf7a', 'Vigil Candles and Omens', 'Stars fall around you', { hazard: .9 });
C('stones', 'Graven Stones', 'rune', '#ff8a5a', 'Runes', 'The wagon is a fifth slower', { heavy: 20 });
C('tools', 'Forge Crates', 'anvil', '#8ab4ff', 'Crafting Motes, now and then a Wonder', 'Enemies have 25% more Life', { hp: 25 });
C('songs', 'Caged Echoes', 'echo', '#ff5ad0', 'Items with Legendary Echoes', 'Enemies move and act 15% faster', { speed: 15 });
C('spools', 'Spools and Maps', 'skein', '#6affe0', 'Threads and Rifts', 'Ambushes are a third larger', { crowd: 33 });
C('scars', 'Something Bandaged', 'blood', '#ff5a7a', 'Scars', 'Enemies deal 25% more Damage', { dmg: 25 });
/** what the road remembers */ export interface RoadMemory { best: number; runs: number; want: string[]; never: string[]; auto: boolean; ask: boolean }
export const road = (s: Save): RoadMemory => s.x.road ??= { best: 0, runs: 0, want: [], never: [], auto: false, ask: false };
export const legHp = (n: number) => .62 * Math.pow(1.36, n - 1), legDmg = (n: number) => .85 * Math.pow(1.07, n - 1), legWorth = (n: number) => 9 * Math.pow(1.32, n - 1);
/** how fast the dark walks, in metres a second */ export const duskPace = (n: number, t: number) => 1.15 + .2 * n + .007 * t;
