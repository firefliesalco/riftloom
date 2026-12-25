// usage: node scripts/sim.mjs <minutes> [class or skill ...]   one process per entry, a few at a time
import { build } from 'esbuild'; import { spawn } from 'node:child_process'; import os from 'node:os'; import fs from 'node:fs';
const [mins = '30', ...only] = process.argv.slice(2); const out = `scripts/.sim-${process.pid}.mjs`;
await build({ entryPoints: ['scripts/sim.ts'], bundle: true, format: 'esm', platform: 'node', outfile: out, logLevel: 'error' });
const jobs = only.length ? only : ['emberlance', 'boneguard', 'galeshot', 'rendarc', 'earthsplitter', 'thunderstrike']; const max = Math.max(1, Math.min(6, Math.floor(os.cpus().length / 2)));
let i = 0; const next = () => new Promise(r => { if (i >= jobs.length) return r(); const p = spawn(process.execPath, [out, mins, jobs[i++]], { stdio: 'inherit' }); p.on('exit', () => next().then(r)); });
await Promise.all(Array.from({ length: max }, next)); fs.unlinkSync(out);
