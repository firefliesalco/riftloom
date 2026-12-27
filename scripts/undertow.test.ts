import assert from 'node:assert/strict';
import { load, party } from './duo.ts';
import { R } from '../src/core/rng.ts';
import { World } from '../src/sim/world.ts';
import { makeRift } from '../src/data/atlas.ts';
import { openPin } from '../src/data/pinnacle.ts';
import { computeHero } from '../src/game/build.ts';
import { repair } from '../src/game/repair.ts';
import { deepAtk } from '../src/sim/deep.ts';
import { placeUndertow, tickUndertow } from '../src/sim/undertow.ts';
import {
  requestUndertow,
  undertowPayout,
  winUndertow,
  undertowResult,
  undertowState,
  selectUndertow,
} from '../src/game/undertow.ts';
const part = process.argv[3] || 'all';
assert(['rules', 'power', 'bosses', 'encounter', 'all'].includes(part));
const run = (s: string) => part === 'all' || part === s;
const hero = (cls: string) =>
  load('scripts/fixtures/' + cls + '_65.json', { mode: 'zone', zone: 18 });
R.s = 881;
if (run('rules')) {
  const saved = hero('arcanist');
  delete saved.x.undertow;
  winUndertow(saved, 0, 6);
  winUndertow(saved, 0, 6);
  assert.equal(undertowState(saved).reserve, 9);
  assert(requestUndertow(saved, 1));
  assert.equal(undertowPayout(saved, 2, 0), 2);
  assert.equal(undertowState(saved).reserve, 9);
  assert.equal(undertowPayout(saved, 2, 18), 1);
  assert.equal(undertowState(saved).reserve, 9 - 4);
  assert.equal(undertowState(saved).target, -1);
  const s = hero('arcanist');
  delete s.x.undertow;
  repair(s);
  assert.equal(undertowResult(s).mods, '');
  s.x.undertow = {
    chosen: [33, '', 0, 0, 3],
    copies: [-8, 2.1, Infinity, 99],
    manual: 'false',
  };
  repair(s);
  assert.deepEqual(undertowState(s).chosen, [3]);
  assert.equal(undertowState(s).manual, false);
  for (let i = 0; i < 12; i++) {
    winUndertow(s, i, 5);
    assert.equal(undertowState(s).copies[i], 3);
  }
  const a = undertowState(s);
  assert.equal(a.chosen.length, 3);
  assert(selectUndertow(s, a.chosen[0]));
  const before = [...a.chosen];
  winUndertow(s, 5);
  assert.deepEqual(a.chosen, before);
  assert(!selectUndertow(s, 80));
  assert(Number.isFinite(computeHero(s).dps));
  console.log('undertow rules ok');
}
if (run('power'))
  for (const cls of ['duelist', 'arcanist', 'reaver']) {
    const s = hero(cls);
    const before = computeHero(s);
    for (let i = 0; i < 12; i++) winUndertow(s, i, 3);
    const after = computeHero(s);
    assert(after.dps > 0 && Number.isFinite(after.dps));
    console.log(
      'undertow power',
      cls,
      undertowState(s).chosen,
      Math.round(100 * (after.dps / before.dps - 1)) + '% sheet',
    );
  }
if (run('encounter'))
  for (const cls of ['duelist', 'arcanist', 'reaver']) {
    let wins = 0;
    for (const zone of [16, 19, 22]) {
      const s = hero(cls);
      s.zone = zone;
      const w = new World(s);
      w.headless = true;
      const f = placeUndertow(w, w.h.x, w.h.y, 0);
      w.undertowSites = [f];
      for (let i = 0; i < 2100 && f.st !== 9; i++) {
        w.tick(1 / 30);
        w.fx.length = 0;
        assert(Number.isFinite(w.h.x + w.h.y));
      }
      assert.equal(f.st, 9);
      if (undertowState(s).wins) wins++;
    }
    console.log('undertow encounter', cls, wins, 'wins in 3');
  }
if (run('bosses'))
  for (const id of ['undertowmaster', 'undertowfinal']) {
    const s = hero('arcanist');
    s.mode = 'rift';
    s.cur.omen_undertowfinal = 4;
    s.rift = id === 'undertowfinal' ? openPin(s, id) : makeRift(18, R, 0);
    s.rift.boss = id;
    const w = new World(s);
    w.headless = true;
    const m = w.bossMon!;
    assert.equal(m.boss!.id, id);
    for (const k of m.boss!.atks)
      if (k.startsWith('undertow')) {
        const n = w.teles.length;
        deepAtk(w, m, k, 1, () => {});
        assert(w.teles.length > n);
      }
    console.log(id, 'telegraphs', w.teles.length);
  }
import { scoreUndertow } from '../src/sim/undertow.ts';
if (run('rules')) {
  const w = new World(hero('arcanist'));
  w.headless = true;
  const f = placeUndertow(w, w.h.x, w.h.y, 0);
  w.undertowSites = [f];
  tickUndertow(w, 1 / 30);
  const six = w.mons.filter((m) => m.pack === f.pack);
  assert.equal(six.length, 6);
  assert(
    six.every(
      (m) => m.fam.startsWith('undertowmob') && !m.name.includes('Diver'),
    ),
  );
  let cases = 0;
  function check(order: typeof six, left: typeof six) {
    if (left.length) {
      for (const next of left)
        check(
          [...order, next],
          left.filter((m) => m !== next),
        );
      return;
    }
    Object.assign(f, { left: 6, seen: [], groups: [0, 0, 0], score: 0, t: 12 });
    scoreUndertow(w, { ...order[0], minion: true });
    for (const m of order.slice(0, 5)) scoreUndertow(w, m);
    assert.equal(f.score, 0);
    scoreUndertow(w, order[5]);
    scoreUndertow(w, order[5]);
    assert.equal(f.score, 1);
    assert.equal(f.left, 0);
    cases++;
  }
  check([], six);
  assert.equal(cases, 720);
  Object.assign(f, {
    left: 12,
    seen: [],
    groups: [0, 0, 0],
    score: 0,
    t: 12.01,
  });
  for (const m of six) {
    scoreUndertow(w, m);
    scoreUndertow(w, { ...m, pack: f.pack + 1, id: m.id + 10000 });
  }
  assert.equal(f.score, 1);
  assert.equal(f.left, 0);
  console.log(
    'Undertow: 720 kill orders, duplicate and minion exclusions, exact deadline and overlapping waves passed',
  );
}
