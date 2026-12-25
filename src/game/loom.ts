import { ASC, CLASSES } from '../data/classes.ts'; import { SKILLS } from '../data/skills.ts'; import { SUPPORTS } from '../data/supports.ts'; import { canInner } from '../data/splice.ts';
import { M } from '../core/stats.ts';
import { GIFT, computeSkill, type Hero, type SR } from './build.ts'; import { BASES } from '../data/items.ts';
import { ETERNAL, LEAGUES, NOW, leagueOf } from '../data/leagues.ts'; import { uid } from '../core/rng.ts'; import { maxSkillLvl, type Item, type Save } from './state.ts';
/** ORIGINAL: Ancestors. A finished hero can be woven into the Loom. They stay behind as a spirit that fights beside
 *  every later hero, casting one skill exactly as it was built, and hand over one notable from their ascendancy. */
export interface Ancestor { id: string; name: string; cls: string; asc: string | null; lvl: number; skill: string; slvl: number; spec: Record<string, number>; sup: (string | null)[]; ranks: Record<string, number>; splice: string | null; inner: number; ispec: Record<string, number>; weap: string; gifts: string[]; rift: number; kills: number; time: number }
export interface LoomSave { anc: Ancestor[]; codex: Record<string, number>; uniq: Record<string, number>; sup: Record<string, number>; heir: Item[]; heroes: Save[] }
export const LOOM: LoomSave = { anc: [], codex: {}, uniq: {}, sup: {}, heir: [], heroes: [] };
export const LKEY = 'riftloom.loom.v1'; export const RETIRE_LVL = 60; export const SEAT_LVL = [8, 45, 75]; export const HEIRS = 3;
/** every league has a Loom of its own. Eternal keeps the one there always was. `open` says whose is in memory */
export const keyOf = (lg: string) => lg === ETERNAL ? LKEY : 'riftloom.loom.' + lg; let open = ETERNAL; export const openLoom = () => open;
const blank = (): LoomSave => ({ anc: [], codex: {}, uniq: {}, sup: {}, heir: [], heroes: [] });
/** looks into a Loom without taking it out */
export function peek(lg: string): LoomSave { try { const t = localStorage.getItem(keyOf(lg)); return t ? { ...blank(), ...JSON.parse(t) } : blank(); } catch { return blank(); } }
/** all that one Loom holds, added to another. Doing it twice changes nothing */
export function merge(a: LoomSave, b: LoomSave): LoomSave { const by = <T extends { id: string }>(x: T[], y: T[]) => [...x, ...y.filter(q => !x.some(o => o.id === q.id))]; a.anc = by(a.anc, b.anc); a.heir = by(a.heir, b.heir); for (const k in b.codex) a.codex[k] = Math.max(a.codex[k] ?? -1, b.codex[k]); for (const k in b.uniq) a.uniq[k] = Math.max(a.uniq[k] || 0, b.uniq[k]); for (const k in b.sup) a.sup[k] = 1; return a; }
/** the Looms of leagues that are over go into the Eternal one, and only then are they put away. One of a league this copy of the game does not know is left alone */
export function settleLooms(ended: string[] = LEAGUES.filter(l => l.id !== NOW.id).map(l => l.id)) { for (const id of ended) try { const t = localStorage.getItem(keyOf(id)); if (!t) continue; const old = localStorage.getItem(LKEY); localStorage.setItem(LKEY, JSON.stringify(merge({ ...blank(), ...(old ? JSON.parse(old) : {}) }, { ...blank(), ...JSON.parse(t) }))); localStorage.removeItem(keyOf(id)); } catch (e) { console.warn('the Loom of a past league stays where it is', id, e); } }
export function setLoom(o: Partial<LoomSave> | null) { Object.assign(LOOM, { anc: [], codex: {}, uniq: {}, sup: {}, heir: [], heroes: [] }, o || {}); }
export function loadLoom(lg = ETERNAL) { open = lg; setLoom(null); try { const t = localStorage.getItem(keyOf(lg)); if (t) setLoom(JSON.parse(t)); } catch { /* a damaged Loom must not stop the game */ } }
export function saveLoom(s?: Save | null) { /* what a hero knows never goes into the Loom of another league */ if (s && leagueOf(s) !== open) return; if (s) remember(s); try { localStorage.setItem(keyOf(open), JSON.stringify(LOOM)); } catch (e) { console.warn('loom save failed', e); } }
/** what a hero learns, all heroes of the same league know */
export function remember(s: Save) { for (const k in s.codex) LOOM.codex[k] = Math.max(LOOM.codex[k] ?? -1, s.codex[k]); for (const k in s.uniqSeen) if (!/^(first_|pts_|boss_)/.test(k)) LOOM.uniq[k] = Math.max(LOOM.uniq[k] || 0, 1); for (const k in s.sup) LOOM.sup[k] = 1; }
export function recall(s: Save) { for (const k in LOOM.codex) s.codex[k] = Math.max(s.codex[k] ?? -1, LOOM.codex[k]); for (const k in LOOM.uniq) s.uniqSeen[k] ||= 1; }
/** a brand new hero: Threads known to earlier heroes, and whatever was set aside for them */
export function inherit(s: Save) { recall(s); if (LOOM.anc.length) for (const k in LOOM.sup) if (SUPPORTS[k] && !s.sup[k]) s.sup[k] = { rank: 1, n: 0 }; s.inv.push(...LOOM.heir); LOOM.heir = []; s.x.seats = LOOM.anc.slice(-1).map(a => a.id); s.x.gifts = {}; }
export const signature = (s: Save) => s.slots.map((sl, i) => ({ sl, i })).filter(({ sl }) => sl.skill && canInner(sl.skill));
export function makeAncestor(s: Save, slot: number): Ancestor {
  const sl = s.slots[slot], k = sl.skill!; const ranks: Record<string, number> = {}; for (const x of sl.sup) if (x && s.sup[x]) ranks[x] = s.sup[x].rank; const w = s.eq.weapon ? BASES[s.eq.weapon.base].cls : '';
  return { id: uid(), name: s.name, cls: s.cls, asc: s.asc, lvl: s.level, skill: k, slvl: s.skills[k].lvl, spec: { ...s.skills[k].spec }, sup: sl.sup.slice(), ranks, splice: sl.splice || null, inner: sl.splice ? s.skills[sl.splice]?.lvl || 1 : 0, ispec: sl.splice ? { ...s.skills[sl.splice]?.spec } : {}, weap: w, gifts: s.ascN.slice(), rift: s.riftBest, kills: s.stats.kills || 0, time: s.time };
}
export function retire(s: Save, slot: number, heir: Item[]): Ancestor { const a = makeAncestor(s, slot); remember(s); LOOM.anc.push(a); LOOM.heir = heir.slice(0, HEIRS).map(i => ({ ...i, isNew: true })); return a; }
export const seatsAt = (lvl: number) => SEAT_LVL.filter(l => lvl >= l).length;
export const seated = (s: Save): Ancestor[] => ((s.x.seats || []) as string[]).slice(0, seatsAt(s.level)).map(id => LOOM.anc.find(a => a.id === id)).filter((a): a is Ancestor => !!a);
export const giftNodes = (a: Ancestor) => a.asc ? ASC[a.asc].nodes.filter(n => a.gifts.includes(n.id)) : [];
export const giftOf = (s: Save, a: Ancestor) => { const g = giftNodes(a); return g.find(n => n.id === s.x.gifts?.[a.id]) || g[0]; };
/** the spirit strikes with its own training, but with the living hero's gear and passives behind it */
export function spiritSkill(s: Save, h: Hero, a: Ancestor, i: number): SR {
  const d = SKILLS[a.skill]; const cap = maxSkillLvl(s.level); const sup: Save['sup'] = {}; for (const k in a.ranks) sup[k] = { rank: a.ranks[k], n: 0 }; const slots = s.slots.map(q => ({ ...q, skill: null as string | null })); slots[0] = { ...slots[0], skill: a.skill, sup: a.sup };
  const t: Save = { ...s, sup, slots, skills: { [a.skill]: { lvl: Math.min(cap, a.slvl), xp: 0, spec: a.spec } } }; let hh = h; if (d.weapon) { const L = s.level; const ph = 4 + L * 1.1 * Math.pow(1.03, L); hh = { ...h, weapon: { cls: d.weapon === 'bow' ? 'bow' : 'sword', dmg: { phys: Math.max(ph, h.weapon ? Object.values(h.weapon.dmg).reduce((p, q) => p + q, 0) : 0) }, aps: 1.35, crit: 6, dps: ph * 1.35 } }; }
  const sr = computeSkill(t, hh, a.skill, 0, M('more damage -30')); for (const k of ['critcast', 'killcast', 'hurtcast', 'blood', 'mine', 'totem']) delete sr.n[k]; sr.slot = 90 + i; sr.bad = undefined; return sr;
}
/** seconds between a spirit's attacks */
export const spiritGap = (sr: SR) => Math.max(1, sr.time * 1.5, sr.cd);
/** lifts a companion so it is worth at least this share of the hero's own damage, however far the hero has outgrown its training */
export const spiritMul = (h: Hero, sr: SR, share: number, least = 1) => { const own = sr.dps * Math.max(sr.time, sr.cd) / spiritGap(sr); return own > 0 ? Math.max(least, h.dps * share / own) : least; };
export const clsName = (a: Ancestor) => a.asc ? ASC[a.asc].name : CLASSES[a.cls].name;
GIFT.of = s => seated(s).map(a => giftOf(s, a)?.mods).filter((m): m is string => !!m);
export const ascs = (cls: string) => CLASSES[cls].asc.map(k => ASC[k]);
