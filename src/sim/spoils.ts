/** Powers taken from Bosses: each Unique here hands its owner's trick to the hero */
import { R, dist } from '../core/rng.ts'; import type { World } from './world.ts'; import type { Mon } from './types.ts'; import type { SR } from '../game/build.ts';
export interface Egg { id: number; x: number; y: number; t: number }
export const HATCH = 1.5, EGGS = 9, RELIGHT = 4, EYE = 4, FASTED = 8;
/** what they add to the conditions a modifier can depend on */
export function spoilCs(w: World, c: Record<string, number>) { c.percandle = w.hero?.n.wicks ? w.wicks : 0; c.starved = w.target && !w.target.dead ? Math.min(FASTED, Math.floor(w.time - w.lastKill)) : 0; }
export function spoilTick(w: World, dt: number, fight: boolean) {
  const n = w.hero.n, h = w.h;
  if (n.noose && fight && (w.ropeT -= dt) <= 0) {
    const far = [...w.near(h.x, h.y, 11)].filter(m => m.awake && !m.dead && !m.under && !m.boss && m.def?.trait !== 'spire' && dist(m.x, m.y, h.x, h.y) > 2.6 && w.map.los(h.x, h.y, m.x, m.y)).sort((a, b) => dist(b.x, b.y, h.x, h.y) - dist(a.x, a.y, h.x, h.y)).slice(0, n.noose);
    w.ropeT = far.length ? 3 : .3; for (const m of far) { const d = dist(m.x, m.y, h.x, h.y), a = Math.atan2(h.y - m.y, h.x - m.x), v = (d - 1.5) * 6.5 * (m.rar === 3 ? .4 : 1); m.kx = Math.cos(a) * v; m.ky = Math.sin(a) * v; w.emit({ t: 'noose', x0: h.x, y0: h.y, x1: m.x, y1: m.y }); }
  }
  if (n.eyestorm && fight && (w.eyeT -= dt) <= 0) {
    w.eyeT = 1; const p = w.proc(.9, 'light', 'eyestorm'); const far = p ? [...w.near(h.x, h.y, 13)].filter(m => m.awake && !m.dead && !m.under && dist(m.x, m.y, h.x, h.y) - m.r > EYE) : []; if (far.length) w.emit({ t: 'eye', x: h.x, y: h.y, r: EYE });
    for (let i = 0; i < n.eyestorm && far.length; i++) { const m = far.splice(R.int(0, far.length - 1), 1)[0], x = m.x, y = m.y; w.after(i * .09, () => { w.emit({ t: 'skybolt', x, y }); for (const k of w.near(x, y, 1.6)) w.hit(p!, k, 1, { proc: 1 }); }); }
  }
  if (n.wicks) { if (!fight && w.time - w.lastKill > 2) w.wicks = n.wicks; if (w.wicks > n.wicks) w.wicks = n.wicks; if (w.wicks < n.wicks && (w.wickT -= dt) <= 0) { w.wicks++; w.wickT = RELIGHT / Math.max(1, n.wicks / 3); w.emit({ t: 'wick', x: h.x, y: h.y, i: w.wicks - 1, on: 1 }); } } else w.wicks = 0;
  for (const e of w.eggs) if ((e.t -= dt) <= 0) { const p = w.proc(.45, 'void', 'clutch'); w.emit({ t: 'burst', x: e.x, y: e.y, r: .5, el: 'void' }); if (p) for (let i = 0; i < 3; i++) w.shoot(p, e.x, e.y, i * 2.094 + R.range(-.4, .4), { speed: 8, life: 3, r: .3, homing: true, kind: 'soul' }); }
  w.eggs = w.eggs.filter(e => e.t > 0);
}
export function spoilHurt(w: World) { if (w.hero.n.wicks && w.wicks > 0) { w.wicks--; w.wickT = RELIGHT; w.emit({ t: 'wick', x: w.h.x, y: w.h.y, i: w.wicks, on: 0 }); } }
export function spoilKill(w: World, m: Mon, sr: SR | null) { w.lastKill = w.time; const c = w.hero.n.clutch; if (c && w.eggs.length < EGGS && !sr?.tags.has('proc') && R.chance(c / 100)) w.eggs.push({ id: w.eggId++, x: m.x, y: m.y, t: HATCH }); }
/** a dash taken underground ends in an eruption */
export function erupt(w: World, x: number, y: number) { const p = w.proc(w.hero.n.erupt / 100, 'phys', 'erupt'); w.emit({ t: 'emerge', x, y, r: 1.4, el: 'phys' }); if (!p) return; const r = 3 * p.aoe; w.emit({ t: 'boom', x, y, r, el: 'phys' }); for (const m of w.near(x, y, r)) w.hit(p, m, 1, { proc: 1 }); }
