// node scripts/tagfix.mjs : marks the test heroes as belonging to the newest league. Run it once after adding a league to src/data/leagues.ts
import fs from 'fs'; const id = [...fs.readFileSync('src/data/leagues.ts', 'utf8').matchAll(/^\s*\{ id: '([a-z]+)', ver:/gm)].pop()[1]; let n = 0;
for (const f of fs.readdirSync('scripts/fixtures').filter(f => f.endsWith('.json'))) { const p = 'scripts/fixtures/' + f, s = JSON.parse(fs.readFileSync(p, 'utf8')); if (s.x.lg === id) continue; s.x.lg = id; fs.writeFileSync(p, JSON.stringify(s)); n++; } console.log(`${n} heroes now belong to ${id}`);
