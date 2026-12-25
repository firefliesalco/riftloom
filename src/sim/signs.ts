/** The campaign Bosses: each has one trick nobody else has, and each trick asks something of a build.
 *  Orlok drags a hero in, the Hollow King must be put down twice, Ashkarra takes the ground away, Ysolde divides it,
 *  Vael heals until her saplings are cut, Kharun decides how close one may stand, and the Unwoven takes a skill apart. */
import { R, dist } from '../core/rng.ts'; import { SKILLS } from '../data/skills.ts'; import type { World } from './world.ts'; import type { Mon } from './types.ts'; import type { BossAtk } from '../data/world.ts'; import { inTele } from './world.ts';
export const BURIED = 3.6, RISEN = .249, WITHER = 9, SAP_HEAL = .008;
type Cast = (t: number, k: string) => void;
export type Plant = (w: World, m: Mon, k: string, x: number, y: number, hp: number) => Mon;
const alive = (w: World, fam: string) => w.mons.filter(k => k.fam === fam && !k.dead);
/** says what is going on, once per fight */
const hint = (w: World, m: Mon, t: string) => { if (m.told) return; m.told = true; w.say(t, '#ffb86a'); };
export function signAtk(w: World, m: Mon, atk: BossAtk, ph: number, cast: Cast, plant: Plant): boolean {
  const h = w.h, D = m.dmg, el = m.el;
  if (atk === 'noose') {
    cast(1.6, 'boss'); hint(w, m, 'Orlok throws the noose. Step aside or be dragged in.'); const a0 = Math.atan2(h.y - m.y, h.x - m.x), back = Math.max(0, 6 - dist(h.x, h.y, m.x, m.y)); m.kx = -Math.cos(a0) * back * 6.5; m.ky = -Math.sin(a0) * back * 6.5; if (back > 1) w.emit({ t: 'dust', x: m.x, y: m.y });
    w.after(.5, () => { if (m.dead) return; const a = m.ang = Math.atan2(h.y - m.y, h.x - m.x), len = 12, line = { x: m.x, y: m.y, r: 0, shape: 'line', ang: a, len, w: .8 } as any; w.tele(m.x, m.y, 0, 1, el, D * .5, m, { shape: 'line', ang: a, len, w: .8 });
      w.after(1, () => { if (m.dead) return; const got = !h.dead && inTele(line, h.x, h.y, .35); w.emit({ t: 'noose', x0: m.x, y0: m.y, x1: got ? h.x : m.x + Math.cos(a) * len, y1: got ? h.y : m.y + Math.sin(a) * len }); if (!got) return; m.hook = .9; w.after(.45, () => { if (!m.dead) w.tele(m.x, m.y, 2.6 + m.r, .95, el, D * 1.4, m); }); }); });
  } else if (atk === 'magma') {
    cast(.7, 'boss'); hint(w, m, 'Ashkarra melts the ground. It burns for a while.'); const n = 3 + ph * 2; for (let i = 0; i < n; i++) w.after(i * .16, () => { if (m.dead) return; const q = R.range(0, 6.283), r = i ? R.range(1.5, 5.5) : 0, p = w.map.near(h.x + Math.cos(q) * r, h.y + Math.sin(q) * r); w.tele(p.x, p.y, 1.8, 1.1, el, D * .9, m); w.after(.5, () => w.emit({ t: 'meteor', x: p.x, y: p.y, r: 1.8, dur: .6, el, foe: 1 })); w.after(1.1, () => { if (!m.dead) w.zones.push(w.zone('ground', p.x, p.y, 1.8, 8, null, el, D * .55, { foe: true })); }); });
  } else if (atk === 'choir') {
    const live = alive(w, 'choirstone').filter(k => k.minion); if (live.length > 1) { m.cd = .2; return true; } cast(1, 'boss'); hint(w, m, 'Ysolde raises Choir Stones. The song between them cuts.');
    const n = 3 + (ph > 1 ? 1 : 0) - live.length, s = R.range(0, 6.283); for (let i = 0; i < n; i++) { const k = plant(w, m, 'choirstone', h.x + Math.cos(s + i / n * 6.283) * 5, h.y + Math.sin(s + i / n * 6.283) * 5, .012); k.dmg = D * .55; k.cd = 2 + i * .7; k.r = .62; }
  } else if (atk === 'saplings') {
    const live = alive(w, 'rootling').length; if (live > 1) { m.cd = .2; return true; } cast(.9, 'boss'); hint(w, m, 'Saplings feed Vael. Cut them down.');
    const n = 3 + ph - live, s = R.range(0, 6.283); for (let i = 0; i < n; i++) { const d = R.range(3.4, 5.6), k = plant(w, m, 'rootling', m.x + Math.cos(s + i / n * 6.283) * d, m.y + Math.sin(s + i / n * 6.283) * d, .009); k.cd = WITHER; k.fxT = .6 + i * .1; }
  } else if (atk === 'eye') {
    cast(1, 'boss'); hint(w, m, 'The storm has an eye. Mind which side of it strikes next.'); const ox = m.x, oy = m.y; for (let k = 0; k < 3 + ph; k++) w.after(k * 1.35, () => { if (m.dead) return; if (k % 2) { w.tele(ox, oy, 4.7, 1.25, el, D * 1.4, m); return; } w.emit({ t: 'safe', x: ox, y: oy, dur: 1.25 }); for (const [n, r] of [[12, 7.3], [16, 10.8]]) for (let i = 0; i < n; i++) { const q = (i + k * .25) / n * 6.283, x = ox + Math.cos(q) * r, y = oy + Math.sin(q) * r; if (w.map.ok(x, y)) w.tele(x, y, 2.3, 1.25, el, D * 1.2, m); } });
  } else if (atk === 'unpick') {
    cast(.9, 'boss'); const o = w.hero.skills.map((x, i) => x && x.def.act !== 'aura' && !(w.cut[i] > 0) ? i : -1).filter(i => i >= 0 && i !== m.lastCut); if (o.length < 2) { m.lastCut = -1; return true; }
    const i = R.pick(o); m.lastCut = i; const id = w.hero.skills[i]!.id; w.after(.85, () => { if (m.dead || h.dead || w.hero.skills[i]?.id !== id) return; const t = 4 + ph; w.cut[i] = t; w.cds[i] = Math.max(w.cds[i] || 0, t); w.emit({ t: 'unpick', x0: h.x, y0: h.y, x1: m.x, y1: m.y, el }); w.say(`The Unwoven unpicks ${SKILLS[id].name} for ${t} seconds.`, '#ff8ae8'); });
  } else return false;
  return true;
}
/** what they do between attacks. True when it has decided this moment */
export function signTick(w: World, m: Mon, dt: number) {
  if (m.hook && m.hook > 0) { m.hook -= dt; const h = w.h, d = dist(h.x, h.y, m.x, m.y); if (h.dead || d < m.r + 1.3) { m.hook = 0; return; } const v = Math.min(d - m.r - 1.2, 15 * dt), x = h.x + (m.x - h.x) / d * v, y = h.y + (m.y - h.y) / d * v; if (w.map.ok(x, y)) { h.x = x; h.y = y; } else m.hook = 0; m.fxT -= dt; if (m.fxT <= 0) { m.fxT = .06; w.emit({ t: 'noose', x0: m.x, y0: m.y, x1: h.x, y1: h.y }); } }
}
/** the Hollow King goes into the ground once before he can die */
export function bury(w: World, m: Mon): boolean {
  if (m.boss?.id !== 'hollowking' || m.risen) return false; m.risen = m.down = true; m.hp = 1; m.under = BURIED; m.ux = m.x; m.uy = m.y; w.emit({ t: 'dig', x: m.x, y: m.y, r: m.r }); w.say('Buried. He was buried once before.', '#c8a0ff');
  for (let i = 0; i < 5; i++) w.after(.5 + i * .45, () => { if (w.bossMon !== m || !m.down) return; const a = i * 2.4, k = w.mk('skel', m.x + Math.cos(a) * 2.6, m.y + Math.sin(a) * 2.6, 0, m.pack); k.awake = k.minion = k.noloot = true; k.spawnT = .5; w.emit({ t: 'raise', x: k.x, y: k.y, el: m.el }); }); return true;
}
/** a sapling stands, feeds its mother and withers. It cannot carry her back over a phase she has already lost */
export function sapTick(w: World, m: Mon, dt: number) {
  m.moving = false; m.kx = m.ky = 0; const b = w.bossMon; if (!b || b.dead || m.cd <= 0) { w.kill(m, null); return; } m.fxT -= dt; if (m.fxT > 0) return; m.fxT = .5;
  const top = b.max * [1, .6, .25][b.phase] - 1; if (b.hp < top && !b.down) { b.hp = Math.min(top, b.hp + b.max * SAP_HEAL * .5); w.emit({ t: 'healbeam', x0: m.x, y0: m.y, x1: b.x, y1: b.y }); }
}
