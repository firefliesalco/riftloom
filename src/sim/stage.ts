/** Stages: a travelling theatre that has set up in the middle of a battlefield. A play has three acts, and the audience decides what it was worth */
import { R, dist } from '../core/rng.ts'; import type { World } from './world.ts'; import type { Mon } from './types.ts'; import { CLASSES } from '../data/classes.ts'; import { masks, newMask, takeMask, type Mask } from '../data/masks.ts'; import { stageLoot } from './loot.ts'; import { monDmg } from '../data/world.ts'; import { atlasFx } from '../data/atlas.ts';
export type Scene = 'mob' | 'duel' | 'storm' | 'under' | 'lead';
export interface Stage { x: number; y: number; cls: string; acts: Scene[]; /** -1: the curtain is down, 3: over */ act: number; t: number; pack: number; /** 0 to 100 */ clap: number; on: boolean; fall: number; again: boolean }
export const STAGE_R = 7, ACT_T = [16, 16, 22]; const PACK = 7600; export const SCENE: Record<Scene, string> = { mob: 'The Mob', duel: 'The Duel', storm: 'The Storm', under: 'The Understudies', lead: 'The Lead' };
const TITLES: Record<string, string[]> = { arcanist: ['The Burning Library', 'A Star for Aldwin'], reaver: ['The Widow\'s Guests', 'Nobody Stays Buried'], ranger: ['Nine Arrows', 'The Long Meadow'], duelist: ['First to Three', 'The Red Rehearsal'], juggernaut: ['The Last Wall', 'Halvard and the Mountain'], templar: ['The Candle Saint', 'An Oath in Winter'] };
export const title = (s: Stage) => TITLES[s.cls]?.[(Math.abs(Math.round(s.x)) + Math.abs(Math.round(s.y))) % 2] || 'A Play';
/** what the audience thinks it was worth */ export const stars = (c: number) => c >= 85 ? 3 : c >= 60 ? 2 : c >= 30 ? 1 : 0;
export function placeStage(w: World, x: number, y: number, i = 0): Stage { const bill = masks(w.s).bill, cls = bill && R.chance(.6) ? bill : R.pick(Object.keys(CLASSES)), a = R.pick(['mob', 'storm', 'under'] as Scene[]); /* some of them are always early */ for (let j = 0; j < 4; j++) { const q = w.map.near(x + (j % 2 ? 1.3 : -1.3), y + (j < 2 ? 1.2 : -1.2)), m = w.mk('player', q.x, q.y, 0, PACK + i); m.mods = []; m.ang = j * 1.57; } const b = R.pick((['mob', 'duel', 'storm', 'under'] as Scene[]).filter(q => q !== a)); return { x, y, cls, acts: [a, b, 'lead'], act: -1, t: 0, pack: PACK + i, clap: 30, on: false, fall: 0, again: false }; }
const actor = (w: World, f: Stage, k: string, n: number, rar: 0 | 1 | 2, r0 = 4.5): Mon[] => Array.from({ length: n }, (_, i) => { const a = i / n * 6.283 + R.range(-.2, .2), p = w.map.near(f.x + Math.cos(a) * r0, f.y + Math.sin(a) * r0), m = w.mk(k, p.x, p.y, rar, f.pack); if (rar < 2) m.mods = []; m.awake = true; m.spawnT = .45; w.emit({ t: 'raise', x: m.x, y: m.y, el: 'void' }); return m; });
function begin(w: World, f: Stage) {
  f.act++; f.t = 0; f.fall = 1; f.again = false; if (f.act >= 3) return ends(w, f); const k = f.acts[f.act], C = CLASSES[f.cls]; w.emit({ t: 'curtain', x: f.x, y: f.y }); w.say(f.act ? `Act ${f.act + 1}: ${SCENE[k]}` : `"${title(f)}", a play in three acts. ${SCENE[k]}.`, '#ff9ab8');
  if (k === 'mob') actor(w, f, 'player', 13, 0); else if (k === 'under') actor(w, f, 'player', 6, 1); else if (k === 'storm') { actor(w, f, 'player', 4, 0); actor(w, f, 'chorister', 3, 0, 5.5); } else if (k === 'duel') { const L = actor(w, f, 'fencer', 2, 2, 3); L.forEach((m, i) => { m.name = i ? 'The Second' : 'The First'; m.mods = m.mods.slice(0, 1); m.hp = m.max = m.max * .7; }); }
  else { const far = ['arcanist', 'ranger', 'reaver'].includes(f.cls), m = actor(w, f, far ? 'diva' : 'tragedian', 1, 2, 2.4)[0]; m.name = `The Lead, as the ${C.name}`; m.col = '#ff9ab8'; m.lead = 1; m.hp = m.max = m.max * 1.5; actor(w, f, 'player', 4, 0); }
}
export function stageTick(w: World, dt: number) {
  if (w.guest) return; if (w.net && w.stages.length && w.time > (w.L.stageNet || 0)) { w.L.stageNet = w.time + .4; w.net.stages(); }
  for (const f of w.stages) {
    if (f.act >= 3) continue; const d = dist(f.x, f.y, w.h.x, w.h.y); if (f.act < 0) { if (!w.h.dead && (d < 5 || !w.packsAlive.has(f.pack) || w.mons.some(m => m.pack === f.pack && !m.dead && m.awake))) { for (const m of w.mons) if (m.pack === f.pack) m.awake = true; begin(w, f); } continue; } f.t += dt; const left = w.packsAlive.get(f.pack) || 0, k = f.acts[f.act];
    /* they came to see something happen */ if (!w.h.dead) f.clap = Math.max(0, f.clap - dt * (d > STAGE_R + 3 ? 6 : 3)); const max = w.hero.life, hp = w.h.hp; /* out of reach of everyone: they walk back to him */ if (w.L.stHp !== undefined && w.L.stHp - hp > max * .06) f.clap = Math.max(0, f.clap - 3); w.L.stHp = hp;
    if (k === 'storm' && left && (f.fall -= dt) <= 0) { f.fall = .85; const a = R.range(0, 6.28), q = R.range(0, 2.4); w.tele(w.h.x + Math.cos(a) * q, w.h.y + Math.sin(a) * q, 1.7, 1.15, 'light', monDmg(w.lvl) * w.rD * 1.2, null); }
    if (k === 'under' && !left && !f.again) { f.again = true; actor(w, f, 'player', 5, 1); w.say('The understudies come on.', '#ff9ab8'); continue; }
    if (f.clap <= 0) { w.say('The audience has gone home.', '#a08898'); clear(w, f); f.act = 3; continue; }
    if (!left) { if (f.t < 8) f.clap = Math.min(100, f.clap + 8); begin(w, f); } else if (f.t > ACT_T[f.act]) { f.clap = Math.max(1, f.clap - 14); clear(w, f); begin(w, f); }
  }
}
const clear = (w: World, f: Stage) => { for (const m of w.mons) if (m.pack === f.pack && !m.dead) { m.dead = true; w.emit({ t: 'puffaway', x: m.x, y: m.y }); } w.packsAlive.delete(f.pack); };
export function stageKill(w: World, m: Mon, sr: { id: string } | null) { const f = w.stages.find(q => q.pack === m.pack && q.act >= 0 && q.act < 3); if (!f || w.guest) return; const id = sr?.id || ''; /* nobody claps twice as loudly for the same trick */ const fresh = id && id !== w.L.stLast; w.L.stLast = id; f.clap = Math.min(100, f.clap + (m.rar === 2 ? 9 : m.rar === 1 ? 2 : 1.4) + (fresh ? 1.6 : 0)); if (m.lead) f.on = true; w.emit({ t: 'clap', x: m.x, y: m.y, n: f.clap }); }
function ends(w: World, f: Stage) {
  const k = stars(f.clap); w.emit({ t: 'curtaincall', x: f.x, y: f.y, n: k }); if (!k || !f.on) { w.say(k ? 'The Lead never fell. Nobody understood the ending.' : 'A few people clap. It might be the rain.', '#a08898'); return; }
  w.say(['', 'Polite applause.', 'They are on their feet.', 'They will not stop. Roses, everywhere.'][k], '#ffd0dc'); payStage(w, k, f.cls); stageLoot(w, f.x, f.y, k); w.net?.gift(`play:${f.cls}:${k}`, f.x, f.y, k); w.feat('stage', 'impresario', k === 3 ? 1 : .6);
}
/** Roses, and sometimes the Lead's own Mask */
export function payStage(w: World, k: number, cls: string) { const n = [0, 1, 2, 4][k] + (w.s.mode === 'rift' ? 1 : 0); masks(w.s).rose += n; w.emit({ t: 'roses', n }); if (R.chance([0, .2, .4, .65][k] * (1 + atlasFx(w.s, 'maskmore') / 100))) giveMask(w, newMask(w.s, cls)); }
export function giveMask(w: World, m: Mask) { const r = takeMask(w.s, m); w.emit({ t: 'mask', a: m.a, i: m.i, g: m.g || 0 }); w.say(r === 'kept' ? 'A Mask is left on the boards. It is yours.' : 'A Mask is left on the boards. You can carry no more, and trade it for Roses.', '#ff9ab8'); }
/** the Full House leaves a Golden Mask the first time, and now and then after that */
export function goldMask(w: World) { const k = masks(w.s); if (!k.gold || R.chance(.3)) { k.gold = 1; giveMask(w, newMask(w.s, k.bill, true)); } }
