// what happens to a player who never opens a panel (none) or only equips upgrades every 5 minutes (gear)
import { World } from '../src/sim/world.ts'; import { newSave } from '../src/game/state.ts'; import { equipBest } from '../src/game/advisor.ts';
const [mode, cls, sk] = process.argv.slice(2); const s = newSave(cls, 'T', sk); const w = new World(s); w.headless = true; const m: string[] = []; const t0 = performance.now(); let zl = 0, zi = 0;
for (let i = 0; i < 60 * 1800; i++) { w.tick(1 / 30); w.fx.length = 0; if (mode === 'gear' && i % 9000 === 0) { equipBest(s); w.dirty = true; } if (s.maxZone !== zl) { zl = s.maxZone; zi = i; } if (i % 18000 === 17999) m.push(`${(i + 1) / 1800}m L${s.level} z${s.zone}/${s.maxZone} d${s.stats.deaths || 0} k${s.stats.kills || 0}`); if (i % 1800 === 0 && performance.now() - t0 > 50000) break; }
console.log(mode, cls, sk, '|', m.join(' | '));
