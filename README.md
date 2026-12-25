# Riftloom

An incremental action RPG that plays in the browser: https://firefliesalco.github.io/riftloom/

- Needs an up-to-date desktop browser with hardware acceleration on.
- Your hero is saved in the browser. Export it from the game's menus now and then.
- Keep the game open in one tab only: two tabs overwrite each other's save.
- Progress happens only while the game is open.

Library licences are in THIRD-PARTY-LICENSES.txt.

## Expanded leagues

- **0.23.0 — The Bellfoundry** (`src/leagues/league23_bellfoundry.ts`)
- **0.24.0 — The Salt Meridian** (`src/leagues/league24_saltmeridian.ts`)
- **0.25.0 — The Waxwork Archive** (`src/leagues/league25_waxwork.ts`) *(Current Active League)*

## Repository Structure

Matches the standalone static layout of `firefliesalco/riftloom` at the repository root:

- **`index.html`**, **`style.css`**, **`graphics.js`**, **`items.js`**, **`game.js`**, **`.nojekyll`**, **`THIRD-PARTY-LICENSES.txt`** — Complete standalone game (including all three new leagues compiled directly into `game.js`).
- **`src/leagues/`** — Editable TypeScript source modules for the three new leagues (`0.23.0`, `0.24.0`, `0.25.0`).
- **`scripts/build-game.mjs`** — Rebundles `src/leagues/` into root `game.js` via `npm run build`.
- **`PATCH_NOTES.md`** — Full Path of Exile–formatted patch notes for all three leagues (also readable in-game under **Guide > Patch Notes**).

The expansion raises the hero and Rift tier caps to 200, raises the skill cap to 40 and extends the passive tree. Export a backup before loading an older hero.

Serve the repository root directly or use the included Pages workflow with GitHub Actions as the Pages source.
