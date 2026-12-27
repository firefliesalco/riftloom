import type { World } from './world.ts';
import { dist, R } from '../core/rng.ts';
import { atlasFx } from '../data/atlas.ts';
import { dealLoot } from './loot.ts';
import { lastPayout, lastState, winLast, lastResult } from '../game/last.ts';
import { lastPieces } from '../data/last.ts';
export interface LastSite {
  x: number;
  y: number;
  st: number;
  t: number;
  wave: number;
  score: number;
  left: number;
  pack: number;
  limit: number;
  seen: number[];
  seed: number;
}
export function placeLast(w: World, x: number, y: number, i: number): LastSite {
  return {
    x,
    y,
    st: -1,
    t: 0,
    wave: 0,
    score: 0,
    left: 0,
    pack: 9800 + i * 4,
    seed: R.int(0, 11),
    seen: [],
    limit: 42 + atlasFx(w.s, 'lasttime') + lastResult(w.s).seconds,
  };
}
function wave(w: World, f: LastSite) {
  f.wave++;
  for (let j = 0; j < 6; j++) {
    const a = (j * Math.PI) / 3 + f.wave * 0.73,
      r = 1.6 + j * 0.67;
    const p = w.map.near(f.x + Math.cos(a) * r, f.y + Math.sin(a) * r);
    const m = w.mk(
      'lastmob' + (j % 3),
      p.x,
      p.y,
      j === 5 && f.wave === 3 ? 1 : 0,
      f.pack + f.wave - 1,
    );
    m.awake = true;
    m.spawnT = 0.18 + j * 0.05;
    f.left++;
  }
  w.emit({ t: 'lastpulse', x: f.x, y: f.y, n: f.wave });
}
export function gainLast(
  w: World,
  i: number,
  x: number,
  y: number,
  n: number,
  omen: boolean,
  qualified: boolean,
) {
  if (!Number.isInteger(i) || !lastPieces[i]) return;
  i = lastPayout(w.s, i, qualified ? 9 : 0);
  winLast(w.s, i, n);
  lastState(w.s).wins++;
  if (omen) w.s.cur.omen_lastfinal = (w.s.cur.omen_lastfinal || 0) + 1;
  w.feat('last', 'joblast', n);
  dealLoot(w, x, y, n);
  w.say(
    lastPieces[i].name +
      ' ×' +
      n +
      (omen ? ' and Copper Thimble' : '') +
      ' · Forge > Fittings',
    '#eab073',
  );
  w.dirty = true;
}
function finish(w: World, f: LastSite, won: boolean) {
  f.st = 9;
  w.held = null;
  if (!won) {
    w.say('The Last closes. Try the next one.', '#eab073');
    return;
  }
  const best = f.score >= 9;
  const id = (f.seed + f.score) % 12;
  const amount =
    1 +
    Number(best) +
    lastResult(w.s).extra +
    Number(R.chance(atlasFx(w.s, 'lastextra') / 100));
  const omen = !!(
    best &&
    w.s.mode === 'rift' &&
    (w.s.rift?.tier || 0) >= 4 &&
    R.chance(0.4 * (1 + atlasFx(w.s, 'lastomen') / 100))
  );
  gainLast(w, id, f.x, f.y, amount, omen, best);
  w.net?.gift(
    'last:' + id + ':' + Number(omen) + ':' + Number(best),
    f.x,
    f.y,
    amount,
  );
}
export function tickLast(w: World, dt: number) {
  if (w.guest) return;
  if (w.net && w.lastSites.length && w.time > (w.L.lastNet || 0)) {
    w.L.lastNet = w.time + 0.3;
    w.net.lastSync();
  }
  for (const f of w.lastSites) {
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
export function scoreLast(w: World, m: import('./types.ts').Mon) {
  for (const f of w.lastSites)
    if (
      f.st === 0 &&
      m.pack >= f.pack &&
      m.pack < f.pack + 3 &&
      !m.minion &&
      m.fam.startsWith('lastmob') &&
      !f.seen.includes(m.id)
    ) {
      if (f.t - 9 * (m.pack - f.pack) <= 12) f.score++;
      f.seen.push(m.id);
      f.left--;
    }
}
