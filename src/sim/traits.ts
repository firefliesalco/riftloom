/** Monsters whose behaviour asks something of a build: domes that blunt attacks from outside, burrowers that cannot be hit
 *  while under, spires that hold ground, and bodies that come apart into smaller ones. */
import { unpickTick } from './foretold.ts'; import { plantTick } from './deep.ts'; import { R } from '../core/rng.ts'; import type { World } from './world.ts'; import type { Mon } from './types.ts';
export const DOME_R = 4.2, DOME_CUT = .65; const D = (a: number, b: number, c: number, d: number) => Math.hypot(a - c, b - d);
const nearSeg = (px: number, py: number, a: Mon, b: Mon) => { const dx = b.x - a.x, dy = b.y - a.y, l = dx * dx + dy * dy || 1; const k = Math.max(0, Math.min(1, ((px - a.x) * dx + (py - a.y) * dy) / l)); return D(px, py, a.x + dx * k, a.y + dy * k); };
/** share of a hit that gets through any dome over this enemy. Striking from inside the dome ignores it */
export function domeCut(w: World, m: Mon, fx: number, fy: number): number {
  for (const b of w.domes) if (!b.dead && b !== m && D(m.x, m.y, b.x, b.y) < DOME_R && D(fx, fy, b.x, b.y) > DOME_R) { if (R.chance(.35)) { const a = Math.atan2(fy - b.y, fx - b.x); w.emit({ t: 'domehit', id: b.id, x: b.x + Math.cos(a) * DOME_R, y: b.y + Math.sin(a) * DOME_R, el: b.el }); } return 1 - DOME_CUT; } return 1;
}
/** true when the trait has decided what the monster does this moment */
export function traitTick(w: World, m: Mon, dt: number, td: number): boolean {
  const tr = m.def!.trait, h = w.h; if (m.boss) return false; if (tr === 'candle' || tr === 'egg' || tr === 'sapling') { plantTick(w, m, dt, tr); return true; }
  if (tr === 'unpick') return unpickTick(w, m, dt, td);
  if (tr === 'burrow') {
    if (m.under) { m.under -= dt; const d = D(m.x, m.y, m.ux!, m.uy!); if (d > .3) { const v = Math.min(d, 9 * dt); m.x += (m.ux! - m.x) / d * v; m.y += (m.uy! - m.y) / d * v; } m.moving = true; if (m.under <= .55 && !m.seq) { m.seq = 1; w.tele(m.ux!, m.uy!, 1.8, .55, m.el, m.dmg * 1.3, m); } if (m.under <= 0) { m.under = 0; m.seq = 0; m.x = m.ux!; m.y = m.uy!; m.cd = R.range(5, 8); m.atkT = .5; w.emit({ t: 'emerge', x: m.x, y: m.y, r: m.r, el: m.el }); } return true; }
    if (m.cd <= 0 && td > 3 && td < 13 && !h.dead && m.wind <= 0) { const p = w.map.near(m.tx + R.range(-1, 1), m.ty + R.range(-1, 1)); m.ux = p.x; m.uy = p.y; m.under = Math.max(.9, D(m.x, m.y, p.x, p.y) / 9 + .5); m.seq = 0; w.emit({ t: 'dig', x: m.x, y: m.y, r: m.r }); return true; } return false;
  }
  if (tr === 'spire') {
    m.moving = false; m.ang += dt * .4; m.kx = m.ky = 0;
    if (td < 12 && m.cd <= 0 && !h.dead && w.map.los(m.x, m.y, m.tx, m.ty)) { m.cd = R.range(2.6, 3.6); const a = Math.atan2(m.ty - m.y, m.tx - m.x); w.tele(m.x, m.y, 0, 1, m.el, m.dmg * 1.2, m, { shape: 'line', ang: a, len: 10, w: .5 }); w.emit({ t: 'spirecharge', x: m.x, y: m.y, el: m.el, r: m.r }); }
    m.fxT -= dt; if (m.fxT <= 0) { m.fxT = .4; for (const o of w.mons) if (o.id > m.id && !o.dead && o.def?.trait === 'spire' && o.pack === m.pack && o.awake && D(o.x, o.y, m.x, m.y) < 9) { w.emit({ t: 'link', x0: m.x, y0: m.y, x1: o.x, y1: o.y, el: m.el, s: m.r }); if (!h.dead && nearSeg(h.x, h.y, m, o) < .7) w.hurt(m.dmg * .35, m.el, m, false); for (const a of w.allies) if (!a.dead && a.kind !== 'mirage' && nearSeg(a.x, a.y, m, o) < .7) w.hurtAlly(a, m.dmg * .35); } }
    return true;
  }
  return false;
}
export function traitDie(w: World, m: Mon) { const it = m.def?.into; if (!it || m.boss || m.minion) return; w.emit({ t: 'burst', x: m.x, y: m.y, r: m.r, el: m.el }); for (let i = 0; i < it[1]; i++) { const a = i / it[1] * 6.283 + R.range(-.3, .3); const k = w.mk(it[0], m.x + Math.cos(a) * .7, m.y + Math.sin(a) * .7, 0, m.pack); k.awake = true; k.noloot = true; k.minion = true; k.max = k.hp = m.max * .16; k.r *= .72; k.kx = Math.cos(a) * 8; k.ky = Math.sin(a) * 8; k.spawnT = .18; k.speed *= 1.15; } }
