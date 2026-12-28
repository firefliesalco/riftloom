/** Knacks: what skill trees add to a skill. Each is a trigger and an effect ("Critical Strikes" + "leave a rift"), and any two can be put together.
 *  The stat is x_<trigger>_<effect>. They belong to skill trees alone. */
import { STAT } from '../core/stats.ts'; import { R, clamp, dist } from '../core/rng.ts'; import { burstAll, byFrag, create, embedded, stick } from './fragments.ts'; import { glowing, isTied, tie } from './ways.ts'; import type { SR } from '../game/build.ts'; import type { Mon } from './types.ts'; import type { World } from './world.ts';
import { again, arc, blast, crowd, free, freeze, line, pool, prc, ring, some, spikes, star, stun, type CastC, type HitO } from './laws.ts';
export interface Knack { cd: Record<string, number>; n: number; use: number; fast: number; fastT: number; next: number; hitT: number; hits: Set<number>; /** when it was last used, and whether that was long ago */ last?: number; rested?: boolean }
export interface KnackOf { t: string; e: string; v: number; id: string }
interface Trig { txt: string; /** seconds between two of them */ gap: number; one?: boolean; on: 'hit' | 'kill' | 'cast' | 'hurt'; f?: (w: World, m: Mon, sr: SR, o: HitO, crit: boolean) => boolean; c?: (w: World, sr: SR, c: CastC, k: Knack) => boolean; /** how often, for the sheet: times a second, given hits a second and uses a second */ rate: (x: SR, hps: number, ups: number) => number }
const P = (a: number, h: number) => clamp(a * h, 0, 1) * .7; const far = (x: SR) => x.def.ai.range > 6 ? .7 : .12;
export const TRIGS: Record<string, Trig> = {
  crit: { txt: 'Critical Strikes', gap: .5, on: 'hit', f: (_w, _m, _s, _o, c) => c, rate: (x, h) => h * x.crit },
  rare: { txt: 'Hits on Rare or Unique Enemies', gap: 1, on: 'hit', f: (_w, m) => m.rar >= 2, rate: (_x, h) => Math.min(1, h) * .5 },
  far: { txt: 'Hits from more than 6 metres away', gap: .7, on: 'hit', f: (w, m) => dist(m.x, m.y, w.h.x, w.h.y) > 6, rate: (x, h) => Math.min(1.4, h) * far(x) },
  near: { txt: 'Hits from within 3 metres', gap: .7, on: 'hit', f: (w, m) => dist(m.x, m.y, w.h.x, w.h.y) < 3 + m.r, rate: (x, h) => Math.min(1.4, h) * (1 - far(x)) },
  froz: { txt: 'Hits on Frozen Enemies', gap: .5, on: 'hit', f: (_w, m) => m.frz > 0, rate: (x, h) => Math.min(2, h) * P(x.ail.freeze * 1.5, h) },
  burn: { txt: 'Hits on Ignited Enemies', gap: .7, on: 'hit', f: (_w, m) => m.ign.t > 0, rate: (x, h) => Math.min(1.4, h) * P(x.ail.ignite * 3, h) },
  shk: { txt: 'Hits on Shocked Enemies', gap: .7, on: 'hit', f: (_w, m) => m.shockT > 0, rate: (x, h) => Math.min(1.4, h) * P(x.ail.shock * 3, h) },
  pois: { txt: 'Hits on Poisoned Enemies', gap: .7, on: 'hit', f: (_w, m) => m.pois.length > 0, rate: (x, h) => Math.min(1.4, h) * P(x.ail.poison * 3, h) },
  bld: { txt: 'Hits on Bleeding Enemies', gap: .7, on: 'hit', f: (_w, m) => m.bleeds.length > 0, rate: (x, h) => Math.min(1.4, h) * P(x.ail.bleed * 4, h) },
  full: { txt: 'Hits on Enemies on Full Life', gap: .3, on: 'hit', f: (_w, m) => on0(m), rate: () => .6 },
  weak: { txt: 'Hits on Enemies on Low Life', gap: .7, on: 'hit', f: (_w, m) => m.hp < m.max * .35, rate: (_x, h) => Math.min(1.4, h) * .35 },
  lone: { txt: 'Hits on an Enemy standing alone', gap: .8, on: 'hit', f: (w, m) => crowd(w, m, 3) === 0, rate: (_x, h) => Math.min(1.2, h) * .4 },
  pack: { txt: 'A use that hits 4 Enemies at once', gap: .8, one: true, on: 'hit', f: (w, m, sr) => { const k = knack(w, sr.id); if (w.time - k.hitT > .2) { k.hitT = w.time; k.hits.clear(); } k.hits.add(m.id); return k.hits.size === 4; }, rate: () => .5 },
  sixth: { txt: 'Every 6th hit', gap: 0, one: true, on: 'hit', f: (w, _m, sr) => ++knack(w, sr.id).n % 6 === 0, rate: (_x, h) => h / 6 },
  desp: { txt: 'Hits while you are on Low Life', gap: .5, on: 'hit', f: w => w.h.hp < w.hero.life * .5, rate: (_x, h) => Math.min(2, h) * .2 },
  kill: { txt: 'Kills', gap: .3, on: 'kill', rate: () => .7 },
  third: { txt: 'Every third use', gap: 0, one: true, on: 'cast', c: (_w, _s, _c, k) => k.use % 3 === 0, rate: (_x, _h, u) => u / 3 },
  still: { txt: 'Uses after standing still for a second', gap: .8, on: 'cast', c: w => w.h.stillT > 1, rate: (_x, _h, u) => Math.min(1.2, u) * .55 },
  move: { txt: 'Uses within a second of walking', gap: .8, on: 'cast', c: w => w.h.stillT < 1, rate: (_x, _h, u) => Math.min(1.2, u) * .45 },
  brim: { txt: 'Uses above 85% Mana', gap: .8, on: 'cast', c: w => w.h.mana > w.hero.mana * .85, rate: (_x, _h, u) => Math.min(1.2, u) * .45 },
  ward: { txt: 'Uses while you have Ward', gap: .8, on: 'cast', c: w => w.h.ward > 0, rate: (_x, _h, u) => Math.min(1.2, u) * .4 },
  fresh: { txt: 'Uses in the first 4 seconds of a fight', gap: .5, on: 'cast', c: w => w.time - w.fightT0 < 4, rate: (_x, _h, u) => Math.min(2, u) * .4 },
  other: { txt: 'Uses that follow a different skill', gap: .5, on: 'cast', c: (w, sr) => !!w.L.lastUse && w.L.lastUse !== sr.id, rate: (_x, _h, u) => Math.min(1, u) * .25 },
  // the cues that came with the Knots of data/bonds.ts
  stn: { txt: 'Hits on Stunned Enemies', gap: .5, on: 'hit', f: (_w, m) => m.stun > 0, rate: (_x, h) => Math.min(2, h) * .15 },
  hexd: { txt: 'Hits on Hexed Enemies', gap: .8, on: 'hit', f: (_w, m) => { for (const _ in m.hexes) return true; return false; }, rate: (_x, h) => Math.min(1.2, h) * .5 },
  chl: { txt: 'Hits on Chilled Enemies', gap: .7, on: 'hit', f: (_w, m) => m.chillT > 0 || m.frz > 0, rate: (x, h) => Math.min(1.4, h) * (x.hit.cold > 0 ? .7 : .15) },
  sick: { txt: 'Hits on Enemies with two different Ailments', gap: .7, on: 'hit', f: (_w, m) => +(m.ign.t > 0) + +(m.shockT > 0) + +(m.chillT > 0 || m.frz > 0) + +(m.bleeds.length > 0) + +(m.pois.length > 0) > 1, rate: (_x, h) => Math.min(1.4, h) * .3 },
  run: { txt: 'Hits on Enemies that are moving', gap: .8, on: 'hit', f: (_w, m) => m.moving || Math.hypot(m.kx, m.ky) > .4, rate: (_x, h) => Math.min(1.2, h) * .45 },
  wall: { txt: 'Hits on Enemies beside a wall', gap: .7, on: 'hit', f: (w, m) => { for (let i = 0; i < 8; i++) if (!w.map.ok(m.x + Math.cos(i * .785) * 1.6, m.y + Math.sin(i * .785) * 1.6)) return true; return false; }, rate: (_x, h) => Math.min(1.4, h) * .25 },
  dry: { txt: 'Uses below 35% Mana', gap: .8, on: 'cast', c: w => w.h.mana < w.hero.mana * .35, rate: (_x, _h, u) => Math.min(1.2, u) * .3 },
  rest: { txt: 'The first use after 3 seconds without one', gap: 0, one: true, on: 'cast', c: (_w, _s, _c, k) => !!k.rested, rate: () => .15 },
  calm: { txt: 'Uses when nothing has Hit you for 3 seconds', gap: .8, on: 'cast', c: w => w.h.hurtT <= 1, rate: (_x, _h, u) => Math.min(1.2, u) * .5 },
  frg: { txt: 'Hits on Enemies within 2 metres of a Fragment', gap: .7, on: 'hit', f: (w, m) => byFrag(w, m.x, m.y, 2), rate: (x, h) => Math.min(1.4, h) * (x.n?.frag ? .7 : .15) },
  emb: { txt: 'Hits on Enemies with something Embedded in them', gap: .7, on: 'hit', f: (w, m) => embedded(w, m) > 0, rate: (x, h) => Math.min(1.4, h) * (x.n?.embed || x.def.act === 'pin' ? .8 : .1) },
  tied: { txt: 'Hits on Tied Enemies', gap: .7, on: 'hit', f: (w, m) => isTied(w, m), rate: (x, h) => Math.min(1.4, h) * (x.n?.w_tie ? .5 : .1) },
  glw: { txt: 'Uses while the Afterglow of another skill is on you', gap: .8, on: 'cast', c: (w, sr) => glowing(w, sr.id) > 0, rate: (_x, _h, u) => Math.min(1.2, u) * .35 },
  hurt: { txt: 'Being Hit', gap: 1, one: true, on: 'hurt', rate: () => .4 },
};
const on0 = (m: Mon) => { const q = (m.law ??= {}); if (q.fl) return false; q.fl = 1; return true; };
interface Eff { /** {s} is dropped after a plural */ txt: string; /** worth of one point each time, as a share of one second's Damage; 0 for effects that only help the hero live */ w: number; /** worth per point as a standing bonus instead */ up?: number; solid?: boolean; do(w: World, sr: SR, v: number, x: number, y: number, m: Mon | null, k: Knack): void }
const near0 = (w: World, x: number, y: number, m: Mon | null) => m && !m.dead ? m : w.nearest(x, y, 5);
export const EFFS: Record<string, Eff> = {
  nova: { txt: 'release{s} a ring for #% Damage', w: .013, do: (w, sr, v, x, y) => blast(w, sr, v, sr.el, x, y, 2.6, 'nova') },
  spikes: { txt: 'drive{s} spikes through the ground for #% Damage', w: .013, do: (w, sr, v, x, y, m) => { const h = w.h, a = Math.atan2(y - h.y, x - h.x) + (m ? 0 : R.range(-.3, .3)); spikes(w, sr, v, sr.el, x - Math.cos(a) * 1.6, y - Math.sin(a) * 1.6, a, 6, .95); } },
  bolts: { txt: 'loose{s} 4 seeking bolts for #% Damage each', w: .028, do: (w, sr, v, x, y, m) => ring(w, sr, v, sr.el, x, y, 4, 'soul', { homing: true, speed: 11, life: 1.6, hit: m ? new Set([m.id]) : undefined }) },
  blades: { txt: 'throw{s} 3 spectral blades for #% Damage each', w: .022, do: (w, sr, v, x, y) => { const p = prc(w, v, sr.el, sr); if (!p) return; const h = w.h, a = Math.atan2(y - h.y, x - h.x); for (let i = -1; i < 2; i++) w.shoot(p, h.x, h.y, a + i * .3, { speed: 16, life: .7, r: .35, kind: 'blade', pierce: 3 }); } },
  star: { txt: 'call{s} down a falling star for #% Damage', w: .012, do: (w, sr, v, x, y) => star(w, sr, v, sr.el, x, y, 2.3) },
  pool: { txt: 'leave{s} searing ground for 3 seconds, dealing #% Damage a second', w: .022, do: (w, sr, v, x, y) => pool(w, sr, v, sr.el, x, y, 1.7, 3) },
  rift: { txt: 'open{s} a rift that drags Enemies in for 2 seconds, dealing #% Damage a second', w: .019, do: (w, sr, v, x, y) => pool(w, sr, v, 'void', x, y, 2.4, 2, 'rift', { pull: 6 }) },
  mist: { txt: 'leave{s} a toxic cloud for 3 seconds, dealing #% Damage a second', w: .024, do: (w, sr, v, x, y) => pool(w, sr, v, 'void', x, y, 1.9, 3, 'cloud') },
  arc: { txt: 'leap{s} on to 3 more Enemies for #% Damage', w: .014, do: (w, sr, v, x, y, m) => { let c = 0; for (const k of w.near(x, y, 5.5)) if (k !== m && c++ < 3) arc(w, sr, v, sr.el, x, y, k); } },
  quake: { txt: 'shake{s} the ground a second later for #% Damage', w: .0125, do: (w, sr, v, x, y) => w.after(1, () => blast(w, sr, v, sr.el, x, y, 2.8, 'slam')) },
  double: { txt: 'strike{s} the Enemy again for #% Damage', w: .01, do: (w, sr, v, x, y, m) => { const t = near0(w, x, y, m); if (t) w.after(.12, () => { const p = prc(w, v, sr.el, sr); if (p && !t.dead) { w.emit({ t: 'phit', x: t.x, y: t.y, el: sr.el, ang: R.range(0, 6.28) }); w.emit({ t: 'boom', x: t.x, y: t.y, r: .8, el: sr.el, small: 1 }); w.hit(p, t, 1, { proc: 1 }); } }); } },
  spite: { txt: 'strike{s} the farthest Enemy in sight for #% Damage', w: .01, do: (w, sr, v) => { let b: Mon | null = null, bd = 0; for (const q of w.near(w.h.x, w.h.y, 12)) { const d = dist(q.x, q.y, w.h.x, w.h.y); if (q.awake && d > bd) { bd = d; b = q; } } if (b) arc(w, sr, v, sr.el, w.h.x, w.h.y, b, 1); } },
  lance: { txt: 'cut{s} a line through everything ahead for #% Damage', w: .013, do: (w, sr, v, x, y) => { const h = w.h, a = Math.atan2(y - h.y, x - h.x), X = h.x + Math.cos(a) * 9, Y = h.y + Math.sin(a) * 9; w.emit({ t: 'beam', x: h.x, y: h.y, ang: a, len: 9, w: .45, el: sr.el, dur: .22, id: 60 + R.int(0, 20) }); line(w, sr, v, sr.el, h.x, h.y, X, Y, .7); } },
  frz: { txt: 'Freeze{s} for # seconds', w: 0, up: .06, solid: true, do: (w, _s, v, x, y, m) => { const t = near0(w, x, y, m); if (t) freeze(w, t, v); } },
  stun: { txt: 'Stun{s} for # seconds', w: 0, up: .06, solid: true, do: (w, _s, v, x, y, m) => { const t = near0(w, x, y, m); if (t) stun(w, t, v); } },
  bare: { txt: 'lower{s} Resistances by #% for 4 seconds', w: 0, up: .007, do: (w, _s, v, x, y, m) => { const t = near0(w, x, y, m); if (t) { t.exp = Math.max(t.expT > 0 ? t.exp : 0, v); t.expT = 4; } } },
  venom: { txt: 'inflict{s} # Poisons', w: .1, solid: true, do: (w, sr, v, x, y, m) => { const t = near0(w, x, y, m); if (t) for (let i = 0; i < v && t.pois.length < 40; i++) t.pois.push({ dps: base(sr) * .12 * sr.am.poison, t: 3 * sr.dur }); } },
  gash: { txt: 'inflict{s} a Bleed for #% Damage over 5 seconds', w: .009, do: (w, sr, v, x, y, m) => { const t = near0(w, x, y, m); if (t) { if (t.bleeds.length >= 5) t.bleeds.sort((a, b) => a.dps - b.dps).shift(); t.bleeds.push({ dps: base(sr) * v / 500 * sr.am.bleed, t: 5 }); w.emit({ t: 'spark', x: t.x, y: t.y, el: 'phys', n: 6 }); } } },
  scald: { txt: 'Ignite{s} for #% Damage over 4 seconds', w: .008, do: (w, sr, v, x, y, m) => { const t = near0(w, x, y, m); if (t) w.ignite(t, base(sr) * v / 400 * sr.am.ignite, 4, sr); } },
  jolt: { txt: 'Shock{s} Enemies within 3 metres, so they take #% more Damage', w: 0, up: .006, do: (w, _s, v, x, y) => { for (const t of w.near(x, y, 3)) { t.shock = Math.max(t.shockT > 0 ? t.shock : 0, v / 100); t.shockT = 4; w.emit({ t: 'spark', x: t.x, y: t.y, el: 'light', n: 3 }); } } },
  numb: { txt: 'Chill{s} Enemies within 4 metres by #%', w: 0, up: .002, do: (w, _s, v, x, y) => { w.emit({ t: 'nova', x, y, r: 4, el: 'cold' }); for (const t of w.near(x, y, 4)) { t.chill = Math.max(t.chillT > 0 ? t.chill : 0, v / 100); t.chillT = Math.max(t.chillT, 3); } } },
  mark: { txt: 'mark{s} the Enemy, which takes #% more Damage from this skill for 4 seconds', w: 0, up: .0085, do: (w, sr, v, x, y, m) => { const t = near0(w, x, y, m); if (t) { if (!t.mk || t.mk.t < w.time) w.emit({ t: 'hexed', x: t.x, y: t.y, el: sr.el }); t.mk = { t: w.time + 4, id: sr.id, v }; } } },
  wither: { txt: 'deal{s} #% of the Ailment Damage still to come at once', w: .004, do: (w, sr, v, x, y, m) => { const t = near0(w, x, y, m); if (!t) return; const k = v / 100; let d = 0; if (t.ign.t > 0) { d += t.ign.dps * t.ign.t * k; t.ign.t *= 1 - k; } for (const a of [t.bleeds, t.pois]) for (const b of a) { d += b.dps * b.t * k; b.t *= 1 - k; } if (d > 0) { w.emit({ t: 'burst', x: t.x, y: t.y, r: .8, el: sr.el }); w.dmg(t, d, prc(w, 1, sr.el, sr), sr.el, false); } } },
  shade: { txt: 'raise{s} a Shade (#% chance)', w: 0, up: .008, do: (w, _s, v, x, y) => { if (R.chance(v / 100) && w.allies.filter(a => a.kind === 'shade').length < 8) w.summonShade(x, y); } },
  fury: { txt: 'grant{s} a Fury Charge (#% chance)', w: 0, up: .0022, do: (w, _s, v) => { if (R.chance(v / 100)) w.charge('fury'); } },
  mind: { txt: 'grant{s} an Insight Charge (#% chance)', w: 0, up: .0022, do: (w, _s, v) => { if (R.chance(v / 100)) w.charge('insight'); } },
  grit: { txt: 'grant{s} a Grit Charge (#% chance)', w: 0, do: (w, _s, v) => { if (R.chance(v / 100)) w.charge('grit'); } },
  shield: { txt: 'restore{s} #% of maximum Ward', w: 0, do: (w, _s, v) => w.addWard(w.hero.ward * v / 100) },
  mend: { txt: 'restore{s} #% of Life', w: 0, do: (w, _s, v) => w.heal(w.hero.life * v / 100) },
  sip: { txt: 'restore{s} #% of Mana', w: 0, do: (w, _s, v) => { w.h.mana = Math.min(w.hero.mana, w.h.mana + w.hero.mana * v / 100); } },
  brace: { txt: 'make{s} you take #% less Damage for 3 seconds', w: 0, do: (w, _s, v) => { const g = w.L.brace; w.L.brace = { v: g && g.t > w.time ? Math.max(v, g.v) : v, t: w.time + 3 }; } },
  hasten: { txt: 'make{s} this skill #% faster for 3 seconds', w: 0, up: .008, do: (w, _s, v, _x, _y, _m, k) => { k.fast = v; k.fastT = w.time + 3; } },
  swell: { txt: 'add{s} #% more Damage to its next use', w: 0, up: .0045, do: (_w, _s, v, _x, _y, _m, k) => { k.next = v; } },
  again: { txt: 'use{s} the skill again on another Enemy for #% Damage', w: .009, do: (w, sr, v, x, y, m) => { if (!free(sr)) { blast(w, sr, v, sr.el, x, y, 2); return; } const o = w.nearest(x, y, 9, m ? new Set([m.id]) : null, false) || m; if (o) again(w, sr, v, w.h.x, w.h.y, o.x, o.y, o); } },
  quick: { txt: 'take{s} # seconds off every Cooldown', w: 0, up: .03, do: (w, _s, v) => { for (let i = 0; i < w.cds.length; i++) if (w.cds[i] > 0 && !(w.cut[i] > 0)) w.cds[i] -= v; } },
  draw: { txt: 'draw{s} in Enemies within # metres', w: 0, up: .01, solid: true, do: (w, _s, v, x, y) => shove(w, x, y, v, -5) },
  shove: { txt: 'throw{s} back Enemies within # metres', w: 0, solid: true, do: (w, _s, v) => shove(w, w.h.x, w.h.y, v, 9) },
  trap: { txt: 'bury{s} a charge for 6 seconds, which bursts under the first Enemy near it for #% Damage', w: .012, do: (w, sr, v, x, y) => { const z = w.zone('trapk', x, y, 2.3, 6, null, sr.el, 0, {}); w.zones.push(z); const look = () => { if (z.t >= z.dur) return; if (w.nearest(x, y, 1.1, null, false)) { z.t = z.dur; blast(w, sr, v, sr.el, x, y, 2.3, 'boom', { big: 1 }); } else w.after(.15, look); }; w.after(.4, look); } },
  boomer: { txt: 'throw{s} a blade that flies out and back, for #% Damage each way', w: .018, do: (w, sr, v, x, y) => { const p = prc(w, v, sr.el, sr); if (!p) return; const h = w.h; w.shoot(p, h.x, h.y, Math.atan2(y - h.y, x - h.x), { speed: 15, life: .55, r: .45, kind: 'blade', pierce: 99, ret: 1 }); } },
  infect: { txt: "pass{es} the Enemy's Ailments on to # others within 5 metres", w: 0, up: .025, solid: true, do: (w, _s, v, x, y, m) => { const t = near0(w, x, y, m); if (!t) return; let c = 0; for (const o of w.near(t.x, t.y, 5)) { if (o === t || o.dead) continue; if (c >= v) break; let any = false; if (t.ign.t > 0 && o.ign.dps * o.ign.t < t.ign.dps * t.ign.t) { o.ign = { ...t.ign }; any = true; } for (const k of ['bleeds', 'pois'] as const) if (t[k].length > o[k].length) { o[k] = t[k].map(q => ({ ...q })); any = true; } if (t.shockT > 0 && !(o.shockT > 0)) { o.shock = t.shock; o.shockT = t.shockT; any = true; } if (t.chillT > 0 && !(o.chillT > 0)) { o.chill = t.chill; o.chillT = t.chillT; any = true; } if (any) { c++; w.emit({ t: 'bolt', x0: t.x, y0: t.y, x1: o.x, y1: o.y, el: 'void', w: .4 }); } } } },
  linger: { txt: 'make{s} the Ailments on the Enemy last # seconds longer', w: 0, up: .03, do: (w, _s, v, x, y, m) => { const t = near0(w, x, y, m); if (!t) return; if (t.ign.t > 0) t.ign.t = Math.min(12, t.ign.t + v); if (t.shockT > 0) t.shockT = Math.min(12, t.shockT + v); if (t.chillT > 0) t.chillT = Math.min(12, t.chillT + v); for (const L of [t.bleeds, t.pois]) for (const q of L) q.t = Math.min(12, q.t + v); } },
  hexon: { txt: 'make{s} the Hexes on Enemies within 4 metres last # seconds longer', w: 0, up: .02, do: (w, _s, v, x, y) => { for (const t of w.near(x, y, 4)) for (const k in t.hexes) t.hexes[k].t = Math.min(20, t.hexes[k].t + v); } },
  leave: { txt: 'create{s} # Fragments', w: .03, solid: true, do: (w, sr, v, x, y) => create(w, sr, x, y, v, 1.4) },
  pop: { txt: 'burst{s} all Fragments within 5 metres, each for #% Damage', w: .011, do: (w, sr, v, x, y) => { const p = prc(w, v, sr.el, sr); if (p) burstAll(w, p, x, y, 5, 1); } },
  stick: { txt: 'Embed{s} a shard in the Enemy, which goes off a second later for #% Damage', w: .011, do: (w, sr, v, x, y, m) => { const t = near0(w, x, y, m), p = prc(w, v, sr.el, sr); if (t && p) stick(w, p, t); } },
  tie: { txt: 'Tie{s} up to 4 Enemies within 5 metres together for 4 seconds, and they share #% of the Damage from Hits', w: 0, up: .003, do: (w, _s, v, x, y, m) => { const t = near0(w, x, y, m); if (t) tie(w, t, v); } },
  cull: { txt: 'slay{s} ordinary Enemies left below #% Life', w: 0, up: .005, do: (w, sr, v, _x, _y, m) => { if (m && !m.dead && m.rar < 2 && m.hp < m.max * v / 100) { w.emit({ t: 'cull', x: m.x, y: m.y }); w.kill(m, sr); } } },
};
function shove(w: World, x: number, y: number, r: number, f: number) { w.emit({ t: f < 0 ? 'vortex' : 'nova', x, y, r, el: f < 0 ? 'void' : 'phys' }); for (const m of w.near(x, y, r)) if (m.rar < 3) { const d = dist(m.x, m.y, x, y); if (d < .4) continue; const q = f < 0 ? Math.min(-f, d * 1.4) * -1 * 1.6 : f; m.kx += (m.x - x) / d * q; m.ky += (m.y - y) / d * q; } }
/** one second's worth of a skill, whatever its pace */
const base = (sr: SR) => sr.dot ? sr.dot * .8 : sr.total * (sr.minion ? 1.6 : clamp(.7 / Math.max(.1, sr.time), 1, 3.5));
for (const t in TRIGS) for (const e in EFFS) STAT[`x_${t}_${e}`] = { n: '', txt: `${TRIGS[t].txt} ${EFFS[e].txt.replace('{s}', TRIGS[t].one ? 's' : '').replace('{es}', TRIGS[t].one ? 'es' : '')}` };
export const knacksOf = (n: Record<string, number>): KnackOf[] | undefined => { const o: KnackOf[] = []; for (const id in n) if (id[0] === 'x' && id[1] === '_') { const [, t, e] = id.split('_'); o.push({ t, e, v: EFFS[e].solid && e !== 'frz' && e !== 'stun' ? Math.round(n[id]) : n[id], id }); } return o.length ? o : undefined; };
const knack = (w: World, id: string): Knack => w.K[id] ??= { cd: {}, n: 0, use: 0, fast: 0, fastT: 0, next: 0, hitT: 0, hits: new Set() };
/** a share of a skill, as something that hits on its own and sets off nothing more */
export function scrap(w: World, sr: SR, v: number, el = sr.el): SR | null {
  const key = 'x' + sr.id + sr.slot + '_' + v + el; const c = w.procs.get(key); if (c) return c; const b = base(sr); if (!(b > 0)) return null; const hit = { phys: 0, light: 0, cold: 0, fire: 0, void: 0 }; hit[el] = b * v / 100;
  const r: SR = { ...sr, el, hit, total: hit[el], dot: 0, k: undefined, splice: undefined, minion: undefined, tags: new Set([...sr.tags, 'proc']), n: { shatter: sr.n.shatter || 0, spread: sr.n.spread || 0, pen: sr.n.pen || 0, cull: sr.n.cull || 0 }, leech: sr.leech * .5, slot: -1 }; w.procs.set(key, r); return r;
}
function fire(w: World, sr: SR, q: KnackOf, x: number, y: number, m: Mon | null) { const k = knack(w, sr.id), g = Math.max(TRIGS[q.t].gap, q.e === 'again' ? .5 : 0) /* a use may not call itself without end */; if (g && (k.cd[q.id] ?? -9) > w.time - g) return; k.cd[q.id] = w.time; EFFS[q.e].do(w, sr, q.v, x, y, m, k); }
export function knackHit(w: World, sr: SR, m: Mon, crit: boolean, o: HitO) { const did: Record<string, boolean> = {}; for (const q of sr.k!) { const t = TRIGS[q.t]; if (t.on !== 'hit') continue; if (did[q.t] ??= t.f!(w, m, sr, o, crit)) fire(w, sr, q, m.x, m.y, m); } }
/** the burst of an Enemy that a Lens has glazed */
export function unglaze(w: World, m: Mon) { const g = m.law?.gz as { p: SR } | undefined; if (!g) return; m.law!.gz = undefined; const x = m.x, y = m.y; w.after(.05, () => { w.emit({ t: 'shatter', x, y, r: 2.2 }); for (const k of [...w.near(x, y, 2.2)]) w.hit(g.p, k, 1, { proc: 1, mx: x, my: y }); }); }
export function knackKill(w: World, sr: SR | null, m: Mon) { if (m.law?.gz) unglaze(w, m); if (sr?.k) for (const q of sr.k) if (q.t === 'kill') fire(w, sr, q, m.x, m.y, null); }
export function knackHurt(w: World, m: Mon | null) { for (const x of w.hero.skills) if (x?.k) for (const q of x.k) if (q.t === 'hurt') fire(w, x, q, m ? m.x : w.h.x, m ? m.y : w.h.y, m); }
export function knackCast(w: World, x: SR, _i: number, c: CastC) { const k = knack(w, x.id); k.use++; k.rested = w.time - (k.last ?? -9) > 3; k.last = w.time; if (k.next) { c.mul *= 1 + k.next / 100; k.next = 0; w.emit({ t: 'vow', x: w.h.x, y: w.h.y, el: x.el }); } for (const q of x.k!) { const t = TRIGS[q.t]; if (t.on === 'cast' && t.c!(w, x, c, k)) fire(w, x, q, c.tx, c.ty, c.t); } }
export const knackPace = (w: World, x: SR) => { const k = w.K[x.id]; return k && k.fastT > w.time ? 1 / (1 + k.fast / 100) : 1; };
export const knackPre = (w: World, sr: SR, m: Mon, _o: HitO) => m.mk && m.mk.t > w.time && m.mk.id === sr.id ? 1 + m.mk.v / 100 : 1;
/** what they add to a skill's sheet DPS, as a share of it */
export function knackWorth(x: SR, hps: number, ups: number): number { let s = 0; const one = Math.max(.05, hps) * x.total || 1; for (const q of x.k || []) { const t = TRIGS[q.t], e = EFFS[q.e]; const r = Math.min(t.gap ? 1 / t.gap : 9, t.rate(x, hps, ups)); s += e.w ? Math.min(3, r * q.v * e.w * base(x) / one) : (e.up || 0) * q.v * Math.min(1, r * 1.6); } return s; }
void some; void free;
