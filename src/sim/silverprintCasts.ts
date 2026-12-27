import type { World } from './world.ts';
import type { Mon } from './types.ts';
import type { SR } from '../game/build.ts';
import { dist } from '../core/rng.ts';
/** A creature can take the secondary impact only once even where traces cross.
 * The coordinates come from the actual caster, including mines and totems. */
export function castSilverprint(
  w: World,
  sr: SR,
  sx: number,
  sy: number,
  tx: number,
  ty: number,
  mul: number,
) {
  const angle = Math.atan2(ty - sy, tx - sx);
  const ux = Math.cos(angle),
    uy = Math.sin(angle),
    nx = -uy,
    ny = ux;
  const scale = sr.aoe;
  const hits = new Set<number>();
  const strike = (m: Mon) => {
    if (m.dead || m.under || hits.has(m.id)) return;
    hits.add(m.id);
    w.hit(sr, m, mul * (0.24 + (sr.n.tw_silverprinttrace || 0) / 100), {
      mx: sx,
      my: sy,
    });
    w.emit({ t: 'nova', el: sr.el, x: m.x, y: m.y, r: 0.86 });
  };
  const disc = (delay: number, x: number, y: number, r: number) => {
    w.after(delay, () => {
      w.emit({ t: 'nova', x, y, el: sr.el, r: r * scale });
      for (const m of w.near(x, y, r * scale)) strike(m);
    });
  };
  const trace = (steps: number, interval: number, back: boolean) => {
    for (let i = 0; i < steps; i++) {
      const p = back ? steps - i : i + 1;
      disc(0.42 + i * interval, sx + ux * p, sy + uy * p, 1.45);
    }
  };
  if (sr.id === 'silverprintskill0') {
    trace(9, 0.055, true);
  } else if (sr.id === 'silverprintskill1') {
    w.after(0.24, () => {
      for (const m of w.near(sx, sy, 5 * scale))
        if (dist(m.x, m.y, sx, sy) > 2.6 * scale) strike(m);
    });
  }
}
