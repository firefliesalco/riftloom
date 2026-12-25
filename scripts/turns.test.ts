// Bosses turn at 60% and 25% of their Life and answer, but every blow counts in full: nothing stops at the edge of a phase and nothing is ignored after it
// node scripts/t.mjs scripts/turns.test.ts        the check
// node scripts/t.mjs scripts/turns.test.ts time   seconds each hero needs for the Bosses of its level, in the campaign and in Rifts
import { readFileSync } from 'fs'; import { World } from '../src/sim/world.ts'; import { migrate } from '../src/game/state.ts'; import { R } from '../src/core/rng.ts'; import { BOSSES, ZONES } from '../src/data/world.ts';
let bad = 0; const no = (m: string) => { bad++; console.log('FAIL', m); };
const meet = (f: string, id: string | null, zone = 0, tier = 1) => { R.s = 21; const s: any = migrate(JSON.parse(readFileSync(`scripts/fixtures/${f}.json`, 'utf8'))); if (id) { s.mode = 'rift'; s.rift = { id: 'x', tier, theme: 'storm', mods: [], name: 'Test', boss: id, rar: 0 }; } else { s.mode = 'zone'; s.zone = zone; s.maxZone = Math.max(s.maxZone, zone); } const w: any = new World(s); w.headless = true; for (const m of w.mons) if (!m.boss) m.dead = true; w.packsAlive = new Map([[9999, 2]]); const b = w.bossMon; b.awake = true; const p = w.map.near(b.x - 4, b.y + 2); w.h.x = p.x; w.h.y = p.y; return { w, b, s }; };
if (process.argv.includes('time')) {
  for (const f of ['ranger_25', 'templar_25', 'reaver_45', 'arcanist_45', 'duelist_65', 'juggernaut_65']) { const lvl = +f.split('_')[1]; const z = ZONES.filter(q => q.boss && q.lvl <= lvl).at(-1)!; const T: Record<string, number[]> = { act: [], rift: [] };
    for (const [k, id] of [['act', null], ...(lvl >= 65 ? ['wyrm', 'tallow', 'ninefold', ...Object.keys(BOSSES).filter(q => !BOSSES[q].tier && !BOSSES[q].hidden && !BOSSES[q].omen).slice(0, 4)].filter(q => BOSSES[q]).map(q => ['rift', q]) : [])] as [string, string | null][]) for (let r = 0; r < 3; r++) { const { w, b } = meet(f, id, z.idx, 5); R.s = 100 + r; let i = 0; for (; i < 30 * 150 && !b.dead; i++) { w.h.hp = w.hero.life; w.tick(1 / 30); w.fx.length = 0; } T[k].push(i / 30); }
    console.log(f, z.name, Object.entries(T).filter(q => q[1].length).map(([k, a]) => `${k} ${(a.reduce((x, y) => x + y, 0) / a.length).toFixed(1)}s [${a.map(q => q.toFixed(0)).join(' ')}]`).join('  ')); }
  process.exit(0);
}
for (const id in BOSSES) { if (BOSSES[id].hidden) continue;
  /* taken down in even steps: every step lands, and both turns are answered once */ { const { w, b } = meet('templar_65', id); let turns = 0, lost = 0; const real = w.emit.bind(w); w.emit = (e: any) => { if (e.t === 'phase' && e.n) turns++; return real(e); }; for (let i = 0; i < 150 && !b.dead && !b.down; i++) { const h = b.hp, under = b.under; b.shield = 0; w.dmg(b, b.max * .04, null, 'phys', false); if (!under && !b.dead && !b.down && b.hp >= h) lost++; w.tick(1 / 30); w.fx.length = 0; } if (lost) no(`${id} ignored ${lost} blows`); if (turns !== 2) no(`${id} turned ${turns} times`); }
  /* one blow big enough for all of it (the Assayer weighs each blow, that is his own rule) */ if (id !== 'assayer') { const { w, b } = meet('templar_65', id); b.shield = 0; w.dmg(b, 1e18, null, 'phys', false); if (!b.dead && !b.down) no(`${id} lived through a blow far beyond its Life`); }
  /* and the same for a friend's blow */ { const { w, b } = meet('templar_65', id); b.shield = 0; const h = b.hp; w.struck(b, b.max * .5); w.struck(b, b.max * .3); if (Math.abs(h - b.hp - b.max * .8) > b.max * .01) no(`${id} took ${((h - b.hp) / b.max * 100).toFixed(0)}% of 80% from a friend`); }
}
console.log(bad ? 'problems ' + bad : 'turns ok');
