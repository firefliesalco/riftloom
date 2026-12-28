/**
 * Laws: rules of the fight that an item can write. Every Echo, every Runeword and some Auras own exactly one, and no skill tree, Thread, Unique or passive may grant it.
 * A law is a stat like any other (so items, tooltips and the audit tests treat it as one) plus the code that carries it out.
 */
import { INTERVAL, M, STAT, WHOLE, type El } from '../core/stats.ts'; import { R, dist } from '../core/rng.ts';
import { scrap } from './knacks.ts'; import type { World } from './world.ts'; import type { Ally, Mon, Proj } from './types.ts'; import type { Hero, SR } from '../game/build.ts'; import type { Save } from '../game/state.ts'; import type { Compound } from '../data/fever.ts';
/** each skill's own Cooldown, filled in by build.ts: importing the skills here would load them before their stats exist */ export const CDS: Record<string, number> = {};
export const cooldowns = (s: Save) => s.slots.filter(q => q.skill && CDS[q.skill]).length;
export interface HitO { proc?: number; dist?: number; mx?: number; my?: number; minion?: Ally; quiet?: boolean; /** how many other Enemies the projectile has struck already */ thru?: number }
export interface CastC { mul: number; tx: number; ty: number; t: Mon | null; /** seconds the use takes */ T: number }
export interface HurtC { d: number; el: El; m: Mon | null; /** before anything reduced it */ raw: number }
export interface Hooks {
  /** a factor on the damage of a hit */ pre?(w: World, v: number, m: Mon, sr: SR, o: HitO, crit: boolean): number;
  /** after a skill's own hit landed; never for procs */ hit?(w: World, v: number, m: Mon, sr: SR, dealt: number, crit: boolean, o: HitO): void;
  /** any damage an enemy is about to take */ dmg?(w: World, v: number, m: Mon, d: number, sr: SR | null): void;
  kill?(w: World, v: number, m: Mon, sr: SR | null): void;
  cast?(w: World, v: number, x: SR, i: number, c: CastC): void;
  /** a factor on how long a use takes */ pace?(w: World, v: number, x: SR): number;
  tick?(w: World, v: number, dt: number, fight: boolean): void;
  hurt?(w: World, v: number, c: HurtC): void;
  /** a hit was evaded, phased through or blocked */ shun?(w: World, v: number, m: Mon | null, how: 'evade' | 'phase' | 'block'): void;
  /** a factor on damage over time */ dot?(w: World, v: number, m: Mon): number;
  flask?(w: World, v: number): void;
  /** a movement skill ended */ land?(w: World, v: number, x0: number, y0: number, x1: number, y1: number): void;
  /** a minion or totem is gone */ gone?(w: World, v: number, a: Ally): void;
  /** healing that found Life already full */ over?(w: World, v: number, spill: number): void;
  /** Ward ran out */ bare?(w: World, v: number): void;
  walk?(w: World, v: number, d: number): void;
  /** two Ailments have met on an Enemy */ mix?(w: World, v: number, m: Mon, c: Compound, sr: SR | null): void;
  /** an Enemy's Poise is gone */ broke?(w: World, v: number, m: Mon): void;
  /** a projectile met a wall. True if it flies on */ wall?(w: World, v: number, p: Proj): boolean;
  /** about to die. True if not */ fatal?(w: World, v: number): boolean;
  /** a factor known before the fight, from how the hero is built */ sheet?(h: Hero, v: number, sr: SR, s: Save): number;
}
export interface Law extends Hooks { id: string; /** worth of one point of the value, as a share of DPS */ est: number | ((v: number, sr: SR, h: Hero) => number); /** the same for staying alive */ ehp: number }
export const LAWS: Record<string, Law> = {};
export type HookName = Exclude<keyof Hooks, 'sheet'>;
export const HOOKS: HookName[] = ['pre', 'hit', 'dmg', 'kill', 'cast', 'pace', 'tick', 'hurt', 'shun', 'dot', 'flask', 'land', 'gone', 'over', 'bare', 'walk', 'wall', 'fatal', 'broke', 'mix'];
/** `low`: smaller is better, such as "every # seconds". `whole`: a count, never a fraction */
export function law(id: string, txt: string, est: Law['est'], h: Hooks & { ehp?: number; low?: boolean; whole?: boolean }) { if (LAWS[id]) throw new Error('law written twice: ' + id); STAT[id] = { n: '', txt }; if (h.low) INTERVAL.add(id); if (h.whole) WHOLE.add(id); LAWS[id] = { id, est, ehp: 0, ...h }; }
export type Book = Partial<Record<HookName, [Law, number][]>>;
export function bookOf(n: Record<string, number>): Book { const b: Book = {}; for (const id in LAWS) if (n[id]) for (const k of HOOKS) if (LAWS[id][k]) (b[k] ||= []).push([LAWS[id], n[id]]); return b; }
export const lawsOf = (n: Record<string, number>): [Law, number][] => { const o: [Law, number][] = []; for (const id in LAWS) if (n[id]) o.push([LAWS[id], n[id]]); return o; };

// ------------------------------------------------------------ words the laws are written with
/** memory of one law */ export const mem = <T>(w: World, id: string, f: () => T): T => (w.L[id] ??= f()) as T;
/** true at most once every `t` seconds */ export const every = (w: World, id: string, t: number) => { const k = 'cd_' + id; if ((w.L[k] ?? -99) > w.time - t) return false; w.L[k] = w.time; return true; };
export const mel = (w: World): El => w.main()?.el || 'phys';
/** who a blow belongs to: a law, by name, or a skill */ export type Tag = string | SR;
export const prc = (w: World, v: number, el: El, tag: Tag) => typeof tag === 'string' ? w.proc(v / 100, el, tag) : scrap(w, tag, v, el);
/** strike everything in a circle */
export function blast(w: World, id: Tag, v: number, el: El, x: number, y: number, r: number, fx = 'boom', o: any = {}) { const p = prc(w, v, el, id); if (!p) return; const q = r * Math.min(1.6, p.aoe); if (fx) w.emit({ t: fx, x, y, r: q, el, ...o }); for (const m of w.near(x, y, q)) w.hit(p, m, 1, { proc: 1, mx: x, my: y }); }
export function arc(w: World, id: Tag, v: number, el: El, x: number, y: number, m: Mon, thick = .7) { const p = prc(w, v, el, id); if (!p || m.dead) return; w.emit({ t: 'bolt', x0: x, y0: y, x1: m.x, y1: m.y, el, w: thick }); w.hit(p, m, 1, { proc: 1 }); }
export function sky(w: World, id: Tag, v: number, x: number, y: number, r = 1.7, dl = .1) { w.after(dl, () => { w.emit({ t: 'skybolt', x, y }); blast(w, id, v, 'light', x, y, r, ''); }); }
export function star(w: World, id: Tag, v: number, el: El, x: number, y: number, r = 2.2, dl = .7) { w.emit({ t: 'meteor', x, y, r, dur: dl, el, big: 0 }); w.after(dl, () => blast(w, id, v, el, x, y, r, 'crater')); }
/** everything along a line */
export function line(w: World, id: Tag, v: number, el: El, x0: number, y0: number, x1: number, y1: number, wd: number) { const p = prc(w, v, el, id); if (!p) return; const L = dist(x0, y0, x1, y1) || 1, ex = (x1 - x0) / L, ey = (y1 - y0) / L; for (const m of w.near((x0 + x1) / 2, (y0 + y1) / 2, L / 2 + wd)) { const dx = m.x - x0, dy = m.y - y0, al = dx * ex + dy * ey; if (al > -m.r && al < L + m.r && Math.abs(-dx * ey + dy * ex) < wd + m.r) w.hit(p, m, 1, { proc: 1 }); } }
/** ice, stone or blood breaking out of the ground along a line */
export function spikes(w: World, id: Tag, v: number, el: El, x: number, y: number, a: number, len: number, r = 1) { const p = prc(w, v, el, id); if (!p) return; const seen = new Set<number>(); const n = Math.ceil(len / 1.2); for (let i = 1; i <= n; i++) w.after(i * .05, () => { const X = x + Math.cos(a) * i * 1.2, Y = y + Math.sin(a) * i * 1.2; if (!w.map.ok(X, Y)) return; w.emit({ t: 'spikes', x: X, y: Y, r, el, s: i }); for (const m of w.near(X, Y, r)) if (!seen.has(m.id)) { seen.add(m.id); w.hit(p, m, 1, { proc: 1 }); } }); }
export function ring(w: World, id: Tag, v: number, el: El, x: number, y: number, n: number, kind: string, o: any = {}) { const p = prc(w, v, el, id); if (!p) return; const a0 = R.range(0, 6.28); for (let i = 0; i < n; i++) w.shoot(p, x, y, a0 + i / n * 6.283, { speed: 13, life: .7, r: .28, kind, ...o }); }
export function pool(w: World, id: Tag, v: number, el: El, x: number, y: number, r: number, dur: number, kind = 'ground', o: any = {}) { const p = prc(w, v, el, id); if (p) w.zones.push(w.zone(kind, x, y, r * Math.min(1.6, p.aoe), dur, p, el, p.total, o)); }
/** use a skill again, for free, from anywhere. Never casts, summons or moves the hero */
const FREE = new Set(['minion', 'halo', 'hex', 'aura', 'dash', 'leap', 'cry', 'util']);
/* a skill of which only so many can stand would lose a whole one to the lesser copy */ export const free = (x: SR) => !x.bad && x.total > 0 && !FREE.has(x.def.act) && !(x.def.p.max > 0);
export function again(w: World, x: SR, v: number, sx: number, sy: number, tx: number, ty: number, t: Mon | null, dl = .12) { if (free(x)) w.after(dl, () => w.recast(x, sx, sy, tx, ty, t, v / 100)); }
export const crowd = (w: World, m: Mon, r: number) => { let n = -1; for (const _ of w.near(m.x, m.y, r)) n++; return Math.max(0, n); };
export const slay = (m: Mon) => m.rar < 2 && !m.boss;
export const freeze = (w: World, m: Mon, t: number) => { if (m.frzImm > 0 && m.rar >= 2) return; const q = m.rar === 3 ? t * .3 : m.rar === 2 ? t * .6 : t; m.frz = Math.max(m.frz, q); m.frzImm = q + (m.rar >= 2 ? 5 : 1.5); m.wind = 0; m.charge = null; w.emit({ t: 'freeze', x: m.x, y: m.y, r: m.r }); };
export const stun = (w: World, m: Mon, t: number) => { if ((m.stunOk || 0) > w.time) return; /* Rare Enemies and Bosses are not stunned by a trick: it costs them Poise */ if (m.rar >= 2) { /* one trick at a time: many small ones would keep a Boss Broken for good */ const L = (m.law ??= {}) as any; if (L.jar > w.time) return; L.jar = w.time + 2.5; const q = (m.rar === 3 ? .35 : .6) * [0, 0, .3, .2][m.rar] * Math.min(1.5, t); if (m.wear) m.wear += q; else m.wear = q; return; } m.stun = t; m.stunOk = w.time + m.stun + 1.5; m.wind = 0; w.emit({ t: 'stun', x: m.x, y: m.y, r: m.r }); };
export const say = (w: World, x: number, y: number, v: string, c: string) => w.emit({ t: 'num', x, y, v, c, s: .85 });
export const some = (w: World, r: number, k = 1): Mon[] => { const a = [...w.near(w.h.x, w.h.y, r)].filter(m => m.awake && !m.dead && !m.under); const o: Mon[] = []; while (o.length < k && a.length) o.push(a.splice(R.int(0, a.length - 1), 1)[0]); return o; };
/** what a law remembers about one enemy */ export const on = (m: Mon): Record<string, any> => (m.law ??= {});
export const ails = (m: Mon) => (m.ign.t > 0 ? 1 : 0) + (m.chillT > 0 || m.frz > 0 ? 1 : 0) + (m.shockT > 0 ? 1 : 0) + (m.pois.length ? 1 : 0) + (m.bleeds.length ? 1 : 0);
/** a big servant of the dead, for a while */
export function giant(w: World, id: Tag, v: number, el: El, x: number, y: number, dur: number) { const p = prc(w, v, el, id); if (!p) return; const q = w.map.near(x, y); w.allies.push({ k: 'ally', id: w.newId(), kind: 'golem', x: q.x, y: q.y, r: .8, hp: w.hero.life * 2, max: w.hero.life * 2, ang: 0, sr: p, slot: -9, atkT: 0, wind: 0, t: 0, dur, moving: false, hitT: 0, spawnT: .5, speed: 5.5, tgt: null, el, mult: 1, dead: false }); w.emit({ t: 'raise', x: q.x, y: q.y, el, big: 1 }); }
void M; void ({} as Proj);
