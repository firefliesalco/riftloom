import { R, uid } from '../core/rng.ts'; import type { Save } from './state.ts'; import type { World } from '../sim/world.ts'; import type { Mon } from '../sim/types.ts'; import type { SR } from './build.ts'; import { SUPPORT_LIST, SUPPORTS } from '../data/supports.ts'; import { SKILLS } from '../data/skills.ts'; import { ECHOES, UNIQUES } from '../data/uniques.ts'; import { BASE_LIST } from '../data/items.ts'; import { wakeKill } from './waking.ts'; import { makeItem } from './item.ts'; import { PATCHES, TAP_LVL } from '../data/tapestry.ts'; import { gainPatch, rollPatch } from './tapestry.ts'; import { gainSup } from '../sim/loot.ts'; import { PINS } from '../data/pinnacle.ts';
/** ORIGINAL: Commissions. Three tasks at a time, each a feat only some builds can do, each paying one named build piece. The way to chase a piece on purpose instead of by luck */
export const COM_LVL = 13;
type Test = (m: Mon, sr: SR | null, w: World) => boolean;
export interface Feat { id: string; name: string; text: string; icon: string; col: string; n: number; lvl: number; ok: Test; /** does this hero already do it? */ suits: (w: World) => boolean }
const any = (w: World, f: (x: SR) => unknown) => w.hero.skills.some(x => !!x && !x.bad && !!f(x)); const el = (e: string) => (w: World) => any(w, x => (x.hit as any)[e] > x.total * .35 || x.def.el === e && x.dot > 0);
const L: Feat[] = []; const F = (id: string, name: string, text: string, icon: string, col: string, n: number, lvl: number, ok: Test, suits: (w: World) => boolean) => { L.push({ id, name, text, icon, col, n, lvl, ok, suits }); };
F('burn', 'The Ash Ledger', 'Slay # Enemies while they burn', 'fire', '#ff7a2a', 220, 1, m => m.ign.t > 0, el('fire'));
F('frost', 'A Garden of Statues', 'Slay # Chilled or Frozen Enemies', 'freeze', '#5fd4ff', 240, 1, m => m.frz > 0 || m.chillT > 0, el('cold'));
F('shock', 'Let It Ring', 'Slay # Shocked Enemies', 'light', '#ffe95c', 200, 1, m => m.shockT > 0, el('light'));
F('venom', 'Slow Work', 'Slay # Enemies carrying 3 or more Poisons', 'venom', '#8dff4a', 110, 16, m => m.pois.length >= 3, w => any(w, x => x.ail.poison > 25));
F('bleed', 'Red Thread', 'Slay # Bleeding Enemies', 'bleed', '#e0405a', 150, 13, m => m.bleeds.length > 0, w => any(w, x => x.ail.bleed > 20));
F('blast', 'One After Another', 'Slay # Enemies with explosions from the fallen', 'explode', '#ffb04a', 60, 14, (_m, sr) => sr?.id === 'explosion' || sr?.id === 'shatter', w => any(w, x => x.n.explode || x.n.shatter) || !!w.hero.n.igniteblast || !!w.hero.n.bleedburst);
F('hands', 'By Other Hands', 'Have your Minions slay # Enemies', 'legion', '#b8a0ff', 160, 13, (_m, sr) => !!sr?.tags.has('minion'), w => any(w, x => x.def.act === 'minion'));
F('crowd', 'Single Stroke', 'Slay 6 Enemies within a quarter second, # times', 'aoe', '#ffd76a', 22, 13, (_m, _s, w) => { const c = w.burst; if (w.time - c.t > .25) { c.t = w.time; c.n = 0; c.hit = false; } c.n++; if (c.n >= 6 && !c.hit) { c.hit = true; return true; } return false; }, w => any(w, x => x.tags.has('area') && x.aoe > 1.3));
F('far', 'Unseen', 'Slay # Enemies from more than 8 metres away', 'far', '#6affe0', 130, 13, (m, _s, w) => Math.hypot(m.x - w.h.x, m.y - w.h.y) > 8, w => any(w, x => x.tags.has('projectile')));
F('near', 'Breath on Your Face', 'Slay # Enemies within 2.5 metres', 'hurt', '#ff9a7a', 170, 13, (m, _s, w) => Math.hypot(m.x - w.h.x, m.y - w.h.y) < 2.5 + m.r, w => any(w, x => x.tags.has('melee')));
F('proc', 'Unintended', 'Slay # Enemies with triggered effects', 'trigger', '#c8a0ff', 70, 18, (_m, sr) => !!sr?.tags.has('proc'), w => any(w, x => x.n.zap || x.n.burst || x.n.stormcall));
F('hex', 'Ill Wishes', 'Slay # Hexed Enemies', 'hexhit', '#b45cff', 160, 16, m => Object.keys(m.hexes).length > 0, w => any(w, x => x.def.act === 'hex'));
F('whole', 'Not a Scratch', 'Slay # Enemies while at full Life', 'heart', '#7affa0', 260, 13, (_m, _s, w) => w.h.hp >= w.hero.life * .98, w => w.hero.ward > w.hero.life * .4 || any(w, x => x.def.act === 'minion'));
F('rare', 'Names on a List', 'Slay # Rare Enemies', 'skull', '#ffd84a', 9, 13, m => m.rar === 2, () => true);
F('boss', 'Head of the Table', 'Slay # Bosses', 'star', '#ff9a4a', 2, 20, m => !!m.boss, () => false);
F('rage', 'Do Not Stop', 'Slay # Enemies during a Rampage of 40 or more', 'fury', '#ff6a4a', 200, 16, (_m, _s, w) => w.h.rampage >= 40, w => w.rate.dps > 0);
export const FEATS: Record<string, Feat> = Object.fromEntries(L.map(f => [f.id, f]));
export type Pay = { k: 'echo' | 'uniq' | 'sup' | 'skill' | 'patch' | 'omen'; id: string; n?: number };
export interface Com { id: string; feat: string; need: number; got: number; pay: Pay }
export interface ComState { offers: Com[]; on: Com | null; auto: boolean; done: number; /** how often each feat really happened lately, and over how many seconds */ seen: Record<string, number>; t: number }
export const coms = (s: Save): ComState => s.x.com ||= { offers: [], on: null, auto: false, done: 0, seen: {}, t: 0 };
/** measured feats per minute. Null until there is enough to judge by */
export const pace = (s: Save, id: string): number | null => { const c = coms(s); return c.t < 90 ? null : (c.seen[id] || 0) / c.t * 60; };
/** a feat suits the build when it happens often enough in real fights; before that is known, the build's own stats decide */
export const suits = (w: World, f: Feat): boolean => { const p = pace(w.s, f.id); return p === null ? f.suits(w) : p * 12 >= base(f, w.s); };
const base = (f: Feat, s: Save) => f.n * (f.id === 'boss' ? 1 : f.id === 'rare' ? 1 + s.level / 60 : 1 + s.level / 55);
/** about five minutes of what the build really does, or a fixed smaller count for what it does not do yet */
const need = (f: Feat, s: Save, mul: number, fit: boolean) => { const p = pace(s, f.id), b = base(f, s); const v = (fit && p ? Math.max(b * .12, Math.min(b * 5, p * 4.8)) : b * .5) * mul; return v < 15 ? Math.max(f.id === 'boss' ? 2 : 1, Math.round(v)) : Math.round(v / 10) * 10; };
const touches = (s: Save, tags: string[]) => s.slots.some(q => q.skill && tags.some(t => (SKILLS[q.skill!].tags as string[]).includes(t)));
function pay(s: Save, used: string[]): [Pay, number] {
  const o: [number, () => [Pay, number] | null][] = [];
  o.push([34, () => { const l = Object.values(ECHOES).filter(e => e.lvl <= s.level + 3 && !used.includes(e.id) && !Object.values(s.eq).some(q => q?.echo?.id === e.id)); const fit = l.filter(e => touches(s, e.tags || [])); const e = R.pick(fit.length && R.chance(.6) ? fit : l); return e ? [{ k: 'echo', id: e.id }, 1] : null; }]);
  o.push([26, () => { const l = SUPPORT_LIST.filter(k => k.lvl <= s.level + 4 && !used.includes(k.id) && (s.sup[k.id]?.rank || 0) < 8); const nu = l.filter(k => !s.sup[k.id]); const k = R.pick(nu.length && R.chance(.6) ? nu : l); return k ? [{ k: 'sup', id: k.id, n: s.sup[k.id] ? 4 : 2 }, .7] : null; }]);
  o.push([12, () => { const l = Object.values(SKILLS).filter(k => k.lvl <= s.level + 2 && !s.skills[k.id] && !used.includes(k.id)); const k = l.length ? R.pick(l) : null; return k ? [{ k: 'skill', id: k.id }, .6] : null; }]);
  if (s.level >= 18) o.push([20, () => { const l = Object.values(UNIQUES).filter(u => !u.boss && u.lvl <= s.level + 2 && !used.includes(u.id)); const no = l.filter(u => !s.uniqSeen[u.id]); const u = R.pick(no.length && R.chance(.7) ? no : l); return u ? [{ k: 'uniq', id: u.id }, 1.9] : null; }]);
  if (s.level >= TAP_LVL) o.push([14, () => [{ k: 'patch', id: R.pick(Object.keys(PATCHES)), n: 3 }, 1.2]]);
  if (s.riftBest >= 4) o.push([12, () => [{ k: 'omen', id: R.pick(Object.keys(PINS)), n: 2 }, 1.4]]);
  for (let i = 0; i < 12; i++) { const r = R.weighted(o, x => x[0])[1](); if (r) return r; } return [{ k: 'sup', id: SUPPORT_LIST[0].id, n: 2 }, .6];
}
/** three offers: one the build can already do, two it may have to change for. Those that do not suit ask for fewer */
export function deal(w: World) {
  const s = w.s, c = coms(s); const pool = L.filter(f => f.lvl <= s.level + 1 && /* somebody who roams the campaign may not meet a Boss for hours */ (f.id !== 'boss' || s.riftBest > 0 || (pace(s, 'boss') || 0) * 12 >= base(f, s))); const fit = pool.filter(f => suits(w, f)); const pick: Feat[] = []; const take = (l: Feat[]) => { const q = l.filter(f => !pick.includes(f)); if (q.length) pick.push(R.pick(q)); }; take(fit); take(pool.filter(f => !fit.includes(f))); while (pick.length < 3) take(pool);
  const used: string[] = []; c.offers = pick.map(f => { const [p, m] = pay(s, used); used.push(p.id); return { id: uid(), feat: f.id, need: need(f, s, m, fit.includes(f)), got: 0, pay: p }; });
}
export const dealCost = (s: Save) => s.level * 12;
export function tryCom(m: Mon, sr: SR | null, w: World) {
  const s = w.s; if (s.level < COM_LVL - 4 || m.minion || m.noloot) return; const c = coms(s); c.seen ||= {}; c.t ||= 0; const did: Record<string, boolean> = {}; for (const f of L) if (did[f.id] = f.ok(m, sr, w)) c.seen[f.id] = (c.seen[f.id] || 0) + 1; { const k = Math.min(20, Math.max(0, w.time - w.featT)); w.featT = w.time; c.t += k; if (c.t > 900) { c.t *= .5; for (const q in c.seen) c.seen[q] *= .5; } } if (wakeKill(s, did)) { w.emit({ t: 'waking', x: w.h.x, y: w.h.y }); w.say('Your weapon stirs. It wants to change.', '#ffe0a0'); } if (s.level < COM_LVL) return; if (!c.on) { if (!c.offers.length) deal(w); if (c.auto && c.t >= 90) { c.on = c.offers.find(o => FEATS[o.feat] && suits(w, FEATS[o.feat])) || null; if (c.on) c.offers = []; else deal(w); } if (!c.on) return; }
  const f = FEATS[c.on.feat]; if (!f) { c.on = null; return; } if (!did[f.id]) return; c.on.got++; w.emit({ t: 'feat', x: m.x, y: m.y, c: f.col }); if (c.on.got < c.on.need) return;
  const o = c.on; c.on = null; c.done++; w.emit({ t: 'comdone', x: w.h.x, y: w.h.y, name: f.name, pay: payName(o.pay), c: f.col }); w.say(`Commission complete: ${f.name}. Paid with ${payName(o.pay)}.`, '#ffd98a'); settle(w, o.pay); deal(w);
}
export function payName(p: Pay): string { switch (p.k) { case 'echo': return `the Echo “${ECHOES[p.id]?.name}”`; case 'uniq': return UNIQUES[p.id]?.name || 'a Unique'; case 'sup': return `${p.n} × ${SUPPORTS[p.id]?.name}`; case 'skill': return `the skill ${SKILLS[p.id]?.name}`; case 'patch': return `an Exquisite ${PATCHES[p.id]?.name} patch`; case 'omen': return `${p.n} Omens of ${PINS[p.id]?.name}`; } }
/** paid straight into the bag and held there, so neither a filter nor a full bag can lose it */
function settle(w: World, p: Pay) {
  const s = w.s; const keep = (i: any) => { i.held = 'Paid for a Commission'; i.isNew = true; s.inv.push(i); w.emit({ t: 'got', item: i }); };
  if (p.k === 'echo') { const e = ECHOES[p.id]; const bs = BASE_LIST.filter(b => e.slots.includes(b.slot) && b.lvl <= s.level && b.slot !== 'jewel'); const top = Math.max(...bs.map(b => b.lvl)); const i = makeItem(s.level, 2, R, { base: R.pick(bs.filter(b => b.lvl >= top - 16)), echo: p.id }); if (i.echo) i.echo.r = Math.max(i.echo.r, .5); keep(i); }
  else if (p.k === 'uniq') { s.uniqSeen[p.id] = (s.uniqSeen[p.id] || 0) + 1; keep(makeItem(Math.max(s.level, UNIQUES[p.id].lvl), 3, R, { uniq: p.id })); }
  else if (p.k === 'sup') gainSup(w, p.id, p.n || 1); else if (p.k === 'skill') { if (!s.skills[p.id]) { s.skills[p.id] = { lvl: Math.max(1, Math.min(12, Math.floor(s.level / 5))), xp: 0, spec: {} }; w.emit({ t: 'newskill', id: p.id }); } else gainSup(w, R.pick(SUPPORT_LIST).id, 4); }
  else if (p.k === 'patch') { const q = rollPatch(); q.k = p.id; q.rank = p.n || 2; gainPatch(s, q); } else s.cur['omen_' + p.id] = (s.cur['omen_' + p.id] || 0) + (p.n || 1); w.dirty = true;
}
