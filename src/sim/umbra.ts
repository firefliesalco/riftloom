/** The Umbra: a shadow that crosses the land from one end to the other. What dies inside it feeds it. Fed enough, it turns to Totality:
 *  the light goes out for a while, everything near wakes darker, and a Herald steps out of the middle */
import { R, dist } from '../core/rng.ts'; import type { World } from './world.ts'; import type { Mon } from './types.ts'; import { ZONES, THEME_MONS } from '../data/world.ts'; import { umbraLoot } from './loot.ts';
export interface Umbra { x: number; y: number; r: number; /** how much it has eaten, and what it needs */ n: number; need: number; phase: 'drift' | 'total' | 'gone'; t: number; f: Int32Array | null; pack: number; seen: Set<number> }
export const UMBRA_R = 7.5, TOTAL = 14; const SPEED = 1.3, /** it hurries when the hunt has left it behind */ HASTE = 5.5, PACK = 7240;
export function placeUmbra(w: World, x: number, y: number, i = 0): Umbra { return { x, y, r: UMBRA_R, n: 0, need: 11 + Math.min(8, w.lvl / 11 | 0), phase: 'drift', t: 0, f: null, pack: PACK + i, seen: new Set() }; }
/** inside the shadow Enemies are tougher and worth more; decided once, when it first touches them */
function darken(w: World, u: Umbra, m: Mon) { u.seen.add(m.id); if (m.boss || m.qy || m.flee !== undefined || m.umb) return; m.umb = 1; m.max *= 1.3; m.hp *= 1.3; m.dmg *= 1.12; w.emit({ t: 'rot', x: m.x, y: m.y, r: 1, el: 'void' }); }
export function umbraTick(w: World, dt: number) {
  if (w.guest) return; if (w.net && w.umbras.length && w.time > (w.L.umbNet || 0)) { w.L.umbNet = w.time + .4; w.net.umbra(); } for (const u of w.umbras) {
    if (u.phase === 'gone') continue; u.t += dt; const h = w.h;
    if (u.phase === 'drift') {
      /* it is drawn to killing: it goes where the hunt goes next, and lingers while there is a fight inside it */
      const near = !h.dead && dist(u.x, u.y, h.x, h.y) < u.r + 2; if (!u.f || u.t > (near ? 6 : 1.5)) { u.t = 0; let b = null as any, bs = -1e9; for (const m of w.mons) { if (m.dead || m.boss || m.under) continue; const sc = -dist(m.x, m.y, h.x, h.y) - .35 * dist(m.x, m.y, u.x, u.y) + R.range(0, 2); if (sc > bs) { bs = sc; b = m; } } u.f = b ? w.map.bfs(b.x, b.y) : null; }
      if (u.f) { const p = w.map.steer(u.f, u.x, u.y, 4); if (p) { const a = Math.atan2(p.y - u.y, p.x - u.x), v = (near ? SPEED : HASTE) * dt; u.x += Math.cos(a) * v; u.y += Math.sin(a) * v; } else u.t = 9; }
      for (const m of w.near(u.x, u.y, u.r)) if (!u.seen.has(m.id)) darken(w, u, m);
      if (u.n >= u.need) totality(w, u);
    } else if (u.t > TOTAL && !w.packsAlive.has(u.pack)) { u.phase = 'gone'; w.emit({ t: 'dawn', x: u.x, y: u.y, r: u.r }); }
  }
}
function totality(w: World, u: Umbra) {
  u.phase = 'total'; u.t = 0; w.emit({ t: 'totality', x: u.x, y: u.y, r: u.r * 1.6 }); w.say('Totality. Something steps out of the dark.', '#c9a0ff'); const L = w.s.mode === 'rift' ? THEME_MONS[w.theme] : ZONES[Math.min(w.s.zone, ZONES.length - 1)].mons;
  for (let i = 0; i < 7; i++) { const a = i / 7 * 6.283, q = w.map.near(u.x + Math.cos(a) * 3.4, u.y + Math.sin(a) * 3.4), m = w.mk(i ? R.pick(L) : 'herald', q.x, q.y, i ? 0 : 2, u.pack); m.umb = i ? 1 : 2; m.awake = true; m.spawnT = .6; w.emit({ t: 'raise', x: m.x, y: m.y, el: 'void' }); }
}
/** called for every death */
export function umbraFeed(w: World, m: Mon) {
  if (w.guest || !m.umb) return; if (m.umb === 2) { umbraLoot(w, m.x, m.y, true); w.net?.gift('umbra', m.x, m.y, 1); w.feat('umbra', 'eclipse', .8); return; }
  for (const u of w.umbras) if (u.phase === 'drift' && dist(m.x, m.y, u.x, u.y) < u.r + 1) { u.n += m.rar === 2 ? 4 : m.rar === 1 ? 2 : 1; w.emit({ t: 'link', x0: m.x, y0: m.y, x1: u.x, y1: u.y, el: 'void', s: .5 }); if (R.chance(.03)) umbraLoot(w, m.x, m.y, false); return; }
}
