/** Jewels that read the passive tree around them. A Lodestar pays for every passive on the shortest lit path between it and its twin, another Lodestar of the same kind, a Kinstone for
 *  every Kinstone that is set, and what they pay in differs from stone to stone. Where they sit, and how the tree is walked, is the build */
import { M } from '../core/stats.ts';
export interface Star { id: string; name: string; mods: string; /** one share for every so many steps, or stones */ per: number }
const L: [string, string, string, number?][] = [
  ['fire', 'of Cinders', 'inc damage 1.7~2.6 fire'], ['cold', 'of Rime', 'inc damage 1.7~2.6 cold'], ['light', 'of Storms', 'inc damage 1.7~2.6 light'], ['void', 'of the Void', 'inc damage 1.7~2.6 void'], ['phys', 'of Iron', 'inc damage 1.7~2.6 phys'],
  ['proj', 'of Arrows', 'inc damage 1.6~2.4 projectile'], ['area', 'of Wide Ground', 'inc damage 1.6~2.4 area'], ['melee', 'of the Duel', 'inc damage 1.7~2.6 melee'], ['minion', 'of the Host', 'inc damage 1.7~2.6 minion'], ['dot', 'of Slow Ruin', 'inc damage 1.7~2.6 dot'],
  ['crit', 'of the Keen Eye', 'flat critmulti .9~1.4'], ['speed', 'of Haste', 'inc speed .4~.6'], ['life', 'of Blood', 'inc life .4~.6'], ['ward', 'of Glass', 'inc ward 1.1~1.7'], ['aoe', 'of Horizons', 'inc aoe .7~1.1'], ['cdr', 'of Hours', 'inc cdr .45~.7'], ['aura', 'of Song', 'inc auraeff .3~.5'], ['dur', 'of Lasting', 'inc duration .9~1.4'],
  ['nproj', 'of Volleys', 'flat proj 1', 13], ['nchain', 'of Lightning Rods', 'flat chain 1 chaining', 11], ['nmin', 'of Company', 'flat minions 1', 11], ['nlvl', 'of Mastery', 'flat level 1', 14], ['npierce', 'of Needles', 'flat pierce 1 projectile', 7], ['nres', 'of Shelter', 'flat maxres 1', 9]];
const K: [string, string, string, number?][] = [
  ['att', 'of Blades', 'inc damage 7~10 attack'], ['spell', 'of Words', 'inc damage 7~10 spell'], ['minion', 'of the Pack', 'inc damage 7~10 minion'], ['dot', 'of Fever', 'inc damage 7~10 dot'], ['speed', 'of Hurry', 'inc speed 1.5~2.2'], ['crit', 'of Edges', 'flat critmulti 4~6'], ['life', 'of Marrow', 'inc life 1.5~2.2'], ['ward', 'of Mirrors', 'inc ward 5~7'], ['armour', 'of Walls', 'inc armour 6~9'], ['eva', 'of Smoke', 'inc evasion 6~9'], ['pen', 'of Drills', 'flat pen 1~1.6'], ['res', 'of Shade', 'flat res_all 2~3'], ['nmin', 'of Litters', 'flat minions 1', 4], ['nproj', 'of Quivers', 'flat proj 1', 5]];
const mk = (q: typeof L): Star[] => q.map(([id, name, mods, per]) => { M(mods); return { id, name, mods, per: per || 1 }; });
export const STARS: Record<string, Star[]> = { lodestar: mk(L), kinstone: mk(K) };
/** how many of a Unique Jewel can be set at once. What they do has no ceiling; the sockets they take and this do */
export const JEWEL_MAX: Record<string, number> = { lodestar: 2, kinstone: 5 }; export const jewelMax = (id: string) => JEWEL_MAX[id] || 1;
export const starOf = (i: { uniq?: string; var?: string }): Star | null => i.uniq && STARS[i.uniq] ? STARS[i.uniq].find(q => q.id === i.var) || STARS[i.uniq][0] : null;
