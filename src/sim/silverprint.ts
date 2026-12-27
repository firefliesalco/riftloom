import type { World } from './world.ts';
import { dist, R } from '../core/rng.ts';
import { atlasFx } from '../data/atlas.ts';
import { dealLoot } from './loot.ts';
import {
  silverprintPayout,
  silverprintState,
  winSilverprint,
  silverprintResult,
} from '../game/silverprint.ts';
import { silverprintPieces } from '../data/silverprint.ts';
export interface SilverprintSite {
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
export function placeSilverprint(
  w: World,
  x: number,
  y: number,
  i: number,
): SilverprintSite {
  return {
    x,
    y,
    st: -1,
    t: 0,
    wave: 0,
    score: 0,
    left: 0,
    pack: 9890 + i * 4,
    previous: '',
    seed: R.int(0, 11),
    seen: [],
    groups: [0, 0, 0],
    bones: [0, 0, 0],
    limit:
      42 + atlasFx(w.s, 'silverprinttime') + silverprintResult(w.s).seconds,
  };
}
function wave(w: World, f: SilverprintSite) {
  f.wave++;
  for (let j = 0; j < 6; j++) {
    const a = (j * Math.PI) / 3 + f.wave * 0.73,
      r = j % 3 === 1 ? 5.6 : 2;
    const p = w.map.near(f.x + Math.cos(a) * r, f.y + Math.sin(a) * r);
    const m = w.mk(
      'silverprintmob' + (j % 3),
      p.x,
      p.y,
      j === 5 && f.wave === 3 ? 1 : 0,
      f.pack + f.wave - 1,
    );
    m.awake = true;
    m.spawnT = 0.18 + j * 0.05;
    f.left++;
  }
  w.emit({ t: 'silverprintpulse', x: f.x, y: f.y, n: f.wave });
}
export function gainSilverprint(
  w: World,
  i: number,
  x: number,
  y: number,
  n: number,
  omen: boolean,
  qualified: boolean,
) {
  if (!Number.isInteger(i) || !silverprintPieces[i]) return;
  i = silverprintPayout(w.s, i, qualified ? 3 : 0);
  winSilverprint(w.s, i, n);
  silverprintState(w.s).wins++;
  if (omen)
    w.s.cur.omen_silverprintfinal = (w.s.cur.omen_silverprintfinal || 0) + 1;
  w.feat('silverprint', 'jobsilverprint', n);
  dealLoot(w, x, y, n);
  w.say(
    silverprintPieces[i].name +
      ' ×' +
      n +
      (omen ? ' and Glass Eye' : '') +
      ' · Forge > Darkroom',
    '#d899ff',
  );
  w.dirty = true;
}
function finish(w: World, f: SilverprintSite, won: boolean) {
  f.st = 9;
  w.held = null;
  if (!won) {
    w.say('The Lens closes. Try the next one.', '#d899ff');
    return;
  }
  const best = f.score >= 3;
  const id = (f.seed + f.score) % 12;
  const amount =
    1 +
    Number(best) +
    silverprintResult(w.s).extra +
    Number(R.chance(atlasFx(w.s, 'silverprintextra') / 100));
  const omen = !!(
    best &&
    w.s.mode === 'rift' &&
    (w.s.rift?.tier || 0) >= 4 &&
    R.chance(0.4 * (1 + atlasFx(w.s, 'silverprintomen') / 100))
  );
  gainSilverprint(w, id, f.x, f.y, amount, omen, best);
  w.net?.gift(
    'silverprint:' + id + ':' + Number(omen) + ':' + Number(best),
    f.x,
    f.y,
    amount,
  );
}
export function tickSilverprint(w: World, dt: number) {
  if (w.guest) return;
  if (
    w.net &&
    w.silverprintSites.length &&
    w.time > (w.L.silverprintNet || 0)
  ) {
    w.L.silverprintNet = w.time + 0.3;
    w.net.silverprintSync();
  }
  for (const f of w.silverprintSites) {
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
export function scoreSilverprint(w: World, m: import('./types.ts').Mon) {
  for (const f of w.silverprintSites)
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
      if (m.fam === 'silverprintmob1' && elapsed <= 10) {
        f.score++;
      }
      f.previous = m.fam;
      f.seen.push(m.id);
      f.left--;
    }
}
