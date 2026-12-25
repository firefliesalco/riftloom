// node scripts/t.mjs file.ts : bundles and runs a TypeScript check. Each run has its own temp file, so several can run at once
import { build } from 'esbuild'; import fs from 'fs';
const f = process.argv[2]; const n = `.tmp-${process.pid}.mjs`; const out = 'scripts/' + n;
await build({ entryPoints: [f], bundle: true, format: 'esm', platform: 'node', outfile: out, logLevel: 'error' });
process.on('exit', () => { try { fs.unlinkSync(out); } catch { /* already gone */ } });
await import('./' + n);
