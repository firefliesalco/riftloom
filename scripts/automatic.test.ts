import assert from 'node:assert/strict';
import { World } from '../src/sim/world.ts';
import { load } from './duo.ts';
import { placeLast, tickLast, scoreLast } from '../src/sim/last.ts';
import {
  placeUndertow,
  tickUndertow,
  scoreUndertow,
} from '../src/sim/undertow.ts';
import { placeMarrow, tickMarrow, scoreMarrow } from '../src/sim/marrow.ts';
import {
  placeSilverprint,
  tickSilverprint,
  scoreSilverprint,
} from '../src/sim/silverprint.ts';
import {
  placeTithehour,
  tickTithehour,
  scoreTithehour,
} from '../src/sim/tithehour.ts';

const trials = [
  ['last', placeLast, tickLast, scoreLast, 18],
  ['undertow', placeUndertow, tickUndertow, scoreUndertow, 3],
  ['marrow', placeMarrow, tickMarrow, scoreMarrow, 6],
  ['silverprint', placeSilverprint, tickSilverprint, scoreSilverprint, 6],
  ['tithehour', placeTithehour, tickTithehour, scoreTithehour, 18],
] as const;
for (const [key, create, tick, score, max] of trials) {
  const w = new World(
    load('scripts/fixtures/duelist_65.json', { mode: 'zone', zone: 18 }),
  );
  w.headless = true;
  for (const order of ['forward', 'backward', 'grouped', 'expired']) {
    const site = create(w, w.h.x, w.h.y, 1);
    Object.assign(w, { [key + 'Sites']: [site] });
    const offset = w.mons.length;
    for (let wave = 0; wave < 3; wave++) {
      site.t = wave * 9;
      tick(w, 1 / 30);
      const targets = w.mons.slice(offset + wave * 6);
      assert.equal(targets.length, 6);
      if (order === 'backward') targets.reverse();
      if (order === 'grouped')
        targets.sort((a, b) => a.fam.localeCompare(b.fam));
      site.t = order === 'expired' ? 37 : wave * 9 + 2;
      for (const m of targets) {
        m.x += 100;
        m.y -= 80;
        score(w, m);
        score(w, m);
      }
    }
    assert.equal(site.left, 0);
    assert.equal(site.score, order === 'expired' ? 0 : max, key + ' ' + order);
    site.t = 38;
    tick(w, 1 / 30);
    assert.equal(site.st, 9);
    assert.equal(w.held, null);
  }
  console.log(
    key,
    'automatic waves, reversed kills, grouped kills, arbitrary positions, expiry and release ok',
  );
}
import { party } from './duo.ts';
const team = party(
  ['duelist', 'arcanist'].map((name) =>
    load('scripts/fixtures/' + name + '_65.json', { mode: 'zone', zone: 18 }),
  ),
  80,
);
for (let i = 0; i < 24; i++) team.step();
assert.deepEqual(team.errs, []);
const [host, guest] = team.ws;
for (const [key, create] of trials) {
  const f = create(host, host.h.x, host.h.y, 0);
  Object.assign(f, { st: 0, wave: 2, t: 10, score: 1, groups: [6, 4, 0] });
  host[key + 'Sites'] = [f];
  team.host[(key + 'Sync') as keyof typeof team.host] instanceof Function ||
    assert.fail(key);
  (team.host as any)[key + 'Sync']();
  team.host.gift(key + ':7:0:1', f.x, f.y, 2);
  for (let i = 0; i < 10; i++) team.step();
  const received = guest[key + 'Sites'][0];
  assert.equal(received.seed, f.seed, key);
  assert.equal(received.wave, 2, key);
  if (key === 'undertow') assert.deepEqual(received.groups, [6, 4, 0]);
  assert.equal(guest.s.x[key].copies[7], 2, key);
  assert.equal(guest.s.x[key].wins, 1, key);
  host[key + 'Sites'] = [];
  host.held = null;
  console.log(key, 'party progress and guest award ok');
}
