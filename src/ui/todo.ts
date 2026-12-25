/** everything that waits for the player, in one place. The dots on the tabs and the To do button in the picture both read from here */
import { HYMN_LVL } from '../data/hymn.ts'; import { plan } from './p_hymn.ts'; import { openHymn } from './p_forge.ts'; import { KINDS, REFINE, med, tolerance, used } from '../data/fever.ts'; import { LAND_LVL, country, open } from '../data/country.ts'; import { canPay } from '../game/smith.ts'; import { CHARTS, SEA_TIER, charts, sea } from '../data/voyage.ts'; import { ripe } from '../data/coral.ts'; import { PEN_TIER, SEALS, penSave, seals } from '../data/penumbra.ts'; import { wholeReady } from '../data/whole.ts'; import { G } from './ctx.ts'; import { openFold } from './kit.ts'; import type { Save } from '../game/state.ts'; import { BAG, bagN, SLOT_LVL, passivePoints, passiveSpent } from '../game/state.ts';
import { train, trainMax } from '../data/clock.ts'; import { openClock, openMed, openKennel, openStill, specLeft } from './p_skills.ts'; import { REAGENTS, rgN, still, stillSlots } from '../data/brews.ts'; import { OILS, ROAD_TIER, oils, road } from '../data/road.ts'; import { ACTIVE } from '../data/skills.ts'; import { BASES } from '../data/items.ts'; import { rate, socketsOf } from '../game/filter.ts'; import { ATLAS } from '../data/atlas.ts'; import { ZONES } from '../data/world.ts';
import { COM_LVL, coms } from '../game/commission.ts'; import { heeled, leashes } from '../data/beasts.ts'; import { HUE, LENS_LVL, glass, glassN, mounted, mounts } from '../data/glass.ts'; import { CANDLES, VIGIL_TIER, callOpen, calls, candles, vigil } from '../data/endgame.ts'; import { OMEN_NEED, PINS, omens } from '../data/pinnacle.ts'; import { worldTab } from './p_world.ts'; import { forgeTab } from './p_forge.ts';
export interface Todo { at: string; text: string; go: () => void }
const n = (k: number, a: string) => `${k} ${a}${k === 1 ? '' : 's'}`;
export const upgrades = (s: Save) => { const jw = socketsOf(s).length > 0; /* a large Treasury takes several looks */ const { v } = rate(s, s.inv, 8); return s.inv.filter(i => v.get(i)! > .5 && (jw || BASES[i.base].slot !== 'jewel')).length; };
export function todos(): Todo[] {
  const s = G.s, L: Todo[] = [], guest = G.w.guest; const add = (at: string, text: string, f?: () => void) => { L.push({ at, text, go: () => { f?.(); G.open(at); } }); };
  const up = upgrades(s); if (up && !s.rules.wear) add('hero', `${n(up, 'upgrade')} to wear`);
  if (bagN(s) >= BAG - 4 && (s.rules.tidy || 'off') === 'off') add('hero', 'Your bag is nearly full');
  if (s.slots.some((x, i) => !x.skill && s.level >= SLOT_LVL[i]) && ACTIVE.some(k => s.skills[k.id] && !s.slots.some(q => q.skill === k.id))) add('skills', 'An empty skill slot');
  const sp = specLeft(s); if (sp) add('skills', `${n(sp, 'skill tree point')} to spend`);
  if (s.x.still && !still(s).fit) { const n0 = stillSlots(s), S = still(s), left = Object.keys(REAGENTS).filter(k => rgN(s, k) && !S.slots.some(b => b?.r.includes(k))).length; if (left && S.slots.slice(0, n0).some(b => !b || b.r.length < 2)) add('skills', 'Room in a draught', openStill); }
  if (s.level >= 2) { const p = passivePoints(s) - passiveSpent(s); if (p > 0) add('tree', `${n(p, 'passive point')} to spend`); if (!s.asc && s.ascPts > 0) add('tree', 'Choose an Ascendancy'); else if (s.asc && s.ascPts > s.ascN.length) add('tree', `${n(s.ascPts - s.ascN.length, 'Ascendancy point')} to spend`); }
  if (s.level >= LENS_LVL && s.x.glass) { const g = glass(s), k = mounts(s, G.w.hero.n) - mounted(s, G.w.hero.n).length; if (k > 0 && (g.lens.length > mounted(s, G.w.hero.n).length || HUE.reduce((a, q) => a + Math.floor(glassN(s, q) / 3), 0) >= 3)) add('forge', g.lens.length > mounted(s, G.w.hero.n).length ? 'A Lens to mount' : 'Glass enough for a Lens', () => forgeTab('glass')); }
  if (s.x.beasts?.list.length && heeled(s, G.w.hero.n).length < leashes(G.w.hero.n) && s.x.beasts.list.length > heeled(s, G.w.hero.n).length) add('skills', 'A beast to call to heel', openKennel);
  if (s.x.clock && s.x.clock.l.length > train(s, G.w.hero.n).length && train(s, G.w.hero.n).length < trainMax(s, G.w.hero.n)) add('skills', 'Room for a Wheel in your Movement', openClock);
  if (s.x.hymn && s.level >= HYMN_LVL && (s.cur.peg || 0) >= 6) { const p = plan(s); if (p.better) add('forge', 'A better melody within reach', openHymn); }
  if (s.x.med) { const k = med(s), up = Object.keys(k.n).filter(q => (k.r[q] || 0) < 5 && k.n[q] >= REFINE[k.r[q] || 0]).length; if (up) add('skills', `${up} Tincture${up === 1 ? '' : 's'} to refine`, openMed); else if (Object.keys(k.r).length && used(k) < tolerance(s) && Object.keys(k.r).some(q => k.r[q] > (k.on[q] || 0) && (k.on[q] || Object.keys(k.on).length < KINDS))) add('skills', 'Room in your Medicine Chest', openMed); }
  if (s.level >= LAND_LVL && s.x.land) { const p = country(s); if (p.bag.length && !p.lay && open(s).length) add('world', `${p.bag.length} Parcel${p.bag.length === 1 ? '' : 's'} to lay`, () => worldTab('land')); if (p.ever.length && !p.home) add('world', 'A Custom to live by', () => worldTab('land')); }
  if (s.x.smith && !s.x.smith.work && canPay(s, s.x.smith.alloy)) add('forge', 'Metal enough for a Masterwork', () => forgeTab('smith')); if (s.x.smith?.work) add('forge', 'A piece on the anvil', () => forgeTab('smith'));
  if (s.eq.weapon?.wake?.offer) add('forge', 'Your weapon offers a change', () => forgeTab('wake'));
  if (guest) return L;
  if (s.level >= COM_LVL && !coms(s).on && !coms(s).auto) add('world', 'Take a Commission', () => worldTab('com'));
  if (s.maxZone >= ZONES.length) {
    const c = Math.min(s.atlasPts, ATLAS.length) - s.atlas.length; if (c > 0) add('world', `${n(c, 'Chart point')} to spend`, () => worldTab('chart'));
    if (callOpen(s) && !calls(s).on) add('world', 'Choose a Calling', () => worldTab('call'));
    if (!s.x.autoPin) for (const p of Object.values(PINS)) if (omens(s, p.id) >= OMEN_NEED) add('world', `${p.name} can be faced`, () => { openFold('pins'); worldTab('rifts'); });
    if (!s.x.autoPin && wholeReady(s)) add('world', 'The Whole can be put together', () => { openFold('pins'); worldTab('rifts'); });
    if (s.riftBest >= VIGIL_TIER && candles(s) >= CANDLES && !vigil(s).auto && !G.w.vig) add('world', 'A Vigil can be held', () => worldTab('vigil'));
    if (s.riftBest >= SEA_TIER && charts(s) >= CHARTS && !sea(s).auto && !G.w.sea) add('world', 'A ship is ready to sail', () => worldTab('sea'));
    if (s.riftBest >= PEN_TIER && seals(s) >= SEALS && !penSave(s).auto && !G.w.pen) add('world', 'The Penumbra is open', () => worldTab('pen'));
    if (s.riftBest >= ROAD_TIER && oils(s) >= OILS && !road(s).auto && !G.w.road) add('world', 'The Long Road is open', () => worldTab('road'));
  }
  return L;
}
