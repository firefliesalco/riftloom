# Riftloom

An incremental action RPG that plays in the browser: https://firefliesalco.github.io/riftloom/

- Needs an up-to-date desktop browser with hardware acceleration on.
- Your hero is saved in the browser. Export it from the game's menus now and then.
- Keep the game open in one tab only: two tabs overwrite each other's save.
- Progress happens only while the game is open.

Library licences are in THIRD-PARTY-LICENSES.txt.

## Expansion build

Open the included index.html to play locally. Browser saves are tied to their origin. Export your hero before switching builds.

This version integrates the league modules from MadCuzDev/riftloom-experimental (4e4aeba) with firefliesalco/riftloom (1196004). The last league in src/leagues/index.ts is featured. The other leagues return in Rifts.

Run npm install, npm run build and npm test with Node 22 or later. The build preserves the engine after the core marker in game.js. To recreate that engine from the original, run node scripts/build-core.mjs /path/to/original/game.js before building. Use the unmodified 1196004 engine as input.
