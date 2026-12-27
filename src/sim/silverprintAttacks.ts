import type { World } from './world.ts';
import type { Mon } from './types.ts';
export function attackSilverprint(
  w: World,
  m: Mon,
  atk: string,
  cast: (duration: number, kind: string) => void,
) {
  if (
    atk === 'silverprintarc' ||
    atk === 'silverprintcut' ||
    atk === 'silverprintpress'
  ) {
    cast(1.35, 'boss');
    const x = w.h.x,
      y = w.h.y,
      theta = Math.atan2(y - m.y, x - m.x) + 1.11;
    if (atk === 'silverprintarc') {
      for (let i = 1; i < 8; i++) {
        const a = theta + (i * 6.283) / 8;
        w.tele(
          x + 3.4 * Math.sign(Math.cos(a)),
          y + 3.4 * Math.sin(a),
          1.65,
          1.35,
          m.el,
          m.dmg * 1.18,
          m,
        );
      }
    } else if (atk === 'silverprintcut') {
      for (let i = -2; i <= 2; i++) {
        const a = theta + Math.PI / 2;
        w.tele(
          x + i * 2 * Math.cos(a) - (i === 0 ? 4 : 0) * Math.sin(a),
          y + i * 2 * Math.sin(a) + (i === 0 ? 4 : 0) * Math.cos(a),
          1.45,
          1.1 + 0.14 * Math.abs(i),
          m.el,
          m.dmg * 1.35,
          m,
        );
      }
    } else {
      for (let i = 0; i < 8; i++) {
        const a = theta + i * 2.4;
        w.tele(
          x + Math.sin(a) * 4,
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
