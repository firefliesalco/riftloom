import fs from 'fs';
import path from 'path';

const srcPath = process.argv[2] || '/tmp/riftloom/game.js';
const outPath = process.argv[3] || path.resolve('public/riftloom-core.js');

let code = fs.readFileSync(srcPath, 'utf8');

function replaceOnce(needle, replacement, label) {
  const idx = code.indexOf(needle);
  if (idx === -1) {
    throw new Error(`[build-core] Anchor NOT FOUND for ${label}: ${needle.slice(0, 80)}`);
  }
  const idx2 = code.indexOf(needle, idx + 1);
  if (idx2 !== -1) {
    throw new Error(`[build-core] Anchor NOT UNIQUE for ${label}: ${needle.slice(0, 80)}`);
  }
  code = code.slice(0, idx) + replacement + code.slice(idx + needle.length);
  console.log(`[build-core] OK: ${label}`);
}

function replaceAtOccurrence(needle, replacement, occurrenceIndex, label) {
  let pos = -1;
  for (let i = 0; i <= occurrenceIndex; i++) {
    pos = code.indexOf(needle, pos + 1);
    if (pos === -1) {
      throw new Error(`[build-core] Occurrence #${occurrenceIndex} NOT FOUND for ${label}`);
    }
  }
  code = code.slice(0, pos) + replacement + code.slice(pos + needle.length);
  console.log(`[build-core] OK: ${label} (occ #${occurrenceIndex})`);
}

// 1. Register custom modifier/unique hooks B(...) right before Ce/Uniques
replaceOnce(
  'var Ce={},Z=',
  'window.__riftloomExt?.registerModifiers?.({B,me,ee,_,Hn,Oo});var Ce={},Z=',
  'registerModifiers'
);

// 2. Register new Uniques right before $n Currencies
replaceOnce(
  'var $n={},Ca=',
  'window.__riftloomExt?.registerUniques?.({Z,mr,Ar,Ce});var $n={},Ca=',
  'registerUniques'
);

// 3. Register new Currencies right after Ca("lead",...)
replaceOnce(
  'Ca("lead","Lead",0,28,"#a8c8ff","quill","Writes a Line on an item. Comes with every Word you win. See Forge > Lines.");',
  'Ca("lead","Lead",0,28,"#a8c8ff","quill","Writes a Line on an item. Comes with every Word you win. See Forge > Lines.");window.__riftloomExt?.registerCurrencies?.({Ca,$n});',
  'registerCurrencies'
);

// 4. Register new Skills and Skill Trees right before Ph/Dh validation
replaceOnce(
  'for(let t in Ie)if(!Ph[t])throw new Error("no tree for "+t);',
  'window.__riftloomExt?.registerSkills?.({st,Ph,Ie,de});for(let t in Ie)if(!Ph[t])throw new Error("no tree for "+t);',
  'registerSkills'
);

// 5. Register new Loom (Atlas) branches right after ko(18,...)
replaceOnce(
  'function dG(t){return[]}',
  'window.__riftloomExt?.registerLoomNodes?.({ko,zl,S3});function dG(t){return[]}',
  'registerLoomNodes'
);

// 6. Register new Convergence Bosses in Ft & Ke (and exclude league convergences from base Uo)
replaceOnce(
  '}},Uo=Object.values(Ft).filter(t=>',
  '}};window.__riftloomExt?.registerBosses?.({Ft,Vn,Ke});var Uo=Object.values(Ft).filter(t=>!(window.__riftloomExt?.leagueBossIds?.includes(t.id))&&',
  'registerBosses'
);

// 7. Register new Leagues right before di=kx[kx.length-1]
replaceOnce(
  '],di=kx[kx.length-1]',
  ',...(window.__riftloomExt?.getLeagues?.()||[])],di=kx[kx.length-1]',
  'registerLeagues'
);

// 8. Register custom VFX event names in pZ
replaceOnce(
  'var pZ=new Set("wordhit ',
  'var pZ=new Set("belltoll bellwave bellpeal saltsurvey saltcairn saltchart waxmelt waxeffigy waxburst wordhit ',
  'registerEvents'
);

// 9. Register static hero modifiers inside jle(t)
replaceOnce(
  'e.add(dG(t)),e.add(XU(t)),',
  'e.add(dG(t)),e.add(XU(t)),(()=>{let _m=window.__riftloomExt?.getHeroStaticMods?.(t);if(_m)e.add(ae(_m));})(),',
  'getHeroStaticMods'
);

// 10. Register dynamic hero combat modifiers inside World.rebuild()
replaceOnce(
  '[R5(this),mj(this),hue(this)].filter(Boolean).join("; ")',
  '[R5(this),mj(this),hue(this),window.__riftloomExt?.getWorldDynamicMods?.(this)].filter(Boolean).join("; ")',
  'getWorldDynamicMods'
);

// 11. World constructor init for new encounter arrays
replaceOnce(
  'this.deals=[],this.quills=[],',
  'this.deals=[],this.quills=[],this.bells=[],this.surveys=[],this.braziers=[],this.trials=[],',
  'worldInitArrays'
);

// 12. Zone reset nZ(t) for new encounter arrays
replaceOnce(
  't.deals=[],t.quills=[],',
  't.deals=[],t.quills=[],t.bells=[],t.surveys=[],t.braziers=[],t.trials=[],',
  'zoneResetArrays'
);

// Before level 5 only run the featured encounter. Keep base league gates intact.
replaceOnce('||t.lvl<5)return;let e=t.s.mode==="rift",n=t.map.packs.filter',
  '||t.lvl<5){if(t.lvl<5&&t.s.mode!=="rift"&&ln(di.id,t.s))window.__riftloomExt?.onZoneSpawn?.(t,{isRift:false,roll:Math.floor,loom:()=>0,pickPack:()=>t.map.packs.find(p=>p.d>8)||t.map.packs[0],ln,_});return}let e=t.s.mode==="rift",n=t.map.packs.filter',
  'earlyFeatured');
// 13. Zone spawn nZ(t) right after t.quills.push(...)
replaceOnce(
  't.quills.push(Dj(t,c.x,c.y,t.quills.length))}',
  't.quills.push(Dj(t,c.x,c.y,t.quills.length))}window.__riftloomExt?.onZoneSpawn?.(t,{isRift:e,roll:r,loom:a,pickPack:i,ln,_});',
  'onZoneSpawn'
);

// 14. World.step right after Oj(this,e),
replaceOnce(
  'Hj(this,e),Oj(this,e),',
  'Hj(this,e),Oj(this,e),window.__riftloomExt?.onWorldStep?.(this,e,{dist:$,_,oo,ln}),',
  'onWorldStep'
);

// 15. Hero auto-play targeting for new league encounters
replaceOnce(
  'this.deals.find(d=>d.st<9)||this.quills.find(d=>d.st<9)',
  'this.deals.find(d=>d.st<9)||this.quills.find(d=>d.st<9)||this.bells.find(d=>d.st<9)||this.surveys.find(d=>d.st<9)||this.braziers.find(d=>d.st<9)||this.trials.find(d=>d.st<9)',
  'heroAutoTarget'
);

// 16. 3D Renderer draw loop right after this.ink.draw(...)
replaceOnce(
  'this.ink.draw(this.w.quills||[],e,this.time,(r,o,s,l,c,d,h)=>this.glowQ(O[r],o,s,l,c,d,h)),',
  'this.ink.draw(this.w.quills||[],e,this.time,(r,o,s,l,c,d,h)=>this.glowQ(O[r],o,s,l,c,d,h)),window.__riftloomExt?.onRender3D?.(this,e,{O,D,glowQ:(r,o,s,l,c,d,h)=>this.glowQ(O[r],o,s,l,c,d,h)}),',
  'onRender3D'
);

// 17. VFX event handler (occurrence #0 of case"penstop": is in XE renderer)
replaceAtOccurrence(
  'case"penstop":',
  'case"belltoll":case"bellwave":case"bellpeal":case"saltsurvey":case"saltcairn":case"saltchart":case"waxmelt":case"waxeffigy":case"waxburst":window.__riftloomExt?.onVfxEvent?.(this,e,{n,O,D,a});break;case"penstop":',
  0,
  'onVfxEvent'
);

// 18. Audio event handler (occurrence #1 of case"penstop": is in JE audio synth)
replaceAtOccurrence(
  'case"penstop":',
  'case"belltoll":case"bellwave":case"bellpeal":case"saltsurvey":case"saltcairn":case"saltchart":case"waxmelt":case"waxeffigy":case"waxburst":window.__riftloomExt?.onAudioEvent?.(this,e);break;case"penstop":',
  1,
  'onAudioEvent'
);

// 19. Custom SVG Icons right before piston:te(
replaceOnce(
  'piston:te(',
  '...(window.__riftloomExt?.getIcons?.({te,he,ie,ht})||{}),piston:te(',
  'getIcons'
);

// 20. Forge sig + Forge tabs + Forge render
replaceOnce(
  '(Pa==="line"?jee(t):"")+',
  '(Pa==="line"?jee(t):"")+(window.__riftloomExt?.getForgeSig?.(Pa,t)||"")+',
  'getForgeSig'
);
replaceOnce(
  'e.level>=K1&&e.x.lines&&n.push(["line","Lines"]),',
  'e.level>=K1&&e.x.lines&&n.push(["line","Lines"]),window.__riftloomExt?.addForgeTabs?.(n,e),',
  'addForgeTabs'
);
replaceOnce(
  'if(Pa==="line")return Yee(t);',
  'if(Pa==="line")return Yee(t);if(window.__riftloomExt?.renderForgeTab?.(Pa,t,{T,u,X,fn,De,ae,at,un}))return;',
  'renderForgeTab'
);

// 21. Zone HUD overlay (Zee)
replaceOnce(
  'let n=(t.quills||[]).find(i=>i.st===0||i.st===1);return n&&',
  'window.__riftloomExt?.addZoneHud?.(t,e,{u});let n=(t.quills||[]).find(i=>i.st===0||i.st===1);return n&&',
  'addZoneHud'
);

// 22. Guide chapters (cre) + Patch Notes tab inside Guide (dre)
replaceOnce(
  'Every Strength you have opened stays open, so you can hunt at whichever suits you."]],dre=',
  'Every Strength you have opened stays open, so you can hunt at whichever suits you."],...(window.__riftloomExt?.getGuideChapters?.()||[])],dre=',
  'getGuideChapters'
);
replaceOnce(
  '["help","How it works"]]',
  '["help","How it works"],["notes","Patch Notes"]]',
  'guidePatchNotesTab'
);
replaceOnce(
  'if(Lp==="gold"){ire(t);return}',
  'if(Lp==="gold"){ire(t);return}if(Lp==="notes"){window.__riftloomExt?.renderPatchNotes?.(t,{u,X,De,un,T});return}',
  'guidePatchNotesRender'
);

// 23. Save repair hook in $X(t)
replaceOnce(
  'function $X(t){let e=0,',
  'function $X(t){let e=0;e+=(window.__riftloomExt?.repairSave?.(t)||0);let ',
  'repairSave'
);

fs.mkdirSync(path.dirname(outPath), { recursive: true });
fs.writeFileSync(outPath, code, 'utf8');
console.log(`[build-core] Wrote ${outPath} (${(code.length / 1024 / 1024).toFixed(2)} MB)`);
