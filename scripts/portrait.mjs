// node scripts/portrait.mjs [boss,boss...] : a close look at each Boss standing by a quiet hero -> shots/_c.jpg
import { spawnSync } from 'child_process'; import fs from 'fs'; const S = fs.readFileSync('scripts/fixtures/arcanist_45.json', 'utf8'); const ids = (process.argv[2] || 'warden,hollowking,pyrelord,seer,rootmother,stormherald,loom,tallow,marrow,ninefold,hunger,thirst').split(',');
fs.writeFileSync('shots/_b.json', JSON.stringify(ids.map(id => ({ name: 'pt_' + id, w: 1500, h: 1000, wait: 4200, n: 1, js: `(()=>{const g=window.__loom;document.querySelector('#create')?.remove();const s=${S};s.mode='rift';s.rift={id:'x',tier:3,theme:'${{ warden: 'moor', hollowking: 'crypt', pyrelord: 'ember', seer: 'frost', rootmother: 'mire', stormherald: 'storm' }[id] || 'moor'}',mods:[],name:'Rift',boss:'${id}',rar:0,pin:${['mirror','seam','spectrum','glazier','whitehart', 'unlit', 'fullhouse', 'keelqueen', 'thirteenth', 'firstcast', 'palefever', 'organ', 'creditor', 'instar', 'faultless', 'toastmaster', 'firstdark', 'hungryhouse', 'numbernine', 'fifthace', 'fullstop', 'blankhand', 'armistice'].includes(id)?`'${id}'`:'undefined'}};s.slots.forEach(q=>q.skill=null);s.auras=s.auras.map(()=>null);g.start(s);g.G.open('');const w=g.w;const b=w.bossMon;w.mons=[b];w.allies=[];w.events=[];w.cast=()=>{};w.tele=()=>{};b.awake=true;const p=w.map.near(b.x-3.2,b.y+1.2);w.h.x=p.x;w.h.y=p.y;const t=w.tick.bind(w);let n=0;w.tick=d=>{w.h.hp=w.hero.life;b.wind=0;b.cd=9;b.dist=0;const x=b.x,y=b.y;t(d);b.x=x;b.y=y;w.projs=[];w.teles=[];w.h.x=p.x;w.h.y=p.y;};return b.name})()` }))));
spawnSync('node', ['scripts/shot.mjs', 'shots/_b.json'], { stdio: 'inherit', timeout: 110000 }); fs.unlinkSync('shots/_b.json'); spawnSync('python', ['-c', `
from PIL import Image
import sys
L=[]
for q in sys.argv[1:]:
    im=Image.open('shots/pt_'+q+'.jpg'); w,h=im.size; im=im.crop((int(w*.36),int(h*.12),int(w*.86),int(h*.72))); L.append(im.resize((620,int(620*im.size[1]/im.size[0]))))
W=4 if len(L)>4 else len(L); H=(len(L)+W-1)//W; o=Image.new('RGB',(620*W,L[0].size[1]*H))
for i,im in enumerate(L): o.paste(im,((i%W)*620,(i//W)*L[0].size[1]))
o.save('shots/_c.jpg',quality=88)`, ...ids], { stdio: 'inherit' });
