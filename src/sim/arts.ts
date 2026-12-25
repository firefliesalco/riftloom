import { poiseMax, wear } from './poise.ts'; import { R, clamp, dist } from '../core/rng.ts';
import type { SR } from '../game/build.ts';
import type { Mon, Proj, Zone } from './types.ts';
import type { World } from './world.ts';
/** the stranger skills: brands, thrown weapons, war cries, tethers, prisms and blooming remains */
export interface Remains { x: number; y: number; t: number; max: number; rar: number; r: number }
export interface Oath { n: number; of: number; mul: number; t: number; el: string }
const pace = (sr: SR) => Math.max(.4, sr.src.use / Math.max(.05, sr.time));
const strike = (w: World, sr: SR, x: number, y: number, r: number, mul: number, proc = 0) => { for (const m of w.near(x, y, r)) w.hit(sr, m, mul, { mx: x, my: y, proc }); };
const mine = (w: World, kind: string, sr: SR) => w.zones.filter(z => z.kind === kind && z.sr?.id === sr.id && z.t < z.dur);

export function art(w: World, sr: SR, sx: number, sy: number, who: string, tx: number, ty: number, t: Mon | null, mul: number): void {
  const d = sr.def, n = sr.n, p = d.p, el = sr.el; const a = Math.atan2(ty - sy, tx - sx);
  switch (d.act) {
    case 'brand': {
      const c = 1 + (n.extra || 0), max = p.max + (n.extra || 0); for (let i = 0; i < c; i++) {
        const had = new Set(mine(w, 'brand', sr).map(z => z.host?.id ?? 0)); const m = (i === 0 && t && !t.dead && !had.has(t.id) ? t : null) || w.nearest(tx, ty, p.reach, had, false) || t; if (!m) return;
        w.zones.push(w.zone('brand', m.x, m.y, p.r * sr.aoe, p.dur * sr.dur, sr, el, 0, { host: m, mult: mul, n: 0, tick: .25, ext: n.tw_devour || 0 })); w.emit({ t: 'brandleap', x0: sx, y0: sy, x1: m.x, y1: m.y, x: m.x, y: m.y, el });
      } const all = mine(w, 'brand', sr); while (all.length > max) { const o = all.shift()!; o.t = o.dur; } return;
    }
    case 'glaive': {
      const c = Math.min(9, 1 + (n.proj || 0)); const L = Math.min(p.len, Math.max(2, dist(tx, ty, sx, sy))); for (let i = 0; i < c; i++) { const b = a + (i - (c - 1) / 2) * Math.min(.5, 2.4 / c); w.zones.push(w.zone('glaive', sx + Math.cos(b) * .6, sy + Math.sin(b) * .6, p.r * sr.aoe * (mul > 1.5 ? 1.25 : 1), 9, sr, el, 0, { hx: sx + Math.cos(b) * L, hy: sy + Math.sin(b) * L, st: 0, hov: 0, left: n.chain || 0, used: new Set(), mult: mul, tick: 0, home: who === 'hero' || who === 'trigger' ? null : { x: sx, y: sy } })); }
      if (n.tw_blades) for (let i = 0; i < n.tw_blades; i++) w.shoot(sr, sx, sy, a + (i - (n.tw_blades - 1) / 2) * .3, { speed: 15, life: .6, r: .35, kind: 'blade', mult: mul * .8, pierce: 2 }); w.emit({ t: 'throw', x: sx, y: sy, el, ang: a }); return;
    }
    case 'cry': {
      const r = p.r * sr.aoe; const heard = w.count(sx, sy, r); w.emit({ t: 'cry', x: sx, y: sy, r, el }); strike(w, sr, sx, sy, r, mul); if (n.tw_shake) for (const m of [...w.near(sx, sy, r)]) if (m.awake) wear(w, m, poiseMax(m) * n.tw_shake / 100); w.areaAfter(sr, sx, sy, r * .6, mul); const of = p.uses + (n.tw_uses || 0); w.oath = { n: of, of, mul: 1 + (p.pow + Math.min(10, heard) * p.per + (n.tw_oath || 0)) / 100, t: 9 * sr.dur, el };
      if (n.tw_solace) w.heal(w.hero.life * n.tw_solace / 100 * Math.min(10, heard)); if (n.tw_rally) w.rally = { t: 5 * sr.dur, v: 1 + n.tw_rally / 100 }; return;
    }
    case 'tether': {
      const max = p.max + (n.extra || 0); const reach = p.reach * Math.sqrt(sr.aoe); const ms = [...w.near(tx, ty, reach)].sort((q, k) => k.rar - q.rar || dist(q.x, q.y, tx, ty) - dist(k.x, k.y, tx, ty)).slice(0, max); if (!ms.length) return; for (const z of mine(w, 'tether', sr)) z.t = z.dur;
      const z = w.zone('tether', tx, ty, reach, p.dur * sr.dur, sr, el, 0, { ms, mult: mul, left: n.tw_reknit || 0, tick: .1, share: (p.share + (n.tw_share || 0)) / 100 }); for (const m of ms) { m.teth = z; w.wake(m); } w.zones.push(z); w.emit({ t: 'tether', x: tx, y: ty, el }); return;
    }
    case 'prism': {
      const L = clamp(dist(tx, ty, sx, sy) * .45, 1.6, 4); let x = sx + Math.cos(a) * L, y = sy + Math.sin(a) * L; if (!w.map.ok(x, y)) { const q = w.map.near(x, y); x = q.x; y = q.y; } w.zones.push(w.zone('prism', x, y, p.r * Math.sqrt(sr.aoe), p.dur * sr.dur, sr, el, 0, { mult: mul, tick: .35 })); const all = mine(w, 'prism', sr); while (all.length > p.max + (n.extra || 0)) { const o = all.shift()!; o.t = o.dur; } w.emit({ t: 'prism', x, y, el }); return;
    }
    case 'corpse': {
      const c = p.n + (n.extra || 0) + (n.cascade || 0); const r = p.r * sr.aoe * (mul > 1.5 ? 1.25 : 1); const near = w.corpses.filter(q => dist(q.x, q.y, tx, ty) < p.reach).sort((q, k) => dist(q.x, q.y, tx, ty) - dist(k.x, k.y, tx, ty)).slice(0, c);
      if (!near.length) { w.emit({ t: 'bloom', x: tx, y: ty, r: r * .8, el, dry: 1 }); w.after(.16, () => { strike(w, sr, tx, ty, r * .8, mul * .65); w.areaAfter(sr, tx, ty, r * .8, mul * .65); }); return; }
      for (const q of near) if (!(n.tw_regrow && R.chance(n.tw_regrow / 100))) { const i = w.corpses.indexOf(q); if (i >= 0) w.corpses.splice(i, 1); }
      near.forEach((q, i) => w.after(i * .1, () => { w.emit({ t: 'bloom', x: q.x, y: q.y, r, el }); w.after(.16, () => { const life = q.max * (p.life + (n.tw_marrow || 0)) / 100 / [1, 1.4, 2.2, 6][q.rar]; for (const m of w.near(q.x, q.y, r)) { w.hit(sr, m, mul, { mx: q.x, my: q.y }); if (!m.dead) w.dmg(m, life * w.resMul(m, el, n.pen || 0), sr, el, false, true); } w.areaAfter(sr, q.x, q.y, r, mul); }); })); return;
    }
  }
}

/** what trees add to standing Orbs and Horizons */
function extra(w: World, z: Zone, sr: SR, n: Record<string, number>) {
  if (z.kind === 'orb' && n.tw_link && w.time - (z.v || 0) > .6) { z.v = w.time; const o = w.zones.filter(q => q.kind === 'orb' && q !== z && q.id > z.id && q.sr?.id === sr.id && dist(q.x, q.y, z.x, z.y) < 9)[0]; if (o) { w.emit({ t: 'bolt', x0: z.x, y0: z.y, x1: o.x, y1: o.y, el: sr.el, w: 1.1, h: 1.2 }); const L = dist(o.x, o.y, z.x, z.y) || 1, ex = (o.x - z.x) / L, ey = (o.y - z.y) / L; for (const m of w.near((o.x + z.x) / 2, (o.y + z.y) / 2, L / 2 + .6)) { const dx = m.x - z.x, dy = m.y - z.y; if (Math.abs(-dx * ey + dy * ex) < .7 + m.r) w.hit(sr, m, z.mult * n.tw_link / 100, { proc: 1 }); } } }
  if (z.kind === 'vortex' && n.tw_flare && w.time - (z.v || 0) > 1) { z.v = w.time; const ms = [...w.near(z.x, z.y, z.r * 2.4)].slice(0, 3); for (const m of ms) { w.emit({ t: 'bolt', x0: z.x, y0: z.y, x1: m.x, y1: m.y, el: sr.el, w: .8 }); w.dmg(m, sr.total * n.tw_flare / 100 * w.resMul(m, sr.el, n.pen || 0) * w.vmult(sr, m), sr, sr.el, false); } }
}
/** moves and works the zones that belong to these skills. True if the zone was one of them */
export function artTick(w: World, z: Zone, dt: number): boolean {
  const sr = z.sr!; const n = sr.n, p = sr.def.p; extra(w, z, sr, n);
  switch (z.kind) {
    case 'brand': {
      let m = z.host; if (!m || m.dead) {
        const had = new Set(mine(w, 'brand', sr).filter(q => q !== z).map(q => q.host?.id ?? 0)); const reach = p.reach * Math.sqrt(sr.aoe); const k = w.nearest(z.x, z.y, reach, had, false) || w.nearest(z.x, z.y, reach, null, false);
        if (m && n.tw_leapblast) { const r = z.r * 1.25; w.emit({ t: 'boom', x: z.x, y: z.y, r, el: sr.el }); strike(w, sr, z.x, z.y, r, z.mult * n.tw_leapblast / 100, 1); w.areaAfter(sr, z.x, z.y, r, z.mult * n.tw_leapblast / 100); }
        z.host = k; if (!k) { z.t += dt * 2; return true; } if (n.tw_kindle) z.mult *= 1 + n.tw_kindle / 100; w.emit({ t: 'brandleap', x0: z.x, y0: z.y, x1: k.x, y1: k.y, x: k.x, y: k.y, el: sr.el }); z.x = k.x; z.y = k.y; m = k;
      } if (m.under) return true; z.x = m.x; z.y = m.y; z.tick -= dt; if (z.tick > 0) return true; z.tick = p.tick / pace(sr); z.n = (z.n || 0) + 1; w.emit({ t: 'brandpulse', x: z.x, y: z.y, r: z.r, el: sr.el }); strike(w, sr, z.x, z.y, z.r, z.mult); if (z.n % 3 === 0) w.areaAfter(sr, z.x, z.y, z.r, z.mult); return true;
    }
    case 'glaive': {
      const sp = p.speed * sr.pspeed * (z.st === 2 ? 1.25 : 1); if (z.st !== 1) {
        const X = z.st === 2 ? z.home?.x ?? w.h.x : z.hx!, Y = z.st === 2 ? z.home?.y ?? w.h.y : z.hy!; const d = dist(X, Y, z.x, z.y), s = Math.min(d, sp * dt); const x = z.x + (X - z.x) / (d || 1) * s, y = z.y + (Y - z.y) / (d || 1) * s; const wall = z.st === 0 && !w.map.ok(x, y); if (!wall) { z.x = x; z.y = y; }
        if (d < .5 || wall) { if (z.st === 0) { z.st = 1; z.hov = (p.hover + (n.tw_hover || 0)) * sr.dur; w.areaAfter(sr, z.x, z.y, z.r, z.mult * 2); } else { z.t = z.dur; if (n.tw_catch) { const r = 2.6 * sr.aoe; w.emit({ t: 'nova', x: z.x, y: z.y, r, el: sr.el }); strike(w, sr, z.x, z.y, r, z.mult * n.tw_catch / 100 * 2, 1); } return true; } }
      } else if ((z.hov = z.hov! - dt) <= 0) { /* it has finished with whoever it hangs over, not with everyone the blade reached */ for (const q of w.near(z.x, z.y, .8)) z.used!.add(q.id); const m = z.left! > 0 ? w.nearest(z.x, z.y, 8, z.used!) : null; if (m) { z.left!--; z.used!.add(m.id); z.hx = m.x; z.hy = m.y; z.st = 0; z.t = 0; if (n.tw_grow) z.mult *= 1 + n.tw_grow / 100; } else { z.st = 2; if (n.split) for (let i = 0; i < Math.min(12, n.split); i++) w.shoot(sr, z.x, z.y, i / Math.min(12, n.split) * 6.283, { speed: 14, life: .5, r: .3, kind: 'blade', mult: z.mult, shard: true, pierce: 2 }); } }
      z.tick -= dt; if (z.tick <= 0) { z.tick = p.tick / Math.sqrt(pace(sr)); for (const m of w.near(z.x, z.y, z.r)) { w.hit(sr, m, z.mult, { mx: z.x, my: z.y }); } } return true;
    }
    case 'tether': {
      const ms = z.ms!; for (let i = ms.length - 1; i >= 0; i--) if (ms[i].dead) { ms.splice(i, 1); if (z.left! > 0 && ms.length) { const k = w.nearest(ms[0].x, ms[0].y, z.r, new Set(ms.map(q => q.id)), false); if (k) { z.left!--; k.teth = z; ms.push(k); w.wake(k); w.emit({ t: 'brandleap', x0: ms[0].x, y0: ms[0].y, x1: k.x, y1: k.y, x: k.x, y: k.y, el: sr.el }); } } }
      if (!ms.length) { z.t = z.dur; return true; } z.x = ms.reduce((q, m) => q + m.x, 0) / ms.length; z.y = ms.reduce((q, m) => q + m.y, 0) / ms.length; z.tick -= dt; if (z.tick > 0) return true; z.tick = p.tick / pace(sr); for (const m of [...ms]) w.hit(sr, m, z.mult * (n.tw_ramp ? 1 + n.tw_ramp / 100 * Math.min(5, z.t) : 1), { mx: z.x, my: z.y }); return true;
    }
    case 'prism': {
      z.tick -= dt; if (z.tick > 0) return true; const m = w.nearest(z.x, z.y, 9); if (!m) return true; z.tick = p.tick / pace(sr); const a = Math.atan2(m.y - z.y, m.x - z.x); const c = Math.min(20, 1 + (n.proj || 0)); for (let i = 0; i < c; i++) { const q = w.shoot(sr, z.x, z.y, a + (n.ring ? i / c * 6.283 : (i - (c - 1) / 2) * .22), { speed: 17 * sr.pspeed, life: .7, r: .28, kind: 'prismray', mult: z.mult, pierce: n.pierce || 0, chain: n.chain || 0, fork: n.fork || 0, homing: !!n.homing, ret: n.ret ? 1 : 0 }); q.lens = z.id; } return true;
    }
  } return false;
}
/** damage to one captive is felt by the others */
export function share(w: World, m: Mon, v: number, sr: SR | null, el: string) { const z = m.teth!; if (w.sharing || z.t >= z.dur || !z.ms!.includes(m)) return; const o = z.ms!.filter(k => k !== m && !k.dead); if (!o.length) return; w.sharing = true; for (const k of o) w.dmg(k, v * z.share! / o.length, sr, el, false, true); w.sharing = false; }
/** one of the hero's projectiles is passing through a prism */
export function refract(w: World, p: Proj) {
  for (const z of w.zones) if (z.kind === 'prism' && p.lens !== z.id && z.t < z.dur && dist(p.x, p.y, z.x, z.y) < z.r) {
    p.lens = z.id; if (p.gen > 2) continue; const n = z.sr!.n; const a = Math.atan2(p.vy, p.vx), sp = Math.hypot(p.vx, p.vy); const c = 2 + (n.tw_facets || 0); w.emit({ t: 'refract', x: z.x, y: z.y, el: p.el }); for (let i = 0; i < c; i++) { const q = w.shoot(p.sr!, p.x, p.y, a + (i % 2 ? 1 : -1) * (.2 + (i >> 1) * .22), { speed: sp, life: Math.max(.5, p.life - p.t), r: p.r, homing: p.homing, kind: p.kind, mult: p.mult * .4 * (1 + (n.tw_lens || 0) / 100), boom: p.boom, pierce: p.pierce, chain: p.chain, fork: p.fork, ret: p.ret, hit: new Set(p.hit), gen: p.gen + 1, owner: p.owner }); q.lens = z.id; q.grow = p.grow; }
  }
}
/** a beam bends at every prism it crosses */
export function refractBeam(w: World, sr: SR, x0: number, y0: number, a: number, len: number, W: number, mul: number) {
  let k = 0; for (const z of w.zones) if (z.kind === 'prism' && z.t < z.dur) {
    const dx = z.x - x0, dy = z.y - y0, al = dx * Math.cos(a) + dy * Math.sin(a); if (al < 0 || al > len || Math.abs(-dx * Math.sin(a) + dy * Math.cos(a)) > z.r) continue; const n = z.sr!.n; const c = 2 + (n.tw_facets || 0); for (let i = 0; i < c; i++) { const b = a + (i % 2 ? 1 : -1) * (.45 + (i >> 1) * .35), ex = Math.cos(b), ey = Math.sin(b); let l = 0; while (l < len * .7 && w.map.ok(z.x + ex * l, z.y + ey * l)) l += .4; w.emit({ t: 'beam', x: z.x, y: z.y, ang: b, len: l, w: W * .7, el: sr.el, dur: sr.time * 1.25, id: 70 + k++ }); for (const m of [...w.near(z.x + ex * l / 2, z.y + ey * l / 2, l / 2 + 1)]) { const mx = m.x - z.x, my = m.y - z.y, q = mx * ex + my * ey; if (q > -.2 && q < l + m.r && Math.abs(-mx * ey + my * ex) < W + m.r) w.hit(sr, m, mul * .4 * (1 + (n.tw_lens || 0) / 100), { mx: z.x, my: z.y, proc: 1 }); } }
  }
}
