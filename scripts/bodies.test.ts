// every monster and Boss has a body of its own, built on the skeleton its data names, with sound geometry
import '../src/data/pinnacle.ts'; import { BOSSES, MONS } from '../src/data/world.ts'; import '../src/render/beasts.ts'; import { DRESS, baseOf, bossParts } from '../src/render/bosses.ts';
let bad = 0, most = 0, who = ''; const fail = (s: string) => { bad++; console.log('FAIL', s); };
const all: [string, string][] = [...Object.values(MONS), ...Object.values(BOSSES)].map((d: any) => [d.id, d.shape]);
for (const [id, shape] of all) { if (!DRESS[id]) { if (!id.startsWith('rival')) fail(id + ' has no body'); continue; } if (DRESS[id]().base !== shape) fail(`${id} is built as ${DRESS[id]().base}, not ${shape}`); }
for (const id in DRESS) { const ps = bossParts('boss:' + id); let tri = 0, lo = 9; if (baseOf('boss:' + id) !== DRESS[id]().base) fail(id + ' lost its skeleton'); const fns = ps.map(p => p.fn); if (new Set(fns).size !== fns.length) fail(id + ' has a part twice');
  for (const p of ps) { const a = p.geo?.attributes.position?.array as Float32Array; if (!a) { fail(id + ' ' + p.fn + ' has no geometry'); continue; } tri += a.length / 9; for (let i = 0; i < a.length; i++) if (!Number.isFinite(a[i])) { fail(`${id} ${p.fn} has a broken point`); break; } for (let i = 1; i < a.length; i += 3) lo = Math.min(lo, a[i] + p.py); if (p.geo.attributes.color.count !== a.length / 3) fail(id + ' ' + p.fn + ' is missing colour'); }
  if (id in MONS && tri > 1800) fail(`${id} is too detailed for a crowd: ${tri}`); if (tri > most) { most = tri; who = id; } if (lo < -.65) fail(`${id} reaches ${(-lo).toFixed(2)} under the ground`); }
console.log(`${Object.keys(DRESS).length} bodies, most detailed ${who} with ${most} triangles, problems ${bad}`);
