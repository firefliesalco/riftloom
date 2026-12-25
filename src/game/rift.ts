import { nextStop } from './trip.ts'; import { perilCap } from '../data/treasure.ts'; import { MAXT, makeRift, RMODS, rollRift, addRiftMod } from '../data/atlas.ts'; import { R } from '../core/rng.ts'; import type { RiftMap, Save } from './state.ts'; import { ZONES } from '../data/world.ts';
/** how the hero picks the next Rift without being told */
export interface RiftPlan { order: 'high' | 'low' | 'random' | 'fore'; cap: number; step: boolean; avoid: string[]; raise: number; stop: boolean; /** Peril to take on: a level, or whatever goes well */ peril?: number | 'auto'; /** floors to go down after a Boss: a number, or as many as go well */ deep?: number | 'auto' }
export const plan = (s: Save): RiftPlan => s.x.plan ??= { order: 'high', cap: 0, step: true, avoid: [], raise: 1, stop: false, peril: 'auto', deep: 0 };
/** the Peril the next Rift will have. By itself it climbs after quick, clean wins and falls after losses */
export const perilOf = (s: Save): number => { const p = plan(s).peril ?? 'auto', cap = perilCap(s.riftBest); return Math.max(0, Math.min(cap, p === 'auto' ? s.x.peril || 0 : p)); };
/** how many floors the hero means to go down */ export const depthGoal = (s: Save): number => { const d = plan(s).deep ?? 0; return s.riftBest < DEEP_TIER ? 0 : d === 'auto' ? Math.max(1, Math.min(DEEP_MAX, s.x.deepAim || 1)) : d; };
export const DEEP_TIER = 5, DEEP_MAX = 8; /** each floor down */ export const floorHp = (f: number) => Math.pow(1.18, f), floorDmg = (f: number) => Math.pow(1.06, f);
/** what waits on a floor, in hunting worth. It grows faster than the danger does */ export const hoardOf = (floor: number, tier: number) => Math.round(12 * Math.pow(1.45, floor - 1) * (1 + tier * .02));
/** deaths a Rift forgives */ export const lives = (s: Save, m: RiftMap | null) => { const p = m?.peril || 0; return p >= 10 ? 1 : Math.max(1, s.rules.maxDeaths - (p >= 7 ? 1 : 0)); };
export const allowed = (s: Save, m: RiftMap) => { const p = plan(s); return (!p.cap || m.tier <= p.cap) && !m.mods.some(x => p.avoid.includes(x.id)); };
/** the highest tier the hero is trying right now. It falls in growing steps with each loss in a row and climbs one with each win, so a bad build change can never trap anyone */
export const comfort = (s: Save) => plan(s).step ? Math.max(1, Math.min(s.riftBest + 1, s.x.aim ?? s.riftBest + 1, fair(s), wall(s) ? wall(s)! - 1 : 1e9)) : s.riftBest + 1;
/** the tier that last beat this hero, while there is no reason to think it would go better now. Forgotten once the build is a tenth stronger, or after eight wins */
export const wall = (s: Save): number | null => { const w = s.x.wall as { t: number; p: number; n: number } | undefined; return w && w.t > 1 && w.n < 8 && !((s.x.pow || 0) > w.p * 1.1) ? w.t : null; };
/** a hero who has just been taken apart should not lose for half an hour to learn it. Compares the build with the one that last won: each tier asks for about 1.38 times the damage. Only counts once the build is well below what it was */
export const fair = (s: Save): number => { const w = s.x.won as { t: number; p: number } | undefined, p = s.x.pow as number | undefined; if (!w || !p || p > w.p * .55) return 1e9; return Math.max(1, Math.floor(w.t + 1 + Math.log(p / w.p) / Math.log(1.38))); };
/** the strength a build is judged by: damage first, then how much it can take */
export const strength = (h: { dps: number; ehp: number }) => h.dps * Math.pow(Math.max(1, h.ehp), .7);
/** settles a finished Rift. Returns a message when the hero has to leave the Rifts for a while */
export function riftOver(s: Save, tier: number, win: boolean, /** how much of the Boss was left, 0 to 1. Losing nowhere near a win counts as two losses */ left = 0, /** minutes a win took. A Rift that drags is no fun and pays badly, so slow wins hold or lower the tier */ mins = 0, /** deaths on the way */ deaths = 0, peril = 0): string | null {
  /* Peril is the first thing to give: a Rift lost at Peril says little about the Tier */ if (plan(s).peril === 'auto' || plan(s).peril === undefined) { const cap = perilCap(Math.max(s.riftBest, tier)), was = s.x.peril || 0; if (win) s.x.peril = Math.min(cap, Math.max(0, mins > 3 ? was - 1 : mins < 1.6 && !deaths && peril >= was ? was + 1 : was)); else { s.x.peril = Math.max(0, was - 2); if (peril > 0 && plan(s).step) return `Peril falls to ${s.x.peril}.`; } }
  if (win) { const now = comfort(s); if (s.x.pow) s.x.won = { t: tier, p: s.x.pow }; s.x.failStreak = 0; if (s.x.wall) s.x.wall.n++; s.x.aim = Math.min(s.riftBest + 1, mins > 4.5 ? Math.max(1, tier - 1) : mins > 3 ? tier : Math.max(now, tier + (tier < s.riftBest - 4 ? 2 : 1))); return null; } const n = s.x.failStreak = (s.x.failStreak || 0) + (left > .6 && tier > 1 ? 2 : 1); s.x.wall = { t: Math.min(tier, wall(s) ?? 1e9), p: s.x.pow || 0, n: 0 }; if (!plan(s).step) return null; s.x.aim = Math.max(1, Math.min(comfort(s), tier) - [1, 2, 4, 7, 11][Math.min(4, n - 1)]);
  if (tier > 1 || n < 3) return null; s.mode = 'zone'; let z = 0; ZONES.forEach((q, i) => { if (q.lvl <= s.level - 5 && i < s.maxZone) z = i; }); s.zone = z; s.x.rest = { lvl: s.level + 1, t: s.time + 600 }; s.x.failStreak = 0; return `Even Tier 1 is too much right now. Training in ${ZONES[z].name} for ten minutes, or until level ${s.level + 1}.`;
}
/** back into the Rifts once rested */
export const rested = (s: Save) => !!s.x.rest && (s.level >= s.x.rest.lvl || s.time >= s.x.rest.t);
export function nextRift(s: Save): RiftMap {
  const stop = nextStop(s); if (stop) return stop;
  const p = plan(s); let pool = s.maps.filter(m => allowed(s, m)); const top = comfort(s); const ok = pool.filter(m => m.tier <= top); if (ok.length) pool = ok; else pool = [];
  let m: RiftMap; if (pool.length) { pool.sort((a, b) => p.order === 'fore' && !a.fore !== !b.fore ? (a.fore ? -1 : 1) : p.order === 'low' ? a.tier - b.tier : b.tier - a.tier); m = p.order === 'random' ? R.pick(pool) : pool[0]; s.maps = s.maps.filter(x => x !== m); } else m = makeRift(Math.max(1, Math.min(top, p.cap || 99) - (s.riftBest > 3 ? 1 : 0)), R, 0);
  while ((s.x.failStreak || 0) < 2 && m.rar < p.raise && canRaise(s, m)) { if (!raise(s, m)) break; if (p.avoid.length) for (let i = 0; i < 12 && m.mods.some(x => p.avoid.includes(x.id)); i++) rollRift(m); } m.peril = perilOf(s); return m;
}
export const raiseCost = (m: RiftMap) => m.rar === 0 ? { k: 'kindle', n: 1 } : m.rar === 1 ? { k: 'crown', n: 1 } : { k: 'ichor', n: 1 }; export const canRaise = (s: Save, m: RiftMap) => m.rar < 3 && (s.cur[raiseCost(m).k] || 0) >= raiseCost(m).n;
/** more modifiers, more danger, more loot */
export function raise(s: Save, m: RiftMap): boolean { if (!canRaise(s, m)) return false; const c = raiseCost(m); s.cur[c.k] -= c.n; m.rar++; const n = [0, 2, 4, 6][m.rar]; while (m.mods.length < n && addRiftMod(m)) { /* fill */ } return true; }
export function reroll(s: Save, m: RiftMap): boolean { if (m.rar < 1 || !s.cur.flux) return false; s.cur.flux--; rollRift(m); return true; }
/** ORIGINAL: braid three Rifts of one tier into one of the next, keeping the modifiers you want most */
export function braid(s: Save, tier: number): RiftMap | null { const a = s.maps.filter(m => m.tier === tier); if (a.length < 3 || tier >= MAXT) return null; a.sort((p, q) => q.mods.length - p.mods.length); const use = a.slice(0, 3); s.maps = s.maps.filter(m => !use.includes(m)); const o = makeRift(tier + 1, R, 0); const seen = new Set<string>(); for (const m of use) for (const x of m.mods) if (!seen.has(x.id) && o.mods.length < 6 && !plan(s).avoid.includes(x.id)) { seen.add(x.id); o.mods.push(x); } o.rar = o.mods.length > 4 ? 3 : o.mods.length > 2 ? 2 : o.mods.length ? 1 : 0; s.maps.push(o); return o; }
void RMODS;
