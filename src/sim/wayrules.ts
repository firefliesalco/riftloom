/** what Uniques do with Afterglows, Ties and Attendants: sim/ways.ts and data/attend.ts */
import { law } from './laws.ts'; import { isTied } from './ways.ts';
law('u_glow', 'Your Afterglows last # seconds longer', .01, { ehp: .01 });
law('u_afterlight', 'You deal #% more Damage for each Afterglow on you, up to 5', .02, { pre: (w, v) => 1 + v / 100 * Math.min(5, (w.L.glowN as number) || 0), tick(w) { const G = (w.L.glow || {}) as Record<string, number>; let c = 0; for (const k in G) if (G[k] > w.time) c++; w.L.glowN = c; } });
law('u_bindings', 'Tied Enemies take #% more Damage, and a Tie to one that dies passes to another nearby', .006, { pre: (w, v, m) => isTied(w, m) ? 1 + v / 100 : 1, kill(w, _v, m) { const q = (m.law as any)?.tie; if (!q || q.t < w.time) return; for (const o of w.near(m.x, m.y, 6)) if (o !== m && !o.dead && !isTied(w, o)) { q.g.push(o); (o.law ??= {} as any).tie = q; w.emit({ t: 'tie', x0: m.x, y0: m.y, x1: o.x, y1: o.y, id: o.id, id2: o.id, dur: 1 }); break; } } });
law('u_livery', 'What Attendants lend is #% stronger', .003, {});
