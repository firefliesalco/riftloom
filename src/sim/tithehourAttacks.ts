import type { World } from './world.ts';
import type { Mon } from './types.ts';
export function attackTithehour(
  w: World,
  m: Mon,
  atk: string,
  cast: (duration: number, kind: string) => void,
) {
  if (
    atk === 'tithehourarc' ||
    atk === 'tithehourcut' ||
    atk === 'tithehourpress'
  ) {
    cast(1.35, 'boss');
    const x = w.h.x,
      y = w.h.y,
      theta = Math.atan2(y - m.y, x - m.x) + 1.48;
    if (atk === 'tithehourarc') {
      for (let i = 1; i < 9; i++) {
        const a = theta + (i * 6.283) / 9;
        w.tele(
          x + Math.cos(a) * 3.6,
          y + Math.sin(a) * 3.6,
          1.65,
          1.35,
          m.el,
          m.dmg * 1.18,
          m,
        );
      }
    } else if (atk === 'tithehourcut') {
      for (let i = -2; i <= 2; i++) {
        const a = theta + Math.PI / 2;
        w.tele(
          x + i * 1.7 * Math.cos(a) - (i % 2 ? 2 : -2) * Math.sin(a),
          y + i * 1.7 * Math.sin(a) + (i % 2 ? 2 : -2) * Math.cos(a),
          1.45,
          1.1 + 0.14 * Math.abs(i),
          m.el,
          m.dmg * 1.35,
          m,
        );
      }
    } else {
      for (let i = 0; i < 9; i++) {
        const a = theta + i * 2.4;
        w.tele(
          x + Math.cos(a) * (4 - i * 0.5),
          y + Math.sin(a) * (4 - i * 0.5),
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
