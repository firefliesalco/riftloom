import fs from 'fs';
import path from 'path';
import { buildSync } from 'esbuild';

const CORE_MARKER = '/* === RIFTLOOM_CORE_BEGIN === */';
const rootDir = path.resolve('.');
const gameOutPath = path.join(rootDir, 'game.js');
const legacyCorePath = path.join(rootDir, 'public', 'riftloom-core.js');

// 1. Resolve the patched Riftloom core engine body
let coreCode = '';
if (fs.existsSync(legacyCorePath)) {
  coreCode = fs.readFileSync(legacyCorePath, 'utf8');
} else if (fs.existsSync(gameOutPath)) {
  const existing = fs.readFileSync(gameOutPath, 'utf8');
  const idx = existing.indexOf(CORE_MARKER);
  if (idx === -1) {
    throw new Error('Could not locate RIFTLOOM_CORE_BEGIN marker in game.js');
  }
  coreCode = existing.slice(idx + CORE_MARKER.length).replace(/^\r?\n/, '');
} else {
  throw new Error('No Riftloom core source found (expected game.js or public/riftloom-core.js)');
}

// Idempotent helper to apply core upgrades safely
function patchCoreOnce(from, to, label) {
  if (coreCode.includes(to)) return;
  const idx = coreCode.indexOf(from);
  if (idx === -1) {
    throw new Error(`[build-game] Core patch anchor not found for ${label}: ${from.slice(0, 80)}`);
  }
  coreCode = coreCode.slice(0, idx) + to + coreCode.slice(idx + from.length);
  console.log(`[build-game] Applied core patch: ${label}`);
}

// === MAX LEVEL 100 -> 200 & SKILL TREE 2x EXPANSION HOOKS ===

// A. Hook expandPassiveTree(lU, cU) right before var Vt=lU.map(...)
patchCoreOnce(
  'var Vt=lU.map(([t,e,n,i,a,r,o,s,l,c],d)=>{',
  'window.__riftloomExt?.expandPassiveTree?.(lU,cU);var Vt=lU.map(([t,e,n,i,a,r,o,s,l,c],d)=>{',
  'expandPassiveTree hook'
);

// B. Extend passive tree canvas background rings (9 -> 22), spokes (2160 -> 5280), and min zoom (.13 -> .055)
const ringsTarget = 'for(let x=1;x<=22;x++)i.strokeStyle=x%3?"#ffffff08":"#e8bf7414",i.beginPath(),i.arc(0,0,x*240,0,7),i.stroke();for(let x=0;x<24;x++){let v=x/24*6.283;i.strokeStyle="#ffffff07",i.beginPath(),i.moveTo(Math.cos(v)*160,Math.sin(v)*160),i.lineTo(Math.cos(v)*5280,Math.sin(v)*5280),i.stroke()}';
if (coreCode.includes('x<=20;x++')) {
  patchCoreOnce(
    'for(let x=1;x<=20;x++)i.strokeStyle=x%3?"#ffffff08":"#e8bf7414",i.beginPath(),i.arc(0,0,x*240,0,7),i.stroke();for(let x=0;x<24;x++){let v=x/24*6.283;i.strokeStyle="#ffffff07",i.beginPath(),i.moveTo(Math.cos(v)*160,Math.sin(v)*160),i.lineTo(Math.cos(v)*4800,Math.sin(v)*4800),i.stroke()}',
    ringsTarget,
    'passive tree background rings & spokes (22)'
  );
} else {
  patchCoreOnce(
    'for(let x=1;x<=9;x++)i.strokeStyle=x%3?"#ffffff08":"#e8bf7414",i.beginPath(),i.arc(0,0,x*240,0,7),i.stroke();for(let x=0;x<24;x++){let v=x/24*6.283;i.strokeStyle="#ffffff07",i.beginPath(),i.moveTo(Math.cos(v)*160,Math.sin(v)*160),i.lineTo(Math.cos(v)*2160,Math.sin(v)*2160),i.stroke()}',
    ringsTarget,
    'passive tree background rings & spokes (22)'
  );
}
if (coreCode.includes('ya=Math.max(.06,')) {
  patchCoreOnce(
    'ya=Math.max(.06,Math.min(1.7,ya*(d.deltaY<0?1.17:1/1.17)))',
    'ya=Math.max(.055,Math.min(1.7,ya*(d.deltaY<0?1.17:1/1.17)))',
    'passive tree min zoom (0.055)'
  );
} else {
  patchCoreOnce(
    'ya=Math.max(.13,Math.min(1.7,ya*(d.deltaY<0?1.17:1/1.17)))',
    'ya=Math.max(.055,Math.min(1.7,ya*(d.deltaY<0?1.17:1/1.17)))',
    'passive tree min zoom (0.055)'
  );
}

// C. Double hero max level (100 -> 200) and rescale R1 & Np so 1->200 matches original 1->100 total XP (~15.51B) & effort
patchCoreOnce(
  '!(i.level>=100))for(i.xp+=e;i.level<100&&i.xp>=R1(i.level);)',
  '!(i.level>=200))for(i.xp+=e;i.level<200&&i.xp>=R1(i.level);)',
  'hero max level 200'
);
patchCoreOnce(
  'Np=t=>5*(1+.55*Math.min(1,Math.max(0,t-20)/15))*(1+.3*(t-1))*Math.pow(1.055,t-1)',
  'Np=t=>{let u=1+(t-1)*99/199;return 5*(1+.55*Math.min(1,Math.max(0,u-20)/15))*(1+.3*(u-1))*Math.pow(1.055,u-1)}',
  'monster XP curve Np (1..200 stretched)'
);
const r1Target = 'R1=t=>{let u=1+(t-1)*99/199;return Math.round(70*Math.pow(u,1.55)*Math.pow(1.088,u-1)*(u>70?Math.pow(1.07,u-70):1)*.476502)}';
const r1Prev = 'R1=t=>Math.round(70*Math.pow(t,1.55)*Math.pow(1.088,Math.min(t-1,99))*(t>70?Math.pow(1.07,Math.min(30,t-70)):1)*(t>100?Math.pow(1.045,t-100):1))';
const r1Orig = 'R1=t=>Math.round(70*Math.pow(t,1.55)*Math.pow(1.088,t-1)*(t>70?Math.pow(1.07,t-70):1))';
if (coreCode.includes(r1Prev)) {
  patchCoreOnce(r1Prev, r1Target, 'hero XP curve R1 (1->200 = old 1->100)');
} else {
  patchCoreOnce(r1Orig, r1Target, 'hero XP curve R1 (1->200 = old 1->100)');
}

// D. Double skill level cap (20 -> 40), add post-100 spec points & skill/support milestones
patchCoreOnce(
  'n0=t=>Math.min(20,2+Math.floor(t/3.4))',
  'n0=t=>Math.min(40,2+Math.floor(t/3.4))',
  'skill level cap 40'
);
patchCoreOnce(
  'cg=(t,e)=>(t.skills[e]?.lvl||0)+(t.level>=30?1:0)+(t.level>=50?2:0)+(t.level>=75?2:0)-1',
  'cg=(t,e)=>(t.skills[e]?.lvl||0)+(t.level>=30?1:0)+(t.level>=50?2:0)+(t.level>=75?2:0)+(t.level>=120?2:0)+(t.level>=160?2:0)+(t.level>=200?2:0)-1',
  'post-100 skill spec points'
);
patchCoreOnce(
  '75:"skill",100:"sup"}',
  '75:"skill",100:"sup",125:"skill",150:"sup",175:"skill",200:"sup"}',
  'post-100 skill/support milestones'
);

// E. Double Rift Tier, Monster Level, and Item Level caps (100 -> 200)
patchCoreOnce(
  'yr=100,c0=480,Em=t=>Math.min(100,72+t)',
  'yr=200,c0=480,Em=t=>Math.min(200,72+t)',
  'rift tier & monster level cap 200'
);
patchCoreOnce('tier:Math.min(100,m)', 'tier:Math.min(200,m)', 'country tier cap 200');
patchCoreOnce('tier:Math.min(100,m0(n.ed)+9)', 'tier:Math.min(200,m0(n.ed)+9)', 'margin tier cap 200');
patchCoreOnce('Math.max(e.ilvl,Math.min(100,t.level))', 'Math.max(e.ilvl,Math.min(200,t.level))', 'ilvl cap 200 (1)');
patchCoreOnce('Math.max(75,Math.min(100,t.level))', 'Math.max(75,Math.min(200,t.level))', 'ilvl cap 200 (2)');
patchCoreOnce('o=Math.min(100,t.lvl+2)', 'o=Math.min(200,t.lvl+2)', 'reward ilvl cap 200');
patchCoreOnce('T8=(t,e)=>Math.min(100,Math.max(zt[e.zone].lvl,t.level-Fr(t).ease))', 'T8=(t,e)=>Math.min(200,Math.max(zt[e.zone].lvl,t.level-Fr(t).ease))', 'zone scale cap 200');
patchCoreOnce('St(Math.min(100,n.lvl+3)', 'St(Math.min(200,n.lvl+3)', 'echo drop ilvl cap 200');
patchCoreOnce('this.lvl=o.inside?Math.min(100,Math.max(od,o.inside.ilvl))', 'this.lvl=o.inside?Math.min(200,Math.max(od,o.inside.ilvl))', 'inside ilvl cap 200');
patchCoreOnce('Math.max(i,Math.min(100,n.level))', 'Math.max(i,Math.min(200,n.level))', 'boss drop ilvl cap 200');
patchCoreOnce('ilvl:Math.min(100,t.level+2)', 'ilvl:Math.min(200,t.level+2)', 'smith ilvl cap 200');
patchCoreOnce('r=>e.maps.filter(o=>o.tier===r).length>=3&&r<100', 'r=>e.maps.filter(o=>o.tier===r).length>=3&&r<200', '3-to-1 map upgrade cap 200');
patchCoreOnce('min:1,max:100,value:i.minIlvl', 'min:1,max:200,value:i.minIlvl', 'filter minIlvl input cap 200');
patchCoreOnce('r.minIlvl=Math.max(1,Math.min(100,+d.target.value||1))', 'r.minIlvl=Math.max(1,Math.min(200,+d.target.value||1))', 'filter minIlvl clamp 200');

// F. Add Select all / Select none button to the Clear by filter modal (H9), skipping protected/locked items (Qb)
patchCoreOnce(
  'u("button",{onclick:()=>o.remove()},"Not now"),ar(e).on?null:u("button",{onclick:()=>{o.remove(),OF(1),H9(t)}},"Write a filter for my build first")',
  '(()=>{let m=n.filter(f=>!Qb(e,f.i)),p=m.length>0&&m.every(f=>i.has(f.i));return u("button",{disabled:!m.length,tip:()=>p?"Moves every item here back to Keep.":"Moves every unlocked item here into Salvage. Locked and special items stay safe.",onclick:()=>{if(p)i.clear();else for(let f of m)i.add(f.i);s()}},p?"Select none":`Select all (${m.length})`)})(),u("button",{onclick:()=>o.remove()},"Not now"),ar(e).on?null:u("button",{onclick:()=>{o.remove(),OF(1),H9(t)}},"Write a filter for my build first")',
  'Clear by filter Select all button'
);

// 2. Bundle the three new TypeScript leagues + passive tree expansion into a self-executing IIFE
const result = buildSync({
  stdin: {
    contents: `import { installRiftloomExtensions } from './src/leagues/index.ts';\ninstallRiftloomExtensions();\n`,
    resolveDir: rootDir,
    loader: 'ts',
  },
  bundle: true,
  format: 'iife',
  target: 'es2022',
  minify: true,
  write: false,
});

const leaguesCode = result.outputFiles[0].text.trim();

// 3. Emit standalone root game.js matching firefliesalco/riftloom structure
const combined = `/* === RIFTLOOM_LEAGUES_BEGIN === */\n${leaguesCode}\n${CORE_MARKER}\n${coreCode}`;
fs.writeFileSync(gameOutPath, combined, 'utf8');
console.log(
  `[build-game] Built game.js (${(combined.length / 1024 / 1024).toFixed(2)} MB | extensions: ${(leaguesCode.length / 1024).toFixed(1)} KB)`
);
