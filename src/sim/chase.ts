/** Laws of the Mythics that only Convergences carry (data/uniques.ts, at the end), and the conditions their lines hang on. Ten Hundred Dead was the first of them */
import { COND, STAT } from '../core/stats.ts'; import { SKILLS } from '../data/skills.ts'; import { blast, every, law, mel } from './laws.ts'; import type { World } from './world.ts'; import type { Ally, Mon } from './types.ts';
/** one condition for each Aura: au_<its id>, filled in by computeHero */
export const AURAS = Object.keys(SKILLS).filter(k => SKILLS[k].act === 'aura'); for (const k of AURAS) COND['au_' + k] = `while ${SKILLS[k].name} is active`;
/** Both Sides of the Glass: what is increased here is increased there as well. From, to, and what kind of the second */
export const MIRRORS: Record<string, { from: string; to: string; t?: string[]; txt: string }> = {
  mir_edge: { from: 'crit', to: 'damage', txt: 'Increases to Critical Strike Chance also apply to Damage at #% value' },
  mir_iron: { from: 'armour', to: 'damage', t: ['attack'], txt: 'Increases to Armour also apply to Attack Damage at #% value' },
  mir_smoke: { from: 'evasion', to: 'crit', txt: 'Increases to Evasion also apply to Critical Strike Chance at #% value' },
  mir_veil: { from: 'ward', to: 'damage', t: ['spell'], txt: 'Increases to maximum Ward also apply to Spell Damage at #% value' },
  mir_stride: { from: 'movespeed', to: 'speed', txt: 'Increases to Movement Speed also apply to Attack and Cast Speed at #% value' },
  mir_linger: { from: 'duration', to: 'damage', t: ['dot'], txt: 'Increases to Skill Effect Duration also apply to Damage over Time at #% value' },
  mir_haste: { from: 'cdr', to: 'damage', txt: 'Increases to Cooldown Recovery Rate also apply to Damage at #% value' },
  mir_reach: { from: 'aoe', to: 'damage', t: ['area'], txt: 'Increases to Area of Effect also apply to Area Damage at #% value' },
  mir_flesh: { from: 'life', to: 'ward', txt: 'Increases to maximum Life also apply to maximum Ward at #% value' },
  mir_kin: { from: 'minionlife', to: 'damage', t: ['minion'], txt: 'Increases to Minion Life also apply to Minion Damage at #% value' },
};
for (const k in MIRRORS) STAT[k] = { n: '', txt: MIRRORS[k].txt };
// ---- read by build.ts while the hero is added up
law('m_even', 'Strength, Dexterity and Intelligence are all as high as the highest of them, and # higher', 0, { whole: true });
law('m_skin', 'Gain #% of your maximum Life as Ward', 0, {});
law('m_halves', 'You always count as being on Low Life and on Full Life. +#% Life Recovery Rate', 0, {});
law('m_onward', 'You always count as moving. #% increased Movement Speed', 0, {});
law('m_cast', 'You count as having used # more different Skills Recently', 0, { whole: true });
law('m_orders', 'You always have at least # Fury, Insight and Grit Charges', 0, { whole: true, tick(w, v) { const h = w.h, H = w.hero; h.fury = Math.max(h.fury, Math.min(v, H.maxfury)); h.insight = Math.max(h.insight, Math.min(v, H.maxinsight)); h.grit = Math.max(h.grit, Math.min(v, H.maxgrit)); } });
law('m_suit', 'The lines below are #% stronger for each other line of their suit', 0, {});
// ---- factors
law('m_hour', '#% more Damage for each second of a Skill’s base Cooldown, up to 8', 0, { sheet: (_h, v, sr) => 1 + v / 100 * Math.min(8, sr.def.cd || 0) });
law('m_price', '#% more Damage for every 10 Mana a Skill costs, up to 100', 0, { sheet: (_h, v, sr) => 1 + v / 100 * Math.min(10, sr.cost / 10) });
const three = (m: Mon) => m.ign.t > 0 && (m.chillT > 0 || m.frz > 0) && m.shockT > 0;
law('m_three', 'Enemies that are Ignited, Chilled and Shocked at once take #% more Damage', .004, { pre: (_w, v, m) => three(m) ? 1 + v / 100 : 1, dot: (_w, v, m) => three(m) ? 1 + v / 100 : 1 });
law('m_shards', 'Projectiles deal #% more Damage for each other Enemy they have already struck, up to 5', (v, sr) => sr.tags.has('projectile') ? v * .01 : 0, { pre: (_w, v, _m, _sr, o) => 1 + v / 100 * Math.min(5, o.thru || 0) });
law('m_flawless', 'Critical Strikes deal #% more Damage. Hits that are not Critical deal half', (v, sr) => { const c = sr.crit; return sr.dot && !c ? 0 : ((1 - c) * .5 + c * sr.cm * (1 + v / 100)) / (1 - c + c * sr.cm) - 1; }, { pre: (_w, v, _m, _sr, o, crit) => crit ? 1 + v / 100 : o.proc ? 1 : .5 });
const ails = (m: Mon) => +(m.ign.t > 0) + +(m.bleeds.length > 0) + +(m.pois.length > 0) + +(m.chillT > 0 || m.frz > 0) + +(m.shockT > 0);
law('m_ailing', 'Damage over Time is #% more for each different Ailment on the Enemy', (v, sr) => sr.dot || sr.ail.poison + sr.ail.bleed + sr.ail.ignite > .3 ? v * .014 : 0, { dot: (_w, v, m) => 1 + v / 100 * ails(m) });
const hexed = (m: Mon) => Object.keys(m.hexes).length;
law('m_verdict', '#% more Damage for each Hex on the Enemy', (v, _sr, h) => v / 100 * Math.min(h.hexes.length, 1 + (h.n.hexmax || 0)) * .8, { pre: (_w, v, m) => 1 + v / 100 * hexed(m), dot: (_w, v, m) => 1 + v / 100 * hexed(m) });
/** the Minion that has stood longest */
const eldest = (w: World): Ally | null => { const c = w.L.herd as { t: number; a: Ally | null } | undefined; if (c && c.t === w.time && !c.a?.dead) return c.a; let a: Ally | null = null; for (const q of w.allies) if (!q.dead && q.slot >= 0 && !['totem', 'mirage', 'mine', 'decoy'].includes(q.kind) && (!a || q.id < a.id)) a = q; w.L.herd = { t: w.time, a }; return a; };
law('m_herd', 'Your eldest Minion leads the herd and deals #% more Damage. While it stands, the others deal a quarter as much more', (v, sr) => sr.minion ? v / 100 * (1 + (sr.minion.max - 1) / 4) / sr.minion.max : 0, {
  pre: (w, v, _m, _sr, o) => !o.minion ? 1 : 1 + v / 100 * (o.minion === eldest(w) ? 1 : eldest(w) ? .25 : 0),
  tick(w, _v, _d, f) { if (f && every(w, 'herd', 2.5)) { const a = eldest(w); if (a) w.emit({ t: 'herd', x: a.x, y: a.y }); } } });
// ---- blows of their own
law('m_mould', 'Melee Hits leave their mould behind. Half a second later it is struck for #% Damage within 2.5 metres, up to three times a second', (v, sr) => sr.tags.has('melee') ? v / 100 * Math.min(1, 3 * Math.max(sr.time, sr.cd)) * .75 : 0, { hit(w, v, m, sr, _d, _c, o) { if (o.proc || o.minion || !sr.tags.has('melee') || !every(w, 'mould', .33)) return; const x = m.x, y = m.y, el = mel(w); w.emit({ t: 'mould', x, y, el }); w.after(.5, () => blast(w, 'm_mould', v, el, x, y, 2.5, 'crater')); } });
law('m_door', 'When you Block, the door slams: Enemies within 5 metres take #% Damage, up to three times a second', .0018, { ehp: .0003, shun(w, v, _m, how) { if (how === 'block' && every(w, 'door', .33)) blast(w, 'm_door', v, mel(w), w.h.x, w.h.y, 5, 'nova'); } });
