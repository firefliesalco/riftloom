import type { World } from './world.ts';
import type { Mon } from './types.ts';
export function attackUndertow(
  w: World,
  m: Mon,
  atk: string,
  cast: (duration: number, kind: string) => void,
) {
  if (
    atk === 'undertowarc' ||
    atk === 'undertowcut' ||
    atk === 'undertowpress'
  ) {
    cast(1.35, 'boss');
    const x = w.h.x,
      y = w.h.y,
      theta = Math.atan2(y - m.y, x - m.x) + 0.37;
    if (atk === 'undertowarc') {
      for (let i = 1; i < 6; i++) {
        const a = theta + (i * 6.283) / 6;
        w.tele(
          x + (1 + i * 0.48) * Math.cos(a),
          y + (1 + i * 0.48) * Math.sin(a),
          1.65,
          1.35,
          m.el,
          m.dmg * 1.18,
          m,
        );
      }
    } else if (atk === 'undertowcut') {
      for (let i = -2; i <= 2; i++) {
        const a = theta + Math.PI / 2;
        w.tele(
          x + i * 1.8 * Math.cos(a) - (i * i - 2) * 0.75 * Math.sin(a),
          y + i * 1.8 * Math.sin(a) + (i * i - 2) * 0.75 * Math.cos(a),
          1.45,
          1.1 + 0.14 * Math.abs(i),
          m.el,
          m.dmg * 1.35,
          m,
        );
      }
    } else {
      for (let i = 0; i < 6; i++) {
        const a = theta + i * 2.4;
        w.tele(
          x + Math.cos(a) * i * 0.82,
          y + Math.sin(a) * i * 0.82,
          1.5,
          1.4 + i * 0.23,
          m.el,
          m.dmg * 1.2,
          m,
        );
      }
    }
    return true;
  }
  return false;
}
