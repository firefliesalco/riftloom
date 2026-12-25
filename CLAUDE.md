# Riftloom: how to continue

A 3D isometric incremental action RPG for the browser. TypeScript, three.js, peerjs; esbuild makes one `game.js`.
Read `NOTES.md` first: it explains every system, with a bullet per version. `changelogs/` has the patch notes.

## Set up
- Node 22 or newer, then `npm ci`.
- `npm run build` writes `game.js`. Then double-click `index.html`: no server is needed, and that must stay so.
- `npm run check` checks the types.
- Browser checks use Chrome at `C:/Program Files/Google/Chrome/Application/chrome.exe`. Elsewhere, change that path in the scripts.

## New leagues
- Follow `LEAGUES.md` completely. `node scripts/depth.mjs <commit before the league>` counts what a league brings and fails if it is thin.

## Checks
- `node scripts/all.mjs` runs the short core (about a minute). Add the areas touched: `craft fight party ui draw endgame league`. `full` is for big changes to the fight or the rules only.
- One test: `node scripts/t.mjs scripts/<name>.test.ts`.
- Do not edit `src` or `style.css` while checks run. `mouse` and `smithui` can fail to start Chrome in a big run: run them alone. `league` always flags two names, "The Merry Drowning" and "Never Twice": these are fine.
- Pictures: `node scripts/_bagshot.mjs scripts/fixtures/whole_90.json` and the other `*shot*.mjs` write to `shots/`. Run `node scripts/t.mjs scripts/_items.ts` first for `_bagshot`.

## Branches and release
- **`dev` is the workplace, `main` only hosts the finished game.** Every change starts in `src` on `dev`. Never edit `game.js` or anything else on `main` by hand, and never patch the minified game: it gets lost with the next release.
- Release only when the owner says so. Raise the version in `package.json`, add `changelogs/<version>-<name>.txt` (Path of Exile style, lines of at most 92 characters, checked against the code) and a bullet in `NOTES.md`, run the checks, then `node scripts/package.mjs`. Copy `index.html`, `game.js`, `style.css` and `THIRD-PARTY-LICENSES.txt` from `dist/riftloom-<version>/` to `main` and push. Afterwards `node scripts/shapes.mjs chrome https://firefliesalco.github.io/riftloom/` checks the live site.
- Browsers may hold the old version for ten minutes: Ctrl+F5.

## Design rules the owner has set
- Depth. No small random permanent bonuses: every bonus plays into build design.
- Casting is fully automatic, steered by a deep rule system (Tactics). The loot filter can be tuned finely.
- No system may make another one obsolete. One graft per item. No Foresight, no crafting Stability. Leave Truths as they are.
- What an Echo or Runeword does exists nowhere else, and two copies of one Echo never both work.
- No cap on the number of auras. No boss phases of invulnerability. Few travel nodes on the passive tree.
- Never lock a player into high Convergence difficulty.
- Only the player locks items. Fabled and Mythic Uniques live in the Treasury, outside the bag limit.
- Every league brings Knots and Echoes. All 20 planned leagues are done; 23 to 25 (Bellfoundry, Salt Meridian, Waxwork Archive) came later, in `src/leagues/`.
- Progress only while the game is open, a hidden tab included. Death is a setback. Respec is cheap. The endgame lasts weeks.
- Dark, vivid magic look: flashy but smooth. The interface is as intuitive and uncluttered as possible, in three layouts.
- Every feature must also show properly in the graphics.
