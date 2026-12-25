/** The Long Eclipse: a Unique can be eclipsed. One of its lines is swallowed, and a dark line takes the place.
 *  A Dark is a line no other thing in the game grants (laws d_* in sim/eclipse.ts), or a strong plain one with a price */
import { M, type Mod } from '../core/stats.ts'; import { Rng } from '../core/rng.ts'; import type { Item } from '../game/state.ts'; import { UNIQUES } from './uniques.ts'; import { BASES } from './items.ts';
export const ECL_LVL = 10;
export interface Dark { id: string; name: string; /** equipment slots, or any */ slots: string; mods: string; tag: string }
export const DARKS: Record<string, Dark> = {}; const K = (id: string, name: string, slots: string, tag: string, mods: string) => { DARKS[id] = { id, name, slots, tag, mods }; };
K('corona', 'Corona', 'body amulet belt', 'area', 'flat d_corona 45~75');
K('firstdark', 'First Dark', 'weapon gloves ring', 'any', 'flat d_noon 22~36');
K('lonely', 'Lonely Star', 'weapon amulet ring', 'any', 'flat d_lone 20~34');
K('gathering', 'The Gathering', 'weapon helm gloves', 'area', 'flat d_throng 3~5');
K('fourth', 'Every Fourth Hour', 'weapon offhand amulet', 'any', 'flat d_fourth 60~100');
K('blackstar', 'Black Star', 'helm offhand weapon', 'any', 'flat d_star 260~420');
K('trophy', 'What It Has Seen', 'ring belt helm', 'any', 'flat d_trophy 5~9');
K('ripening', 'Long Shadow', 'offhand helm ring amulet', 'hex', 'flat d_ripe 60~110; inc hexeff 15~30');
K('fallingdark', 'Falling Dark', 'gloves offhand weapon', 'hex', 'flat d_hexfall 110~190');
K('borrowed', 'Borrowed Light', 'body belt boots', 'def', 'flat d_defer 28~42');
K('veil', 'Veil', 'boots body offhand helm', 'def', 'flat d_veil 55~75');
K('drift', 'Penumbra', 'boots ring gloves', 'dot', 'flat d_drift 22~38');
K('sip', 'Dregs of the Sun', 'belt ring boots', 'def', 'flat d_sip 3~5');
K('smother', 'Smothered', 'body helm gloves', 'any', 'more damage 24~36; inc speed -8');
K('pact', 'Black Pact', 'amulet ring belt', 'hex', 'flat hexmax 1; inc hexeff 20~35');
K('host', 'Shadow of a Host', 'helm body offhand', 'minion', 'flat minions 2; inc damage 40~65 minion');
K('blind', 'Blind Shot', 'weapon offhand gloves', 'projectile', 'flat proj 2; more damage -10~-6');
export const fitsDark = (d: Dark, slot: string) => d.slots.split(' ').includes(slot);
export interface Ecl { /** which of its lines is swallowed */ n: number; d: string; r: number }
export const darkMods = (e: Ecl): Mod[] => { const D = DARKS[e.d]; return D ? M(D.mods).map(m => { if (m.v2 === undefined) return m; const { v2, ...q } = m, x = m.v + (v2 - m.v) * e.r; return { ...q, v: Math.round(x) }; }) : []; };
/** what a Unique says once it is eclipsed */
export const eclipsed = (ms: Mod[], e?: Ecl): Mod[] => e ? [...ms.filter((_, i) => i !== e.n), ...darkMods(e)] : ms;
/** what a Unique asks in return: rules that forbid something, and anything that takes away */
const PRICE = new Set(['nocrit', 'noailment', 'physonly', 'chaosinoc', 'resolute', 'evatoarmour']), UP = new Set(['taken', 'cost', 'reserve']); const price = (m: Mod) => PRICE.has(m.s) || (UP.has(m.s) ? m.v > 0 : m.v < 0);
/** lines that may be swallowed: never one that a grade of its own rests on, and never the price of the others */
export const canSwallow = (i: Item): number[] => i.uniq && UNIQUES[i.uniq] ? M(UNIQUES[i.uniq].mods).map((m, k) => m.s.startsWith('m_') || m.s === 'level' || price(m) ? -1 : k).filter(k => k >= 0) : [];
export const eclCost = (i: Item) => (2 + (UNIQUES[i.uniq!]?.g || 0) * 3) * (1 + (i.ecln || 0));
/** the three Darks the sky offers this item now. The same ones until it is paid for: looking twice changes nothing */
export function offer(i: Item): { d: string; r: number }[] { let h = 7; for (const c of i.id + ':' + (i.ecln || 0)) h = (h * 31 + c.charCodeAt(0)) >>> 0; const r = new Rng(h || 1), slot = BASES[i.base].slot, L = Object.values(DARKS).filter(d => fitsDark(d, slot) && d.id !== i.ecl?.d), o: { d: string; r: number }[] = []; while (o.length < 3 && L.length) o.push({ d: L.splice(r.int(0, L.length - 1), 1)[0].id, r: r.next() }); return o; }
