/** Unrest: lands already conquered stir again, at the hero's own level, each with a twist that changes the fight and a cache of a known kind at the end. The campaign's answer to "what do I do until I am strong enough", and a way to go looking for something in particular */
import { R, uid } from '../core/rng.ts'; import type { Save } from './state.ts'; import type { World } from '../sim/world.ts'; import { ZONES, monXp } from '../data/world.ts';
export const UNREST_LVL = 10; export const GRAND_EVERY = 5;
export type PayKind = 'gear' | 'thread' | 'mote' | 'rune' | 'xp';
export const PAYS: Record<PayKind, { name: string; col: string; text: string; lvl: number }> = { gear: { name: 'Gear', col: '#ffd84a', text: 'Rare items, often with an Echo', lvl: 1 }, thread: { name: 'Threads', col: '#6affe0', text: 'Threads for your skills', lvl: 1 }, mote: { name: 'Motes', col: '#8ab4ff', text: 'Crafting Motes', lvl: 1 }, rune: { name: 'Runes', col: '#ff8a5a', text: 'Runes', lvl: 15 }, xp: { name: 'Experience', col: '#c8a0ff', text: 'A flood of Experience', lvl: 1 } };
export interface Twist { id: string; name: string; text: string; icon: string; col: string; lvl: number; pays: PayKind[]; mod: Record<string, number> }
const T = (id: string, name: string, icon: string, col: string, lvl: number, pays: PayKind[], text: string, mod: Record<string, number>): Twist => ({ id, name, icon, col, lvl, pays, text, mod });
export const TWISTS: Record<string, Twist> = Object.fromEntries([
  T('swarm', 'Overrun', 'legion', '#ff9a5a', 10, ['xp', 'thread'], 'More than twice as many Enemies, each with 45% less Life. Areas, chains and explosions feast.', { packs: 120, hp: -45 }),
  T('hunt', 'The Hunt', 'skull', '#ffd84a', 10, ['gear', 'rune'], 'Most packs follow a Rare Enemy. Bring something that ends one tough foe.', { rares: 320, packs: -20 }),
  T('powder', 'Powder Keg', 'explode', '#ffb04a', 12, ['mote', 'rune'], 'Enemies burst when they die, and hurt each other as much as you.', { mboom: 30, keg: 1, packs: 35 }),
  T('ash', 'Falling Sky', 'meteor', '#ff7a4a', 14, ['mote', 'gear'], 'Stars fall around the hero without pause. Keep moving, or be hard to kill.', { hazard: 2.2, packs: 15 }),
  T('restless', 'Restless Dead', 'heart', '#9af0c8', 16, ['thread', 'xp'], 'Half of the slain rise once more as shades. Whatever your build does on a kill, it does again.', { restless: 50 }),
  T('night', 'The Long Night', 'moon', '#7a8aff', 18, ['thread', 'gear'], 'No light but what your skills give off. Enemies are a fifth faster and strike harder.', { night: 1, speed: 20, dmg: 15 }),
  T('thieves', 'Thieves\' Fair', 'star', '#ffe95c', 12, ['mote', 'rune'], 'Four Magpies are loose here. Catch what you can.', { magpies: 4 }),
  T('bells', 'Every Bell Tolls', 'cry', '#fff0a0', 20, ['xp', 'gear'], 'Three Bells stand here, and each calls wave after wave.', { bells: 3, packs: -35 }),
].map(t => [t.id, t]));
export interface Stir { id: string; zone: number; twist: string; pay: PayKind; grand?: boolean }
export interface Unrest { offers: Stir[]; on: Stir | null; want: PayKind | 'any'; done: number; /** levels it holds back after deaths; below zero after a run of wins */ ease: number; streak: number; home?: number; /** sent here from the Rifts, and going back */ rift?: boolean }
export const unrest = (s: Save): Unrest => s.x.unrest ||= { offers: [], on: null, want: 'any', done: 0, ease: 0, streak: 0 };
/** a little ahead of the hero, less after deaths. Never below the land itself */
export const stirLvl = (s: Save, o: Stir) => Math.min(100, Math.max(ZONES[o.zone].lvl, s.level - unrest(s).ease));
/** three offers that differ in twist and in pay. The land itself is any that was cleared, however long ago */
export function stirUp(s: Save): Stir[] {
  const u = unrest(s); const land = ZONES.filter(z => z.idx < s.maxZone && !z.boss && z.idx !== s.zone && z.lvl <= s.level + 1); if (!land.length) return u.offers = []; const tw = R.shuffle(Object.values(TWISTS).filter(t => t.lvl <= s.level)); const last = u.on?.twist; const grand = (u.done + (stirOf(s) ? 1 : 0)) % GRAND_EVERY === GRAND_EVERY - 1; const o: Stir[] = []; const used: string[] = [];
  const add = (want: PayKind | null) => { const t = tw.find(q => q.id !== last && !o.some(x => x.twist === q.id) && (!want || q.pays.includes(want))); if (!t) return; const ps = t.pays.filter(p => PAYS[p].lvl <= s.level); if (!ps.length) return; const pay = want && ps.includes(want) ? want : ps.find(p => !used.includes(p)) || ps[0]; used.push(pay); const free = land.filter(z => !o.some(x => x.zone === z.idx)); o.push({ id: uid(), zone: R.pick(free.length ? free : land).idx, twist: t.id, pay, grand }); };
  if (u.want !== 'any' && PAYS[u.want].lvl <= s.level) add(u.want); for (let i = 0; i < 8 && o.length < 3; i++) add(null); return u.offers = o;
}
/** the hero's own choice when nobody else makes one */
export function pickStir(s: Save): Stir | null { const u = unrest(s); if (!u.offers.length) stirUp(s); return u.offers.find(o => o.pay === u.want) || u.offers[0] || null; }
export function goStir(s: Save, o: Stir) { const u = unrest(s); if (s.mode === 'rift') u.rift = true; if (s.mode !== 'zone' || !u.on) u.home = s.mode === 'zone' ? s.zone : undefined; u.on = o; u.offers = []; s.mode = 'zone'; s.zone = o.zone; }
export const stirOf = (s: Save): Stir | null => { const o = s.mode === 'zone' ? (s.x.unrest as Unrest | undefined)?.on : null; return o && o.zone === s.zone && TWISTS[o.twist] ? o : null; };
/** the land is quiet again: called once, the moment the last pack falls */
export function quell(w: World, cache: (kind: string) => void, xp: (v: number) => void) {
  const s = w.s, o = stirOf(s); if (!o) return; const u = unrest(s), t = TWISTS[o.twist]; u.done++; u.streak++; if (u.streak >= 2) u.ease = Math.max(-1, u.ease - 1); const n = o.grand ? 3 : 1; w.emit({ t: 'quelled', x: w.h.x, y: w.h.y, name: `${t.name} quelled`, c: PAYS[o.pay].col, grand: o.grand ? 1 : 0 }); w.say(`${ZONES[o.zone].name} is quiet again. It paid in ${PAYS[o.pay].name}.`, PAYS[o.pay].col);
  if (o.pay === 'xp') xp(monXp(w.lvl) * 30 * n * w.hero.xp); else for (let i = 0; i < n; i++) cache(o.pay); if (o.grand) cache('echo');
}
/** died too often: ease off and leave it */
export function flee(s: Save) { const u = unrest(s); u.on = null; u.streak = 0; u.ease = Math.min(8, u.ease + 2); }
