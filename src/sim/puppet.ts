/** The Puppet in a fight: who pulls which string, and what the Limbs do. Loaded from data/skills.ts, so it may import neither loot nor build nor world values */
import { R, dist } from '../core/rng.ts'; import type { El } from '../core/stats.ts'; import type { World } from './world.ts'; import type { SR } from '../game/build.ts'; import type { Mon } from './types.ts';
import { blast, law, mel, mem, pool, stun } from './laws.ts'; import { EFFS, TRIGS, scrap } from './knacks.ts'; import { burstAll, create, embedded, stick } from './fragments.ts'; import { tie } from './ways.ts'; import { hear, tell } from './hear.ts';
import { CROSS, LIMB, restOf, valueOf, type Cord } from '../data/puppet.ts';
interface Pup { /** when each Joint is rested */ at: number[]; dps: number; sum: Map<number, number>; t: number; busy: number; own: boolean; uses: Record<number, number>; twice: { v: number; j: number } | null; moved: { id: string; t: number }[]; /** for the page and the picture */ n: Record<string, number> }
export const pup = (w: World): Pup => mem(w, 'pup', () => ({ at: [0, 0, 0, 0, 0], dps: 0, sum: new Map(), t: 0, busy: -9, own: false, uses: {}, twice: null, moved: [], n: {} }));
const live = (m: Mon | null | undefined): boolean => !!m && !m.dead && !m.under; const near = (w: World, m: Mon | null): Mon | null => live(m) ? m : w.nearest(m ? m.x : w.h.x, m ? m.y : w.h.y, 9);
/** Damage as a share of what the hero deals to one Enemy in a second */
function strike(w: World, P: Pup, m: Mon, v: number, el: El) { const n = w.hero.n; let k = v / 100; if (n.u_gouge) { const s = new Set<string>(); for (const q of P.moved) if (q.t > w.time - 6) s.add(q.id); k *= 1 + n.u_gouge / 100 * s.size; } const d = P.dps * k; if (d <= 0 || !live(m)) return; P.own = true; w.dmg(m, d, null, el, false); P.own = false; }
function act(w: World, P: Pup, c: Cord, v: number, m: Mon, sr: SR) {
  const el = sr.el || mel(w), x = m.x, y = m.y; w.emit({ t: 'limb', x, y, j: c.j, id: c.id, el });
  switch (c.id) {
    case 'listen': P.twice = { v, j: c.j }; break; case 'nod': for (let j = 0; j < 5; j++) if (j !== c.j) P.at[j] -= v; break;
    case 'turn': for (const o of w.near(x, y, 5)) if (live(o)) ((o.law ??= {}) as any).look = { t: w.time + 3, v }; w.emit({ t: 'nova', x, y, r: 5, el }); break;
    case 'talk': { const G = (w.L.glow || {}) as Record<string, number>; for (const id in G) if (G[id] > w.time) G[id] += v; w.addWard(w.hero.ward * .03); break; }
    case 'open': w.emit({ t: 'bump', x, y }); strike(w, P, m, v, el); break; case 'pinch': create(w, sr, x, y, Math.round(v), 1.4); break; case 'darn': tie(w, m, v); break;
    case 'pin': { const p = scrap(w, sr, 12); if (p) for (let i = 0; i < Math.round(v); i++) stick(w, p, m); break; }
    case 'beckon': EFFS.draw.do(w, sr, 5, x, y, m, null as any); for (const o of [...w.near(x, y, 5)]) strike(w, P, o, v, el); break;
    case 'sweep': { const p = scrap(w, sr, v); if (p) burstAll(w, p, x, y, 6, 1); break; }
    case 'point': ((m.law ??= {}) as any).order = { t: w.time + 3, v }; for (const a of w.allies) if (a.slot >= 0 && a.kind !== 'totem' && a.kind !== 'decoy' && dist(a.x, a.y, x, y) < 10) a.tgt = m; w.emit({ t: 'hexed', x, y, el }); break;
    case 'stamp': w.emit({ t: 'slam', x, y, r: 3, el }); for (const o of [...w.near(x, y, 3)]) strike(w, P, o, v, el); break;
    case 'kick': if (embedded(w, m)) { for (const z of w.zones) if (z.kind === 'fuse' && z.host === m && z.t < z.dur) { z.mult *= 1 + v / 100; z.t = z.dur - .01; } } else strike(w, P, m, 25, el); w.emit({ t: 'bump', x, y }); break;
    case 'shuffle': pool(w, sr, v, el, x, y, 1.9, 3); break; case 'tiptoe': EFFS.brace.do(w, sr, Math.min(40, v), x, y, m, null as any); w.L.brace.t = w.time + 2; break;
    case 'jig': EFFS.infect.do(w, sr, Math.round(v), x, y, m, null as any); break; case 'heel': EFFS.bare.do(w, sr, v, x, y, m, null as any); break; case 'trip': stun(w, m, v); break; }
}
/** a string is pulled. `share`: moved along by another whose string crosses it */
export function move(w: World, c: Cord, m0: Mon | null, sr: SR, share = 100): boolean {
  const P = pup(w), n = w.hero.n; if (P.at[c.j] > w.time || w.h.dead) return false; const m = near(w, m0); if (!m) return false; P.at[c.j] = w.time + restOf(c, n); P.n[c.id] = (P.n[c.id] || 0) + 1; P.moved.push({ id: c.id, t: w.time }); if (P.moved.length > 12) P.moved.shift();
  const v = valueOf(c, n), k = LIMB[c.id].whole ? Math.max(1, v * share / 100) : v * share / 100; act(w, P, c, k, m, sr); tell(w, 'move', c.id, m, sr);
  if (P.twice && P.twice.j !== c.j) { const t = P.twice.v / 100; P.twice = null; w.after(.3, () => { const o = near(w, m); if (o) act(w, P, c, LIMB[c.id].whole ? Math.max(1, k * t) : k * t, o, sr); }); }
  if (share === 100) for (const j of c.x) { const o = w.hero.rig?.find(q => q.j === j); if (o) w.after(.12, () => move(w, o, m, sr, n.u_thumb ? 99.9 : CROSS)); }
  if (n.u_papercrown && LIMB[c.id].kind === 'head') for (const o of w.hero.rig || []) if (LIMB[o.id].kind === 'hand') w.after(.18, () => move(w, o, m, sr, n.u_papercrown));
  return true;
}
const pulled = (w: World, sr: SR, p: string, m: Mon | null) => { for (const c of w.hero.rig || []) if (c.slot === sr.slot && c.pull === p) move(w, c, m, sr); };
law('st_on', 'The strings of your Puppet are tied to your skills', (_v, _s, h) => h.rigW || 0, {
  dmg(w, _v, m, d) { const P = pup(w); if (!P.own) P.sum.set(m.id, (P.sum.get(m.id) || 0) + Math.min(d, m.max)); },
  pre: (w, _v, m) => { const q = (m.law as any)?.look; return q && q.t > w.time ? 1 + q.v / 100 : 1; },
  hit(w, _v, m, sr, _d, crit, o) { if (sr.slot < 0) return; const R0 = w.hero.rig; if (!R0) return; const P = pup(w); for (const c of R0) if (c.slot === sr.slot && P.at[c.j] <= w.time) { const t = TRIGS[c.pull]; if (t?.on === 'hit' && t.f!(w, m, sr, o, crit)) move(w, c, m, sr); } },
  kill(w, _v, m, sr) { if (sr && sr.slot >= 0) pulled(w, sr, 'kill', m); },
  cast(w, _v, x, i, c) { const P = pup(w); P.uses[i] = (P.uses[i] || 0) + 1; if (P.uses[i] % 3 === 0) pulled(w, x, 'third', c.t); if (TRIGS.glw.c!(w, x, c, null as any)) pulled(w, x, 'glw', c.t); },
  tick(w, _v, _dt, fight) { const P = pup(w); if (fight) P.busy = w.time; if (P.t < w.time) { let mx = 0; for (const x of P.sum.values()) mx = Math.max(mx, x); P.sum.clear(); P.t = w.time + 1; if (mx > 0 || w.time - P.busy < 1) P.dps = P.dps ? P.dps * .75 + mx * .25 : mx; } } });
hear('let', 'st_on', (w, _v, sr) => pulled(w, sr, 'held', null));
void blast; void R;
