/** The Drowned Sea. A Voyage is eight legs long and the ship has one Hull. After every leg you may turn for home with all you have, or sail on */
import { BOSSES } from './world.ts'; import type { Save } from '../game/state.ts';
export const CHART = { id: 'seachart', name: 'Torn Sea Chart', col: '#5ad8e0', icon: 'ship' }, CHARTS = 3, SEA_TIER = 8, LEGS = 8, LEG_TIME = 70, QUEEN = 'keelqueen';
export interface Course { id: string; name: string; icon: string; col: string; foe: string; hold: string; /** Hull it gives back */ mend?: number }
export const COURSES: Record<string, Course> = {}; const C = (id: string, name: string, icon: string, col: string, foe: string, hold: string, mend?: number) => { COURSES[id] = { id, name, icon, col, foe, hold, mend }; };
C('board', 'Boarding Party', 'swords', '#8ad0c0', 'A drowned crew comes over the rail, with a mate to lead it', 'Salt and Coral Spores');
C('arms', 'The Long Arms', 'arms', '#b07ae0', 'Five arms reach over the side. They do not walk, and they do not let go', 'Uniques');
C('siren', 'Siren Rock', 'cry', '#ff9ac8', 'Three voices, and everyone who listened to them', 'Legendary Echoes and Runes');
C('squall', 'Squall', 'storm', '#ffe08a', 'Half a minute of lightning, and what it washes aboard', 'Crafting Motes');
C('privateer', 'Privateer', 'skull', '#ff8a6a', 'A Boss from the Rifts who took to the sea', 'Omens and Rare gear');
C('calm', 'Dead Calm', 'anchor', '#a8c8e0', 'Nothing at all. The carpenter gets some work done', 'Very little, but the Hull is mended by 30', 30);
export interface SeaSave { /** how many times the Queen of each depth has been beaten: the next depth opens with the first */ best: number; at: number; runs: number; far: number; /** turns for home below this Hull */ home: number; /** and never sails further than this */ legs: number; auto?: boolean; ask?: boolean; want: string[] }
export const sea = (s: Save): SeaSave => s.x.sea ||= { best: 0, at: 1, runs: 0, far: 0, home: 35, legs: LEGS, want: [] }; export const charts = (s: Save) => s.cur.seachart || 0;
/** each Depth is three Tiers deeper */ export const seaTier = (d: number) => Math.min(100, 7 + d * 3); export const seaPay = (d: number, leg: number) => (1 + (d - 1) * .16) * (1 + (leg - 1) * .22); export const legHp = (n: number) => Math.pow(1.12, n - 1), legDmg = (n: number) => 1 + (n - 1) * .045;
BOSSES.keelqueen = { id: 'keelqueen', name: 'The Queen Under the Keel', title: 'Whose Sea It Is', shape: 'robed', el: 'cold', col: '#1c5a6a', col2: '#0c2430', glow: '#7affea', size: 3.3, hp: 215, dmg: 2.6, speed: 3.1, atks: ['maelstrom', 'reach', 'broadside', 'ringwave', 'reach', 'maelstrom', 'broadside', 'spiral'], adds: 'deckhand', omen: true } as any;
