import { R } from '../core/rng.ts'; import { EVOS, NATURES, WAKE_AT, WAKE_LVL, type Nature } from '../data/waking.ts'; import type { Item, Save } from './state.ts'; import { BASES } from '../data/items.ts';
/** what a woken weapon carries. `mem` counts kills by nature since the last change, `all` over its whole life */
export interface Wake { n: number; mem: Record<string, number>; all: Record<string, number>; picks: string[]; offer: string[] | null }
export const canWake = (s: Save, i: Item) => s.level >= WAKE_LVL && BASES[i.base].slot === 'weapon' && !i.wake;
export const wakeCost = (s: Save) => s.level * 15;
export function wake(s: Save, i: Item): boolean { if (!canWake(s, i) || (s.cur.dust || 0) < wakeCost(s)) return false; s.cur.dust -= wakeCost(s); i.wake = { n: 0, mem: {}, all: {}, picks: [], offer: null }; return true; }
/** the nature chosen three times, if any: it gives the weapon its True Name */
export function trueNature(k: Wake | undefined): Nature | null { if (!k) return null; const c: Record<string, number> = {}; for (const p of k.picks) { const e = EVOS[p]; if (e && (c[e.nat] = (c[e.nat] || 0) + 1) >= 3) return NATURES[e.nat]; } return null; }
/** the nature the weapon shows: the one it has most of */
export function face(k: Wake | undefined): Nature | null { if (!k || !k.picks.length) return null; const c: Record<string, number> = {}; let b = '', n = 0; for (const p of k.picks) { const q = EVOS[p]?.nat; if (q && (c[q] = (c[q] || 0) + 1) > n) { n = c[q]; b = q; } } return NATURES[b] || null; }
export const wakeMods = (k: Wake): string[] => { const o = k.picks.map(p => EVOS[p]?.mods).filter(Boolean); const t = trueNature(k); if (t) o.push(t.tmods); return o; };
export const wakeNext = (k: Wake): number | null => WAKE_AT[k.picks.length] ?? null;
/** three ways to change, from the natures it has seen most since the last time. A nature already begun is always offered again if it is still being fed */
function offer(k: Wake): string[] {
  const free = (n: string) => NATURES[n].evos.filter(e => !k.picks.includes(e.id)); const seen = Object.keys(NATURES).filter(n => (k.mem[n] || 0) > 0 && free(n).length).sort((a, b) => k.mem[b] - k.mem[a]); const top = seen.slice(0, 5); const out: string[] = []; const add = (n: string) => { const l = free(n).filter(e => !out.includes(e.id)); if (l.length) out.push(R.pick(l).id); };
  const old = top.find(n => k.picks.some(p => EVOS[p].nat === n)); if (old) add(old); for (let g = 0; out.length < 3 && g < 40 && top.length; g++) { const n = R.weighted(top, q => Math.sqrt(k.mem[q])); if (g < 20 && out.some(o => EVOS[o].nat === n)) continue; add(n); } for (const n of R.shuffle(Object.keys(NATURES))) if (out.length < 3 && !top.includes(n)) add(n); return out;
}
/** called on each real kill, with the feats it counted as. True when the weapon has something to offer */
export function wakeKill(s: Save, did: Record<string, boolean>): boolean { const k = s.eq.weapon?.wake; if (!k) return false; const at = wakeNext(k); k.n++; if (at === null) return false; for (const id in did) if (did[id] && NATURES[id]) { k.mem[id] = (k.mem[id] || 0) + 1; k.all[id] = (k.all[id] || 0) + 1; } if (did.crowd) { k.mem.blast = (k.mem.blast || 0) + 6; k.all.blast = (k.all.blast || 0) + 6; } if (k.offer || k.n < at) return false; k.offer = offer(k); return true; }
export function evolve(k: Wake, id: string): boolean { if (!k.offer?.includes(id)) return false; k.picks.push(id); k.offer = null; k.mem = {}; return true; }
export const forgetCost = (s: Save, k: Wake) => s.level * 8 * k.picks.length;
/** undo the latest change. It asks again at once, from what it has seen since */
export function forget(s: Save, k: Wake): boolean { const c = forgetCost(s, k); if (!k.picks.length || (s.cur.dust || 0) < c) return false; s.cur.dust -= c; k.picks.pop(); if (!Object.keys(k.mem).length) k.mem = { ...k.all }; k.offer = k.n >= (wakeNext(k) ?? 1e9) ? offer(k) : null; return true; }
/** pour one weapon's memory into another. The latest change is lost on the way, the kills are not */
export function passOn(from: Item, to: Item): boolean { const k = from.wake; if (!k || to === from || BASES[to.base].slot !== 'weapon') return false; to.wake = { ...k, picks: k.picks.slice(0, -1), offer: null, mem: { ...k.all } }; delete from.wake; if (to.wake.n >= (wakeNext(to.wake) ?? 1e9)) to.wake.offer = offer(to.wake); return true; }
