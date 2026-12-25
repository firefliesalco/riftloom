/** Cold Forges. Ore runs in the veins of some Enemies, and what they die of decides which metal it is. The last blow is struck against what you have poured */
import { R, dist } from '../core/rng.ts'; import type { El } from '../core/stats.ts'; import type { World } from './world.ts'; import type { Mon } from './types.ts'; import { MET, METALS, SMITH_COL, smith } from '../data/smith.ts'; import { smithLoot } from './loot.ts';
export interface Forge { x: number; y: number; pack: number; /** -1 cold, 0 what was poured walks, 9 over */ st: number; t: number; ore: Record<El, number>; got: number; all: number; set?: boolean; id?: number }
const PACK = 7480, VEINS = 14; const none = () => ({ phys: 0, fire: 0, cold: 0, light: 0, void: 0 } as Record<El, number>);
export function placeForge(w: World, x: number, y: number, i = 0): Forge { for (let j = 0; j < 3; j++) { const a = j * 2.1 + .5, q = w.map.near(x + Math.cos(a) * 2.6, y + Math.sin(a) * 2.6), m = w.mk('slagman', q.x, q.y, 0, PACK + i); m.mods = []; } return { x, y, pack: PACK + i, st: -1, t: 0, ore: none(), got: 0, all: 0 }; }
/** ore shows in the skin of a few Enemies out of many packs */
function veins(w: World, f: Forge) { f.set = true; const by = new Map<number, Mon[]>(); for (const m of w.mons) if (!m.dead && !m.boss && !m.ore && m.pack < 7000 && !m.rival) by.set(m.pack, [...(by.get(m.pack) || []), m]); const P = R.shuffle([...by.values()]).slice(0, Math.ceil(VEINS / 2)); for (const L of P) for (const m of L.sort((a, b) => b.rar - a.rar).slice(0, 2)) { m.ore = m.rar === 2 ? 3 : 1; f.all += m.ore; } if (!f.all) f.all = 1; }
/** the element an Enemy died of */
export const diedOf = (m: Mon, el?: string): El => MET.includes(el as El) ? el as El : m.frz > 0 || m.chillT > 0 ? 'cold' : m.ign.t > 0 ? 'fire' : m.pois.length || m.rots.length ? 'void' : 'phys';
export function forgeKill(w: World, m: Mon, el?: string) {
  if (w.guest) return; const f = w.forges.find(q => q.st < 0); if (m.ore && f) { const e = diedOf(m, el); f.ore[e] += m.ore; f.got += m.ore; w.emit({ t: 'orebit', x: m.x, y: m.y, x1: f.x, y1: f.y, c: METALS[e].col }); m.ore = 0; }
  const g = w.forges.find(q => q.st === 0 && q.id === m.id); if (g) { ends(w, g, 1); return; }
  if (m.boss) for (const q of w.forges) if (q.st < 9 && q.got) { w.say('The forge goes cold. Half of the metal runs away into the ground.', '#a09078'); ends(w, q, .5); }
}
function pour(w: World, f: Forge) {
  const o = MET.filter(e => f.ore[e] > 0).sort((a, b) => f.ore[b] - f.ore[a]), away = dist(f.x, f.y, w.h.x, w.h.y) > 9; f.st = 0; f.t = 0; const p = w.map.near(f.x + 1.6, f.y + 1.6), m = w.mk('casting', p.x, p.y, 2, f.pack); m.mods = o.slice(0, 2).map(e => e === 'phys' ? 'armoured' : e); m.el = o[0]; m.max *= .7 + f.got / 14; m.hp = m.max; m.shield = m.shieldMax = 0; m.name = `Casting of ${METALS[o[0]].name}${o[1] ? ` and ${METALS[o[1]].name}` : ''}`; m.col = METALS[o[0]].col; m.awake = true; m.spawnT = 1; f.id = m.id; w.emit({ t: 'pourout', x: f.x, y: f.y, c: METALS[o[0]].col, n: Math.min(30, f.got) }); w.say(away ? 'The forge pours by itself. Something is coming to find you.' : 'You pour. It gets up.', SMITH_COL);
}
export function smithTick(w: World, dt: number) {
  if (w.guest) return; if (w.net && w.forges.length && w.time > (w.L.forgeNet || 0)) { w.L.forgeNet = w.time + .4; w.net.forges(); }
  for (const f of w.forges) { if (!f.set) { if (w.time > .1) veins(w, f); continue; } f.t += dt; if (f.st >= 0) { if (f.st === 0 && f.t > 1.5 && !w.mons.some(m => m.id === f.id && !m.dead)) ends(w, f, 1); continue; } const guard = w.packsAlive.get(f.pack) || 0; if (guard || !f.got || w.h.dead) continue; if (dist(f.x, f.y, w.h.x, w.h.y) < 8 || f.got >= f.all * .8) pour(w, f); }
}
function ends(w: World, f: Forge, k: number) { f.st = 9; const ore = MET.map(e => Math.round(f.ore[e] * k)); if (!ore.some(n => n)) return; w.emit({ t: 'castdone', x: f.x, y: f.y, n: Math.min(30, f.got) }); payForge(w, ore); if (k === 1) { smithLoot(w, f.x, f.y, f.got); w.feat('smith', 'founder', Math.min(1, f.got / 16)); } w.net?.gift(`smith:${ore.join('-')}:${k === 1 ? f.got : 0}`, f.x, f.y, 1); }
export function payForge(w: World, ore: number[]) { const s = smith(w.s), k = w.s.mode === 'rift' ? 1.4 : 1; const L: [string, number][] = []; ore.forEach((n, i) => { if (n > 0) { const q = Math.max(1, Math.round(n * k)); s.m[MET[i]] += q; L.push([MET[i], q]); } }); if (L.length) w.emit({ t: 'metal', l: L }); }
/** what only The First Casting carries */
export function markLoot(w: World) { const k = smith(w.s) as any; if (k.first && !R.chance(.4)) return; k.first = 1; k.marks++; w.emit({ t: 'gotmark', n: k.marks }); }
