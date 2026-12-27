import assert from 'node:assert/strict';
import { load, party } from './duo.ts';
import { R } from '../src/core/rng.ts';
import { World } from '../src/sim/world.ts';
import { makeRift } from '../src/data/atlas.ts';
import { openPin } from '../src/data/pinnacle.ts';
import { computeHero } from '../src/game/build.ts';
import { repair } from '../src/game/repair.ts';
import { deepAtk } from '../src/sim/deep.ts';
import { placeSilverprint, tickSilverprint } from '../src/sim/silverprint.ts';
import {
  requestSilverprint,
  silverprintPayout,
  winSilverprint,
  silverprintResult,
  silverprintState,
  selectSilverprint,
} from '../src/game/silverprint.ts';
const part = process.argv[3] || 'all';
assert(['rules', 'power', 'bosses', 'encounter', 'all'].includes(part));
const run = (s: string) => part === 'all' || part === s;
const hero = (cls: string) =>
  load('scripts/fixtures/' + cls + '_65.json', { mode: 'zone', zone: 18 });
R.s = 881;
if (run('rules')) {
  const saved = hero('arcanist');
  delete saved.x.silverprint;
  winSilverprint(saved, 0, 6);
  winSilverprint(saved, 0, 6);
  assert.equal(silverprintState(saved).reserve, 9);
  assert(requestSilverprint(saved, 1));
  assert.equal(silverprintPayout(saved, 2, 0), 2);
  assert.equal(silverprintState(saved).reserve, 9);
  assert.equal(silverprintPayout(saved, 2, 18), 1);
  assert.equal(silverprintState(saved).reserve, 9 - 4);
  assert.equal(silverprintState(saved).target, -1);
  const s = hero('arcanist');
  delete s.x.silverprint;
  repair(s);
  assert.equal(silverprintResult(s).mods, '');
  s.x.silverprint = {
    chosen: [33, '', 0, 0, 3],
    copies: [-8, 2.1, Infinity, 99],
    manual: 'false',
  };
  repair(s);
  assert.deepEqual(silverprintState(s).chosen, [3]);
  assert.equal(silverprintState(s).manual, false);
  for (let i = 0; i < 12; i++) {
    winSilverprint(s, i, 5);
    assert.equal(silverprintState(s).copies[i], 3);
  }
  const a = silverprintState(s);
  assert.equal(a.chosen.length, 3);
  assert(selectSilverprint(s, a.chosen[0]));
  const before = [...a.chosen];
  winSilverprint(s, 5);
  assert.deepEqual(a.chosen, before);
  assert(!selectSilverprint(s, 80));
  assert(Number.isFinite(computeHero(s).dps));
  console.log('silverprint rules ok');
}
if (run('power'))
  for (const cls of ['duelist', 'arcanist', 'reaver']) {
    const s = hero(cls);
    const before = computeHero(s);
    for (let i = 0; i < 12; i++) winSilverprint(s, i, 3);
    const after = computeHero(s);
    assert(after.dps > 0 && Number.isFinite(after.dps));
    console.log(
      'silverprint power',
      cls,
      silverprintState(s).chosen,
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
      const f = placeSilverprint(w, w.h.x, w.h.y, 0);
      w.silverprintSites = [f];
      for (let i = 0; i < 2100 && f.st !== 9; i++) {
        w.tick(1 / 30);
        w.fx.length = 0;
        assert(Number.isFinite(w.h.x + w.h.y));
      }
      assert.equal(f.st, 9);
      if (silverprintState(s).wins) wins++;
    }
    console.log('silverprint encounter', cls, wins, 'wins in 3');
  }
if (run('bosses'))
  for (const id of ['silverprintmaster', 'silverprintfinal']) {
    const s = hero('arcanist');
    s.mode = 'rift';
    s.cur.omen_silverprintfinal = 4;
    s.rift = id === 'silverprintfinal' ? openPin(s, id) : makeRift(18, R, 0);
    s.rift.boss = id;
    const w = new World(s);
    w.headless = true;
    const m = w.bossMon!;
    assert.equal(m.boss!.id, id);
    for (const k of m.boss!.atks)
      if (k.startsWith('silverprint')) {
        const n = w.teles.length;
        deepAtk(w, m, k, 1, () => {});
        assert(w.teles.length > n);
      }
    console.log(id, 'telegraphs', w.teles.length);
  }
