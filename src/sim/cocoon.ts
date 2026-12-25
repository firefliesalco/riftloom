/** The Cocoon. Grubs come out of the ground around it, and whoever dies near it is wound in. It remembers how they died, and what hatches takes after that */
import { R, dist } from '../core/rng.ts'; import type { World } from './world.ts'; import type { Mon } from './types.ts'; import type { SR } from '../game/build.ts'; import { MANNERS, MANNER_IDS, MOULT_COL, NATURES, NATURE_LIST, SILK, instarOf, mannerOf, moult, type Manner } from '../data/moult.ts'; import { cocoonLoot } from './loot.ts';
/** st: -1 hanging, 0 being wound, 1 the Imago, 9 over */
export interface Cocoon { x: number; y: number; pack: number; st: number; t: number; n: number; /** in what manner they died */ m: Record<string, number>; next: number; imago: number; how: string; ripe: number; a: number }
export const FULL = 30, WIND_T = 26, REACH = 9; const PACK = 7750;
export function placeCocoon(w: World, x: number, y: number, i = 0): Cocoon { for (let j = 0; j < 4; j++) { const a = j * 1.57 + .6, q = w.map.near(x + Math.cos(a) * 2.8, y + Math.sin(a) * 2.8), m = w.mk(j % 2 ? 'silkworm' : 'grub', q.x, q.y, 0, PACK + i * 2); m.mods = []; } return { x, y, pack: PACK + i * 2, st: -1, t: 0, n: 0, m: {}, next: 0, imago: 0, how: '', ripe: 0, a: R.range(0, 6.28) }; }
/** the manner most of them died in */ export const leading = (f: Cocoon): Manner => MANNER_IDS.reduce((a, b) => (f.m[b] || 0) > (f.m[a] || 0) ? b : a, MANNER_IDS.find(k => f.m[k]) || 'venom');
const grub = (w: World, f: Cocoon) => { const a = R.range(0, 6.28), d = R.range(4, 7), q = w.map.near(f.x + Math.cos(a) * d, f.y + Math.sin(a) * d), k = R.next(), m = w.mk(k < .62 ? 'grub' : k < .85 ? 'silkworm' : k < .95 ? 'hornet' : 'husker', q.x, q.y, k > .97 ? 1 : 0, f.pack + 1); m.awake = true; m.spawnT = .45; w.emit({ t: 'dig', x: q.x, y: q.y }); };
export function cocoonTick(w: World, dt: number) {
  if (w.guest) return; if (w.net && w.cocoons.length && w.time > (w.L.cocNet || 0)) { w.L.cocNet = w.time + .3; w.net.cocoons(); }
  for (const f of w.cocoons) {
    if (f.st === 9) continue; const d = dist(f.x, f.y, w.h.x, w.h.y);
    if (f.st < 0) { if (w.h.dead || d > 9 || !w.map.los(f.x, f.y, w.h.x, w.h.y)) continue; f.st = 0; f.t = WIND_T; f.next = 0; for (const m of w.mons) if (m.pack === f.pack) m.awake = true; w.emit({ t: 'cocoonopen', x: f.x, y: f.y }); w.say('It is winding in whatever dies near it. It will be what they died of.', MOULT_COL); }
    if (!w.h.dead && d < 12) w.held = { x: f.x, y: f.y, r: 4 }; else if (w.held?.r) w.held = null; if (w.h.dead && !w.net) { over(w, f, false); continue; }
    if (f.st === 0) { f.t -= dt; if ((f.next -= dt) <= 0) { const live = w.mons.filter(m => !m.dead && m.pack === f.pack + 1).length; f.next = .6; for (let i = 0; i < 2 && live + i < 13; i++) grub(w, f); } if (f.n >= FULL || f.t <= 0) burst(w, f); }
    else { f.t -= dt; if (!w.mons.some(m => m.id === f.imago && !m.dead)) over(w, f, true); else if (f.t <= 0) over(w, f, false); }
  }
}
/** out it comes, in the likeness of how the others died */
function burst(w: World, f: Cocoon) {
  f.ripe = f.n >= FULL ? 2 : f.n >= FULL / 2 ? 1 : 0; for (const m of w.mons) if (m.pack === f.pack + 1 && !m.dead) { m.dead = true; w.emit({ t: 'puffaway', x: m.x, y: m.y }); } w.packsAlive.delete(f.pack + 1); if (!f.n) { over(w, f, false); return; } const k = leading(f), M = MANNERS[k]; f.how = k; f.st = 1; f.t = 45;
  const q = w.map.near(f.x + 1.5, f.y + 1.5), b = w.mk('imago', q.x, q.y, 2, f.pack + 1); b.awake = true; b.spawnT = .8; b.name = M.imago; b.col = M.col; b.hp = b.max = b.max * (1 + f.ripe * .35); f.imago = b.id; w.emit({ t: 'hatch', x: f.x, y: f.y, c: M.col }); w.say(f.ripe === 2 ? `It is ripe. What comes out has been dying of the ${M.name} all this time.` : `It has to come out as it is. ${M.imago}.`, M.col);
}
/** somebody fell near a Cocoon */
export function woundIn(w: World, m: Mon, sr: SR | null) { for (const f of w.cocoons) if (f.st === 0 && dist(m.x, m.y, f.x, f.y) < REACH) { const k = mannerOf(sr); f.m[k] = (f.m[k] || 0) + (m.rar ? 2 : 1); f.n += m.rar ? 2 : 1; w.emit({ t: 'thread', x0: m.x, y0: m.y, x1: f.x, y1: f.y, c: MANNERS[k].col }); return; } }
function over(w: World, f: Cocoon, won: boolean) {
  f.st = 9; if (w.held?.r) w.held = null; for (const m of w.mons) if (m.pack === f.pack + 1 && !m.dead) { m.dead = true; w.emit({ t: 'puffaway', x: m.x, y: m.y }); } w.packsAlive.delete(f.pack + 1); w.packsLeft = w.packsAlive.size; if (!won) { w.say('The threads go slack.', '#a09890'); return; }
  payCocoon(w, f.how as Manner, f.ripe, f.x, f.y); w.net?.gift(`cocoon:${f.how}`, f.x, f.y, f.ripe); w.feat('moult', 'silkman', .5 + f.ripe * .4);
}
export function payCocoon(w: World, how: Manner, ripe: number, x: number, y: number) { const st = moult(w.s); st.n++; let n = 5 + ripe * 4; const id = learn(w, NATURE_LIST.filter(q => q.manner === how && !st.known.includes(q.id)).map(q => q.id), st.known.length < 2 ? 1 : [.35, .6, 1][ripe]); if (!id) n += 3; takeSilk(w, n); cocoonLoot(w, x, y, ripe); }
/** a Nature is learned for good */ export function learn(w: World, pool: string[], chance = 1): string | null { if (!pool.length || !R.chance(chance)) return null; const id = R.pick(pool), st = moult(w.s); if (st.known.includes(id)) return null; st.known.push(id); st.fresh = id; w.emit({ t: 'nature', id }); w.say(`You have learned the Nature of the ${NATURES[id].name}.`, NATURES[id].col); return id; }
export function takeSilk(w: World, n: number) { w.s.cur[SILK] = (w.s.cur[SILK] || 0) + n; w.emit({ t: 'silk', n }); }
/** Moulted skills grow by what they kill. What a Boss teaches counts for more */
export function grow(w: World, m: Mon, sr: SR | null) { const st = w.s.x.moult; if (!st) return; const v = m.boss ? 25 : m.rar === 2 ? 6 : m.rar === 1 ? 2 : 1; for (const sl of w.s.slots) { const q = sl.skill ? st.sk[sl.skill] : null; if (!q?.n || !(sr && (sr.id === sl.skill) || m.boss)) continue; const a = q.xp[q.n] || 0, i = instarOf(a); q.xp[q.n] = a + v; if (instarOf(a + v) > i) { w.dirty = true; w.emit({ t: 'instar', id: sl.skill, n: q.n, i: i + 1 }); w.emit({ t: 'hatch', x: w.h.x, y: w.h.y, c: NATURES[q.n].col }); } } }
