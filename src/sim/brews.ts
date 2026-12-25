/** Draughts at work: when they are drunk, how they fill, and what a Bond does while one works */
import type { World } from './world.ts'; import type { Mon } from './types.ts';
import { REAGENTS, STILL_LVL, VESSELS, brewText, rgN, still, stillSlots, bondsOf, room, type Brew } from '../data/brews.ts'; import { computeHero } from '../game/build.ts'; import { strength } from '../game/rift.ts'; import type { Save } from '../game/state.ts';
/** one draught in the hand: how full, how long it still works, and how far it was stretched */ export interface Cup { c: number; t: number; dur: number; ext: number }
export const brewsOf = (s: Save): (Brew | null)[] => { const n = stillSlots(s); return s.x.still ? still(s).slots.slice(0, n) : []; };
/** the words of every draught that works right now */
export function brewMods(w: World): string { let o = ''; const n = w.hero?.n || {}; brewsOf(w.s).forEach((b, i) => { if (!b || !w.cups[i] || !(w.cups[i].t > 0 || b.v === 'drip')) return; const t = brewText(w.s, b, n); if (t) o += (o ? '; ' : '') + t; }); return o; }
export const working = (w: World) => brewsOf(w.s).reduce((a, b, i) => a + (b && b.r.length && (w.cups[i]?.t > 0 || b.v === 'drip') ? 1 : 0), 0);
export const needOf = (w: World, b: Brew) => VESSELS[b.v].need / (1 + (w.hero.n.bf_charge || 0) / 100);
function ready(w: World, b: Brew, i: number): boolean {
  const h = w.h; if (b.when === 'hurt') return w.hero.life > 1 ? h.hp < w.hero.life * .6 : h.ward < w.hero.ward * .5; const up = [...w.near(h.x, h.y, 9)].filter(m => m.awake && !m.dead); if (!up.length) return false; const other = w.cups.some((c, k) => k !== i && c.t > 0);
  switch (b.when) { case 'crowd': return up.length >= 8; case 'rare': return up.some(m => m.rar >= 2); case 'boss': return up.some(m => m.boss); case 'after': return !other; case 'with': return other; default: return true; }
}
export function brewTick(w: World, dt: number) {
  if (w.fitG && w.fitG.next().done) { w.fitG = null; w.dirty = true; }
  if (w.s.level >= STILL_LVL[0] && !w.s.x.still && openStill(w.s, w.main()?.el || 'phys')) { w.dirty = true; w.emit({ t: 'still' }); } const L = brewsOf(w.s); if (!L.length || w.h.dead) return; while (w.cups.length < 3) w.cups.push({ c: 0, t: 0, dur: 1, ext: 0 }); const boss = w.bossMon?.awake && !w.bossMon.dead;
  L.forEach((b, i) => { const c = w.cups[i]; if (!b || !b.r.length || b.v === 'drip') { c.t = 0; return; } const need = needOf(w, b); if (boss) c.c = Math.min(need, c.c + dt * 1.6 * (c.t > 0 && !w.hero.n.bf_over ? 0 : 1)); if (c.t > 0) { c.t -= dt; if (c.t <= 0) { c.t = 0; w.dirty = true; } if (!w.hero.n.bf_over) return; } if (c.c >= need && (c.t <= 0 || c.t < 1.5) && ready(w, b, i)) drink(w, i, b); });
}
function drink(w: World, i: number, b: Brew) { const c = w.cups[i]; c.c = 0; c.ext = 0; c.dur = VESSELS[b.v].dur * (1 + (w.hero.n.bf_dur || 0) / 100); c.t = c.dur; w.dirty = true; w.emit({ t: 'brew', x: w.h.x, y: w.h.y, cols: b.r.map(r => REAGENTS[r]?.col || '#fff'), bond: bondsOf(b.r).length }); for (const [l, v] of w.book.flask || []) if (l.id === 'bf_ring') l.flask!(w, v); }
export function brewKill(w: World, m: Mon) { if (!w.cups.length) return; const g = [1, 2.5, 9, 30][m.rar] * (m.thin ? .6 : 1), n = w.hero.n; brewsOf(w.s).forEach((b, i) => { const c = w.cups[i]; if (!b || !c || b.v === 'drip') return; if (c.t > 0) { const add = (b.v === 'censer' ? .35 : 0) + (n.bb_wind && bondsOf(b.r).some(q => q.law === 'bb_wind') ? n.bb_wind : 0), max = (b.v === 'censer' ? 14 : 0) + (n.bb_wind ? 10 : 0); if (add && c.ext < max) { const a = Math.min(add, max - c.ext); c.ext += a; c.t += a; } if (!n.bf_over) return; } c.c = Math.min(needOf(w, b), c.c + g); }); }
/** an ordinary moment of a fight */ const FIT = { moving: .5, still: .5, kill: 1, crit: .6, fulllife: .5, lowlife: .1, hurt: .6, near: 5, fresh: .3, brew: 1 };
/** fills the Still with what makes this build strongest: the best reagent first, then the one that goes best with it */
export function* fitSteps(s: Save, n: Record<string, number>): Generator<void, void> {
  const S = still(s), k = stillSlots(s), out = S.slots.slice(), used = new Set<string>(), own = Object.keys(REAGENTS).filter(r => rgN(s, r)); const spread = ['fight', 'rare', 'crowd'];
  for (let i = 0; i < k; i++) { const b: Brew = out[i] ? { ...out[i]!, r: [] } : { v: 'flask', r: [], when: spread[i] }; let bs = 0; for (let j = 0; j < room(s, n.bf_more); j++) { let best = '', top = bs; for (const id of own) { if (b.r.includes(id) || used.has(id)) continue; const q = strength(computeHero(s, FIT, brewText(s, { ...b, r: [...b.r, id] }, n))); if (q > top) { top = q; best = id; } yield; } if (!best) break; b.r.push(best); bs = top; } b.r.forEach(r => used.add(r)); if (b.r.length) out[i] = b; }
  if (S.fit) S.slots = out;
}
/** all of it at once, for a click. In a fight the work is spread out: see brewTick */
export function fitBrews(s: Save, n: Record<string, number> = computeHero(s).n) { for (const _ of fitSteps(s, n)) void _; }
/** the first two reagents come with the Still itself */
export function openStill(s: Save, el: string): boolean { if (!stillSlots(s) || s.x.still) return false; still(s); for (const id of [{ fire: 'ember', cold: 'rime', light: 'storm', void: 'night', phys: 'iron' }[el] || 'ember', 'quick']) s.cur['rg_' + id] = Math.max(1, rgN(s, id)); fitBrews(s); return true; }
