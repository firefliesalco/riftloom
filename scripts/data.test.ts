import '../src/data/spec.ts'; import '../src/data/uniques.ts'; import '../src/data/items.ts';
import { SPEC } from '../src/data/spec.ts'; import { SUPPORT_LIST } from '../src/data/supports.ts'; import { SKILLS } from '../src/data/skills.ts'; import { UNIQUES, ECHOES } from '../src/data/uniques.ts'; import { BASES, AFFIX_LIST } from '../src/data/items.ts';
import { PNODES, PCLUSTERS, START } from '../src/data/passives.ts';
const seen = new Set([START.arcanist]); const q = [START.arcanist]; while (q.length) { const n = PNODES[q.pop()!]; for (const a of n.adj) if (!seen.has(a)) { seen.add(a); q.push(a); } }
const c: any = {}; for (const n of PNODES) c[n.type] = (c[n.type] || 0) + 1;
console.log('skills', Object.keys(SKILLS).length, 'spec nodes', Object.values(SPEC).reduce((a, b) => a + b.length, 0), 'supports', SUPPORT_LIST.length, 'uniques', Object.keys(UNIQUES).length, 'echoes', Object.keys(ECHOES).length, 'bases', Object.keys(BASES).length, 'affixes', AFFIX_LIST.length);
console.log('passives', PNODES.length, 'clusters', PCLUSTERS.length, 'reachable', seen.size, c, 'maxR', Math.max(...PNODES.map(n => Math.hypot(n.x, n.y))));
