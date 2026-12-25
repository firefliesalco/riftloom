/** Poise: every Hit wears it down by the share of Life it takes. At nothing the Enemy is Broken: helpless for a while, and Bosses take more from everything */
import type { World } from './world.ts'; import type { Mon } from './types.ts'; import { dist } from '../core/rng.ts'; 
/** share of its Life that Hits must take, by rarity */ export const POISE = [.45, .4, .3, .2], BREAK = [.9, .9, 1.6, 3], REST = [3, 3, 3, 6], BROKEN = 20, STIFFER = .25;
export const poiseMax = (m: Mon) => POISE[m.rar] * (1 + (m.brk || 0) * (m.rar === 3 ? STIFFER : 0)); /** 0 whole, 1 gone */ export const worn = (m: Mon) => m.stun > 0 ? 1 : Math.min(1, (m.poi || 0) / poiseMax(m));
export function wear(w: World, m: Mon, share: number, more = 0) {
  if (m.wear) { share += m.wear / (1 + more / 100); m.wear = 0; } if (m.dead || m.under || m.down || m.stone || m.stun > 0 || (m.stunOk || 0) > w.time || !(share > 0)) return; const idle = w.time - (m.poiT || 0) - 4; if (idle > 0 && m.poi) m.poi = Math.max(0, m.poi - idle * .06 * poiseMax(m)); m.poiT = w.time; m.poi = (m.poi || 0) + share * (1 + more / 100); if (m.poi >= poiseMax(m)) breaks(w, m);
}
export function breaks(w: World, m: Mon) {
  const n = w.hero.n; m.brk = Math.max(0, (m.brk || 0) + (n.u_unsigned ? -.4 : 1)); m.poi = 0; m.stun = BREAK[m.rar]; m.stunOk = w.time + m.stun + REST[m.rar]; m.wind = 0; m.charge = null; m.vuln = m.rar >= 2 ? BROKEN + (n.u_unsigned || 0) : 0; w.emit({ t: 'stun', x: m.x, y: m.y, r: m.r }); if (m.rar >= 2) { w.emit({ t: 'broken', x: m.x, y: m.y, r: m.r }); w.emit({ t: 'num', x: m.x, y: m.y, v: 'BROKEN', c: '#ffe9a0', s: m.rar === 3 ? 1.4 : 1 }); }
  for (const [l, v] of w.book.broke || []) l.broke!(w, v, m);
}
export { dist };
