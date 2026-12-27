import type { World } from './world.ts';
import { dist, R } from '../core/rng.ts';
import { atlasFx } from '../data/atlas.ts';
import { dealLoot } from './loot.ts';
import {
  undertowPayout,
  undertowState,
  winUndertow,
  undertowResult,
} from '../game/undertow.ts';
import { undertowPieces } from '../data/undertow.ts';
export interface UndertowSite {
  x: number;
  y: number;
  st: number;
  t: number;
  wave: number;
  score: number;
  left: number;
  pack: number;
  previous: string;
  limit: number;
  seen: number[];
  seed: number;
  groups: number[];
  bones: number[];
}
export function placeUndertow(
  w: World,
  x: number,
  y: number,
  i: number,
): UndertowSite {
  return {
    x,
    y,
    st: -1,
    t: 0,
    wave: 0,
    score: 0,
    left: 0,
    pack: 9830 + i * 4,
    previous: '',
    seed: R.int(0, 11),
    seen: [],
    groups: [0, 0, 0],
    bones: [0, 0, 0],
    limit: 42 + atlasFx(w.s, 'undertowtime') + undertowResult(w.s).seconds,
  };
}
function wave(w: World, f: UndertowSite) {
  f.wave++;
  for (let j = 0; j < 6; j++) {
    const a = (j * Math.PI) / 3 + f.wave * 0.73,
      r = j === 5 ? 5.6 : 2.2;
    const p = w.map.near(f.x + Math.cos(a) * r, f.y + Math.sin(a) * r);
    const m = w.mk(
      'undertowmob' + (j === 5 ? 1 : (j % 2) * 2),
      p.x,
      p.y,
      j === 5 && f.wave === 3 ? 1 : 0,
      f.pack + f.wave - 1,
    );
    m.awake = true;
    m.spawnT = 0.18 + j * 0.05;
    f.left++;
  }
  w.emit({ t: 'undertowpulse', x: f.x, y: f.y, n: f.wave });
}
export function gainUndertow(
  w: World,
  i: number,
  x: number,
  y: number,
  n: number,
  omen: boolean,
  qualified: boolean,
) {
  if (!Number.isInteger(i) || !undertowPieces[i]) return;
  i = undertowPayout(w.s, i, qualified ? 2 : 0);
  winUndertow(w.s, i, n);
  undertowState(w.s).wins++;
  if (omen) w.s.cur.omen_undertowfinal = (w.s.cur.omen_undertowfinal || 0) + 1;
  w.feat('undertow', 'jobundertow', n);
  dealLoot(w, x, y, n);
  w.say(
    undertowPieces[i].name +
      ' ×' +
      n +
      (omen ? ' and Waterlogged Fare' : '') +
      ' · World > Salvage',
    '#45dfda',
  );
  w.dirty = true;
}
function finish(w: World, f: UndertowSite, won: boolean) {
  f.st = 9;
  w.held = null;
  if (!won) {
    w.say('The Diving bell closes. Try the next one.', '#45dfda');
    return;
  }
  const best = f.score >= 2;
  const id = (f.seed + f.score) % 12;
  const amount =
    1 +
    Number(best) +
    undertowResult(w.s).extra +
    Number(R.chance(atlasFx(w.s, 'undertowextra') / 100));
  const omen = !!(
    best &&
    w.s.mode === 'rift' &&
    (w.s.rift?.tier || 0) >= 4 &&
    R.chance(0.4 * (1 + atlasFx(w.s, 'undertowomen') / 100))
  );
  gainUndertow(w, id, f.x, f.y, amount, omen, best);
  w.net?.gift(
    'undertow:' + id + ':' + Number(omen) + ':' + Number(best),
    f.x,
    f.y,
    amount,
  );
}
export function tickUndertow(w: World, dt: number) {
  if (w.guest) return;
  if (w.net && w.undertowSites.length && w.time > (w.L.undertowNet || 0)) {
    w.L.undertowNet = w.time + 0.3;
    w.net.undertowSync();
  }
  for (const f of w.undertowSites) {
    if (f.st === 9) continue;
    if (f.st < 0) {
      if (w.h.dead || w.held || dist(w.h.x, w.h.y, f.x, f.y) > 6.8) continue;
      f.st = 0;
    }
    f.t += dt;
    if (w.h.dead || f.t >= f.limit) {
      finish(w, f, false);
      continue;
    }
    w.held = { x: f.x, y: f.y, r: 5 };
    if (f.wave < 3 && f.t >= 9 * f.wave) wave(w, f);
    if (f.t >= 27 && f.wave === 3 && f.left === 0) finish(w, f, true);
  }
}
export function scoreUndertow(w: World, m: import('./types.ts').Mon) {
  for (const f of w.undertowSites)
    if (
      f.st === 0 &&
      m.pack >= f.pack &&
      m.pack < f.pack + 3 &&
      !f.seen.includes(m.id)
    ) {
      const batch = m.pack - f.pack,
        elapsed = f.t - 9 * batch;
      f.groups[batch]++;
      const species = Number(m.fam.slice(-1));
      if (species >= 0 && species < 3) f.bones[species]++;
      if (f.groups[batch] === 6 && elapsed <= 12) {
        f.score++;
        w.say('Diver rescued · ' + f.score + '/3', '#45dfda');
      }
      f.previous = m.fam;
      f.seen.push(m.id);
      f.left--;
    }
}
