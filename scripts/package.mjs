// node scripts/package.mjs   builds the game and puts everything a player needs into dist/riftloom-<version>.zip
import fs from 'fs'; import { execFileSync } from 'child_process'; import * as esbuild from 'esbuild';
const v = JSON.parse(fs.readFileSync('package.json', 'utf8')).version, name = `riftloom-${v}`, dir = `dist/${name}`; execFileSync('node', ['scripts/build.mjs'], { stdio: 'inherit' }); fs.mkdirSync(dir, { recursive: true });
for (const f of ['index.html', 'game.js', 'style.css']) fs.copyFileSync(f, `${dir}/${f}`);
// the notices of every library that ends up inside game.js
const r = await esbuild.build({ define: { __BUILD__: '"x"' }, entryPoints: ['src/main.ts'], bundle: true, format: 'iife', write: false, metafile: true, logLevel: 'error' }); const libs = [...new Set(Object.entries(Object.values(r.metafile.outputs)[0].inputs).filter(q => q[1].bytesInOutput > 0).map(q => q[0].match(/.*node_modules\/((?:@[^/]+\/)?[^/]+)/)?.[1]).filter(Boolean))].sort();
fs.writeFileSync(`${dir}/THIRD-PARTY-LICENSES.txt`, 'Riftloom includes these open-source libraries.\n' + libs.map(l => { const d = `node_modules/${l}/`, f = fs.readdirSync(d).find(q => /^licen[sc]e/i.test(q)); if (!f) throw new Error('no licence file for ' + l); return `\n${'='.repeat(70)}\n${l} ${JSON.parse(fs.readFileSync(d + 'package.json', 'utf8')).version}\n${'='.repeat(70)}\n${fs.readFileSync(d + f, 'utf8').trim()}\n`; }).join(''));
fs.writeFileSync(`${dir}/README.txt`, `RIFTLOOM ${v}

TO PLAY
Unzip the whole folder, then double-click index.html.
It runs in your web browser. Use an up-to-date desktop browser with
hardware acceleration on.

GOOD TO KNOW
- Your hero is saved in the browser you play in. Clearing its site data
  deletes the save, so export your hero to a file now and then from the
  game's menus.
- Keep the game open in one tab only. Two tabs overwrite each other's save.
- Progress happens only while the game is open.
- Everything works offline except parties. Those connect players directly
  with each other, through a free public server (PeerJS) that introduces
  them. Everyone in a party needs the same version of the game.

Library licences are in THIRD-PARTY-LICENSES.txt.
`.replace(/\n/g, '\r\n'));
const files = ['README.txt', 'THIRD-PARTY-LICENSES.txt', 'game.js', 'index.html', 'style.css']; execFileSync('C:/Windows/System32/tar.exe', ['-a', '-c', '-f', `${name}.zip`, '-C', name, ...files], { cwd: 'dist', stdio: 'inherit' }); console.log(`${dir}.zip`, (fs.statSync(`${dir}.zip`).size / 1024).toFixed(0) + ' KB', libs.join(', '));
