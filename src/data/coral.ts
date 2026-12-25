/** The Drowned Fleet. Six Crews went down with their ships and what grew on them grows on your gear now. A Coral takes hold of a Rare item,
 *  grows with what you kill while wearing it, and eats an affix at each new growth. What it gives counts toward its Crew */
import { M, type Mod } from '../core/stats.ts'; import type { Aff, Item, Save } from '../game/state.ts'; type EqSlotMap = Partial<Record<string, Item | null>>;
export const CORAL_LVL = 20, SEA_COL = '#5ad8e0', HOLDS = 3;
export interface Coral { c: string; /** 1 Barnacle, 2 Branch, 3 Reef */ s: 1 | 2 | 3; /** kills since its last growth */ g: number; /** affixes inside it. They come back if it is cut */ eat: Aff[] }
export interface Crew { id: string; name: string; icon: string; col: string; line: string; note: string; /** what one unit of growth gives */ mods: string; two: string; four: [string, number]; six: [string, number] }
export const CREWS: Record<string, Crew> = {}; const C = (id: string, name: string, icon: string, col: string, note: string, line: string, mods: string, two: string, four: [string, number], six: [string, number]) => { M(mods); M(two); CREWS[id] = { id, name, icon, col, note, line, mods, two, four, six }; };
C('widow', 'The Widow\'s Promise', 'harpoon', '#e0708a', 'One big Enemy at a time', '"She said she would wait. They said they would bring something back."', 'inc damage 7; flat critmulti 3', 'inc crit 45', ['cw_harpoon', 120], ['cw_catch', 20]);
C('lamp', 'The Cold Lamp', 'lantern', '#7ad0ff', 'Whole packs, and soaking them', '"It still burns. That is the trouble with it."', 'inc damage 6; inc aoe 2', 'flat pen 7', ['cw_swell', 90], ['cw_lamp', 70]);
C('merry', 'The Merry Drowning', 'bottle', '#ffc06a', 'Draughts, and staying alive', '"Every man aboard was drunk, and every man aboard was right."', 'inc life 2; inc recovery 5; inc damage 4', 'inc life 7; inc recovery 25', ['cw_toast', 320], ['cw_round', 32]);
C('anchor', 'The Patient Anchor', 'anchor', '#a8b0c8', 'Armour, Ward and holding your ground', '"It did what an anchor does."', 'inc armour 9; inc ward 7; inc evasion 7; inc damage 4', 'more taken -6', ['cw_chain', 16], ['cw_drop', 420]);
C('bells', 'The Nine Bells', 'bell', '#ffe08a', 'Quick and frequent skills', '"You can hear them at low tide. Count them. If there are ten, leave."', 'inc cdr 2; inc damage 6', 'inc speed 6', ['cw_bell', 55], ['cw_ninth', 150]);
C('rat', 'The Last Rat', 'rat', '#a8d08a', 'Minions, Totems and a crowd of your own', '"Everybody left the ship. One of them came back for the others."', 'inc damage 6 minion; inc damage 3; inc life 1', 'inc damage 14 minion; inc life 5', ['cw_rat', 24], ['cw_ship', 2]);
/** what a growth gives, in units, and how many of the Crew it stands for */
export const GROW = [0, 1, 2.6, 4.4], COUNT = [0, 1, 1, 2], STAGE = ['', 'Barnacle', 'Branch', 'Reef'], /** kills until it can grow again */ NEED = [0, 500, 1600, 0]; export const SALT = { move: 6, feed: 3, /** kills that much Salt stands for */ fed: 125 }, SETS = [2, 4, 6];
const cache: Record<string, Mod[]> = {}; export const coralMods = (k: Coral): Mod[] => CREWS[k.c] ? cache[k.c + k.s] ||= M(CREWS[k.c].mods).map(m => ({ ...m, v: Math.round(m.v * GROW[k.s] * 10) / 10 })) : [];
export interface CoralSave { salt: number; sp: Record<string, number>; /** how deep the hero dives, and with how much breath left it will not go on */ dive: number; air: number; dives: number; /** lets a Coral eat the lowest affix as soon as it can grow */ auto?: boolean }
export const coral = (s: Save): CoralSave => s.x.coral ||= { salt: 0, sp: {}, dive: 3, air: 30, dives: 0 };
export const holds = (i?: Item | null): i is Item & { coral: Coral } => !!i?.coral && i.rar === 2;
/** how many of each Crew are aboard */
export function crews(eq: EqSlotMap): Record<string, number> { const o: Record<string, number> = {}; let heart = 0; for (const i of Object.values(eq)) { if (holds(i)) o[i.coral.c] = (o[i.coral.c] || 0) + COUNT[i.coral.s]; if (i?.uniq === 'drownedheart') heart = 1; } if (heart) for (const k in o) o[k]++; return o; }
export const growths = (eq: EqSlotMap) => Object.values(eq).reduce((a, i) => a + (holds(i) ? i.coral.s : 0), 0);
/** what the Crews aboard give */
export function crewMods(eq: EqSlotMap): Mod[] { const n = crews(eq), o: Mod[] = []; for (const k in n) { const c = CREWS[k]; if (!c) continue; if (n[k] >= 2) o.push(...M(c.two)); if (n[k] >= 4) o.push(...M(`flat ${c.four[0]} ${c.four[1]}`)); if (n[k] >= 6) o.push(...M(`flat ${c.six[0]} ${c.six[1]}`)); } const g = growths(eq); if (g) o.push(...M(`flat reefs ${g}`)); return o; }
export const ripe = (k: Coral) => k.s < 3 && k.g >= NEED[k.s];
