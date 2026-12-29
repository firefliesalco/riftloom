/** Cat's Cradle and Shears */
import { R, dist } from '../core/rng.ts'; import type { World } from './world.ts'; import type { SR } from '../game/build.ts'; import type { Mon } from './types.ts'; import { isTied } from './ways.ts';
/** strands through the middle of a circle. Each Hits what it crosses, so the one in the middle is struck by all of them */
export function cradle(w: World, sr: SR, tx: number, ty: number, mul: number) {
  const p = sr.def.p, n = sr.n, sets = 1 + (n.extra || 0) + (n.cascade || 0), r = p.r * Math.sqrt(sr.aoe), N = p.strands + (n.tw_pupstrand || 0), el = sr.el;
  for (let g = 0; g < sets; g++) { const X = tx + (g ? R.range(-3, 3) : 0), Y = ty + (g ? R.range(-3, 3) : 0), a0 = R.range(0, 3.14), stay = (n.tw_pupstay || 0) * sr.dur; w.after(g * .18, () => {
    w.emit({ t: 'cradle', x: X, y: Y, r, n: N, a: a0, dur: .45 + stay, el });
    const strand = (i: number, k: number, proc: number) => { const a = a0 + i / N * Math.PI, ex = Math.cos(a), ey = Math.sin(a); for (const m of [...w.near(X, Y, r)]) { const dx = m.x - X, dy = m.y - Y; if (!m.dead && Math.abs(-dx * ey + dy * ex) < .45 + m.r) w.hit(sr, m, mul * k, { mx: X, my: Y, proc: proc || undefined }); } };
    for (let i = 0; i < N; i++) w.after(i * .05, () => strand(i, p.k, 0)); for (let j = 1; j <= stay * 2; j++) w.after(.25 + j * .5, () => strand(j % N, p.k * .5, 1));
    w.after(N * .05, () => w.areaAfter(sr, X, Y, r, mul)); if (n.tw_pupdraw) w.after(.9, () => { w.emit({ t: 'snapshut', x: X, y: Y, r: r * .6, el }); for (const m of [...w.near(X, Y, r)]) { const d = dist(m.x, m.y, X, Y) || 1; if (!m.boss) { m.kx -= (m.x - X) / d * 4; m.ky -= (m.y - Y) / d * 4; } w.hit(sr, m, mul * n.tw_pupdraw / 100, { mx: X, my: Y, proc: 1 }); } });
  }); }
}
/** two blades close from both sides. Whoever stands where they meet is struck by both. A Tie that is cut lashes everybody who was in it */
export function snip(w: World, sr: SR, sx: number, sy: number, a: number, mul: number) {
  const p = sr.def.p, n = sr.n, r = p.r * Math.sqrt(sr.aoe), mid = p.mid + (n.tw_pupmid || 0) / 100, el = sr.el, id = 'snip' + sr.slot, c = (w.L[id] = (w.L[id] || 0) + 1);
  const once = (k: number, delay: number) => { for (const s of [-1, 1]) w.after(delay + (s > 0 ? .07 : 0), () => { w.emit({ t: 'slash', x: sx, y: sy, ang: a + s * .45, r, arc: .8, el, dir: s, big: 1 });
    for (const m of [...w.near(sx, sy, r)]) { let d = Math.atan2(m.y - sy, m.x - sx) - a; d = Math.atan2(Math.sin(d), Math.cos(d)); const wide = Math.asin(Math.min(1, m.r / Math.max(m.r, dist(m.x, m.y, sx, sy)))); if (s * d > -mid - wide && s * d < 1.25 + wide) { w.hit(sr, m, mul * p.k * k, { mx: sx, my: sy }); /* only now: the Hit itself still meets a Tied Enemy */ cut(m, k); } } }); w.after(delay + .1, () => w.areaAfter(sr, sx + Math.cos(a) * r * .6, sy + Math.sin(a) * r * .6, r * .5, mul)); };
  const cut = (m: Mon, k: number) => { if (!isTied(w, m)) return; const q = (m.law as any).tie as { t: number; g: Mon[] }; if (n.tw_pupwhole) { if ((q as any).cut > w.time) return; (q as any).cut = w.time + 1; } else q.t = 0; for (const o of q.g) if (!o.dead) { if (!n.tw_pupwhole) { const z = (o.law as any)?.tie; if (z?.g === q.g) z.t = 0; } w.emit({ t: 'bolt', x0: m.x, y0: m.y, x1: o.x, y1: o.y, el, w: .7 }); w.hit(sr, o, mul * k * (p.cut + (n.tw_pupcut || 0)) / 100, { proc: 1, mx: m.x, my: m.y }); } };
  once(1, 0); if (n.tw_puptwice && c % 3 === 0) once(n.tw_puptwice / 100, .22);
}
