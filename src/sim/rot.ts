/** Creeping Rot: how it takes hold, ripens in its host, passes on and is harvested. The words of the stats rt_* are in data/skills.ts, the tree in data/spec30.ts */
import { ELS } from '../core/stats.ts'; import { R, dist } from '../core/rng.ts'; import type { World } from './world.ts'; import type { Mon } from './types.ts'; import type { SR } from '../game/build.ts';
import { scrap } from './knacks.ts'; import { burst, create, frags, stick } from './fragments.ts'; import { isTied, tie } from './ways.ts';
export type Rot = Mon['rots'][number]; const RIPE = 8, FRUIT = 4;
const live = (m: Mon) => m.awake && !m.dead && !m.under;
/** what one rot deals in a second to this Enemy, before anything the Enemy adds */
export function rotMul(w: World, r: Rot): number { const n = r.sr.n; let k = r.dps; if (n.tw_virulence) k *= 1 + n.tw_virulence / 100 * Math.min(10, w.rotN); if (n.rt_ripe) k *= 1 + n.rt_ripe / 100 * Math.min(RIPE, r.age || 0); if (n.rt_quar) k *= 1 + n.rt_quar / 100; if (n.rt_zero && r.zero) k *= 1 + n.rt_zero / 100 * Math.min(8, Math.max(0, w.rotN - 1)); return k; }
/** the rot takes hold of an Enemy. One skill's rot is in there once, or as often as Layer on Layer allows; then the oldest starts anew */
export function infect(w: World, sr: SR, m: Mon, mul = 1, zero = false) { if (m.dead) return; const dur = sr.def.p.dur * sr.dur, L = m.rots.filter(q => q.id === sr.id); if (L.length < 1 + (sr.n.rt_stack || 0)) m.rots.push({ dps: mul, t: dur, sr, id: sr.id, age: 0, zero }); else { const e = L.reduce((a, b) => b.t < a.t ? b : a); e.t = dur; e.sr = sr; e.dps = Math.max(mul, L.length > 1 ? 0 : mul); e.zero ||= zero; } w.wake(m); }
/** passed on by an Enemy that is ill: it cannot pile up that way */
const pass = (w: World, sr: SR, m: Mon, mul: number, x: number, y: number) => { const e = m.rots.find(q => q.id === sr.id); w.emit({ t: 'spreadfx', x0: x, y0: y, x1: m.x, y1: m.y }); if (e) { e.t = Math.max(e.t, sr.def.p.dur * sr.dur * .8); return; } infect(w, sr, m, mul); };
const healthy = (w: World, sr: SR, x: number, y: number, r: number, not?: Mon) => { const L: Mon[] = []; for (const m of w.near(x, y, r)) if (m !== not && !m.dead && !m.under && !m.rots.some(q => q.id === sr.id)) L.push(m); return L; };
/** ground that infects whoever steps on it */
function spores(w: World, sr: SR, x: number, y: number, r: number, t: number, mul: number) { const z = w.zone('cloud', x, y, r, t, sr, sr.el, 0); w.zones.push(z); for (let i = 1; i <= t / .4; i++) w.after(i * .4, () => { if (z.t < z.dur) for (const m of healthy(w, sr, x, y, r)) infect(w, sr, m, mul); }); }
export function rotUse(w: World, sr: SR, x: number, y: number, r: number, mul: number) {
  const n = sr.n, L = [...w.near(x, y, r)]; let z: Mon | null = null; if (n.rt_zero) for (const m of L) if (!z || m.rar > z.rar || m.rar === z.rar && m.hp > z.hp) z = m;
  if (n.rt_reap) for (const m of L) { const O = m.rots.filter(q => q.id === sr.id); if (!O.length) continue; let left = 0; for (const q of O) { let v = 0; for (const e of ELS) if (q.sr.hit[e]) v += q.sr.hit[e] * w.resMul(m, e, q.sr.n.pen || 0); left += v * rotMul(w, q) * q.t; } m.rots = m.rots.filter(q => q.id !== sr.id); w.emit({ t: 'burst', x: m.x, y: m.y, r: 1.4, el: sr.el }); w.dmg(m, left * n.rt_reap / 100, sr, sr.el, false); }
  for (const m of L) if (!m.dead) infect(w, sr, m, mul, m === z);
  if (n.rt_bog) spores(w, sr, x, y, r, n.rt_bog, mul);
}
/** while it sits in a host. True if that was the end of the host */
export function rotTick(w: World, m: Mon, dt: number): boolean {
  let slow = 0; for (const r of m.rots) { const n = r.sr.n, sr = r.sr; r.age = (r.age || 0) + dt; if (n.rt_crawl) slow = Math.max(slow, n.rt_crawl * Math.min(RIPE, r.age)); const old = r.beat || 0; r.beat = old + dt; const each = (t: number) => Math.floor(old / t) !== Math.floor(r.beat! / t);
    if (n.tw_fester && each(2) || n.rt_fruit && r.age >= FRUIT) { const fruit = n.rt_fruit && r.age >= FRUIT, v = sr.total * ((fruit ? n.rt_fruit : 0) + (n.tw_fester && each(2) ? n.tw_fester : 0)) / 100, R0 = (fruit ? 2.5 : 2) * Math.sqrt(sr.aoe); if (fruit) r.age = 0; w.emit({ t: 'burst', x: m.x, y: m.y, r: R0 * .7, el: sr.el }); if (n.rt_seed) create(w, sr, m.x, m.y, n.rt_seed, 1.4); for (const k of [...w.near(m.x, m.y, R0)]) if (!k.dead) w.dmg(k, v * w.resMul(k, sr.el, n.pen || 0), sr, sr.el, false); if (m.dead) return true; }
    if (n.rt_cough && each(2)) for (const k of healthy(w, sr, m.x, m.y, 4 * Math.sqrt(sr.aoe), m).slice(0, n.rt_cough)) pass(w, sr, k, r.dps, m.x, m.y);
    if (n.rt_thorn && each(2) && live(m)) { const p = scrap(w, sr, n.rt_thorn); if (p) stick(w, p, m); }
    if (n.rt_net && each(1) && live(m) && !isTied(w, m)) tie(w, m, n.rt_net);
    if (n.rt_tread && each(.5)) for (const z of frags(w)) if (z.t > .3 && dist(z.x, z.y, m.x, m.y) < 1.6) burst(w, sr, z, n.rt_tread / 100);
  }
  if (slow > 0) { const v = Math.min(.5, slow / 100); m.rotSlow = v * (m.rar === 3 ? .5 : 1); } else if (m.rotSlow) m.rotSlow = 0; return false;
}
/** the host is dead */
export function rotDeath(w: World, m: Mon) { const seen = new Set<string>(); for (const r of m.rots) { if (seen.has(r.id)) continue; seen.add(r.id); const n = r.sr.n, { x, y } = m; if (n.rt_spore) spores(w, r.sr, x, y, 1.9 * Math.sqrt(r.sr.aoe), n.rt_spore, r.dps); if (n.rt_far && !n.rt_quar) { const L = healthy(w, r.sr, x, y, 12, m); for (let i = 0; i < n.rt_far && L.length; i++) pass(w, r.sr, L.splice(R.int(0, L.length - 1), 1)[0], r.dps, x, y); } if (n.rt_host && R.chance(n.rt_host / 100) && w.allies.filter(a => a.kind === 'shade').length < 8) w.summonShade(x, y); } }
/** a Minion strikes: does it carry the rot? */
export function carried(w: World, m: Mon, kind: string) { for (const x of w.hero.skills) if (x?.def.act === 'rot' && (x.n.rt_host && kind === 'shade' || x.n.rt_carry && R.chance(x.n.rt_carry / 100)) && !m.rots.some(q => q.id === x.id)) { infect(w, x, m); w.emit({ t: 'spark', x: m.x, y: m.y, el: x.el, n: 5 }); } }
/** may it be used on this Enemy again already? */
export const rotRoom = (x: SR, m: Mon) => { let c = 0; for (const r of m.rots) if (r.id === x.id && r.t > 1) c++; return c < 1 + (x.n.rt_stack || 0) || !!x.n.rt_reap && c > 0 && m.rots.every(r => r.id !== x.id || (r.age || 0) > 2 || r.t < 2); };
/** worth of the tree on the sheet, against one Enemy */
export const rotWorth = (n: Record<string, number>) => (1 + (n.rt_ripe || 0) / 100 * 3) * (1 + (n.rt_quar || 0) / 100) * (1 + (n.rt_stack || 0) * .8) * (1 + (n.rt_fruit || 0) / 100 / FRUIT) * (1 + (n.rt_thorn || 0) / 200) * (1 + (n.rt_reap || 0) * .003) * (1 + (n.rt_zero || 0) * .012) * (1 + (n.rt_net || 0) * .002) * (1 + (n.rt_tread || 0) * (n.rt_seed || n.frag ? .003 : 0)) * (1 + (n.rt_cough || 0) * .08) * (1 + (n.rt_spore || 0) * .02) * (1 + (n.rt_far || 0) * .04) * (1 + (n.rt_host || 0) * .002) * (1 + (n.rt_carry || 0) * .003) * (1 + (n.rt_bog || 0) * .01) * (1 + (n.rt_crawl || 0) * .01);
