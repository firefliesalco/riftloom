/** Ways: shared ideas about how a skill is used and how it strikes, open to every skill. Trees, Attendants, Threads and Uniques give them through the stats w_*.
 *  Like Fragments (sim/fragments.ts) they exist so that no tree has to invent a rule nobody else can touch. Look here before writing a new tw_ stat.
 *  Two of them are states others can see: Enemies that are Tied share what they take, whoever strikes them; and an Afterglow is what a use leaves on the hero for some seconds */
import { STAT } from '../core/stats.ts'; import { R, dist } from '../core/rng.ts'; import { again, crowd, free, type CastC, type HitO } from './laws.ts'; import { tell } from './hear.ts';
import type { World } from './world.ts'; import type { SR } from '../game/build.ts'; import type { Mon } from './types.ts';
export const GLOW = 4, TIE = { r: 5, n: 3, t: 4 }, SPILL = 50;
interface Way { txt: string; /** worth of one point on the sheet, against one Enemy */ up: number }
export const WAYS: Record<string, Way> = {
  tie: { txt: 'Hits Tie the Enemy to up to 3 others within 5 metres for 4 seconds. Tied Enemies share #% of the Damage that Hits deal to one of them', up: .002 },
  turn: { txt: 'Each use is wholly of the next Element in turn: Fire, Cold, Lightning, Void. It deals #% more Damage', up: .01 },
  over: { txt: 'Damage beyond what slays an Enemy goes on to the nearest other within 7 metres, #% of it', up: .0008 },
  late: { txt: '#% of the Damage its Hits deal to an Enemy strikes that Enemy again 2 seconds later, all at once', up: .009 },
  fifth: { txt: 'Every fifth Hit on the same Enemy bursts around it for #% Damage', up: .002 },
  heart: { txt: 'Enemies within 1.5 metres of the middle of a Hit take #% more Damage', up: .005 },
  rim: { txt: 'Enemies further than 2 metres from the middle of a Hit take #% more Damage', up: .003 },
  lone: { txt: 'When a use Hits only one Enemy, it Hits it again for #% Damage', up: .006 },
  many: { txt: 'Each Enemy a use Hits adds #% more Damage to the next use, up to 8 Enemies', up: .013 },
  leap: { txt: 'Every use also lands on a second Enemy at least 2 metres from the first, for #% Damage', up: .0015 },
  same: { txt: 'A second after each use it happens again on the same spot, for #% Damage', up: .007 },
  back: { txt: 'Each use also goes off in the opposite direction, for #% Damage', up: .001 },
  free: { txt: 'Every fourth use costs no Mana and deals #% more Damage', up: .0025 },
  grow: { txt: 'Each Kill makes its Area #% larger for 6 seconds, up to 8 Kills', up: .004 },
  rush: { txt: 'Each Kill makes it #% faster for 4 seconds, up to 5 Kills', up: .012 },
  shell: { txt: '#% of the Damage it deals becomes Ward, up to 3% of your Life with each Hit', up: .001 },
  hexpop: { txt: 'Hits on a Hexed Enemy use up one of its Hexes, which bursts for #% Damage', up: .0012 },
  order: { txt: 'Your Minions turn on whoever it Hits, and deal #% more Damage to them for 3 seconds', up: .003 },
  spend: { txt: 'Each use spends one Charge of every kind you have, and deals #% more Damage for each', up: .006 },
  swift: { txt: 'Is used #% faster right after a different skill', up: .003 },
  glow: { txt: 'Its Afterglow lasts # seconds longer', up: 0 },
  shine: { txt: 'Deals #% more Damage while the Afterglow of another skill is on you', up: .005 },
};
for (const k in WAYS) STAT['w_' + k] = { n: '', txt: WAYS[k].txt };
/** things with an Afterglow of their own: utility skills always, others when their tree gives the hero something */
export const glowing = (w: World, not = ''): number => { let c = 0; const G = (w.L.glow || {}) as Record<string, number>; for (const id in G) if (id !== not && G[id] > w.time) c++; return c; };
export function glow(w: World, x: SR) { const G = (w.L.glow ??= {}) as Record<string, number>; if (!w.hero.glows.includes(x.id)) return; if (!(G[x.id] > w.time)) { w.csT = 0; w.emit({ t: 'glow', x: w.h.x, y: w.h.y, el: x.el }); tell(w, 'glow', x); } G[x.id] = Math.max(G[x.id] || 0, w.time + GLOW + (x.n.w_glow || 0) + (w.hero.n.u_glow || 0)); }
/** which Afterglows are up, as conditions. Minions keep theirs up by being alive */
export function glowCs(w: World, c: Record<string, number>) { const G = (w.L.glow || {}) as Record<string, number>; for (const id of w.hero?.glows || []) if (G[id] > w.time || w.allies.some(a => !a.dead && a.sr?.id === id && a.kind !== 'totem' && a.kind !== 'mirage')) c['glow_' + id] = 1; if (w.hero?.n.u_afterlight) c.perglow = glowing(w); }
interface Mem { use: number; last: Set<number>; at: number; many: number; kills: number; killT: number; popT: number; x: number }
const mem = (w: World, id: string): Mem => ((w.L.ways ??= {}) as Record<string, Mem>)[id] ??= { use: 0, last: new Set(), at: -9, many: 0, kills: 0, killT: -9, popT: -9, x: -9 };
/** a factor on a Hit */
export function wayPre(w: World, sr: SR, m: Mon, o: HitO): number {
  const n = sr.n; let k = 1; if (n.w_heart || n.w_rim) { const d = dist(m.x, m.y, o.mx ?? m.x, o.my ?? m.y); if (n.w_heart && d < 1.5 + m.r) k *= 1 + n.w_heart / 100; if (n.w_rim && d > 2) k *= 1 + n.w_rim / 100; } if (n.w_shine && glowing(w, sr.id)) k *= 1 + n.w_shine / 100; return k;
}
/** Damage passes along between those who are Tied */
export function tied(w: World, m: Mon, v: number, sr: SR) { const q = (m.law as any)?.tie as { t: number; v: number; g: Mon[] } | undefined; if (!q || q.t < w.time || w.sharing) return; const L = q.g.filter(k => k !== m && !k.dead); if (!L.length) return; w.sharing = true; for (const k of L) w.dmg(k, v * q.v / 100, sr, sr.el, false, true); w.sharing = false; }
/** set by moult.ts, which must not be loaded from here */ export const tools = {} as { paint: typeof import('./moult.ts').paint };
export const isTied = (w: World, m: Mon) => ((m.law as any)?.tie?.t || 0) > w.time;
export function tie(w: World, m: Mon, v: number) { const k = (m.law ??= {}) as any; const T = TIE.t + (w.hero.n.u_redwool || 0), N = TIE.n + (w.hero.n.u_apprentice || 0), old = k.tie?.t > w.time; if (k.tie?.t > w.time + T - .6) return; const g = [m]; for (const o of w.near(m.x, m.y, TIE.r)) if (o !== m && !o.dead && o.awake && g.length <= N) g.push(o); if (g.length < 2) return; for (const o of g) { (o.law ??= {} as any).tie = { t: w.time + T, v, g }; if (o !== m) w.emit({ t: 'tie', x0: m.x, y0: m.y, x1: o.x, y1: o.y, id: m.id, id2: o.id, dur: T }); } if (!old) tell(w, 'tie', m, g); }
/** Damage beyond what slays a Tied Enemy runs on along the string: half of it, shared out among those who are left */
export function spill(w: World, m: Mon, over: number, sr: SR | null, el: string) { const q = (m.law as any)?.tie as { t: number; g: Mon[] } | undefined; if (!q || q.t < w.time || w.sharing || !(over > 0)) return; const L = q.g.filter(k => k !== m && !k.dead); if (!L.length) return; const v = Math.min(over, m.max * 2) * SPILL / 100 / L.length; w.sharing = true; for (const k of L) { w.emit({ t: 'bolt', x0: m.x, y0: m.y, x1: k.x, y1: k.y, el: sr?.el || 'void', w: .4 }); w.dmg(k, v, sr, el, false, true); } w.sharing = false; }
/** after a skill's own Hit */
export function wayHit(w: World, sr: SR, m: Mon, dealt: number, hp0: number, o: HitO) {
  const n = sr.n, k = mem(w, sr.id); if (n.w_over && m.dead && dealt > hp0) { const t = w.nearest(m.x, m.y, 7, new Set([m.id])); if (t) { const v = Math.min(dealt - hp0, sr.total * 4) * n.w_over / 100; w.emit({ t: 'bolt', x0: m.x, y0: m.y, x1: t.x, y1: t.y, el: sr.el, w: .6 }); w.dmg(t, v, sr, sr.el, false); } }
  if (n.w_shell && dealt > 0) w.addWard(Math.min(dealt * n.w_shell / 100, w.hero.life * .03)); if (w.time - k.at > .35) { k.at = w.time; k.last.clear(); if (n.w_lone) { const x = m.x, y = m.y; w.after(.16, () => { if (k.last.size === 1 && !m.dead) { w.emit({ t: 'boom', x, y, r: .9, el: sr.el, small: 1 }); w.hit(sr, m, n.w_lone / 100, { proc: 1, mx: x, my: y }); } }); } } k.last.add(m.id); if (n.w_many) k.many = Math.max(k.many, Math.min(8, k.last.size));
  if (m.dead) return; const q = (m.law ??= {}) as any; if (n.w_tie) tie(w, m, n.w_tie); if (n.w_order && !o.minion) { q.order = { t: w.time + 3, v: n.w_order }; for (const a of w.allies) if (a.slot >= 0 && a.kind !== 'totem' && a.kind !== 'decoy' && dist(a.x, a.y, m.x, m.y) < 9 && (!a.tgt || a.tgt.dead || !((a.tgt.law as any)?.order?.t > w.time))) a.tgt = m; }
  if (n.w_late && dealt > 0) { const id = 'late_' + sr.id; if (q[id]) q[id] += dealt; else { q[id] = dealt; w.after(2, () => { const v = q[id] * n.w_late / 100; q[id] = 0; if (!m.dead && v > 0) { w.emit({ t: 'burst', x: m.x, y: m.y, r: .9, el: sr.el }); w.dmg(m, v, sr, sr.el, false); } }); } }
  if (n.w_fifth) { const id = 'fifth_' + sr.id; if ((q[id] = (q[id] || 0) + 1) % 5 === 0) { const x = m.x, y = m.y, r = 2.2 * sr.aoe; w.after(.05, () => { w.emit({ t: 'boom', x, y, r, el: sr.el, small: 1 }); for (const t of [...w.near(x, y, r)]) w.hit(sr, t, n.w_fifth / 100, { proc: 1, mx: x, my: y }); }); } }
  if (n.w_hexpop && w.time - k.popT > .8) for (const hx in m.hexes) { k.popT = w.time; delete m.hexes[hx]; const x = m.x, y = m.y; w.after(.04, () => { w.emit({ t: 'burst', x, y, r: 2, el: 'void' }); for (const t of [...w.near(x, y, 2)]) w.hit(sr, t, n.w_hexpop / 100, { proc: 1, mx: x, my: y }); }); break; }
}
/** a Minion strikes somebody it was sent after */
export const ordered = (w: World, m: Mon) => { const q = (m.law as any)?.order; return q && q.t > w.time ? 1 + q.v / 100 : 1; };
export function wayKill(w: World, sr: SR | null) { if (!sr || !(sr.n.w_grow || sr.n.w_rush)) return; const k = mem(w, sr.id); if (w.time - k.killT > (sr.n.w_grow ? 6 : 4)) k.kills = 0; k.killT = w.time; k.kills = Math.min(8, k.kills + 1); }
export function wayPace(w: World, x: SR): number { const n = x.n, k = mem(w, x.id); let f = 1; if (n.w_rush && w.time - k.killT < 4) f *= 1 + n.w_rush / 100 * Math.min(5, k.kills); if (n.w_swift && w.L.lastUse && w.L.lastUse !== x.id && w.L.lastUse !== 'basic') f *= 1 + n.w_swift / 100; return 1 / f; }
/** a use by the hero. Where it repeats itself elsewhere, the copy is weaker and sets off nothing further */
export function wayCast(w: World, x: SR, c: CastC) {
  const n = x.n, h = w.h, k = mem(w, x.id); k.use++; if (n.w_turn) w.L['turn_' + x.id] = k.use; if (k.many && n.w_many) { c.mul *= 1 + n.w_many / 100 * k.many; k.many = 0; }
  if (n.w_free && k.use % 4 === 0) { c.mul *= 1 + n.w_free / 100; h.mana = Math.min(w.hero.mana, h.mana + x.cost); w.emit({ t: 'vow', x: h.x, y: h.y, el: x.el }); }
  if (n.w_spend) { let s = 0; for (const q of ['fury', 'insight', 'grit'] as const) if (h[q] > 0) { h[q]--; s++; } if (s) { c.mul *= 1 + n.w_spend / 100 * s; w.csT = 0; w.emit({ t: 'vow', x: h.x, y: h.y, el: x.el }); } }
  if (!(n.w_leap || n.w_same || n.w_back) || !free(x) || w.time - k.x < .3) return; k.x = w.time;
  if (n.w_leap) { let t: Mon | null = null, b = 1e9; for (const m of w.near(c.tx, c.ty, 9)) { const d = dist(m.x, m.y, c.tx, c.ty); if (d > 2 && d < b && m.awake && !m.dead) { b = d; t = m; } } if (t) again(w, x, n.w_leap, near(x) ? t.x + R.range(-.6, .6) : h.x, near(x) ? t.y + R.range(-.6, .6) : h.y, t.x, t.y, t, .16); }
  if (n.w_same) { const X = h.x, Y = h.y; w.emit({ t: 'spark', x: X, y: Y, el: x.el, n: 6 }); again(w, x, n.w_same, X, Y, c.tx, c.ty, null, 1); }
  if (n.w_back) again(w, x, n.w_back, h.x, h.y, 2 * h.x - c.tx, 2 * h.y - c.ty, null, .12);
}
/** skills that strike around whoever uses them have to be carried to the second Enemy */
const near = (x: SR) => x.def.ai.range < 4;
const TURN = ['fire', 'cold', 'light', 'void'] as const;
/** the skill as it is for this use: another Element, or a larger Area */
export function shaped(w: World, sr: SR): SR { let q = sr; const n = sr.n; if (n.w_turn && !sr.painted) { const k = w.L['turn_' + sr.id] || 0, b = tools.paint(sr, TURN[k % 4]); q = b; if (!(b as any).tn) { (b as any).tn = 1; b.total *= 1 + n.w_turn / 100; for (const e in b.hit) b.hit[e as 'fire'] *= 1 + n.w_turn / 100; for (const [e, a] of [['fire', 'ignite'], ['cold', 'freeze'], ['light', 'shock'], ['void', 'poison']] as const) if (e === TURN[k % 4]) b.ail = { ...b.ail, [a]: Math.max(b.ail[a], .2) }; } } if (n.w_grow) { const k = mem(w, sr.id); if (k.kills && w.time - k.killT < 6) q = { ...q, aoe: q.aoe * Math.sqrt(1 + n.w_grow / 100 * k.kills) }; } return q; }
export const hasWay = (n: Record<string, number>) => { for (const k in n) if (k[0] === 'w' && k[1] === '_') return true; return false; };
export function wayWorth(x: SR): number { let k = 1; for (const id in WAYS) { const v = x.n['w_' + id]; if (v) k *= 1 + v * WAYS[id].up; } return k; }
void crowd;
