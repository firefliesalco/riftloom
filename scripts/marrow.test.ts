import assert from 'node:assert/strict';
import { load, party } from './duo.ts';
import { R } from '../src/core/rng.ts';
import { World } from '../src/sim/world.ts';
import { makeRift } from '../src/data/atlas.ts';
import { openPin } from '../src/data/pinnacle.ts';
import { computeHero } from '../src/game/build.ts';
import { repair } from '../src/game/repair.ts';
import { deepAtk } from '../src/sim/deep.ts';
import { placeMarrow, tickMarrow } from '../src/sim/marrow.ts';
import {
  requestMarrow,
  marrowPayout,
  winMarrow,
  marrowResult,
  marrowState,
  selectMarrow,
} from '../src/game/marrow.ts';
const part = process.argv[3] || 'all';
assert(['rules', 'power', 'bosses', 'encounter', 'all'].includes(part));
const run = (s: string) => part === 'all' || part === s;
const hero = (cls: string) =>
  load('scripts/fixtures/' + cls + '_65.json', { mode: 'zone', zone: 18 });
R.s = 881;
if (run('rules')) {
  const saved = hero('arcanist');
  delete saved.x.marrow;
  winMarrow(saved, 0, 6);
  winMarrow(saved, 0, 6);
  assert.equal(marrowState(saved).reserve, 9);
  assert(requestMarrow(saved, 1));
  assert.equal(marrowPayout(saved, 2, 0), 2);
  assert.equal(marrowState(saved).reserve, 9);
  assert.equal(marrowPayout(saved, 2, 18), 1);
  assert.equal(marrowState(saved).reserve, 9 - 3);
  assert.equal(marrowState(saved).target, -1);
  const s = hero('arcanist');
  delete s.x.marrow;
  repair(s);
  assert.equal(marrowResult(s).mods, '');
  s.x.marrow = {
    chosen: [33, '', 0, 0, 3],
    copies: [-8, 2.1, Infinity, 99],
    manual: 'false',
  };
  repair(s);
  assert.deepEqual(marrowState(s).chosen, [3]);
  assert.equal(marrowState(s).manual, false);
  for (let i = 0; i < 12; i++) {
    winMarrow(s, i, 5);
    assert.equal(marrowState(s).copies[i], 3);
  }
  const a = marrowState(s);
  assert.equal(a.chosen.length, 3);
  assert(selectMarrow(s, a.chosen[0]));
  const before = [...a.chosen];
  winMarrow(s, 5);
  assert.deepEqual(a.chosen, before);
  assert(!selectMarrow(s, 80));
  assert(Number.isFinite(computeHero(s).dps));
  console.log('marrow rules ok');
}
if (run('power'))
  for (const cls of ['duelist', 'arcanist', 'reaver']) {
    const s = hero(cls);
    const before = computeHero(s);
    for (let i = 0; i < 12; i++) winMarrow(s, i, 3);
    const after = computeHero(s);
    assert(after.dps > 0 && Number.isFinite(after.dps));
    console.log(
      'marrow power',
      cls,
      marrowState(s).chosen,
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
      const f = placeMarrow(w, w.h.x, w.h.y, 0);
      w.marrowSites = [f];
      for (let i = 0; i < 2100 && f.st !== 9; i++) {
        w.tick(1 / 30);
        w.fx.length = 0;
        assert(Number.isFinite(w.h.x + w.h.y));
      }
      assert.equal(f.st, 9);
      if (marrowState(s).wins) wins++;
    }
    console.log('marrow encounter', cls, wins, 'wins in 3');
  }
if (run('bosses'))
  for (const id of ['marrowmaster', 'marrowfinal']) {
    const s = hero('arcanist');
    s.mode = 'rift';
    s.cur.omen_marrowfinal = 4;
    s.rift = id === 'marrowfinal' ? openPin(s, id) : makeRift(18, R, 0);
    s.rift.boss = id;
    const w = new World(s);
    w.headless = true;
    const m = w.bossMon!;
    assert.equal(m.boss!.id, id);
    for (const k of m.boss!.atks)
      if (k.startsWith('marrow')) {
        const n = w.teles.length;
        deepAtk(w, m, k, 1, () => {});
        assert(w.teles.length > n);
      }
    console.log(id, 'telegraphs', w.teles.length);
  }
