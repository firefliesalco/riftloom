// an older state of the game in a folder of its own: older('v0.22.2' | commit | branch | file.tgz) gives the folder. Used by notes.mjs and depth.mjs
import { spawnSync } from 'child_process'; import fs from 'fs'; import os from 'os'; import path from 'path';
const run = (c, a, o = {}) => { const r = spawnSync(c, a, { encoding: 'utf8', ...o }); if (r.status !== 0) { console.error(c, a.join(' '), '\n', r.stderr || r.error); process.exit(2); } return r.stdout; };
const TAR = process.platform === 'win32' ? 'C:/Windows/System32/tar.exe' : 'tar';
export function older(what) {
  const file = fs.existsSync(what) && fs.statSync(what).isFile(), id = file ? path.basename(what, '.tgz') : run('git', ['rev-parse', '--short=12', what + '^{commit}']).trim(), dir = path.join(os.tmpdir(), 'loomprev_' + id);
  if (!fs.existsSync(dir + '/src/main.ts')) { fs.mkdirSync(dir, { recursive: true }); let t = path.resolve(what); if (!file) { t = path.join(dir, 'a.tar'); run('git', ['archive', '--format=tar', '-o', t, id, 'src', 'scripts', 'package.json']); } run(TAR, ['-xf', t, '-C', dir]); }
  fs.mkdirSync(dir + '/scripts', { recursive: true }); for (const f of ['facts.ts', 't.mjs']) fs.copyFileSync('scripts/' + f, dir + '/scripts/' + f); try { fs.symlinkSync(path.resolve('node_modules'), dir + '/node_modules', 'junction'); } catch { /* there already */ } return dir; }
/** every number and every name of a state of the game, by kind */
export function facts(cwd) { const f = path.join(os.tmpdir(), `loomfacts_${process.pid}_${Math.random().toString(36).slice(2)}.json`); run('node', ['scripts/t.mjs', 'scripts/facts.ts', f], { cwd }); const o = JSON.parse(fs.readFileSync(f, 'utf8')); fs.unlinkSync(f); return o; }
