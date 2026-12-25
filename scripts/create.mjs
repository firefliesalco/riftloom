// node scripts/create.mjs : screenshots the creation screen for a few classes
import puppeteer from 'puppeteer-core'; import path from 'path';
const b = await puppeteer.launch({ executablePath: 'C:/Program Files/Google/Chrome/Application/chrome.exe', headless: 'new', args: ['--use-angle=d3d11', '--enable-gpu', '--ignore-gpu-blocklist', '--allow-file-access-from-files', '--mute-audio'] });
const p = await b.newPage(); p.on('pageerror', e => console.log('ERR', e.message)); p.on('console', m => { if (m.type() !== 'log') console.log(m.text().slice(0, 200)); }); await p.setViewport({ width: 1500, height: 900 }); await p.goto('file:///' + path.resolve('index.html').replace(/\\/g, '/')); const zz = t => new Promise(r => setTimeout(r, t));
for (const [i, n] of [[0], [1], [4]].entries()) { await p.evaluate(k => document.querySelectorAll('.cls button')[k].click(), n[0]); await zz(760); await p.screenshot({ path: `shots/c${i}.jpg`, type: 'jpeg', quality: 88 }); }
await p.evaluate(() => [...document.querySelectorAll('#create button')].pop().click()); await zz(1500); console.log('started', await p.evaluate(() => window.__loom.s?.cls)); await b.close();
