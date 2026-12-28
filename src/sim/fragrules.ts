/** what Uniques do with Fragments, with what is Embedded and with what is Held: sim/fragments.ts */
import { dist } from '../core/rng.ts'; import { law } from './laws.ts'; import { byFrag, embedded, live, take } from './fragments.ts';
law('u_pocket', 'You pick up Fragments by walking within 2.5 metres of them. Each one makes you deal #% more Damage for 4 seconds, up to 10 of them', .05, { tick(w) { const q = (w.L.pocket ??= { n: 0, t: 0 }); if (q.t < w.time) q.n = 0; for (const z of w.zones) if (live(z) && z.t > .3 && dist(z.x, z.y, w.h.x, w.h.y) < 2.5) { take(w, z); q.n = Math.min(10, q.n + 1); q.t = w.time + 4; } }, pre: (w, v) => w.L.pocket?.t > w.time ? 1 + v / 100 * w.L.pocket.n : 1 });
law('u_kinds', 'Every Fragment you create is of a random kind. Enemies within 2 metres of a Fragment take #% more Damage from you', .006, { pre: (w, v, m) => byFrag(w, m.x, m.y, 2) ? 1 + v / 100 : 1 });
law('u_pins', 'Enemies take #% more Damage for each projectile Embedded in them, up to 10', .04, { pre: (w, v, m) => 1 + v / 100 * Math.min(10, embedded(w, m)) });
law('u_brief', 'Held uses are let go at the third instead of the fifth, and skills that Hold deal #% more Damage', .008, { pre: (_w, v, _m, sr) => sr.n.hold ? 1 + v / 100 : 1 });

