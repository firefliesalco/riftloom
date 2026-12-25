/** The Penumbra: a descent of three guarded halls with the Unlit at the bottom. Whatever is promised on the way is paid only down there */
import { BOSSES } from './world.ts'; import type { Save } from '../game/state.ts';
export const SEAL = { id: 'dusk', name: 'Dusk Seal', col: '#b48aff', icon: 'corona' }, SEALS = 3, PEN_TIER = 10, HALLS = 3, PEN_COL = '#b48aff', /** falls allowed in one descent */ PEN_FALLS = 3, HALL_TIME = 150;
export interface Prize { id: string; name: string; icon: string; col: string; pays: string; burden: string; mod: Record<string, number> }
export const PRIZES: Record<string, Prize> = {}; const P = (id: string, name: string, icon: string, col: string, pays: string, burden: string, mod: Record<string, number>) => { PRIZES[id] = { id, name, icon, col, pays, burden, mod }; };
P('crown', 'Door of the Crown', 'corona', '#c9a0ff', 'Black Coronas, more with every Phase', 'Enemies deal 18% more Damage', { dmg: 18 });
P('veil', 'Door of the Veil', 'hexblast', '#ff8ac0', 'A Unique that is already eclipsed', 'Enemies have 25% more Life', { hp: 25 });
P('furnace', 'Door of the Furnace', 'kiln', '#ffb060', 'Three pours of Kiln glass', 'Slain Enemies go off a moment later', { mboom: 14 });
P('pack', 'Door of the Pack', 'hart', '#f4f0e4', 'A pale beast of high Vigor', 'Enemies are 18% faster', { speed: 18 });
P('omen', 'Door of the Sign', 'prism', '#ffd86a', 'Two Omens of one kind', 'Enemies have 14% chance to Crit', { crit: 14 });
P('wick', 'Door of the Wick', 'fire', '#ffcf7a', 'Vigil Candles, Lantern Oil and a Scar', 'You regenerate 30% less', { noregen: 30 });
P('hoard', 'Door of the Merchant', 'gem', '#ffe066', 'A Coffer of gear, one of cloth and one of motes', 'Halls hold 35% more Enemies', { crowd: 35 });
P('word', 'Door of the Word', 'rune', '#8ad0ff', 'Runes and Threads', 'Enemies shrug off Ailments 40% faster', { ailres: 40 });
export interface PenSave { /** deepest Phase overcome */ best: number; /** the one chosen to go into */ at: number; runs: number; auto?: boolean; ask?: boolean; want: string[]; never: string[] }
export const penSave = (s: Save): PenSave => s.x.pen ||= { best: 0, at: 1, runs: 0, want: [], never: [] }; export const seals = (s: Save) => s.cur.dusk || 0;
/** each Phase is two Tiers deeper than the last, and starts where the Convergences have been beaten a few times */
export const penTier = (p: number) => Math.min(100, 8 + p * 2); export const prizeN = (p: number) => 1 + (p - 1) * .15;
BOSSES.unlit = { id: 'unlit', name: 'The Unlit', title: 'What the Sun Was Hiding', shape: 'robed', el: 'void', col: '#0c0716', col2: '#1c1030', glow: '#c9a0ff', size: 3.3, hp: 190, dmg: 2.5, speed: 3.4, atks: ['lightsout', 'blacksuns', 'mourn', 'ringwave', 'lightsout', 'gather', 'blacksuns', 'spiral'], adds: 'herald', omen: true } as any;
