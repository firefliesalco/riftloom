/** Frayed Threads. The Unpicker pulls a Thread half apart, and it is never quite the same again: it does what it always did, and one thing more, at a price.
 *  Only a few can be worn frayed at once, so which skill gets them is the question */
import { M } from '../core/stats.ts'; import { SUPPORTS } from './supports.ts'; import type { Save } from '../game/state.ts';
export interface Fray { id: string; name: string; mods: string; desc: string; /** the Thread, or the skill it is on, must have one of these */ need?: string[] }
export const FRAYS: Record<string, Fray> = {}; const F = (id: string, name: string, need: string, mods: string, desc: string) => { M(mods); FRAYS[id] = { id, name, mods, desc, need: need ? need.split(' ') : undefined }; };
F('heavy', 'Knotted', '', 'more damage 26; inc speed -20', 'Slower, and it lands like a door.');
F('quick', 'Loose', '', 'inc speed 26; more damage -11', 'It hardly holds together, and hurries because of it.');
F('double', 'Doubled', 'spell attack', 'flat echo 1; more damage -34', 'It happens, and then it happens again.');
F('barbed', 'Barbed', 'projectile', 'flat fork 1; flat pierce 1; more damage -10', 'Something always comes off it.');
F('split', 'Splitting', 'projectile', 'flat split 3; more damage -12', 'It ends in several places.');
F('spread', 'Unravelled', 'area', 'inc aoe 48; more damage -10', 'It covers more ground and minds it less.');
F('tight', 'Drawn Tight', 'area', 'inc aoe -34; more damage 28', 'All of it in one place.');
F('blood', 'Red', '', 'flat blood 1; more damage 17', 'It is fed on something other than mana.');
F('reckless', 'Bare-ended', '', 'more damage 27; more taken 7', 'There is nothing left between you and it.');
F('patient', 'Slow-burning', 'dot duration', 'inc duration 50; more damage 9 dot; inc speed -10', 'It takes its time now.');
F('keen', 'Glass-fibred', '', 'flat twicecrit 16; inc crit 40; more damage -9', 'Most strikes are nothing. A few are not.');
F('first', 'Unspent', '', 'more damage 46 ?vfull; more damage -8', 'It gives everything to whoever is still whole.');
F('last', 'Carrion', '', 'more damage 42 ?vlow; more damage -7', 'It can tell when something is nearly over.');
F('lone', 'Single', '', 'more damage 40 ?valone; more damage -6', 'It wants one enemy, and nobody watching.');
F('crowd', 'Matted', '', 'more damage 6 ?vcrowd; more damage -8', 'The more of them there are, the more it catches on.');
F('hexed', 'Whispering', '', 'flat hexhit 18; more damage 22 ?vhexed; more damage -10', 'Somebody else is talking through it.');
F('open', 'Fretted', '', 'flat expose 16; more damage -5', 'It wears through whatever it touches.');
F('burst', 'Sparking', 'spell attack', 'flat burst 18; more damage -9', 'Every so often it goes off.');
F('thirsty', 'Thirsting', '', 'flat leech .8; more damage -6', 'It drinks, and it is polite enough to share.');
F('brood', 'Teeming', 'minion', 'flat minions 1; inc minionlife -20; more damage 5', 'There is one more in there than there should be.');
export const FRAY_MAX = 3, FRAY_LVL = 28;
export interface FrayState { on: string | null; has: string[] }
export const frays = (s: Save): Record<string, FrayState> => s.x.fray ||= {};
/** the frayed way this Thread is tied now, if it is */
export const frayOf = (s: Save, sup: string): Fray | null => { const f = (s.x.fray as Record<string, FrayState> | undefined)?.[sup]; return f?.on ? FRAYS[f.on] || null : null; };
export const frayedOn = (s: Save) => Object.values(frays(s)).filter(f => f.on).length;
/** ties a Thread one of its frayed ways, or plainly again. False if three are frayed already */
export function setFray(s: Save, sup: string, id: string | null): boolean { const f = frays(s)[sup]; if (!f || id && !f.has.includes(id)) return false; if (id && !f.on && frayedOn(s) >= FRAY_MAX) return false; f.on = id; return true; }
/** ways this Thread could still be frayed */
export const frayWays = (s: Save, sup: string): Fray[] => { const d = SUPPORTS[sup], had = s.x.fray?.[sup]?.has || []; return d ? Object.values(FRAYS).filter(f => !had.includes(f.id) && (!f.need || !d.need || f.need.some(t => d.need!.includes(t)))) : []; };
/** a new way for one of the Threads the hero owns, more likely one that is in use. It is put to use at once if there is room and it is tied somewhere */
export function gainFray(s: Save, r: { next(): number; pick<T>(a: readonly T[]): T; weighted<T>(a: readonly T[], w: (t: T) => number): T }, only?: string): { sup: string; fray: Fray } | null {
  const used = new Set(s.slots.flatMap(q => q.skill ? q.sup : [])); const L = Object.keys(s.sup).filter(k => (!only || k === only) && frayWays(s, k).length); if (!L.length) return null; const sup = r.weighted(L, k => used.has(k) ? 7 : 1), fray = r.pick(frayWays(s, sup)); (frays(s)[sup] ||= { on: null, has: [] }).has.push(fray.id); return { sup, fray };
}
