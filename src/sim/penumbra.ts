/** Going down into the Penumbra: a door, a hall, and at the end the Unlit */
import { UNSUN_PHASE, unlitOwn } from '../data/treasure.ts'; import { R, dist, uid } from '../core/rng.ts'; import { MONS, THEME_MONS } from '../data/world.ts'; import { COMMON_PINS } from '../data/pinnacle.ts'; import { riftBosses } from '../data/atlas.ts'; import { HALLS, HALL_TIME, PEN_COL, PEN_FALLS, PRIZES, SEAL, SEALS, penSave, penTier, prizeN, seals } from '../data/penumbra.ts'; import { GLASS, type Hue } from '../data/glass.ts'; import { FORMS, TRAITS, wild } from '../data/beasts.ts'; import { UNIQUES } from '../data/uniques.ts'; import { DARKS, canSwallow, offer } from '../data/eclipse.ts';
import { makeItem, makeUnique, pickUnique } from '../game/item.ts'; import { stat, type Item, type RiftMap, type Save } from '../game/state.ts'; import type { World } from './world.ts'; import type { Mon } from './types.ts'; import { cofferLoot, kilnLoot, put, putItem } from './loot.ts'; import { dropScars } from './vigil.ts'; import { own } from './quarry.ts'; import { CANDLE } from '../data/endgame.ts'; import { OIL } from '../data/road.ts'; import { placeUmbra } from './umbra.ts';
export interface Pen { phase: number; /** 1 to 3 guardians, 4 the Unlit */ hall: number; st: 'door' | 'hall' | 'over'; t: number; offer: string[]; got: string[]; falls: number; mod: Record<string, number>; won: boolean; foe: string }
export const PEN_PACK = 7650; const G0 = [51, 56];
export function makePen(s: Save): RiftMap | null { if (seals(s) < SEALS) return null; s.cur.dusk -= SEALS; const p = penSave(s); p.at = Math.max(1, Math.min(p.best + 1, p.at)); return { id: uid(), tier: penTier(p.at), theme: 'rift', mods: [], name: 'The Penumbra', boss: 'unlit', rar: 3, pin: 'penumbra' }; }
const extra = (p: number) => Math.pow(1.16, Math.max(0, p - 46));
export function startPen(w: World) { const p = penSave(w.s); p.runs++; w.pen = { phase: p.at, hall: 0, st: 'door', t: 1.5, offer: [], got: [], falls: 0, mod: { ...w.mod }, won: false, foe: '' }; w.rH *= extra(p.at); const u = placeUmbra(w, 57, 56); u.phase = 'total'; u.r = 11; u.pack = PEN_PACK; w.umbras = [u]; doors(w, w.pen); w.say(`Phase ${p.at}. The way down is open.`, PEN_COL); }
function doors(w: World, v: Pen) { const S = penSave(w.s); v.offer = R.shuffle(Object.keys(PRIZES).filter(k => !S.never.includes(k) && !v.got.includes(k))).slice(0, 3); v.st = 'door'; v.t = S.ask ? 12 : 1.6; w.h.flask = Math.min(3, w.h.flask + 1); w.emit({ t: 'offer' }); w.net?.pen(); }
/** the first wanted one, else whatever the hero has met least */
export const penChoose = (s: Save, L: string[]) => penSave(s).want.find(k => L.includes(k)) || L[0];
export function takeDoor(w: World, k: string) {
  const v = w.pen; if (!v || v.st !== 'door' || !v.offer.includes(k)) return; v.got.push(k); v.offer = []; w.mod = { ...v.mod }; for (const g of v.got) for (const m in PRIZES[g].mod) w.mod[m] = (w.mod[m] || 0) + PRIZES[g].mod[m]; w.dirty = true; w.say(`${PRIZES[k].name}. ${PRIZES[k].pays}, if the Unlit falls.`, PRIZES[k].col); hall(w, v);
}
function hall(w: World, v: Pen) {
  v.hall++; v.st = 'hall'; v.t = 0; const last = v.hall > HALLS, p = w.map.near(59, 56), id = last ? 'unlit' : R.pick(riftBosses(30).filter(b => b !== v.foe)); v.foe = id; const b = w.spawnBoss(id, p.x, p.y); claim(w, b); b.awake = true; b.spawnT = .9; b.umb = 1; if (!last) { b.max = b.hp = b.max * (.4 + v.hall * .1); b.dmg *= .8; b.noloot = true; }
  const themes = Object.keys(THEME_MONS), kin = R.shuffle(R.pick(themes.map(t => THEME_MONS[t as 'moor'])).filter(k => MONS[k])).slice(0, 3), n = last ? 0 : Math.round((9 + v.hall * 2) * (1 + (w.mod.crowd || 0) / 100)); for (let i = 0; i < n; i++) { const a = i / n * 6.283, q = w.map.near(58 + Math.cos(a) * 7, 56 + Math.sin(a) * 7), m = w.mk(i ? R.pick(kin) : 'herald', q.x, q.y, i ? i % 4 ? 0 : 1 : 2, PEN_PACK); m.umb = 1; m.awake = m.noloot = true; m.spawnT = .7; m.thin = .3; if (i) { m.hp = m.max = m.max * .7; m.dmg *= .65; } else { m.hp = m.max = m.max * .4; m.dmg *= .65; } w.emit({ t: 'raise', x: m.x, y: m.y, el: 'void' }); }
  w.totalMons = w.killed + w.mons.length; w.emit({ t: 'totality', x: 57, y: 56, r: 11 }); w.net?.pen();
}
/** a Boss counts itself to a pack of its own; here everything in a hall is one */
function claim(w: World, b: Mon) { b.pack = PEN_PACK; const n = (w.packsAlive.get(9999) || 1) - 1; if (n <= 0) w.packsAlive.delete(9999); else w.packsAlive.set(9999, n); w.packsAlive.set(PEN_PACK, (w.packsAlive.get(PEN_PACK) || 0) + 1); w.bossMon = b; }
export function penTick(w: World, dt: number) {
  const v = w.pen; if (!v || w.guest || v.st === 'over') return; const u = w.umbras[0]; if (u) u.t = 0;
  if (v.st === 'door') { v.t -= dt; if (v.t <= 0) takeDoor(w, penChoose(w.s, v.offer)); return; }
  v.t += dt; if (v.t > HALL_TIME * (v.hall > HALLS ? 1.6 : 1)) { w.say('The dark has had enough of you.', '#ff8a8a'); penEnd(w, false); return; } if (v.t < 1.2 || w.packsAlive.has(PEN_PACK)) return; if (v.hall > HALLS) penEnd(w, true); else { w.emit({ t: 'bellend', x: w.h.x, y: w.h.y }); if (v.hall < HALLS) doors(w, v); else hall(w, v); }
}
/** the hero gets up again twice */
export function penFell(w: World) { const v = w.pen!; if (v.st === 'over' || w.net?.friend()) return; if (++v.falls >= PEN_FALLS) { w.say('The light does not come back this time.', '#ff8a8a'); penEnd(w, false); } else w.say(`${PEN_FALLS - v.falls} more and the way closes.`, '#ff8a8a'); }
export function penEnd(w: World, win: boolean) {
  const v = w.pen!; if (v.st === 'over') return; v.st = 'over'; v.won = win; const s = w.s, S = penSave(s); for (const m of w.mons) if (!m.dead) { m.dead = true; w.emit({ t: 'die', id: m.id, x: m.x, y: m.y, r: m.r, el: 'void', rar: 0 }); } w.packsAlive.clear(); w.bossMon = null; w.teles = []; w.projs = w.projs.filter(p => !p.foe); w.umbras = []; w.emit({ t: 'dawn', x: w.h.x, y: w.h.y, r: 11 }); w.mod = { ...v.mod };
  /* a hero who falls still carries the first thing out, if a hall was won */ const keep = win ? v.got : v.hall > 1 ? v.got.slice(0, 1) : []; for (const k of keep) { payPrize(w, k, v.phase, w.h.x, w.h.y); w.net?.gift('pen:' + k, w.h.x, w.h.y, v.phase); }
  if (win) { stat(s, 'pens'); crownLoot(w, v.phase, v.phase > S.best); w.net?.gift('pen:!', w.h.x, w.h.y, v.phase); if (v.phase > S.best) { S.best = v.phase; S.at = v.phase + 1; } w.say(`Phase ${v.phase} is behind you.`, PEN_COL); } else if (S.auto && S.at > 1) S.at--; w.net?.pen();
}
/** a Unique with a line of the dark already on it */
export function darkened(i: Item): Item { const L = canSwallow(i), O = offer(i); if (L.length && O.length) { const o = R.pick(O); if (DARKS[o.d]) i.ecl = { n: R.pick(L), d: o.d, r: Math.max(.6, o.r) }; } return i; }
/** what only the Unlit carries: one of its own, the first time a Phase is beaten for certain */
export function crownLoot(w: World, p: number, first: boolean) { const L = Math.min(200, w.lvl), x = w.h.x, y = w.h.y, mine = Object.values(UNIQUES).filter(u => u.boss === 'unlit'); if (R.chance(unlitOwn(p, first))) { const i = makeItem(L, 3, R, { uniq: R.weighted(mine.filter(u => u.id !== 'unsun' || p >= UNSUN_PHASE), u => u.w).id }); putItem(w, x, y, R.chance(Math.min(.6, p * .05)) ? darkened(i) : i); } put(w, x, y, { kind: 'cur', key: 'corona', n: Math.round(2 * prizeN(p)), col: PEN_COL, name: 'Black Corona', tier: 5, beam: true, sound: 1 }); }
export function payPrize(w: World, k: string, p: number, x: number, y: number) {
  const q = prizeN(p), L = Math.min(200, w.lvl), cur = (key: string, n: number, name: string, col: string) => put(w, x + R.range(-1.5, 1.5), y + R.range(-1.5, 1.5), { kind: 'cur', key, n: Math.max(1, Math.round(n)), col, name, tier: 5, beam: true, sound: 1 }); const more = (n: number) => Math.floor(n) + (R.chance(n % 1) ? 1 : 0);
  if (k === 'crown') cur('corona', 5 * q, 'Black Corona', '#c9a0ff'); else if (k === 'veil') for (let i = more(Math.sqrt(q)); i > 0; i--) { let it: Item | null = null; for (let j = 0; j < 12 && !it?.ecl; j++) { const u = pickUnique(L, R); if (u) it = darkened(makeUnique(u, L, R)); } if (it) putItem(w, x, y, it); }
  else if (k === 'furnace') for (const h of R.shuffle(Object.keys(GLASS)).slice(0, 3)) kilnLoot(w, x, y, h as Hue, 3 * q, false, false);
  else if (k === 'pack') { const b = wild(w.lvl, w.theme, R); b.v = Math.max(b.v, Math.min(6, 4 + (p / 4 | 0))); own(w, b); void FORMS; void TRAITS; } else if (k === 'omen') { const o = R.pick(COMMON_PINS); cur('omen_' + o.id, 2 * Math.sqrt(q), o.omen, o.col); }
  else if (k === 'wick') { cur('candle', 2 * q, CANDLE.name, CANDLE.col); cur('oil', 1.5 * q, OIL.name, OIL.col); dropScars(w, 5 * q); } else if (k === 'hoard') for (const c of ['gear', 'cloth', 'mote']) cofferLoot(w, x, y, c); else if (k === 'word') for (const c of ['rune', 'thread']) cofferLoot(w, x, y, c);
}
export { G0, SEAL, dist };
