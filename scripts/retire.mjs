// node scripts/retire.mjs : retires a real endgame hero with mouse clicks, then checks what the next hero inherits
import puppeteer from 'puppeteer-core'; import path from 'path'; import fs from 'fs';
const b = await puppeteer.launch({ executablePath: 'C:/Program Files/Google/Chrome/Application/chrome.exe', headless: 'new', args: ['--use-angle=d3d11', '--enable-gpu', '--ignore-gpu-blocklist', '--allow-file-access-from-files', '--mute-audio', '--autoplay-policy=no-user-gesture-required'] });
const errs = []; let fails = 0; const ok = (n, c, x = '') => { if (!c) fails++; console.log(c ? 'ok  ' : 'FAIL', n, x); }; const zz = t => new Promise(r => setTimeout(r, t));
const p = await b.newPage(); p.on('pageerror', e => errs.push((e.stack || e.message).slice(0, 400))); p.on('dialog', d => d.accept());
await p.setViewport({ width: 1500, height: 900 }); await p.goto('file:///' + path.resolve('index.html').replace(/\\/g, '/')); await zz(700);
const btn = async (t, root = 'body', n = 0) => { const h = await p.evaluateHandle((t, root) => [...document.querySelectorAll(root + ' button')].find(x => x.textContent.trim().startsWith(t) && !x.disabled && x.offsetParent), t, root); const e = h.asElement(); if (!e) { if (n > 12) return false; await zz(150); return btn(t, root, n + 1); } try { await e.click(); } catch { return n < 4 ? btn(t, root, n + 1) : false; } await zz(150); return true; };
const st = f => p.evaluate(f);
const save = fs.readFileSync('shots/end_ember.json', 'utf8');
await p.evaluate(t => { window.__noSave = true; localStorage.setItem('riftloom.save.v1', t); }, save); await p.reload(); await zz(2500);
ok('old hero loads', await st(() => window.__loom.s?.level >= 60));
await btn('Hero'); ok('ancestors tab', await btn('Ancestors', '#panel'));
const ids = Math.min(3, (await p.$$('#panel .bag .it')).length);
for (let i = 0; i < ids; i++) { for (let k = 0; ; k++) { const e = (await p.$$('#panel .bag .it'))[i]; try { await e.click(); break; } catch (x) { /* the bag was drawn again in between */ if (k > 4) throw x; await zz(100); } } await zz(150); }
await st(() => window.__loom.G.draw()); await zz(300); /* loot redraws the panel: the choice must survive it */
ok('retire button', await btn('Retire', '#panel')); ok('confirm names the heirlooms', await st(() => document.querySelector('.modal')?.textContent.includes('Passed down')) ); ok('confirm', await btn('Weave them in', '.modal')); await zz(2500);
ok('create screen returns', await st(() => !!document.querySelector('#create')));
const L = await st(() => window.__loom.loom.LOOM); ok('one ancestor stored', L.anc.length === 1, L.anc[0]?.skill); ok('heirlooms stored', L.heir.length === ids, L.heir.length);
await st(() => { [...document.querySelectorAll('#create button')].pop().click(); }); await zz(1500);
const n = await st(() => { const s = window.__loom.s; return { lvl: s?.level, inv: s?.inv.length, sup: Object.keys(s?.sup || {}).length, seats: s?.x.seats, heir: window.__loom.loom.LOOM.heir.length, codex: Object.keys(s?.codex || {}).length }; });
ok('new hero starts over', n.lvl <= 2, JSON.stringify(n)); ok('heirlooms in the bag', n.inv >= ids); ok('threads known', n.sup > 5); ok('heirlooms given once', n.heir === 0);
ok('no spirit before level 8', await st(() => !window.__loom.w.allies.some(a => a.kind === 'spirit')));
await st(() => { window.__loom.s.level = 8; window.__loom.w.rebuild(); }); await zz(300);
ok('spirit joins at level 8', await st(() => window.__loom.w.allies.some(a => a.kind === 'spirit')));
await p.reload(); await zz(2000);
ok('survives a reload', await st(() => window.__loom.loom.LOOM.anc.length === 1 && window.__loom.s?.level >= 8 && window.__loom.w.allies.some(a => a.kind === 'spirit')));
await b.close(); console.log(errs.length ? 'ERRORS ' + errs.slice(0, 4).join('\n') : 'no page errors', fails ? fails + ' FAILED' : 'ALL OK'); process.exit(fails || errs.length ? 1 : 0);
