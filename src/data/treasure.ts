/** Treasures: the finds worth stopping for. Fabled and Mythic Uniques, and Wonders (crafting materials that break a rule of the Forge).
 *  None of them can drop before its level. From there they grow more common with the Tier, the Peril and the loot bonuses of a Rift, but every bonus counts for less than the one before, so rare stays rare */
import { UNIQUES, type Unique } from './uniques.ts';
export const GRADE = ['Unique', 'Fabled', 'Mythic'] as const; export const GRADE_COL = ['#ff8a3a', '#ff4d6d', '#7dfff0'];
export const FABLED_LVL = 45, MYTHIC_LVL = 75;
export interface Wonder { id: string; name: string; col: string; icon: string; lvl: number; /** share of all Wonders found */ w: number; /** 1 rare, 2 the rarest: how loudly it announces itself */ grand: 1 | 2; /** Rift Tier it needs */ tier?: number; desc: string }
export const WONDERS: Record<string, Wonder> = {}; const W = (id: string, name: string, lvl: number, w: number, grand: 1 | 2, col: string, icon: string, desc: string, tier = 0) => { WONDERS[id] = { id, name, lvl, w, grand, col, icon, desc, tier }; };
W('w_truth', 'Absolute Truth', 50, 30, 1, '#ffffff', 'w_truth', 'Rerolls every number on an item, and none of them can get worse. Works on Uniques and Echoes too.');
W('w_salt', 'Unbinding Salt', 56, 24, 1, '#9dffd8', 'w_salt', 'Lifts the corruption from a Rare item, so it can be crafted again. The power corruption gave it is lost, but its affixes stay as they are.');
W('w_seed', 'Fable Seed', 62, 16, 1, '#ff7a94', 'w_seed', 'Turns a Unique into a different one for the same slot. Now and then it comes back a grade higher.');
W('w_fate', 'Thread of Fate', 66, 18, 1, '#ffd15a', 'w_fate', 'Gives a Unique one more Potential, up to four affixes and Potential together.');
W('w_ascend', 'Ascendant Mote', 74, 12, 1, '#ffb0ff', 'w_ascend', 'Raises the highest affix of tier 8 or 9 by one tier, past what the Forge can reach.');
W('w_black', 'Night Ichor', 78, 10, 1, '#a07aff', 'w_black', 'Corrupts a corrupted item once more. It may gain a second power, or be destroyed.');
W('w_seventh', 'Seventh Thread', 78, 6, 2, '#6affe0', 'w_seventh', 'Weaves one affix more onto a full Rare item than it has room for. Once per item.', 6);
W('w_voice', 'Second Voice', 82, 3.5, 2, '#ff5ad0', 'w_voice', 'Gives a Rare item with an Echo a second Echo of your choice from the Codex.', 10);
W('w_heart', 'Loomheart', 86, 2, 2, '#ffe9a8', 'w_heart', 'Makes an exact copy of an item. The copy can never be changed. Mythics cannot be copied.', 14);
/** Bosses met at Peril 3 or more leave these. Enough of them call a Mythic, so bad luck has an end */
export const MYTH = { id: 'myth', name: 'Splinter of Myth', col: '#7dfff0', icon: 'w_myth', desc: '10 of these call a random Mythic, 16 one for a slot of your choice.' }; export const MYTH_NEED = 10, MYTH_SLOT = 16;
/** worth of a kill, by rarity of the Enemy */ export const WORTH = [.01, .04, 1, 10];
export const PERIL_MAX = 10; export const perilHp = (p: number) => Math.pow(1.2, p), perilDmg = (p: number) => Math.pow(1.065, p);
/** highest Peril open to a hero */ export const perilCap = (best: number) => Math.min(PERIL_MAX, Math.floor(best / 2));
export const perilLoot = (p: number) => ({ q: 6 * p, r: 12 * p, p: 2 * p });
export const PERIL_RULES: [number, string][] = [[3, 'Rare Enemies carry one more modifier, and Bosses can leave Splinters of Myth'], [5, 'Every Boss has a twin'], [7, 'One death fewer before the Rift closes'], [9, 'Mythics are half as common again'], [10, 'A single death closes the Rift']];
/** how much better each level of Peril makes the odds, before they are folded together */ export const PERIL_PAY = .25;
/** the share by which Peril alone raises the odds */ export const perilOdds = (p: number) => Math.pow(1 + PERIL_PAY * p, .55) - 1;
const ramp = (L: number, min: number) => L < min ? 0 : Math.min(1, .3 + (L - min) / 28);
export interface Hunt { lvl: number; tier: number; peril: number; quant: number; rar: number }
/** deeper Rifts are slower to clear, so each Tier pays for itself and a little more. 1 at Tier 10 */ export const tierPay = (t: number) => t <= 10 ? Math.max(.3, (1 + .4 * t) / 5) : Math.pow((1 + .4 * t) / 5, .7);
/** Peril, quantity and rarity, folded together */
export const richness = (o: Hunt) => (1 + PERIL_PAY * o.peril) * Math.sqrt(Math.max(.25, o.quant * o.rar));
export const RATE = { fabled: .0021, mythic: .00032, wonder: .0023 };
export const chances = (o: Hunt) => { const k = Math.pow(richness(o), .55) * tierPay(o.tier); return { fabled: RATE.fabled * k * ramp(o.lvl, FABLED_LVL), mythic: o.tier ? RATE.mythic * k * ramp(o.lvl, MYTHIC_LVL) * (o.peril >= 9 ? 1.5 : 1) : 0, wonder: RATE.wonder * k * ramp(o.lvl, 50) }; };
export const openWonders = (o: { lvl: number; tier: number }) => Object.values(WONDERS).filter(w => w.lvl <= o.lvl && (w.tier || 0) <= o.tier);
/** the share of Wonders this one takes. Measured against all of them, open or not, so opening a new one never thins the others */
export const wonderShare = (w: Wonder) => w.w / 100;
export const openUniques = (g: number, o: { lvl: number; tier: number; peril: number }): Unique[] => Object.values(UNIQUES).filter(u => u.g === g && u.lvl <= o.lvl && (u.tier || 0) <= o.tier && (u.peril || 0) <= o.peril && (!u.boss || u.boss === 'loom'));
/** chance that a Convergence leaves its Mythic, by its Strength counted from 0 */ export const pinMyth = (d: number) => Math.min(.1, .04 + .005 * d);
/** chance that a Rift Boss leaves a Splinter */ export const splinter = (tier: number, peril: number) => peril < 3 || tier < 3 ? 0 : Math.min(.4, .006 * peril * (1 + tier * .04));
// ---- odds of ordinary Uniques and of what only one foe carries. The Guide reads the same numbers the drops are rolled with
/** a dropped item is a Unique, before rarity */ export const UNIQ = .0055; /** the lowest level at which one can drop */ export const UNIQ_LVL = 8;
/** a Boss beaten before leaves a Unique, and how often that is one only it carries */ export const BOSS_UNIQ = .12, BOSS_OWN = .6;
/** a Convergence, by its Strength counted from 0. The first victory at each Strength is certain */ export const pinOwn = (d: number, first: boolean) => first ? 1 : .5 + Math.min(.4, d * .04);
/** the Unlit, by Phase */ export const unlitOwn = (p: number, first: boolean) => first ? 1 : .45 + Math.min(.35, p * .03); export const UNSUN_PHASE = 4;
/** the Queen Under the Keel, by Depth */ export const queenOwn = (d: number, first: boolean) => first ? 1 : .45 + Math.min(.4, d * .035); export const HEART_DEPTH = 3;
/** the Hand That Draws */ export const handOwn = (first: boolean) => first ? 1 : .6;
/** what a stronger Convergence adds to the Uniques only it carries: the chance that each number is rolled twice and the better one kept, and that of one more Potential */ export const pinLuck = (d: number) => Math.min(1, .07 * d), pinPot = (d: number, first: boolean) => first ? 1 : Math.min(.6, .04 * d);
/** Omens that come back from the first victory at a Strength, and every how many Strengths it leaves a Splinter of Myth */ export const PIN_BACK = 2, PIN_SPLINT = 5;
