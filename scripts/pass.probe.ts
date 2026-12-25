import fs from 'node:fs'; import { bestPath, power } from '../src/game/advisor.ts'; import { PNODES } from '../src/data/passives.ts';
const s = JSON.parse(fs.readFileSync('shots/save_emberlance_arcanist.json','utf8')); console.log('have', s.passives, power(s)); console.log(bestPath(s, 6), bestPath(s, 9)); const st = PNODES[s.passives[0]]; console.log(st);
for (const k of (st as any).adj || (st as any).links || []) console.log(k, PNODES[k], power({ ...s, passives: [...s.passives, k] }) / power(s));
