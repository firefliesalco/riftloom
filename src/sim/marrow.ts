import type { World } from './world.ts';
import { dist, R } from '../core/rng.ts';
import { atlasFx } from '../data/atlas.ts';
import { dealLoot } from './loot.ts';
import {
  marrowPayout,
  marrowState,
  winMarrow,
  marrowResult,
} from '../game/marrow.ts';
import { marrowPieces } from '../data/marrow.ts';
export interface MarrowSite {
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
export function placeMarrow(
  w: World,
  x: number,
  y: number,
  i: number,
): MarrowSite {
  return {
    x,
    y,
    st: -1,
    t: 0,
    wave: 0,
    score: 0,
    left: 0,
    pack: 9860 + i * 4,
    previous: '',
    seed: R.int(0, 11),
    seen: [],
    groups: [0, 0, 0],
    bones: [0, 0, 0],
    limit: 42 + atlasFx(w.s, 'marrowtime') + marrowResult(w.s).seconds,
  };
}
function wave(w: World, f: MarrowSite) {
  f.wave++;
  for (let j = 0; j < 6; j++) {
    const a = (j * Math.PI) / 3 + f.wave * 0.73,
      r = 2.5 + f.wave * 0.4;
    const p = w.map.near(f.x + Math.cos(a) * r, f.y + Math.sin(a) * r);
    const m = w.mk(
      'marrowmob' + ((j + f.wave) % 3),
      p.x,
      p.y,
      j === 5 && f.wave === 3 ? 1 : 0,
      f.pack + f.wave - 1,
    );
    m.awake = true;
    m.spawnT = 0.18 + j * 0.05;
    f.left++;
  }
  w.emit({ t: 'marrowpulse', x: f.x, y: f.y, n: f.wave });
}
export function gainMarrow(
  w: World,
  i: number,
  x: number,
  y: number,
  n: number,
  omen: boolean,
  qualified: boolean,
) {
  if (!Number.isInteger(i) || !marrowPieces[i]) return;
  i = marrowPayout(w.s, i, qualified ? 4 : 0);
  winMarrow(w.s, i, n);
  marrowState(w.s).wins++;
  if (omen) w.s.cur.omen_marrowfinal = (w.s.cur.omen_marrowfinal || 0) + 1;
  w.feat('marrow', 'jobmarrow', n);
  dealLoot(w, x, y, n);
  w.say(
    marrowPieces[i].name +
      ' ×' +
      n +
      (omen ? ' and Milk Tooth' : '') +
      ' · Passives > Skeleton',
    '#c5ef89',
  );
  w.dirty = true;
}
function finish(w: World, f: MarrowSite, won: boolean) {
  f.st = 9;
  w.held = null;
  if (!won) {
    w.say('The Rib cage closes. Try the next one.', '#c5ef89');
    return;
  }
  const best = f.score >= 4;
  const id = (f.seed + f.score) % 12;
  const amount =
    1 +
    Number(best) +
    marrowResult(w.s).extra +
    Number(R.chance(atlasFx(w.s, 'marrowextra') / 100));
  const omen = !!(
    best &&
    w.s.mode === 'rift' &&
    (w.s.rift?.tier || 0) >= 4 &&
    R.chance(0.4 * (1 + atlasFx(w.s, 'marrowomen') / 100))
  );
  gainMarrow(w, id, f.x, f.y, amount, omen, best);
  w.net?.gift(
    'marrow:' + id + ':' + Number(omen) + ':' + Number(best),
    f.x,
    f.y,
    amount,
  );
}
export function tickMarrow(w: World, dt: number) {
  if (w.guest) return;
  if (w.net && w.marrowSites.length && w.time > (w.L.marrowNet || 0)) {
    w.L.marrowNet = w.time + 0.3;
    w.net.marrowSync();
  }
  for (const f of w.marrowSites) {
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
export function scoreMarrow(w: World, m: import('./types.ts').Mon) {
  for (const f of w.marrowSites)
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
      if (f.t <= 27 && Math.min(...f.bones) > f.score) {
        f.score++;
      }
      f.previous = m.fam;
      f.seen.push(m.id);
      f.left--;
    }
}
