import assert from 'node:assert/strict';
import { World } from '../src/sim/world.ts';
import { SPEC } from '../src/data/spec.ts';
import { load } from './duo.ts';
import { R } from '../src/core/rng.ts';
R.s = 441;
for (const key of ['last', 'undertow', 'marrow', 'silverprint', 'tithehour']) {
  for (const index of [0, 1]) {
    const s = load(
      key === 'marrow'
        ? 'scripts/fixtures/duelist_65.json'
        : 'scripts/fixtures/arcanist_65.json',
      {
        mode: 'zone',
        zone: 18,
      },
    );
    for (const slot of s.slots) {
      slot.skill = null;
      slot.sup = slot.sup.map(() => null);
    }
    const id = key + 'skill' + index,
      aura = key + 'skill2';
    for (const k of [id, aura]) {
      s.skills[k] = { lvl: 18, xp: 0, spec: {} };
      assert.ok(SPEC[k].length >= (k === aura ? 20 : 34));
    }
    s.slots[0].skill = id;
    s.auras = [aura];
    const w = new World(s);
    w.headless = true;
    assert.ok(w.hero.aurasOn.includes(aura));
    const m = w.mk(key + 'mob0', w.h.x + 2, w.h.y, 0, 430);
    m.awake = true;
    m.max = m.hp = 1e8;
    for (let t = 0; t < 240; t++) {
      w.tick(1 / 30);
      w.fx.length = 0;
      assert(Number.isFinite(m.hp + w.h.hp + w.hero.dps));
      if (w.useN[0] && m.hp < m.max) break;
    }
    assert(w.useN[0] > 0, id + ' should cast');
    assert(m.hp < m.max, id + ' should hurt an enemy');
    console.log(id, 'auto cast, damage, tree and aura ok');
  }
}
