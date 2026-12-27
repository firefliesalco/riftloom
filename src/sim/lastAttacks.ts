import type { World } from './world.ts';
import type { Mon } from './types.ts';
export function attackLast(
  w: World,
  m: Mon,
  atk: string,
  cast: (duration: number, kind: string) => void,
) {
  if (atk === 'lastarc' || atk === 'lastcut' || atk === 'lastpress') {
    cast(1.35, 'boss');
    const x = w.h.x,
      y = w.h.y,
      theta = Math.atan2(y - m.y, x - m.x) + 0.0;
    if (atk === 'lastarc') {
      for (let i = 1; i < 5; i++) {
        const a = theta + (i * 6.283) / 5;
        w.tele(
          x + 4 * Math.cos(a),
          y + 2 * Math.sin(a),
          1.65,
          1.35,
          m.el,
          m.dmg * 1.18,
          m,
        );
      }
    } else if (atk === 'lastcut') {
      for (let i = -2; i <= 2; i++) {
        const a = theta + Math.PI / 2;
        w.tele(
          x + i * 2 * Math.cos(a) - (i % 2 ? 1 : -1) * Math.sin(a),
          y + i * 2 * Math.sin(a) + (i % 2 ? 1 : -1) * Math.cos(a),
          1.45,
          1.1 + 0.14 * Math.abs(i),
          m.el,
          m.dmg * 1.35,
          m,
        );
      }
    } else {
      for (let i = 0; i < 5; i++) {
        const a = theta + i * 2.4;
        w.tele(
          x + i - 2,
          y + (i % 2 ? 1 : -1) * 1.8,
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
