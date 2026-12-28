/** what the utility skills do. Their words and numbers are in data/utility.ts, their looks in render/view.ts (zones glasspane, quarry, well; fx lode, rewind, duskfall, pass) */
import { R, dist } from '../core/rng.ts'; import { burst, create, frags } from './fragments.ts'; import type { World } from './world.ts'; import type { SR } from '../game/build.ts'; import type { Ally, Mon, Zone } from './types.ts';
const find = (w: World, k: string): Zone | undefined => w.zones.find(z => z.kind === k && z.t < z.dur);
const FIGHTERS = (a: Ally) => !a.dead && a.slot >= 0 && !['totem', 'mirage', 'mine', 'decoy', 'spirit'].includes(a.kind);
const ails = (m: Mon) => +(m.ign.t > 0) + +(m.bleeds.length > 0) + +(m.pois.length > 0) + +(m.shockT > 0) + +(m.chillT > 0);
const mine = (z: Zone) => !z.foe && !!z.sr && z.t < z.dur && z.kind !== 'lances' && z.kind !== 'fuse' && z.kind !== 'quarry';
const strike = (w: World, sr: SR, x: number, y: number, r: number, v: number, fx = 'boom') => { w.emit({ t: fx, x, y, r, el: sr.el, small: 1 }); for (const m of [...w.near(x, y, r)]) w.hit(sr, m, v, sr.def.act === 'util' ? { mx: x, my: y } : { proc: 1, mx: x, my: y }); };
export function util(w: World, sr: SR, tx: number, ty: number, t: Mon | null, mul: number, ally: (x: number, y: number, mult: number, hp: number, dur: number) => Ally): void {
  const n = sr.n, p = sr.def.p, h = w.h, H = w.hero; switch (sr.id) {
    case 'lodestone': {
      create(w, sr, h.x + (tx - h.x) * .6, h.y + (ty - h.y) * .6, p.seed + (n.ut_seed || 0), 2); const L = frags(w), k = 1 + (n.ut_kin || 0) / 100 * (new Set(L.map(z => z.el)).size - 1); const T = n.ut_orbit ? 1 : 0;
      L.forEach((z, i) => { w.emit({ t: 'lode', x0: z.x, y0: z.y, x1: tx, y1: ty, el: z.el, dur: .35 }); z.t = Math.min(z.t, z.dur - 3); w.after(.35 + T + i * .06, () => { if (z.t >= z.dur) return; const m = t && !t.dead ? t : null; z.x = (m ? m.x : tx) + R.range(-.3, .3); z.y = (m ? m.y : ty) + R.range(-.3, .3); burst(w, sr, z, mul * k); }); });
      if (T) for (let i = 1; i < 4; i++) w.after(.35 + i * .3, () => { const m = t && !t.dead ? t : { x: tx, y: ty }; strike(w, sr, m.x, m.y, 2.6 * sr.aoe, mul * n.ut_orbit / 300, 'spin'); }); return;
    }
    case 'glassguard': { const o = find(w, 'glasspane'); if (o) o.t = o.dur; w.zones.push(w.zone('glasspane', h.x, h.y, p.r, p.dur * sr.dur, sr, sr.el, 0, { v: H.life * (p.hold + (n.ut_thick || 0)) / 100, n: 0, mult: mul })); w.emit({ t: 'nova', x: h.x, y: h.y, r: 1.6, el: 'cold' }); return; }
    case 'quarrymark': { const o = find(w, 'quarry'); if (o) o.t = o.dur; if (t) name(w, sr, t, n.ut_chase || 0); return; }
    case 'secondthoughts': {
      const P = past(w); if (!P) return; const x0 = h.x, y0 = h.y; w.emit({ t: 'rewind', x0, y0, x1: P.x, y1: P.y, el: 'light' }); if (n.ut_husk) w.allies.push(ally(x0, y0, mul * n.ut_husk / 100, H.life, 1.4)); if (w.map.ok(P.x, P.y)) { h.x = P.x; h.y = P.y; h.dash = null; w.landed(x0, y0, P.x, P.y); }
      if (P.hp > h.hp) w.heal((P.hp - h.hp) * Math.min(100, p.mend + (n.ut_mend || 0)) / 100); if (n.ut_clock) for (let i = 0; i < w.cds.length; i++) if (i !== sr.slot && w.cds[i] > 0) w.cds[i] -= n.ut_clock; w.after(.05, () => strike(w, sr, h.x, h.y, p.r * sr.aoe, mul, 'nova')); w.L.past = []; return;
    }
    case 'wellspring': { const o = find(w, 'well'); if (o) o.t = o.dur; w.zones.push(w.zone('well', h.x, h.y, p.r * sr.aoe, p.dur * sr.dur, sr, sr.el, 0, { mult: mul })); w.emit({ t: 'nova', x: h.x, y: h.y, r: p.r * sr.aoe, el: 'cold' }); return; }
    case 'strawman': { const c = 1 + (n.ut_straw || 0); for (let i = 0; i < c; i++) { const a = Math.atan2(ty - h.y, tx - h.x) + (i - (c - 1) / 2) * .9, q = w.map.near(h.x + Math.cos(a) * 2.2, h.y + Math.sin(a) * 2.2); w.allies.push(ally(q.x, q.y, mul, H.life * (1 + (n.ut_stuffed || 0) / 100), p.dur * sr.dur)); w.emit({ t: 'raise', x: q.x, y: q.y, el: 'fire' }); } return; }
    case 'longshadow': {
      const more = (p.more + (n.ut_dusk || 0)) * sr.dur, k = 1 + (n.ut_ripe || 0) / 100; w.emit({ t: 'duskfall', x: h.x, y: h.y, r: p.r * sr.aoe, el: 'void' }); for (const z of w.zones) if (mine(z)) { if ((z as any).shade >= 3) continue; (z as any).shade = ((z as any).shade || 0) + 1; z.dur += more; if ((z as any).shade === 1) { z.dps *= k; z.mult *= k; } }
      for (const m of [...w.near(h.x, h.y, p.r * sr.aoe)]) { if (m.dead) continue; let c = 0; if (m.ign.t > 0) { m.ign = { ...m.ign, t: Math.min(14, m.ign.t + more), dps: m.ign.dps * (n.ut_ripe ? Math.sqrt(k) : 1) }; c++; } if (m.shockT > 0) { m.shockT += more; c++; } if (m.chillT > 0) { m.chillT += more; c++; } for (const L of [m.bleeds, m.pois]) if (L.length) { c++; for (const q of L) q.t = Math.min(14, q.t + more); } for (const q in m.hexes) { m.hexes[q].t = Math.min(20, m.hexes[q].t + more); c++; } if (c && n.ut_toll) w.hit(sr, m, mul * c * n.ut_toll / 100); } return;
    }
    case 'passburden': {
      const m = t; if (!m || m.dead) return; let c = p.n + (n.ut_hands || 0); for (const o of [...w.near(m.x, m.y, p.r * sr.aoe)]) { if (o === m || o.dead || c <= 0) continue; c--; if (m.ign.t > 0 && !(o.ign.dps * o.ign.t > m.ign.dps * m.ign.t)) o.ign = { ...m.ign }; for (const k of ['bleeds', 'pois'] as const) if (m[k].length > o[k].length) o[k] = m[k].map(q => ({ ...q })); if (m.shockT > 0) { o.shock = Math.max(o.shockT > 0 ? o.shock : 0, m.shock); o.shockT = Math.max(o.shockT, m.shockT); } if (m.chillT > 0) { o.chill = Math.max(o.chillT > 0 ? o.chill : 0, m.chill); o.chillT = Math.max(o.chillT, m.chillT); } if (n.ut_guilt) (o.law ??= {} as any).guilt = { t: w.time + 4, v: n.ut_guilt }; w.emit({ t: 'pass', x0: m.x, y0: m.y, x1: o.x, y1: o.y, el: 'void' }); w.wake(o); }
      let d = 0; const k = Math.min(1, (p.now + (n.ut_weight || 0)) / 100); if (m.ign.t > 0) { d += m.ign.dps * m.ign.t * k; m.ign.t *= 1 - k; } for (const L of [m.bleeds, m.pois]) for (const q of L) { d += q.dps * q.t * k; q.t *= 1 - k; } w.emit({ t: 'burst', x: m.x, y: m.y, r: 1.6, el: 'void' }); if (d > 0) w.dmg(m, d, sr, 'void', false); if (!m.dead) w.hit(sr, m, mul); return;
    }
    case 'muster': {
      let i = 0; const L = w.allies.filter(FIGHTERS), N = L.length || 1; for (const a of L) { a.hp = Math.min(a.max, a.hp + a.max * (p.heal + (n.ut_patch || 0)) / 100); const b = i++ / N * 6.283, q = w.map.near(tx + Math.cos(b) * 1.3, ty + Math.sin(b) * 1.3); w.after(.03 * i, () => { if (a.dead) return; w.emit({ t: 'dash', x0: a.x, y0: a.y, x1: q.x, y1: q.y, el: a.el, blink: 0 }); a.x = q.x; a.y = q.y; if (t && !t.dead) a.tgt = t; if (n.ut_land) strike(w, sr, q.x, q.y, 2 * sr.aoe, mul * n.ut_land / 100); }); }
      w.rally = { t: p.dur * sr.dur, v: 1 + (p.fast + (n.ut_cheer || 0)) / 100 }; w.emit({ t: 'cry', x: h.x, y: h.y, r: 3, el: 'phys' }); return;
    }
  }
}
function name(w: World, sr: SR, m: Mon, chase: number) { w.zones.push(w.zone('quarry', m.x, m.y, 1.2, sr.def.p.dur * sr.dur, sr, sr.el, 0, { host: m, n: chase, hits: new Set<string>() } as any)); w.emit({ t: 'hexed', x: m.x, y: m.y, el: 'phys' }); }
/** where the hero was, and how well */
interface Then { t: number; x: number; y: number; hp: number }
const past = (w: World): Then | null => { const L = (w.L.past || []) as Then[]; return L.length ? L[0] : null; };
export function utilWalk(w: World) { if (!w.hero.skills.some(x => x?.id === 'secondthoughts')) return; const L = (w.L.past ??= []) as Then[], h = w.h; if (L.length && w.time - L[L.length - 1].t < .25) return; L.push({ t: w.time, x: h.x, y: h.y, hp: h.hp }); while (L.length && L[0].t < w.time - 3.05) L.shift(); }
export function utilTick(w: World, z: Zone, dt: number): boolean {
  const h = w.h, sr = z.sr!, n = sr.n; if (z.kind === 'glasspane') { z.x = h.x; z.y = h.y; if (h.dead) z.t = z.dur; else if (z.t >= z.dur && !(z as any).broke) crack(w, z); return true; }
  if (z.kind === 'quarry') { const m = z.host; if (m && !m.dead) { z.x = m.x; z.y = m.y; return true; } if (z.t < z.dur && (z.n || 0) > 0) { let b: Mon | null = null, s = -1; for (const q of w.near(z.x, z.y, 10)) if (!q.dead && q.awake) { const v = q.rar * 10 + q.hp / 1e9; if (v > s) { s = v; b = q; } } if (b) name(w, sr, b, (z.n || 0) - 1); } z.t = z.dur; return true; }
  if (z.kind === 'well') { if (n.ut_float) { const d = dist(z.x, z.y, h.x, h.y); if (d > .3) { const k = Math.min(1, n.ut_float * dt / d); z.x += (h.x - z.x) * k; z.y += (h.y - z.y) * k; } } if ((z.tick -= dt) > 0) return true; z.tick = .25; const k = (1 + (n.ut_deep || 0) / 100) * z.mult; if (!h.dead && inside(w, z)) { w.heal(w.hero.life * sr.def.p.life * k / 400); h.mana = Math.min(w.hero.mana, h.mana + w.hero.mana * sr.def.p.mana * k / 400); } for (const m of w.near(z.x, z.y, z.r)) { m.chill = Math.max(m.chillT > 0 ? m.chill : 0, .15); m.chillT = Math.max(m.chillT, 1); w.dmg(m, sr.total * .12 * w.resMul(m, z.el, 0), sr, z.el, false, true); } return true; }
  return false;
}
const inside = (w: World, z: Zone) => dist(z.x, z.y, w.h.x, w.h.y) < z.r + .4;
/** faster while standing in the Wellspring */ export const utilPace = (w: World): number => { const z = find(w, 'well'); return z && z.sr!.n.ut_blessing && inside(w, z) ? 1 / (1 + z.sr!.n.ut_blessing / 100) : 1; };
function crack(w: World, z: Zone) { (z as any).broke = 1; z.t = z.dur; const sr = z.sr!; w.emit({ t: 'shatter', x: w.h.x, y: w.h.y, r: 2.4 }); if (sr.n.ut_shards && (z.n || 0) > 0) for (const m of [...w.near(w.h.x, w.h.y, 4)]) w.dmg(m, (z.n || 0) * sr.n.ut_shards / 100 * (1 + sr.total / 40), sr, 'cold', false); }
/** the glass takes its share of a blow. Returns what is left */
export function utilGuard(w: World, d: number, m: Mon | null): number { const z = find(w, 'glasspane'); if (!z || !(d > 0)) return d; const a = Math.min(d * z.sr!.def.p.take / 100, (z.v || 0) - (z.n || 0)); z.n = (z.n || 0) + a; w.emit({ t: 'spark', x: w.h.x, y: w.h.y, el: 'cold', n: 5 }); const q = z.sr!.n.ut_pane; if (q && m && !m.dead && dist(m.x, m.y, w.h.x, w.h.y) > 3) { const L = w.shoot(z.sr!, w.h.x, w.h.y, Math.atan2(m.y - w.h.y, m.x - w.h.x), { speed: 16, life: 1, r: .3, kind: 'hailspine', mult: q / 100 }); L.shard = true; } if ((z.n || 0) >= (z.v || 0) - .01) crack(w, z); return d - a; }
/** a factor on Hits: the Quarry, and those who carry somebody's burden */
export function utilPre(w: World, sr: SR, m: Mon, depth: number): number {
  let k = 1; const g = (m.law as any)?.guilt; if (g && g.t > w.time) k *= 1 + g.v / 100; const z = w.L.quarryOn === w.time ? w.L.quarry as Zone : (w.L.quarryOn = w.time, w.L.quarry = find(w, 'quarry')); if (!z || z.host !== m) return k; const q = z.sr!; k *= 1 + (q.def.p.more + (q.n.ut_prey || 0)) / 100; const S = (z as any).hits as Set<string>;
  if (depth < 1 && sr.id !== 'basic' && sr.id !== q.id && sr.slot >= 0 && !S.has(sr.id)) { S.add(sr.id); const v = (q.def.p.first + (q.n.ut_first || 0)) / 100; w.after(.05, () => strike(w, sr, m.x, m.y, 2, v)); } return k;
}
/** is it the moment for one of them? */
export function wantUtil(w: World, x: SR, foes: Mon[], t: Mon | null): boolean {
  const h = w.h, H = w.hero; if (!t) return false; const elite = t.rar >= 2; switch (x.id) {
    case 'lodestone': return elite || foes.length >= 4 || frags(w).length >= 4; case 'glassguard': return !find(w, 'glasspane') && (w.count(h.x, h.y, 5) >= 3 || elite || h.hp < H.life * .8); case 'quarrymark': return !find(w, 'quarry') && (elite || foes.length >= 3);
    case 'secondthoughts': { const P = past(w); return !!P && w.time - P.t > 2 && P.hp - h.hp > H.life * .33; } case 'wellspring': return !find(w, 'well') && (h.hp < H.life * .7 || h.mana < H.mana * .5); case 'strawman': return !w.allies.some(a => a.kind === 'decoy' && a.sr.id === 'strawman' && !a.dead) && (elite || foes.length >= 3);
    case 'longshadow': { let c = w.zones.filter(mine).length; for (const m of w.near(h.x, h.y, x.def.p.r)) c += ails(m) + Object.keys(m.hexes).length; return c >= 3; } case 'passburden': return ails(t) > 0 && (foes.length > 1 || elite); case 'muster': return w.allies.some(FIGHTERS); } return false;
}
/** who should carry the burden: whoever has the most of it */ export const ailing = (foes: Mon[], w: World, r: number): Mon | null => { let b: Mon | null = null, s = 0; for (const m of foes) { const v = ails(m) + m.pois.length * .2 + m.bleeds.length * .2; if (v > s && dist(m.x, m.y, w.h.x, w.h.y) < r) { s = v; b = m; } } return b; };
/** a straw man pricks whoever stands at it */ export function strawTick(w: World, a: Ally) { const v = a.sr.n.ut_thorn; if (!v || a.sr.id !== 'strawman') return; const q = a as any; if ((q.prT ?? 0) > w.time) return; q.prT = w.time + .5; for (const m of [...w.near(a.x, a.y, 2)]) w.hit(a.sr, m, v / 100, { proc: 1, quiet: true, mx: a.x, my: a.y }); }
