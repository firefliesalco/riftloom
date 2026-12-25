// node scripts/gateshot.mjs save.json zone : a strip of frames from clearing a zone to arriving in the next
import { spawnSync } from 'child_process'; import fs from 'fs'; const S = fs.readFileSync(process.argv[2], 'utf8'), Z = +process.argv[3];
fs.writeFileSync('shots/_g.json', JSON.stringify([{ name: 'gate', w: 700, h: 440, wait: 700, n: 10, gap: 130, js: `(()=>{const g=window.__loom;document.querySelector('#create')?.remove();const s=${S};s.mode='zone';s.zone=${Z};s.rules.push='push';g.start(s);g.G.open('');const w=g.w;w.events.length=0;w.shrines.length=0;w.mons=[];w.bossMon=null;w.packsAlive.clear();w.packsLeft=0;return w.zoneName})()` }]));
spawnSync('node', ['scripts/shot.mjs', 'shots/_g.json'], { stdio: 'inherit', timeout: 60000 }); fs.unlinkSync('shots/_g.json');
