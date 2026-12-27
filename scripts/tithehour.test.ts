import assert from 'node:assert/strict';
import { load, party } from './duo.ts';
import { R } from '../src/core/rng.ts';
import { World } from '../src/sim/world.ts';
import { makeRift } from '../src/data/atlas.ts';
import { openPin } from '../src/data/pinnacle.ts';
import { computeHero } from '../src/game/build.ts';
import { repair } from '../src/game/repair.ts';
import { deepAtk } from '../src/sim/deep.ts';
import { placeTithehour, tickTithehour } from '../src/sim/tithehour.ts';
import {
  requestTithehour,
  tithehourPayout,
  winTithehour,
  tithehourResult,
  tithehourState,
  selectTithehour,
} from '../src/game/tithehour.ts';
const part = process.argv[3] || 'all';
assert(['rules', 'power', 'bosses', 'encounter', 'all'].includes(part));
const run = (s: string) => part === 'all' || part === s;
const hero = (cls: string) =>
  load('scripts/fixtures/' + cls + '_65.json', { mode: 'zone', zone: 18 });
R.s = 881;
if (run('rules')) {
  const saved = hero('arcanist');
  delete saved.x.tithehour;
  winTithehour(saved, 0, 6);
  winTithehour(saved, 0, 6);
  assert.equal(tithehourState(saved).reserve, 9);
  assert(requestTithehour(saved, 1));
  assert.equal(tithehourPayout(saved, 2, 0), 2);
  assert.equal(tithehourState(saved).reserve, 9);
  assert.equal(tithehourPayout(saved, 2, 18), 1);
  assert.equal(tithehourState(saved).reserve, 9 - 5);
  assert.equal(tithehourState(saved).target, -1);
  const s = hero('arcanist');
  delete s.x.tithehour;
  repair(s);
  assert.equal(tithehourResult(s).mods, '');
  s.x.tithehour = {
    chosen: [33, '', 0, 0, 3],
    copies: [-8, 2.1, Infinity, 99],
    manual: 'false',
  };
  repair(s);
  assert.deepEqual(tithehourState(s).chosen, [3]);
  assert.equal(tithehourState(s).manual, false);
  for (let i = 0; i < 12; i++) {
    winTithehour(s, i, 5);
    assert.equal(tithehourState(s).copies[i], 3);
  }
  const a = tithehourState(s);
  assert.equal(a.chosen.length, 3);
  assert(selectTithehour(s, a.chosen[0]));
  const before = [...a.chosen];
  winTithehour(s, 5);
  assert.deepEqual(a.chosen, before);
  assert(!selectTithehour(s, 80));
  assert(Number.isFinite(computeHero(s).dps));
  console.log('tithehour rules ok');
}
if (run('power'))
  for (const cls of ['duelist', 'arcanist', 'reaver']) {
    const s = hero(cls);
    const before = computeHero(s);
    for (let i = 0; i < 12; i++) winTithehour(s, i, 3);
    const after = computeHero(s);
    assert(after.dps > 0 && Number.isFinite(after.dps));
    console.log(
      'tithehour power',
      cls,
      tithehourState(s).chosen,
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
      const f = placeTithehour(w, w.h.x, w.h.y, 0);
      w.tithehourSites = [f];
      for (let i = 0; i < 2100 && f.st !== 9; i++) {
        w.tick(1 / 30);
        w.fx.length = 0;
        assert(Number.isFinite(w.h.x + w.h.y));
      }
      assert.equal(f.st, 9);
      if (tithehourState(s).wins) wins++;
    }
    console.log('tithehour encounter', cls, wins, 'wins in 3');
  }
if (run('bosses'))
  for (const id of ['tithehourmaster', 'tithehourfinal']) {
    const s = hero('arcanist');
    s.mode = 'rift';
    s.cur.omen_tithehourfinal = 4;
    s.rift = id === 'tithehourfinal' ? openPin(s, id) : makeRift(18, R, 0);
    s.rift.boss = id;
    const w = new World(s);
    w.headless = true;
    const m = w.bossMon!;
    assert.equal(m.boss!.id, id);
    for (const k of m.boss!.atks)
      if (k.startsWith('tithehour')) {
        const n = w.teles.length;
        deepAtk(w, m, k, 1, () => {});
        assert(w.teles.length > n);
      }
    console.log(id, 'telegraphs', w.teles.length);
  }
