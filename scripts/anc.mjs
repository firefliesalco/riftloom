// seats three finished heroes beside `s` (used by stage.mjs and panels.mjs with ANC=1)
export const ANC = `{const mk=(c,n,k,su,asc)=>{const q=g.newSave(c,n,k);q.level=72;q.skills[k].lvl=18;su.forEach(x=>q.sup[x]={rank:3,n:0});q.slots[0].sup=su.concat([null,null,null]).slice(0,5);const A=g.loom.ascs(c)[0];q.asc=A.id;q.ascN=A.nodes.slice(0,3).map(z=>z.id);const a=g.loom.makeAncestor(q,0);g.loom.LOOM.anc.push(a);return a.id;};s.x.seats=[mk('ranger','Fenn','galeshot',['volley']),mk('templar','Ansel','thunderstrike',['volley']),mk('arcanist','Ysolde','starfall',[])];}`;
// TAP=1 gives the hero a full set of patches and lays them
export const TAP = `{s.x.patches=[];for(let i=0;i<30;i++)g.tap.gainPatch(s,g.tap.rollPatch());g.tap.autoWeave(s,g.adv.power,160,24);}`;
