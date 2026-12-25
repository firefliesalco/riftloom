/** What Mythic Uniques do. Each one bends a whole system of the game instead of adding to one build: Echoes, Runewords, Threads, Shrines, the passive tree. Those without code here are read by build.ts while it adds the hero up */
import { M, ELS } from '../core/stats.ts'; import { law } from './laws.ts'; import { MONMODS } from '../data/world.ts'; import type { World } from './world.ts'; import type { Mon } from './types.ts';
/** the powers a slain Rare hands over, by its modifier */
export const SPOILS: Record<string, string> = { giant: 'inc aoe 25; more damage 6', fast: 'inc speed 18; inc movespeed 15', strong: 'more damage 16', fire: 'flat firetrail 3; inc damage 35 fire; flat res_fire 20', cold: 'flat frostpulse 2; inc damage 35 cold; flat res_cold 20', light: 'flat stormcall 20; inc damage 35 light; flat res_light 20', void: 'flat voidmark 8; inc damage 35 void; flat res_void 15', shield: 'inc ward 40; more taken -5', regen: 'flat regenpct 3', armoured: 'inc armour 50; more taken -5', vamp: 'flat leech 1', split: 'flat proj 2', tele: 'inc cdr 25; flat dodge 8' };
for (const k in SPOILS) M(SPOILS[k]);
export const SHRINES = ['power', 'haste', 'vast', 'echo', 'fortune']; export const SHRINE_NAME: Record<string, string> = { power: 'Shrine of Ruin', haste: 'Shrine of Haste', vast: 'Vast Shrine', echo: 'Shrine of Many', fortune: 'Shrine of Fortune' };
// ---- systems, read while the hero is added up
law('m_echo', 'Your Echoes are #% stronger', 0, {});
law('m_word', 'Your Runewords are #% stronger', 0, {});
law('m_thread', 'Threads act as if # ranks higher, even past rank 10', 0, {});
law('m_asc', 'Your Ascendancy passives are #% stronger', 0, {});
law('m_cloth', 'Everything your Tapestry grants is #% stronger', 0, {});
law('m_wake', 'The Waking of this weapon is #% stronger', 0, {});
law('m_key', 'The drawbacks of your Keystones are #% weaker', 0, {});
law('m_notables', 'Grants the # Notables nearest to its socket that you have not taken', 0, { whole: true });
law('m_twin', 'Grants #% of everything your other Ring grants, except its Echo', 0, {});
law('m_pack', 'Minions also gain #% of every increase to Damage that is not meant for them', 0, {});
law('m_splice', 'Skills spliced into other skills deal #% more Damage', 0, {});
law('m_one', 'Skills with several Projectiles fire a single great one, dealing #% more Damage for each it replaces', 0, {});
/* its worth is already in the conditions that computeHero fills in */ law('m_rampage', 'Your Rampage is always at #', 0, { whole: true });
// ---- the fight itself
law('m_speed', '#% more Damage for every 10% increased Movement Speed', 0, { sheet: (h, v) => 1 + v / 100 * Math.max(0, (h.move / 5.1 - 1) * 10) });
law('m_lowres', 'Hits meet only the lowest of the Enemy’s Resistances, less another #%', v => .28 + v * .006, { pre(w, v, m, sr) { let low = 1e9; for (const e of ELS) low = Math.min(low, m.res[e]); let a = 0, b = 0; const pen = sr.n.pen || 0; for (const e of ELS) { const d = sr.hit[e]; if (d > 0) { a += d * w.resMul(m, e, pen); b += d * w.resMul(m, e, pen + Math.max(0, m.res[e] - low) + v); } } return a > 0 ? Math.max(1, b / a) : 1; } });
law('m_forever', 'Ignite, Bleed and Poison never run out, and deal #% more Damage', (v, sr) => sr.dot ? 0 : Math.min(.6, sr.ail.ignite * .15 + sr.ail.bleed * .3 + sr.ail.poison * .35) * (1 + v * .01) + v * .001, { dot(_w, v, m) { if (m.ign.t > 0) m.ign.t = Math.max(m.ign.t, 2); for (const b of m.bleeds) b.t = Math.max(b.t, 2); for (const p of m.pois) p.t = Math.max(p.t, 2); return 1 + v / 100; } });
law('m_spoils', 'Slain Rare Enemies lend you the powers of their modifiers for # seconds', v => .28 + v * .004, { ehp: .004, kill(w, v, m) { if (m.rar !== 2 || !m.mods.length) return; let n = 0; for (const k of m.mods) if (SPOILS[k]) { w.spoils[k] = w.time + v; n++; } if (n) { w.dirty = true; w.emit({ t: 'spoils', x: m.x, y: m.y, col: MONMODS.find(q => q.id === m.mods[0])?.col || '#ffd84a' }); } } });
law('m_shrine', 'You are always blessed by a Shrine, by a different one every # seconds', v => .24 + .01 * (12 - v), { low: true, tick(w, v) { if (w.shrine && !w.shrine.own) return; if (w.shrine && w.shrine.t > .2) return; const at = w.shrine ? SHRINES.indexOf(w.shrine.key) : -1, key = SHRINES[(at + 1) % SHRINES.length]; w.shrine = { key, name: SHRINE_NAME[key], t: v + .2, own: true }; w.dirty = true; } });
law('m_peril', '#% more Damage for each level of Peril in the Rift', .025, { pre: (w, v) => 1 + v / 100 * w.peril, dot: (w, v) => 1 + v / 100 * w.peril });
/** the modifiers borrowed from the slain, for computeHero */
export function spoilMods(w: World): string { let o = ''; for (const k in w.spoils) if (w.spoils[k] > w.time) o += (o ? '; ' : '') + SPOILS[k]; else { delete w.spoils[k]; } if (w.vow) o += (o ? '; ' : '') + w.vow; return o; } void (0 as unknown as Mon);
