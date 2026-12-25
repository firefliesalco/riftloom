import { M, modText, type Mod } from '../core/stats.ts'; import { PNODES, START } from '../data/passives.ts'; import { jewelMax, starOf } from '../data/stars.ts'; import type { Item, Save } from './state.ts';
type T = Pick<Save, 'cls' | 'passives' | 'jewels'>;
/** what one share of this stone is worth */
export const share = (i: Item): Mod[] => { const v = starOf(i), r = i.rolls?.[0] ?? .5; return v ? M(v.mods).map(({ v2, ...m }) => v2 === undefined ? m : { ...m, v: Math.round((m.v + (v2 - m.v) * r) * 100) / 100 }) : []; };
const ids = (s: T, uniq: string) => { const o: number[] = []; for (const k in s.jewels) if (s.jewels[k]?.uniq === uniq && s.passives.includes(+k)) o.push(+k); return o; };
/** other Lodestars of the same kind */ const twins = (s: T, at: number) => ids(s, 'lodestar').filter(q => q !== at && starOf(s.jewels[q])!.id === starOf(s.jewels[at] || {})?.id);
/** would this Unique Jewel be one too many in that socket? */
export const crowded = (s: T, i: Item, at: number) => !!i.uniq && Object.keys(s.jewels).filter(k => +k !== at && s.jewels[+k]?.uniq === i.uniq).length >= jewelMax(i.uniq);
/** hands back Jewels past what may be set. Returns how many */
export function evict(s: Save): number { let n = 0; const c: Record<string, number> = {}; for (const k in s.jewels) { const i = s.jewels[k]; if (!i?.uniq) continue; if ((c[i.uniq] = (c[i.uniq] || 0) + 1) > jewelMax(i.uniq)) { s.inv.push(i); delete s.jewels[k]; n++; } } return n; }
/** lit passives strictly between a Lodestar and its twin, in order; null if none can be reached */
export function starPath(s: T, from: number, to = twins(s, from)): number[] | null { const lit = new Set(s.passives), end = new Set(to.filter(q => q !== from)); if (!end.size) return null; const prev = new Map<number, number>([[from, -1]]), q = [from]; for (let k = 0; k < q.length; k++) for (const b of PNODES[q[k]].adj) if (lit.has(b) && !prev.has(b)) { prev.set(b, q[k]); if (end.has(b)) { const o: number[] = []; for (let x = prev.get(b)!; x !== from; x = prev.get(x)!) o.push(x); return o.reverse(); } q.push(b); } return null; }
/** steps or stones a set stone is paid for */
export function starCount(s: T, at: number): number { const i = s.jewels[at]; return i?.uniq === 'lodestar' ? starPath(s, at)?.length || 0 : i?.uniq === 'kinstone' ? ids(s, 'kinstone').length : 0; }
const times = (i: Item, n: number): Mod[] => { const k = Math.floor(n / starOf(i)!.per); return k ? share(i).map(m => ({ ...m, v: +(m.v * k).toFixed(2) })) : []; };
export function starMods(s: T): Mod[] { const o: Mod[] = []; for (const k in s.jewels) { const i = s.jewels[k]; if (i && starOf(i) && s.passives.includes(+k)) o.push(...times(i, starCount(s, +k))); } return o; }
/** the stone in words: what it pays per share, and what that comes to where it sits */
export function starText(s: T, i: Item): { per: string; now: string } | null {
  const v = starOf(i); if (!v) return null; const lode = i.uniq === 'lodestar', at = Object.keys(s.jewels).find(k => s.jewels[+k]?.id === i.id); const n = at === undefined ? 0 : starCount(s, +at);
  return { per: `${share(i).map(m => modText(m)).join(', ')} for ${v.per > 1 ? `every ${v.per} ${lode ? 'passives' : 'Kinstones'}` : lode ? 'each passive' : 'each Kinstone'} ${lode ? 'on that path' : 'set in your tree'}`, now: at === undefined ? '' : lode && !n ? starPath(s, +at) ? 'The two are neighbours: nothing lies between them' : ids(s, 'lodestar').length < 2 ? `Needs a second Lodestar ${v.name} in another socket` : twins(s, +at).length ? 'Its twin cannot be reached over lit passives' : `The other Lodestar is of another kind. It needs a second one ${v.name}` : `${n} ${lode ? `passive${n === 1 ? '' : 's'} on the path` : `Kinstone${n === 1 ? '' : 's'} set`}: ${times(i, n).map(m => modText(m)).join(', ') || 'not enough yet'}` };
}
// ---- roots
/** passives that need nothing to hold them: the class's own start, and every socket with a Rootless Heart */
export const roots = (s: T): number[] => [START[s.cls], ...ids(s, 'rootless')];
/** what a set of passives keeps when everything not joined to a root falls away */
export function held(s: T, passives = s.passives, from = roots({ ...s, passives })): Set<number> { const have = new Set(passives), seen = new Set(from.filter(q => q === START[s.cls] || have.has(q))), q = [...seen]; while (q.length) for (const b of PNODES[q.pop()!].adj) if (have.has(b) && !seen.has(b)) { seen.add(b); q.push(b); } return seen; }
/** would the tree fall apart if the Jewel in this socket were taken out? */
export const leansOn = (s: T, at: number): boolean => { if (s.jewels[at]?.uniq !== 'rootless') return false; const j = { ...s.jewels }; delete j[at]; return held({ ...s, jewels: j }).size < s.passives.length; };
/** gives back whatever is not joined to a root any more, with the Jewels in it */
export function prune(s: Save): number { const k = held(s), n = s.passives.filter(q => !k.has(q)).length; if (!n) return 0; s.passives = [START[s.cls], ...s.passives.filter(q => q !== START[s.cls] && k.has(q))]; for (const j in s.jewels) if (!k.has(+j)) { s.inv.push(s.jewels[j]); delete s.jewels[j]; } return n; }
