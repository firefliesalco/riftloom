/** The Emberlance. Its whole tree works on the lance itself: how it is thrown, how it flies, how it goes off, and what it leaves behind.
 *  Fragments, Embedding and Holding belong to the whole game and live in sim/fragments.ts. This file has what only a lance can do: stats em_<something>; the drawing is in render/view.ts (emfall, emtongue, emdraw) */
import { R, dist } from '../core/rng.ts'; import type { El } from '../core/stats.ts'; import type { World } from './world.ts'; import type { SR } from '../game/build.ts'; import type { Mon, Proj } from './types.ts'; import { fragMul, gather, hold } from './fragments.ts';
export const isEmber = (n: Record<string, number>) => { for (const k in n) if (k[0] === 'e' && k[1] === 'm' && k[2] === '_') return true; return false; };

// ---------------------------------------------------------------- how it is thrown
export interface Throw { /** lances still to be thrown the usual way */ c: number; mul: number; /** how much larger each is */ big: number }
/** decides what becomes of the lances of one use. Null: nothing is left to throw */
export function emThrow(w: World, sr: SR, sx: number, sy: number, who: string, a: number, tx: number, ty: number, mul: number, c: number): Throw | null {
  const n = sr.n, own = who === 'hero'; let big = 1;
  if (n.em_breath) { w.emit({ t: 'emtongue', x: sx, y: sy, ang: a, len: 3.2, w: 1.5, el: sr.el }); tongue(w, sr, sx, sy, a, 3.2 * Math.sqrt(sr.aoe), 1.4, mul * n.em_breath / 100, true); }
  if (own && n.em_catch && w.L.emCatch) { c += w.L.emCatch; w.L.emCatch = 0; w.emit({ t: 'spark', x: sx, y: sy, el: sr.el, n: 12 }); }
  if (own && n.hold) { const q = hold(w, sr, c, mul); if (!q) return null; c = q.c; mul = q.mul; }
  if (n.em_merge && c > 1) { mul *= 1 + n.em_merge / 100 * (c - 1); big = Math.min(2.6, 1 + .16 * (c - 1)); c = 1; }
  if (n.em_sky) { const k = Math.min(28, c); for (let i = 0; i < k; i++) { const q = i ? R.range(.6, 1 + k * .16) : 0, b = R.range(0, 6.28); fall(w, sr, tx + Math.cos(b) * q, ty + Math.sin(b) * q, mul * c / k, big, i * .06, n.chain || 0, who, new Set()); } return null; }
  if (c > 28) { mul *= c / 28; c = 28; } return { c, mul, big };
}
/** a lance out of the sky. It cannot be stopped on the way, and it skips by falling again */
function fall(w: World, sr: SR, x: number, y: number, mul: number, big: number, wait: number, skips: number, who: string, seen: Set<number>, sub = false) {
  const n = sr.n, T = .5; w.after(wait, () => { w.emit({ t: 'emfall', x, y, r: big * (sub ? .6 : 1), dur: T, el: sr.el }); w.after(T, () => {
    const p = ghost(w, sr, x, y, mul, who); p.boom = (sr.def.p.boom || 1.9) * (1 + n.em_sky / 100) * (sub ? .7 : 1) * (1 + (big - 1) * .5); p.shard = sub; p.sky = true; p.hit = seen; const a = Math.atan2(y - w.h.y, x - w.h.x); p.vx = Math.cos(a); p.vy = Math.sin(a); if (n.farshot || n.em_comet) p.dist = dist(x, y, w.h.x, w.h.y);
    if (n.fraggather && !sub) gather(w, p, 1.7); w.boomAt(p, mul * emMul(p) * fragMul(p)); if (!sub) w.projEnd(p, true);
    if (sub) return; for (let i = 0; i < (n.em_rain || 0); i++) { const b = R.range(0, 6.28), d = R.range(.5, 2.2); fall(w, sr, x + Math.cos(b) * d, y + Math.sin(b) * d, mul * .35, .7, .12 + i * .1, 0, who, new Set(), true); }
    if (n.ret && who === 'hero') home(w, sr, x, y, mul); if (skips > 0) { for (const m of w.near(x, y, 1.2)) seen.add(m.id); const t = w.nearest(x, y, 7.5, seen); if (t) { seen.add(t.id); fall(w, sr, t.x, t.y, mul, big, .05, skips - 1, who, seen); } }
  }); });
}
const ghost = (_w: World, sr: SR, x: number, y: number, mult: number, owner: string): Proj => ({ k: 'proj', id: 0, x, y, vx: 1, vy: 0, r: sr.def.p.r, t: 0, life: 1, sr, el: sr.el, mult, hit: new Set(), pierce: 0, chain: 0, fork: 0, ret: 0, boom: 0, back: false, homing: false, dist: 0, shard: false, foe: false, dmg: 0, kind: sr.id, sx: x, sy: y, trailT: 0, owner, h: .9, gen: 0, grow: 0, src: null });
function home(w: World, sr: SR, x: number, y: number, mul: number) { const p = w.shoot(sr, x, y, Math.atan2(w.h.y - y, w.h.x - x), { speed: 15 * sr.pspeed, life: 1.5, r: sr.def.p.r, boom: sr.def.p.boom, mult: mul, ret: 1 }); p.gen = 1; w.goBack(p, true); }

// ---------------------------------------------------------------- how it flies
/** what the flight has made of it */
export const emMul = (p: Proj) => { const n = p.sr!.n; return (n.em_comet ? 1 + n.em_comet / 100 * Math.min(1, p.dist / 9) : 1); };
export const emBig = (p: Proj) => { const n = p.sr!.n; return (n.em_comet ? 1 + Math.min(1, p.dist / 9) * .6 : 1) * (p.fat || 1) * (p.back && n.em_catch ? .6 : 1); };
export function emFly(w: World, p: Proj) { const n = p.sr!.n; if (p.shard) return; if (n.em_comet) p.r = p.sr!.def.p.r * (p.fat || 1) * Math.min(3, emBig(p) / (p.fat || 1)); }
/** it has come home to the hand */
export function emHome(w: World, p: Proj) { const n = p.sr!.n; if (n.em_catch && p.owner === 'hero' && !p.shard) { w.L.emCatch = Math.min(n.em_catch, (w.L.emCatch || 0) + 1); w.emit({ t: 'spark', x: w.h.x, y: w.h.y, el: p.el, n: 8 }); } }

// ---------------------------------------------------------------- how it goes off
/** hits everything in a tongue of flame. `cone`: it widens from nothing, as a breath does */
function tongue(w: World, sr: SR, x: number, y: number, a: number, L: number, wd: number, mul: number, cone = false) { const ex = Math.cos(a), ey = Math.sin(a); let c = 0; for (const m of [...w.near(x + ex * L / 2, y + ey * L / 2, L / 2 + wd)]) { const dx = m.x - x, dy = m.y - y, al = dx * ex + dy * ey; if (al < -m.r - .4 || al > L + m.r || Math.abs(-dx * ey + dy * ex) > (cone ? wd * Math.max(.3, al / L) : wd) + m.r) continue; w.hit(sr, m, mul, cone ? { proc: 1, mx: x, my: y } : { mx: x, my: y }); c++; } return c; }
/** a detonation, with all that the tree has made of it */
export function emBoom(w: World, sr: SR, x: number, y: number, r0: number, mul: number, o: { a: number; dist: number; shard?: boolean }) {
  const n = sr.n, r = r0 * sr.aoe, el = sr.el as El; if (n.em_draw && !o.shard) { const q = r + n.em_draw; w.emit({ t: 'emdraw', x, y, r: q, el }); for (const m of w.near(x, y, q)) { if (m.rar === 3) continue; const d = dist(m.x, m.y, x, y); if (d < .5) continue; const k = Math.max(0, d - .5) / d, nx = m.x + (x - m.x) * k * (m.rar === 2 ? .5 : .85), ny = m.y + (y - m.y) * k * (m.rar === 2 ? .5 : .85); if (w.map.ok(nx, ny)) { m.x = nx; m.y = ny; } } for (const z of w.zones) if (z.kind === 'frag' && z.t < z.dur) { const d = dist(z.x, z.y, x, y); if (d > .8 && d < q) { z.x += (x - z.x) * .6; z.y += (y - z.y) * .6; } } }
  /* Fuel for the Fire: what burned before this lance came */ let fuel = 0; const area = [...w.near(x, y, r)]; if (n.em_feed && !o.shard) for (const m of area) if (m.ign.t > 0) { const d = m.ign.dps * m.ign.t * n.em_feed / 100; m.ign.t *= 1 - n.em_feed / 100; fuel += d; }
  if (n.em_shape && !o.shard) { const L = 7 * Math.sqrt(sr.aoe); w.emit({ t: 'emtongue', x, y, ang: o.a, len: L, w: 1.5 * Math.sqrt(r0 / 1.9), el }); tongue(w, sr, x, y, o.a, L, 1.25 * Math.sqrt(r0 / 1.9), mul * (1 + n.em_shape / 100)); }
  else { w.emit({ t: 'boom', x, y, r, el }); for (const m of area) { let k = mul; if (n.em_rime && m.frz > 0) { k *= 1 + n.em_rime / 100; m.frz = 0; w.emit({ t: 'shatter', x: m.x, y: m.y, r: 1.4 }); } w.hit(sr, m, k, { dist: o.dist, mx: x, my: y }); } }
  if (n.em_shape && n.em_rime) for (const m of area) if (m.frz > 0) { m.frz = 0; w.emit({ t: 'shatter', x: m.x, y: m.y, r: 1.4 }); w.hit(sr, m, mul * n.em_rime / 100, { proc: 1, mx: x, my: y }); }
  if (fuel > 0) { const L = area.filter(m => !m.dead); w.emit({ t: 'burst', x, y, r: r * .8, el }); for (const m of L) w.dmg(m, fuel / Math.sqrt(L.length), sr, el, false); }
  w.areaAfter(sr, x, y, r, mul); if (o.shard) return;
  if (n.em_hole) w.zones.push(w.zone('rift', x, y, 2.6 * Math.sqrt(sr.aoe), 1.5 * sr.dur, sr, el, sr.total * mul * n.em_hole / 100, { pull: 7 }));
}

/** Funeral Pyre: whatever it slays throws a lance of its own */
export function emKill(w: World, sr: SR, m: Mon) { const q = w.L.emPyre ??= { t: 0, n: 0 }; if (w.time - q.t > 1) { q.t = w.time; q.n = 0; } if (q.n >= 10) return; const t = w.nearest(m.x, m.y, 9, new Set([m.id])); if (!t) return; q.n++; const x = m.x, y = m.y; w.after(.12, () => { const g = t.dead ? w.nearest(x, y, 9, null) : t; if (g) w.shoot(sr, x, y, Math.atan2(g.y - y, g.x - x), { speed: 15 * sr.pspeed, life: 1, r: sr.def.p.r, boom: sr.def.p.boom, mult: sr.n.em_pyre / 100, gen: 1, homing: true }); }); }
/** what the tree adds to the sheet, against one Enemy. Measured with scripts/ember.test.ts, not guessed */
export function emWorth(x: SR): number {
  const n = x.n, c = x.def.p.count + (n.proj || 0); let k = 1; if (n.em_merge && c > 1) k *= (1 + n.em_merge / 100 * (c - 1)) / (1 + .65 * (c - 1)); if (n.em_sky) k *= .95 + (n.em_rain || 0) * .24; if (n.em_breath) k *= 1 + n.em_breath / 900;
  if (n.em_comet) k *= (1 + n.em_comet / 260) * (n.em_merge && n.pierce ? 1.7 : 1); /* a great comet that pierces goes off a second time, wide enough to reach back */ if (n.em_shape) k *= 1 + n.em_shape / 100;
  if (n.em_catch && n.ret) k *= 1 + Math.min(1, n.em_catch * .25) / c * .8; if (n.em_hole) k *= 1 + n.em_hole / 100 * .8; if (n.em_rime) k *= 1 + n.em_rime / 1200; if (n.em_feed) k *= 1 + n.em_feed / 260; if (n.em_pyre) k *= 1 + n.em_pyre / 500; if (n.em_draw) k *= 1 + n.em_draw * .01;
  return k;
}
