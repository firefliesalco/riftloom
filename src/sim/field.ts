/** Battlefields: two Houses' dead, still as stone, until somebody steps between them. Then they have as long as the sand runs */
import { R, dist } from '../core/rng.ts'; import type { World } from './world.ts'; import type { Mon } from './types.ts'; import { HOUSES, war, type HouseId } from '../data/houses.ts'; import { recruit, takeStandard } from '../game/war.ts'; import { warLoot } from './loot.ts';
export interface Field { x: number; y: number; /** direction from the first House to the second */ ang: number; h: [HouseId, HouseId]; st: 'still' | 'fight' | 'gen' | 'gone'; t: number; k: [number, number]; pack: number; amb: number; /** already risen again */ more: [number, number] }
export const FIELD_R = 7, SAND = 24, SIDE = 8, MORE = 6, NEED = 9; const PACK = 7700; const IDS = Object.keys(HOUSES) as HouseId[];
export function placeField(w: World, x: number, y: number, i = 0): Field {
  const hunt = war(w.s).hunt as HouseId | undefined, a = hunt && R.chance(.6) ? hunt : R.pick(IDS), b = R.pick(IDS.filter(q => q !== a)), ang = R.range(0, 6.28), f: Field = { x, y, ang, h: [a, b], st: 'still', t: 0, k: [0, 0], pack: PACK + i, amb: 0, more: [0, 0] }; for (const s of [0, 1] as const) for (let j = 0; j < SIDE; j++) soldier(w, f, s, j); return f;
}
function soldier(w: World, f: Field, s: 0 | 1, j: number, up = false): Mon { const row = j % 2, o = (j - (SIDE - 1) / 2) * .95, d = (s ? 1 : -1) * (up ? 5 : 1 + row * 1.7), c = Math.cos(f.ang), q = Math.sin(f.ang), p = w.map.near(f.x + c * d - q * o, f.y + q * d + c * o), H = HOUSES[f.h[s]]; const m = w.mk(row ? 'warbow' : 'warsword', p.x, p.y, j === 3 ? 1 : 0, f.pack); m.house = H.id; m.col = H.col; m.mods = []; m.ang = f.ang + (s ? Math.PI : 0); m.stone = !up; if (up) { m.awake = true; m.spawnT = .5; w.emit({ t: 'raise', x: m.x, y: m.y, el: 'phys' }); } return m; }
/** the stillness is broken */
export function breakField(w: World, f: Field) { if (f.st !== 'still') return; f.st = 'fight'; f.t = 0; for (const m of w.mons) if (m.pack === f.pack) { m.stone = false; m.awake = true; m.atkT = R.range(.2, 1); } w.emit({ t: 'unstill', x: f.x, y: f.y, r: FIELD_R, a: HOUSES[f.h[0]].col, b: HOUSES[f.h[1]].col }); w.say(`${HOUSES[f.h[0]].name} and ${HOUSES[f.h[1]].name}, still at it.`, HOUSES[f.h[0]].col); }
export function fieldTick(w: World, dt: number) {
  if (w.guest) return; if (w.net && w.fields.length && w.time > (w.L.fieldNet || 0)) { w.L.fieldNet = w.time + .5; w.net.fields(); }
  for (const f of w.fields) {
    if (f.st === 'gone') continue; if (f.st === 'still') { if (!w.h.dead && dist(f.x, f.y, w.h.x, w.h.y) < 5) breakField(w, f); continue; } f.t += dt; if (f.st === 'gen') { if (!w.packsAlive.has(f.pack)) f.st = 'gone'; continue; }
    /* they were enemies long before you came: whoever stands beside one of the others strikes at them */ if ((f.amb -= dt) <= 0) { f.amb = .6; const L = w.mons.filter(m => m.pack === f.pack && !m.dead), A = L.filter(m => m.house === f.h[0]), B = L.filter(m => m.house === f.h[1]); for (const a of A) { const b = B.find(q => dist(q.x, q.y, a.x, a.y) < 2.2); if (!b || !R.chance(.5)) continue; for (const [m, o] of [[a, b], [b, a]]) m.hp = Math.max(m.max * .15, m.hp - m.max * .07); w.emit({ t: 'clash', x: (a.x + b.x) / 2, y: (a.y + b.y) / 2 }); } for (const s of [0, 1] as const) if (f.t < SAND - 6 && f.more[s] < MORE && L.filter(m => m.house === f.h[s]).length < SIDE - 1) { f.more[s]++; soldier(w, f, s, R.int(0, SIDE - 1), true); } }
    if (f.t >= SAND || !w.packsAlive.has(f.pack)) ends(w, f);
  }
}
function ends(w: World, f: Field) {
  for (const m of w.mons) if (m.pack === f.pack && !m.dead) { m.dead = true; w.emit({ t: 'crumble', x: m.x, y: m.y, r: m.r }); } w.packsAlive.delete(f.pack); const s = f.k[0] >= f.k[1] ? 0 : 1, n = f.k[s]; w.emit({ t: 'sandout', x: f.x, y: f.y, r: FIELD_R });
  if (n < NEED) { f.st = 'gone'; w.say('The sand has run out. They are still again.', '#b8b0a0'); return; } const H = HOUSES[f.h[s]], p = w.map.near(f.x, f.y), g = recruit(H.id), m = w.mk('warlord', p.x, p.y, 2, f.pack); m.house = H.id; m.gen = g; m.name = `${g.who} of ${H.name}`; m.col = H.col; m.mods = []; m.awake = true; m.spawnT = .8; m.shield = m.shieldMax = 0; f.st = 'gen'; f.t = 0; w.emit({ t: 'general', x: p.x, y: p.y, c: H.col }); w.say(`${g.who} has seen what you did to ${H.name}.`, H.col);
}
/** called for every death */
export function fieldKill(w: World, m: Mon) {
  const f = w.fields.find(q => q.pack === m.pack); if (!f || w.guest) return; if (m.gen) { const won = !!m.gen && R.chance(w.s.mode === 'rift' ? .5 : .4); shards(w, m.house!, 3 + (R.chance(.5) ? 1 : 0) + (w.s.mode === 'rift' ? 1 : 0)); if (won) standard(w, m.gen); warLoot(w, m.x, m.y); w.net?.gift(`war:${m.house}:${won ? 1 : 0}`, m.x, m.y, 4); w.feat('war', 'marshal', .8); return; }
  f.k[m.house === f.h[0] ? 0 : 1]++; if (R.chance(.06)) shards(w, m.house!, 1);
}
export function shards(w: World, h: string, n: number) { const W = war(w.s); W.sh[h] = (W.sh[h] || 0) + n; w.emit({ t: 'shard', x: w.h.x, y: w.h.y, c: HOUSES[h].col, n, name: HOUSES[h].name }); }
export function standard(w: World, t: ReturnType<typeof recruit>) { const H = HOUSES[t.h], r = takeStandard(w.s, t); war(w.s).won++; w.emit({ t: 'standard', x: w.h.x, y: w.h.y, c: H.col }); w.say(r === 'kept' ? `The Standard of ${t.who} is yours. Plant it in your passive tree.` : `The Standard of ${t.who} is torn into Shards. You can hold no more.`, H.col); }
/** which soldier to strike first: those of the House that is wanted, else of whichever side has lost more already */
export const sideBias = (w: World, m: Mon): number => { const f = w.fields.find(q => q.pack === m.pack && q.st === 'fight'); if (!f) return 0; const i = m.house === f.h[0] ? 0 : 1, hunt = war(w.s).hunt; if (hunt && f.h.includes(hunt as HouseId)) return m.house === hunt ? 5 : -3; return f.k[i] >= f.k[1 - i] ? 2.5 : 0; };
