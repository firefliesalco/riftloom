import fs from 'fs';
import path from 'path';
import { buildSync } from 'esbuild';

const CORE_MARKER = '/* === RIFTLOOM_CORE_BEGIN === */';
const rootDir = path.resolve('.');
const gameOutPath = path.join(rootDir, 'game.js');
const legacyCorePath = path.join(rootDir, 'public', 'riftloom-core.js');

// 1. Resolve the patched Riftloom core engine body
let coreCode = '';
if (fs.existsSync(legacyCorePath)) {
  coreCode = fs.readFileSync(legacyCorePath, 'utf8');
} else if (fs.existsSync(gameOutPath)) {
  const existing = fs.readFileSync(gameOutPath, 'utf8');
  const idx = existing.indexOf(CORE_MARKER);
  if (idx === -1) {
    throw new Error('Could not locate RIFTLOOM_CORE_BEGIN marker in game.js');
  }
  coreCode = existing.slice(idx + CORE_MARKER.length).replace(/^\r?\n/, '');
} else {
  throw new Error('No Riftloom core source found (expected game.js or public/riftloom-core.js)');
}

// 2. Bundle the TypeScript leagues into a self-executing IIFE
const result = buildSync({
  stdin: {
    contents: `import { installRiftloomExtensions } from './src/leagues/index.ts';\ninstallRiftloomExtensions();\n`,
    resolveDir: rootDir,
    loader: 'ts',
  },
  bundle: true,
  format: 'iife',
  target: 'es2022',
  minify: true,
  write: false,
});

const leaguesCode = result.outputFiles[0].text.trim();

// 3. Emit standalone root game.js matching firefliesalco/riftloom structure
const combined = `/* === RIFTLOOM_LEAGUES_BEGIN === */\n${leaguesCode}\n${CORE_MARKER}\n${coreCode}`;
fs.writeFileSync(gameOutPath, combined, 'utf8');
console.log(
  `[build-game] Built game.js (${(combined.length / 1024 / 1024).toFixed(2)} MB | leagues: ${(leaguesCode.length / 1024).toFixed(1)} KB)`
);
