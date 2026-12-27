import type { World } from './world.ts';
import type { Mon } from './types.ts';
export function attackMarrow(
  w: World,
  m: Mon,
  atk: string,
  cast: (duration: number, kind: string) => void,
) {
  if (atk === 'marrowarc' || atk === 'marrowcut' || atk === 'marrowpress') {
    cast(1.35, 'boss');
    const x = w.h.x,
      y = w.h.y,
      theta = Math.atan2(y - m.y, x - m.x) + 0.74;
    if (atk === 'marrowarc') {
      for (let i = 1; i < 7; i++) {
        const a = theta + (i * 6.283) / 7;
        w.tele(
          x + (i % 2 ? 2 : 4) * Math.cos(a),
          y + (i % 2 ? 2 : 4) * Math.sin(a),
          1.65,
          1.35,
          m.el,
          m.dmg * 1.18,
          m,
        );
      }
    } else if (atk === 'marrowcut') {
      for (let i = -2; i <= 2; i++) {
        const a = theta + Math.PI / 2;
        w.tele(
          x + i * 2 * Math.cos(a) - Math.sin(i) * 3 * Math.sin(a),
          y + i * 2 * Math.sin(a) + Math.sin(i) * 3 * Math.cos(a),
          1.45,
          1.1 + 0.14 * Math.abs(i),
          m.el,
          m.dmg * 1.35,
          m,
        );
      }
    } else {
      for (let i = 0; i < 7; i++) {
        const a = theta + i * 2.4;
        w.tele(
          x + (i % 2 ? 1 : -1) * (i + 1) * 0.7,
          y + Math.cos(a) * 2,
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
