/** Glasswrought: what a Lens is made of. Three pours in order. The first says when it acts, the second what it does, the third what it costs.
 *  Pure data and rules; the fighting half is in sim/glass.ts */
import { M, type Mod } from '../core/stats.ts'; import type { Save } from '../game/state.ts'; import { R, uid } from '../core/rng.ts';
export type Hue = 'fire' | 'cold' | 'light' | 'void' | 'phys'; export const HUE: Hue[] = ['fire', 'cold', 'light', 'void', 'phys'];
export const GLASS: Record<Hue, { name: string; col: string; from: string }> = {
  fire: { name: 'Ember Glass', col: '#ff8a3a', from: 'Fire' }, cold: { name: 'Rime Glass', col: '#7ae0ff', from: 'Cold' }, light: { name: 'Storm Glass', col: '#ffe95c', from: 'Lightning' }, void: { name: 'Night Glass', col: '#c06aff', from: 'Void' }, phys: { name: 'Smoke Glass', col: '#c9c2b4', from: 'Physical' },
};
/** first pour: a trigger from sim/knacks.ts. `k` evens out how often each one happens */
export const SPARK: Record<Hue, { t: string; k: number; name: string }> = { fire: { t: 'kill', k: 1.3, name: 'Hungry' }, cold: { t: 'third', k: 1, name: 'Measured' }, light: { t: 'crit', k: .75, name: 'Keen' }, void: { t: 'other', k: 1.35, name: 'Answering' }, phys: { t: 'pack', k: 1.15, name: 'Crowded' } };
/** second pour: what happens. No tree, Thread or Echo does any of these */
export const SHAPE: Record<Hue, { e: string; v: number; name: string }> = { fire: { e: 'gray', v: 84, name: 'Burning Ray' }, cold: { e: 'gglaze', v: 84, name: 'Glaze' }, light: { e: 'gghost', v: 46, name: 'Looking Glass' }, void: { e: 'gbead', v: 104, name: 'Bead' }, phys: { e: 'gpane', v: 150, name: 'Pane' } };
/** third pour: the flaw. The worse it is, the stronger everything else */
export const FLAW: Record<Hue, { mods: string; k: number; txt: string; name: string }> = {
  fire: { mods: 'inc cost 60', k: 1.3, txt: 'This skill costs 60% more Mana', name: 'Thirsty' }, cold: { mods: 'more speed -12', k: 1.45, txt: 'This skill is 12% slower', name: 'Heavy' }, light: { mods: 'more damage -10', k: 1.5, txt: 'This skill deals 10% less Damage', name: 'Thin' }, void: { mods: 'more damage -25 ?vboss', k: 1.4, txt: 'This skill deals 25% less Damage to Bosses', name: 'Timid' }, phys: { mods: 'inc crit -60; flat critmulti -20', k: 1.25, txt: 'This skill has 60% reduced Critical Strike Chance and -20% to Critical Strike Multiplier', name: 'Blunt' },
};
export interface Lens { id: string; p: [Hue, Hue, Hue]; /** clarity, 1 to 5 */ c: number }
export interface GlassState { lens: Lens[]; /** by skill */ on: Record<string, string>; kilns: number }
export const GLASS_LVL = 8, LENS_LVL = 10, LENS_MOUNTS = [10, 40], CLARITY = ['', 'Clouded', 'Clear', 'Bright', 'Flawless', 'Starlit'], CLEAR_K = [0, 1, 1.25, 1.5, 1.8, 2.15], PURE = 1.25, LENS_MAX = 40;
export const POUR = 3, /** of each hue poured, to raise clarity from 1, 2, 3, 4 */ RAISE = [0, 4, 9, 18, 34], RECAST = 3;
export const glass = (s: Save): GlassState => s.x.glass ||= { lens: [], on: {}, kilns: 0 }; export const glassN = (s: Save, h: Hue): number => s.cur['gl_' + h] || 0;
export const mounts = (s: Save, n: Record<string, number> = {}) => LENS_MOUNTS.filter(l => s.level >= l).length + (n.u_mount || 0);
export const isPure = (l: { p: Hue[] }) => l.p[0] === l.p[1] && l.p[1] === l.p[2];
export const lensName = (l: Lens) => `${CLARITY[l.c]} ${FLAW[l.p[2]].name} ${SPARK[l.p[0]].name} ${SHAPE[l.p[1]].name}`;
/** in slots right now, or tied into one that is */
const used = (s: Save, id: string) => s.slots.some(q => q.skill === id || q.splice === id);
/** Lenses that work: on a skill in use, and no more than there are mounts for. Slot order decides */
export function mounted(s: Save, n: Record<string, number> = {}): [string, Lens][] { const g = s.x.glass as GlassState | undefined; if (!g || !g.lens.length) return []; const m = mounts(s, n), o: [string, Lens][] = [], order = s.slots.flatMap(q => [q.skill, q.splice]).filter(Boolean) as string[]; for (const id of order) { if (o.length >= m) break; const l = g.on[id] && g.lens.find(q => q.id === g.on[id]); if (l && !o.some(q => q[0] === id)) o.push([id, l]); } return o; }
/** strength of a Lens: how clear, how flawed, whether it is of one hue, and what the hero wears */
/** a Lens grows with whoever looks through it: skills at high levels go off so often that a fixed share would fade */
export const grown = (s: Save) => .75 * (1 + s.level / 22);
export function lensPow(s: Save, l: Lens, n: Record<string, number> = {}): number { let k = CLEAR_K[l.c] * grown(s) * SPARK[l.p[0]].k * FLAW[l.p[2]].k; if (isPure(l)) k *= PURE * (1 + (n.u_pure || 0) / 100); if (n.u_hues) { const h = new Set(mounted(s, n).flatMap(q => q[1].p)); k *= 1 + n.u_hues / 100 * h.size; } return k; }
export const lensMods = (s: Save, l: Lens, n: Record<string, number> = {}): Mod[] => { const h = SHAPE[l.p[1]]; return M(`flat x_${SPARK[l.p[0]].t}_${h.e} ${Math.round(h.v * lensPow(s, l, n))}` + (n.u_flawless ? '' : '; ' + FLAW[l.p[2]].mods)); };
/** what a Lens adds to this skill, if one is mounted on it */
export function glassMods(s: Save, id: string, n: Record<string, number>): Mod[] { if (!s.x.glass?.on?.[id]) return []; const q = mounted(s, n).find(x => x[0] === id); return q ? lensMods(s, q[1], n) : []; }
type Out = { ok: boolean; msg: string; lens?: Lens }; const no = (msg: string): Out => ({ ok: false, msg });
export const pourCost = (p: Hue[], each = POUR) => { const c: Partial<Record<Hue, number>> = {}; for (const h of p) c[h] = (c[h] || 0) + each; return c; };
export const canPay = (s: Save, c: Partial<Record<Hue, number>>) => (Object.keys(c) as Hue[]).every(h => glassN(s, h) >= c[h]!);
const pay = (s: Save, c: Partial<Record<Hue, number>>) => { for (const h of Object.keys(c) as Hue[]) s.cur['gl_' + h] -= c[h]!; };
export function blow(s: Save, p: [Hue, Hue, Hue]): Out { if (s.level < LENS_LVL) return no(`Lenses open at level ${LENS_LVL}.`); const c = pourCost(p), g = glass(s); if (!canPay(s, c)) return no('Not enough glass of those hues.'); if (g.lens.length >= LENS_MAX) return no('The rack is full. Melt a Lens down first.'); pay(s, c); const l: Lens = { id: uid(), p: [...p], c: 1 }; g.lens.push(l); return { ok: true, msg: `${lensName(l)} cools on the rack.`, lens: l }; }
export const raiseCost = (l: Lens) => pourCost(l.p, RAISE[l.c]);
export function raise(s: Save, l: Lens): Out { if (l.c >= 5) return no('It cannot be any clearer.'); const c = raiseCost(l); if (!canPay(s, c)) return no('Not enough glass of those hues.'); pay(s, c); l.c++; return { ok: true, msg: `Now ${CLARITY[l.c]}.` }; }
/** half of everything that went into it comes back */
export function melt(s: Save, l: Lens): Out { const g = glass(s); let n = POUR; for (let i = 1; i < l.c; i++) n += RAISE[i]; const back = Math.floor(n / 2); for (const h of l.p) s.cur['gl_' + h] = glassN(s, h) + back; g.lens = g.lens.filter(q => q !== l); for (const k in g.on) if (g.on[k] === l.id) delete g.on[k]; return { ok: true, msg: 'Half of its glass is saved.' }; }
export function recast(s: Save, a: Hue, b: Hue): Out { if (a === b) return no('That is the same glass.'); if (glassN(s, a) < RECAST) return no(`Takes ${RECAST} ${GLASS[a].name}.`); s.cur['gl_' + a] -= RECAST; s.cur['gl_' + b] = glassN(s, b) + 1; return { ok: true, msg: `One ${GLASS[b].name}.` }; }
/** puts a Lens on a skill, or takes it off with null. A Lens sits in one place */
export function mount(s: Save, id: string, l: Lens | null) { const g = glass(s); if (l) for (const k in g.on) if (g.on[k] === l.id) delete g.on[k]; if (l) g.on[id] = l.id; else delete g.on[id]; void used; }
export const anyHue = () => R.pick(HUE);
