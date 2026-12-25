import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { runInNewContext } from 'node:vm';
const root = { window: {} };
const bundle = readFileSync('game.js', 'utf8').split(
  '/* === RIFTLOOM_CORE_BEGIN === */',
)[0];
runInNewContext(bundle, root);
const api = root.window.__riftloomExt;
const ids = ['rootwake', 'rimeglass', 'redrelay', 'nighttithe', 'starwatch'];
function create(rift = true, league = 'starwatch', roll = 1) {
  const s = {
    x: { lg: league },
    cur: {},
    mode: rift ? 'rift' : 'campaign',
    level: 50,
  };
  const w = {
    s,
    trials: [],
    bells: [],
    surveys: [],
    braziers: [],
    mons: [],
    h: { x: 0, y: 0 },
    lvl: 50,
    map: { packs: [], near: (x, y) => ({ x, y }) },
    mk(mob, x, y, rar, pack) {
      const m = { mob, x, y, rar, pack };
      this.mons.push(m);
      return m;
    },
    say() {},
    emit() {},
  };
  api.onZoneSpawn(w, {
    isRift: rift,
    ln: (id) => league === id && id === 'starwatch',
    pickPack: () => ({ x: 0, y: 0 }),
    roll: () => roll,
    loom: () => 0,
    _: { range: () => 0 },
  });
  w.bells = [];
  w.surveys = [];
  w.braziers = [];
  return w;
}
function tick(w, dt = 0.1) {
  api.onWorldStep(w, dt, { dist: () => 0, _: { chance: () => true } });
}
test('only Starwatch is featured', () => {
  assert.deepEqual(
    Array.from(api.getLeagues().slice(-5), (x) => x.id),
    ids,
  );
  assert.deepEqual(
    create(false).trials.map((t) => t.id),
    ['starwatch'],
  );
  for (const id of ['eternal', 'wax', ...ids.slice(0, 4)])
    assert.equal(create(false, id).trials.length, 0);
  assert.equal(create(true, 'eternal', 0).trials.length, 0);
});
for (const id of ids)
  test(id + ' pays once, awards Rift Omen and handles timeout', () => {
    const w = create();
    w.trials = w.trials.filter((t) => t.id === id);
    tick(w);
    for (let i = 0; i < 12; i++) {
      for (const m of w.mons) m.dead = true;
      tick(w, 1.4);
    }
    assert.equal(w.trials[0].st, 9);
    assert.ok(w.s.cur[id] >= 3);
    assert.equal(w.s.cur['omen_' + id + 'lord'], 1);
    const copy = { ...w.s.cur };
    tick(w);
    assert.deepEqual(w.s.cur, copy);
    const fail = create();
    tick(fail);
    tick(fail, 30);
    assert.equal(fail.s.cur[id], undefined);
  });
test('twins revive, roots grow, guards cost tribute, beacons regain time', () => {
  const w = create();
  tick(w);
  const [roots, twins, , tithe, beacon] = w.trials;
  twins.units[0].dead = beacon.units[0].dead = true;
  tick(w, 6.1);
  assert.equal(twins.units.length, 3);
  assert.equal(roots.units.length, 8);
  assert.equal(tithe.bonus, 4);
  assert.equal(beacon.time, 8.9);
});
test('broken blessings are removed, valid ranks survive', () => {
  const s = create().s;
  s.x.starwatch = { choice: 0, rank: 5 };
  s.x.redrelay = { choice: 3, rank: 99 };
  api.repairSave(s);
  assert.equal(s.x.redrelay, undefined);
  assert.match(api.getHeroStaticMods(s), /inc aoe 15/);
});
