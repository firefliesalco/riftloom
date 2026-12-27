import assert from 'node:assert/strict';
import { ATLAS } from '../src/data/atlas.ts';
import { EXT } from '../src/leagues/index.ts';
import { M } from '../src/core/stats.ts';
for (const a of ATLAS) for(const b of ATLAS) if(a!==b) assert.ok(Math.hypot(a.x-b.x,a.y-b.y)>45,a.id+' '+b.id);
const builds=new Set();
for(const plotted of [['north','south','east'],['east','west','north'],['zenith','nadir','west'],['north','east','zenith']])
for(const t of ['soft','hard','gilded','mixed']){
 const s:any={eq:{},x:{salt:{plotted,bearings:Object.fromEntries(plotted.map(k=>[k,1]))},wax:{charter:(t==='mixed'?['hard','soft','gilded']:[t,t,t]).map(temper=>({mould:'flame',rank:1,temper}))}}};
 EXT.repairSave(s);const txt=EXT.getHeroStaticMods(s);M(txt);builds.add(txt);
 assert.equal(EXT.getWorldDynamicMods({L:{waxRt:{warmUntil:30},saltRt:{sightUntil:30}},time:3}),'');
}
assert.equal(builds.size,16);console.log('16 persistent loadouts and',ATLAS.length,'Chart positions ok');
