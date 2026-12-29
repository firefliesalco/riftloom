/** Three ideas that belong to the whole game and to no single skill:
 *  - Fragments: what a Hit breaks off, lying on the ground. Each has the kind of its element. Any skill can create, gather or burst them, whoever left them there.
 *  - Embedded: projectiles that stay in an Enemy and go off together, whichever skills they came from. Needles of a Rimeneedle count.
 *  - Held: uses that wait above the hero and are let go together.
 *  Skill trees, Threads, Uniques and Knots all speak of them through the stats frag*, embed* and hold* (words in data/skills.ts). New skills should use these before they invent something of their own */
import { ELS, type El } from '../core/stats.ts'; import { R, dist } from '../core/rng.ts'; import { emBig, emBoom } from './ember.ts'; import { tell } from './hear.ts';
import type { World } from './world.ts'; import type { SR } from '../game/build.ts'; import type { Mon, Proj, Zone } from './types.ts';
export const FRAG = { dur: 8, max: 12, r: 1, dps: 10, gap: .5, burst: 1.6, each: 20 }, HOLD = 5, FUSE = 1, PACK = 12, NEAR = 3;
/** what a Fragment of each element is called, and what it does when it bursts */
export const KINDS: Record<El, { name: string; does: string; ail: string }> = { fire: { name: 'Coal', does: 'Ignites', ail: 'ignite' }, cold: { name: 'Rime', does: 'Chills, and often Freezes', ail: 'freeze' }, light: { name: 'Spark', does: 'Shocks', ail: 'shock' }, phys: { name: 'Splinter', does: 'causes Bleeding', ail: 'bleed' }, void: { name: 'Gloom', does: 'Poisons', ail: 'poison' } };
export const live = (z: Zone) => z.kind === 'frag' && z.t < z.dur;
export const frags = (w: World) => w.zones.filter(live); export const fragMax = (w: World) => FRAG.max + (w.hero.n.fragmax || 0);
export const byFrag = (w: World, x: number, y: number, r: number) => w.zones.some(z => live(z) && dist(z.x, z.y, x, y) < r);

// ---------------------------------------------------------------- Fragments
export function create(w: World, sr: SR, x: number, y: number, c: number, spread = .9) {
  for (let i = 0; i < c; i++) { const b = R.range(0, 6.28), d = R.range(.3, spread), p = w.map.near(x + Math.cos(b) * d, y + Math.sin(b) * d), el = w.hero.n.u_kinds || sr.n.fragmix && (w.L.fragN = (w.L.fragN || 0) + 1) % 2 === 0 ? R.pick(ELS as El[]) : sr.el; w.zones.push(w.zone('frag', p.x, p.y, FRAG.r, FRAG.dur * sr.dur, sr, el, 0, { mult: 1 + (sr.n.fragpow || 0) / 100 })); }
  const L = frags(w), max = fragMax(w); for (let i = 0; i < L.length - max; i++) L[i].t = L[i].dur;
}
/** the skill as if it were made of another element, sure to cause that element's Ailment */
function as(w: World, sr: SR, el: El): SR {
  const key = `fr${sr.id}${sr.slot}${sr.total}${el}`, c = w.procs.get(key); if (c) return c; const hit = { phys: 0, light: 0, cold: 0, fire: 0, void: 0 }, ail = { ignite: 0, freeze: 0, shock: 0, bleed: 0, poison: 0 } as any; hit[el] = sr.total; ail[KINDS[el].ail] = el === 'cold' ? .3 : 1;
  const r: SR = { ...sr, el, hit, ail, em: undefined, k: undefined, splice: undefined }; w.procs.set(key, r); return r;
}
export function burst(w: World, sr: SR, z: Zone, share: number, wait = 0) { z.t = z.dur; tell(w, 'pop', z, sr); const { x, y, el, mult } = z; w.after(wait, () => { const p = as(w, sr, el), r = FRAG.burst * sr.aoe; w.emit({ t: 'boom', x, y, r, el, small: 1 }); for (const m of [...w.near(x, y, r)]) w.hit(p, m, share * mult, { proc: 1, quiet: true, mx: x, my: y }); }); }
/** bursts every Fragment around a place */
export function burstAll(w: World, sr: SR, x: number, y: number, r: number, share: number, young = 0) { let i = 0; for (const z of w.zones) if (live(z) && z.t >= young && dist(z.x, z.y, x, y) < r) burst(w, sr, z, share, .06 + .04 * i++); return i; }
/** what a Hit does with the ground around it. One that has only just been left waits for the next Hit */
export function fragHit(w: World, sr: SR, m: Mon) {
  const n = sr.n; if (n.fragburst) burstAll(w, sr, m.x, m.y, 4, n.fragburst / 100, .3);
  if (n.groundburst) { let i = 0; for (const z of w.zones) if (z.kind === 'ground' && !z.foe && z.t < z.dur && z.t > .08 && dist(z.x, z.y, m.x, m.y) < 5) { z.t = z.dur; const { x, y, el } = z; w.after(.05 * ++i, () => { const r = 1.35 * sr.aoe; w.emit({ t: 'boom', x, y, r, el, small: 1 }); for (const q of [...w.near(x, y, r)]) w.hit(sr, q, n.groundburst / 100, { proc: 1, quiet: true, mx: x, my: y }); }); } }
  if (n.frag) { const T = (w.L.fragT ??= {}) as Record<string, number>; if ((T[sr.id] ?? -9) <= w.time - FRAG.gap) { T[sr.id] = w.time; create(w, sr, m.x, m.y, n.frag); } }
}
export const take = (w: World, z: Zone) => { z.t = z.dur; tell(w, 'take', z); w.emit({ t: 'spark', x: z.x, y: z.y, el: z.el, n: 9 }); };
const worthOf = (n: Record<string, number>, c: number, kinds: number) => 1 + FRAG.each / 100 * c + (n.fragmix || 0) / 100 * Math.max(0, kinds - 1);
/** a projectile gathers what it flies over */
export function gather(w: World, p: Proj, r = 1.2) { const top = p.sr!.n.fraggather; for (const z of w.zones) { if ((p.frags || 0) >= top) return; if (!live(z) || dist(z.x, z.y, p.x, p.y) > r) continue; take(w, z); p.frags = (p.frags || 0) + 1; if (!(p.kinds ||= []).includes(z.el)) p.kinds.push(z.el); } }
export const fragMul = (p: Proj) => p.frags ? worthOf(p.sr!.n, p.frags, p.kinds!.length) : 1;
/** everything that is not a projectile gathers as it is used */
export function gatherUse(w: World, sr: SR, tx: number, ty: number): number {
  const h = w.h, L = dist(h.x, h.y, tx, ty) || 1, ex = (tx - h.x) / L, ey = (ty - h.y) / L, kinds = new Set<string>(); let c = 0;
  for (const z of w.zones) { if (c >= sr.n.fraggather) break; if (!live(z)) continue; const dx = z.x - h.x, dy = z.y - h.y, al = Math.max(0, Math.min(L, dx * ex + dy * ey)); if (Math.hypot(dx - ex * al, dy - ey * al) > 2) continue; take(w, z); c++; kinds.add(z.el); }
  return c ? worthOf(sr.n, c, kinds.size) : 1;
}

// ---------------------------------------------------------------- Embedded
/** how much is Embedded in an Enemy right now */
export const embedded = (w: World, m: Mon): number => { const q = m.law as any; if (!q) return 0; return (q.em || 0) + (q.nd && w.time - q.nd.t < 6 ? q.nd.n : 0); };
function put(w: World, sr: SR, m: Mon, c: number, mul: number, q: { r: number; a: number; d: number; boom: boolean }) {
  let z = w.zones.find(o => o.kind === 'fuse' && o.host === m && o.t < o.dur && o.sr?.id === sr.id && o.sr.slot === sr.slot);
  if (!z) { const first = w.zones.find(o => o.kind === 'fuse' && o.host === m && o.t < o.dur); z = w.zone('fuse', m.x, m.y, .5, FUSE + (w.hero.n.u_tweezers ? 2 : 0), sr, sr.el, 0, { host: m, n: 0, mult: 0, q }); /* whatever is in there already sets the time for all */ if (first) z.t = first.t; w.zones.push(z); }
  z.n = (z.n || 0) + c; z.mult += mul; z.q.r = Math.max(z.q.r, q.r); z.q.a = q.a; z.sr = sr; const k = (m.law ??= {}) as any; k.em = (k.em || 0) + c; tell(w, 'stuck', sr, m, c); w.emit({ t: 'phit', x: m.x, y: m.y, el: sr.el, ang: q.a });
}
/** true if the projectile has stayed in the Enemy instead of Hitting it */
export function embedIn(w: World, p: Proj, m: Mon, mul: number): boolean { const sr = p.sr!; if (!sr.n.embed || m.dead || p.shard) return false; put(w, sr, m, 1, mul, { r: p.boom ? p.boom * (sr.em ? emBig(p) : 1) : 1.4, a: Math.atan2(p.vy, p.vx), d: p.dist, boom: !!p.boom }); return true; }
/** something else drives a shard in: a Knot, say */
export const stick = (w: World, sr: SR, m: Mon) => put(w, sr, m, 1, 1, { r: 1.4, a: R.range(0, 6.28), d: 0, boom: false });
function fuseTick(w: World, z: Zone) {
  const sr = z.sr!, n = sr.n, m = z.host;
  if (m && !m.dead) { z.x = m.x; z.y = m.y; z.v = embedded(w, m); } else { z.host = null; const t = n.embedjump ? w.nearest(z.x, z.y, 7, null) : null; if (t && t !== m) { w.emit({ t: 'emjump', x0: z.x, y0: z.y, x1: t.x, y1: t.y, el: sr.el }); const c = z.n || 0; z.n = 0; z.t = z.dur; put(w, sr, t, c, z.mult, z.q); return; } z.t = z.dur; }
  if (z.t < z.dur || !z.n) return; const c = z.n, all = Math.max(c, z.v || 0), q = z.q, host = z.host; z.n = 0; tell(w, 'off', sr, z.x, z.y, c, host || null); const mul = z.mult * (1 + (w.hero.n.u_tweezers || 0) / 100) * (1 + (n.embed || 0) / 100) * (1 + (n.embedpack || 0) / 100 * Math.min(PACK, all - 1)), r = q.r * Math.min(1.5, 1 + .06 * (c - 1));
  if (sr.em) emBoom(w, sr, z.x, z.y, r, mul, { a: q.a, dist: q.d }); else { const R0 = r * sr.aoe; w.emit({ t: 'boom', x: z.x, y: z.y, r: R0, el: sr.el, small: q.boom ? 0 : 1 }); const one = host || w.nearest(z.x, z.y, 2, null); for (const k of q.boom ? [...w.near(z.x, z.y, R0)] : one ? [one] : []) w.hit(sr, k, mul, { dist: q.d, mx: z.x, my: z.y, proc: sr.tags.has('proc') ? 1 : 0 }); if (q.boom) w.areaAfter(sr, z.x, z.y, R0, mul); }
  if (n.embedfrag) create(w, sr, z.x, z.y, Math.min(n.embedfrag, c), 1.6);
  /* the count goes only once everything that was in there has gone off */ if (host) w.after(.05, () => { const k = host.law as any; if (k) k.em = Math.max(0, (k.em || 0) - c); });
}

// ---------------------------------------------------------------- Held
const need = (w: World) => HOLD - (w.hero.n.u_brief ? 2 : 0);
/** adds a use to those that are Held. Null: it waits. Otherwise what is let go */
export function hold(w: World, sr: SR, c: number, mul: number): { c: number; mul: number } | null {
  let z = w.zones.find(q => q.kind === 'lances' && q.sr?.id === sr.id && q.t < q.dur); if (!z) { z = w.zone('lances', w.h.x, w.h.y, 1, 1e6, sr, sr.el, 0, { mult: 0, n: 0, v: 0 }); w.zones.push(z); } z.sr = sr;
  z.n = (z.n || 0) + 1; z.v = (z.v || 0) + c; z.mult = Math.max(z.mult, mul); if (z.n < need(w)) return null; z.t = z.dur; w.emit({ t: 'nova', x: w.h.x, y: w.h.y, r: 1.8, el: sr.el }); tell(w, 'let', sr); w.L.hangLet = w.time; if (sr.n.tw_letgo) { const q = (w.L.letgo ??= {}) as Record<string, number>; for (const x of w.hero.skills) if (x && x.id !== sr.id) q[x.id] = sr.n.tw_letgo; } return { c: z.v, mul: z.mult * (1 + sr.n.hold / 100) };
}
function heldTick(w: World, z: Zone, dt: number) { const id = z.sr!.id; z.x = w.h.x; z.y = w.h.y; const now = w.hero.skills.find(q => q?.id === id); if (w.h.dead || !now?.n.hold) { z.t = z.dur; return; } z.sr = now; if (now.n.holdself && (z.n || 0) < need(w) - 1 && (z.left = (z.left || 0) + dt) > 2) { z.left = 0; z.n = (z.n || 0) + 1; z.v = (z.v || 0) + now.n.holdself; z.mult = Math.max(1, z.mult); } }

// ---------------------------------------------------------------- every tick
export function fragTick(w: World, z: Zone, dt: number): boolean {
  if (z.kind === 'fuse') { fuseTick(w, z); return true; } if (z.kind === 'lances') { heldTick(w, z, dt); return true; } if (z.kind !== 'frag') return false; const sr = z.sr!, n = sr.n; if (!live(z)) return true;
  const go = (x: number, y: number, v: number) => { const d = dist(x, y, z.x, z.y); if (d < .15) return; const k = Math.min(1, v * dt / d), X = z.x + (x - z.x) * k, Y = z.y + (y - z.y) * k; if (w.map.ok(X, Y)) { z.x = X; z.y = Y; } };
  /* whatever drags Enemies in drags Fragments as well */ for (const q of w.zones) if (q.pull > 0 && !q.foe && q.t < q.dur && dist(q.x, q.y, z.x, z.y) < q.r * 1.5) go(q.x, q.y, 5);
  if (n.fragwalk) { const t = w.nearest(z.x, z.y, 8, null, false); if (t) { if (dist(t.x, t.y, z.x, z.y) < .6 + t.r) { burst(w, sr, z, n.fragwalk / 100); return true; } go(t.x, t.y, 3.4); } }
  if ((z.tick -= dt) > 0) return true; z.tick = .25; for (const m of w.near(z.x, z.y, z.r)) if (!m.dead && m.awake) w.dmg(m, sr.total * z.mult * FRAG.dps / 400 * w.resMul(m, z.el, n.pen || 0), sr, z.el, false, true);
  if (n.fragarc && (z.st = (z.st || 0) + 1) % 2 === 0) { let b: Zone | null = null; for (const q of w.zones) if (live(q) && q.id > z.id && dist(q.x, q.y, z.x, z.y) < 7) { b = q; break; } if (b) { w.emit({ t: 'bolt', x0: z.x, y0: z.y, x1: b.x, y1: b.y, el: z.el, w: .5 }); const p = as(w, sr, z.el), L = dist(z.x, z.y, b.x, b.y) || 1, ex = (b.x - z.x) / L, ey = (b.y - z.y) / L; for (const m of [...w.near((z.x + b.x) / 2, (z.y + b.y) / 2, L / 2 + .6)]) { const dx = m.x - z.x, dy = m.y - z.y, al = dx * ex + dy * ey; if (al > -m.r && al < L + m.r && Math.abs(-dx * ey + dy * ex) < .6 + m.r) w.hit(p, m, n.fragarc / 200, { proc: 1, quiet: true }); } } }
  return true;
}

/** what all of it adds to the sheet, against one Enemy. Measured with scripts/ember.test.ts and scripts/fragments.test.ts */
export function fragWorth(x: SR): number {
  const n = x.n, c = (x.def.p.count || 1) + (n.proj || 0), pro = x.def.act === 'proj'; let k = 1, one = pro && n.em_merge ? 1 : c;
  if (n.hold && (pro || x.alike)) k *= (1 + n.hold / 100) * (1 + (n.holdself || 0) * .06); if (n.embed && pro) k *= (1 + n.embed / 100) * (1 + (n.embedpack || 0) / 100 * Math.min(PACK, one * (n.hold ? HOLD : 2.3) - 1)); if (n.groundburst && (n.tw_wall || n.ground)) k *= 1 + n.groundburst / 260;
  const T = Math.max(x.time, x.cd, FRAG.gap), per = ((n.frag || 0) * (n.embed && pro ? .5 : 1) + Math.min(n.embedfrag || 0, one * 2) * (pro && n.embed ? .5 : 0)) * Math.min(1, x.time / T) * Math.min(1, .7 / x.time) * (n.hold && pro ? .4 : 1), few = Math.min(1, per); if (!per) return k;
  if (n.fraghearth) k *= 1 + n.fraghearth / 160; k *= 1 + Math.min(n.fraggather || 0, 3 * per) * .1; const D = 1 / Math.max(1, one * .6); return k + (1 + (n.fragpow || 0) / 100) * D * (.1 * few + (n.fragburst || 0) / 100 * per * .8 + (n.fragwalk || 0) / 100 * per * .8 + (n.fragarc || 0) / 100 * 3 * few);
}
