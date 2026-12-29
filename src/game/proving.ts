import type { Item, Save } from './state.ts'; import { eqSlotsFor, equip } from './item.ts'; import { World } from '../sim/world.ts'; import { R } from '../core/rng.ts'; import type { Mon } from '../sim/types.ts'; import { SUPPORT_LIST } from '../data/supports.ts'; import { supportOk } from './build.ts';
/**
 * The Proving Ground. Sheet DPS is a formula, and builds here interact too much for any formula to be right.
 * So this plays the fight: a copy of the hero, in a copy of the world nobody sees, against foes that stand still.
 * It runs in slices between frames, and every setup gets the same random seeds so differences are the build's own.
 */
export type Yard = 'one' | 'pack';
export interface Trial { key: string; save: Save; one: number[]; pack: number[] }
const WARM = 2, TIME = 7, STEP = 1 / 30;
export const lean = (s: Save): Save => { const c = structuredClone(s); c.inv = []; c.mode = 'zone'; c.rules.push = 'farm'; return c; };
export function yard(save: Save, kind: Yard, seed: number, foe: number): { w: World; ms: Mon[]; step: () => number } {
  R.s = seed; const s = lean(save); const w = new World(s); w.headless = true; w.mons = []; w.packsAlive.clear(); w.events = []; w.umbras = []; w.fields = []; w.stages = []; w.wrecks = []; w.clocks = []; w.forges = []; w.patches = []; w.beds = []; w.stones = []; w.tables = []; w.cocoons = []; w.vessels = []; w.courts = []; w.falls = []; w.lets = []; w.halts = []; w.deals = []; w.quills = []; w.hangs = []; w.tithehourSites=[]; w.silverprintSites=[]; w.marrowSites=[]; w.undertowSites=[]; w.lastSites=[]; w.bells = []; w.surveys = []; w.braziers = []; w.held = null; w.shrines = []; w.drops = []; const h = w.h; const n = kind === 'one' ? 1 : 12; const ms: Mon[] = [];
  const spot = (i: number) => w.map.near(h.x + (kind === 'one' ? 4.5 : 4 + (i % 4) * 1.3), h.y + (kind === 'one' ? 0 : (i / 4 | 0) * 1.3 - 1.3)); const hp = kind === 'one' ? 1e15 : Math.max(20, foe);
  for (let i = 0; i < n; i++) { const p = spot(i); const m = w.mk('skel', p.x, p.y, kind === 'one' ? 2 : 0, 900); m.dummy = true; m.max = m.hp = hp; m.mods = []; m.awake = true; m.dmg = w.hero.life * .012; ms.push(m); /* mk has put it into the world already. Twice there, and every Area would Hit it twice */ if (!w.mons.includes(m)) w.mons.push(m); }
  const seen = ms.map(m => m.hp);
  const step = () => { w.packsAlive.set(900, 99); w.done = false; w.tick(STEP); w.fx.length = 0; w.drops.length = 0; if (h.hp < w.hero.life * .2) h.hp = w.hero.life * .2; let d = 0; for (let i = 0; i < n; i++) { let m = ms[i]; d += Math.max(0, seen[i] - Math.max(0, m.hp)); if (kind === 'one') m.hp = hp; else if (m.dead || m.hp <= 0) { const p = spot(i); m = w.mk('skel', p.x, p.y, 0, 900); m.max = m.hp = hp; m.mods = []; m.awake = true; m.dmg = w.hero.life * .012; ms[i] = m; if (!w.mons.includes(m)) w.mons.push(m); } seen[i] = m.hp; } return d; };
  return { w, ms, step };
}
export class Proving {
  trials: Trial[]; foe = 0; round = 0; rounds: number; at = 0; kind: Yard = 'one'; cur: ReturnType<typeof yard> | null = null; t = 0; sum = 0; seed = 1; done = false; busy = 0; keep: number[];
  /** `keep`: how many challengers stay after each round, for long lists */
  constructor(trials: { key: string; save: Save }[], rounds = 6, keep: number[] = []) { this.keep = keep; this.trials = trials.map(t => ({ ...t, one: [], pack: [] })); this.rounds = rounds; }
  get part() { return this.done ? 1 : (this.round * this.trials.length * 2 + this.at * 1 + (this.kind === 'pack' ? this.trials.length : 0)) / (this.rounds * this.trials.length * 2); }
  trim(n?: number) { if (!n || this.trials.length <= n + 1) return; const [b, ...r] = this.trials; const v = (t: Trial) => mean(t.one) * mean(t.pack); this.trials = [b, ...r.sort((x, y) => v(y) - v(x)).slice(0, n)]; }
  /** work for about `ms` milliseconds. The game's own random numbers are put back afterwards */
  run(ms: number): boolean {
    if (this.done) return true; const keep = R.s; const t0 = performance.now(); R.s = this.seed;
    while (!this.done) {
      if (!this.cur) { this.cur = yard(this.trials[this.at].save, this.kind, 1000 + this.round * 77, this.foe); this.t = 0; this.sum = 0; }
      const d = this.cur.step(); this.t += STEP; if (this.t > WARM) this.sum += d;
      if (this.t >= WARM + TIME) { this.trials[this.at][this.kind].push(this.sum / TIME); this.cur = null; if (++this.at >= this.trials.length) { this.at = 0; if (this.kind === 'one') { if (!this.foe) this.foe = this.trials[0].one[0] * .5; this.kind = 'pack'; } else { this.kind = 'one'; this.trim(this.keep[this.round]); if (++this.round >= this.rounds) this.done = true; } } }
      if (performance.now() - t0 > ms) break;
    }
    this.seed = R.s; R.s = keep; this.busy += performance.now() - t0; return this.done;
  }
}
export const mean = (a: number[]) => a.length ? a.reduce((x, y) => x + y, 0) / a.length : 0;
/** how much `a` beats `b`, from runs on the same seeds: the ratio of the means, and how far that could be off */
export function versus(a: number[], b: number[]): { x: number; off: number } | null { const n = Math.min(a.length, b.length); if (!n) return null; const A = a.slice(0, n), B = b.slice(0, n), ma = mean(A), mb = mean(B); if (!(mb > 0)) return { x: ma > 0 ? 9.99 : 1, off: 0 }; const x = ma / mb; if (n < 2) return { x, off: .5 }; let v = 0; for (let i = 0; i < n; i++) v += (A[i] - x * B[i]) ** 2; return { x, off: Math.sqrt(v / (n - 1) / n) / mb }; }
const edit = (s: Save, i: number, f: (q: Save['slots'][0]) => void): Save => { const c = structuredClone(s); f(c.slots[i]); return c; };
/** the build as it is, and the build with each part of one skill taken away */
export function without(s: Save, i: number): { key: string; save: Save }[] { const sl = s.slots[i]; const o = [{ key: 'base', save: s }]; sl.sup.forEach((id, k) => { if (id) o.push({ key: 'sup:' + k, save: edit(s, i, q => { q.sup[k] = null; }) }); }); if (sl.splice) o.push({ key: 'splice', save: edit(s, i, q => { q.splice = null; }) }); return o; }
/** every part of the wider build taken away: other skills and auras */
export function withoutRest(s: Save): { key: string; save: Save }[] { const o = [{ key: 'base', save: s }]; s.slots.forEach((q, i) => { if (q.skill) o.push({ key: 'slot:' + i, save: edit(s, i, z => { z.skill = null; z.splice = null; }) }); }); s.auras.forEach((a, i) => { if (a) { const c = structuredClone(s); c.auras[i] = null; o.push({ key: 'aura:' + i, save: c }); } }); return o; }
/** the build as it is, and wearing this item in each slot it fits */
export function wearing(s: Save, it: Item): { key: string; save: Save }[] { const o = [{ key: 'base', save: s }]; for (const sl of eqSlotsFor(it)) { const c = structuredClone(s); if (equip(c, structuredClone(it), sl)) o.push({ key: 'item:' + sl, save: c }); } return o; }
/** owned Threads that could sit in this socket instead */
export function instead(s: Save, i: number, k: number): { key: string; save: Save }[] { const sl = s.slots[i]; const o = [{ key: 'base', save: s }]; if (!sl.skill) return o; for (const d of SUPPORT_LIST) if (s.sup[d.id] && !sl.sup.includes(d.id) && supportOk(sl.skill, d.id)) o.push({ key: d.id, save: edit(s, i, q => { q.sup[k] = d.id; }) }); return o; }
