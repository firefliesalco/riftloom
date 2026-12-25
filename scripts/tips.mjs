// every skill, Thread, base, Unique and Echo tooltip must open and hold no broken text
import puppeteer from 'puppeteer-core'; import { build } from 'esbuild'; import fs from 'fs';
const js = (await build({ entryPoints: ['scripts/tips_entry.ts'], bundle: true, write: false, format: 'iife' })).outputFiles[0].text;
const b = await puppeteer.launch({ executablePath: 'C:/Program Files/Google/Chrome/Application/chrome.exe', headless: true }); const p = await b.newPage(); await p.goto('about:blank'); await p.evaluate(js);
const o = await p.evaluate(`tips(${fs.readFileSync('scripts/fixtures/ranger_45.json', 'utf8')})`); await b.close(); if (process.env.V) for (const k in o.show) console.log(k, '|', o.show[k]);
for (const q of o.bad.slice(0, 30)) console.log('FAIL', q); console.log(o.bad.length ? `problems ${o.bad.length}` : `${o.n} tooltips ok`); process.exit(o.bad.length ? 1 : 0);
