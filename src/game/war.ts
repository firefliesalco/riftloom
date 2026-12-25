/** What a planted Standard makes of the tree around it, and what is done with Standards that are not planted */
import { R, uid } from '../core/rng.ts'; import { uniqMods } from './item.ts'; import { PNODES } from '../data/passives.ts'; import { CONQ, HOUSES, MUSTER, RANGE, RANK_COST, RENUMBER, SCRAP, ST_MAX, war, type HouseId, type Standard } from '../data/houses.ts'; import type { Save } from './state.ts';
export interface Won { h: HouseId; mods: string; /** replaces what the passive did, instead of adding to it */ only: boolean }
const mix = (a: number, b: number) => { let h = Math.imul(a ^ 0x9e3779b9, 0x85ebca6b) ^ Math.imul(b + 0x27d4eb2f, 0xc2b2ae35); h ^= h >>> 15; h = Math.imul(h, 0x2545f491); return (h ^ h >>> 13) >>> 0; };
const memo = new Map<string, Map<number, Won>>();
/** everything a Standard would write, lit or not */
export function ground(t: Standard, n: number): Map<number, Won> {
  const k = `${t.h}/${t.no}/${t.r}/${n}`; let m = memo.get(k); if (m) return m; m = new Map(); const c = PNODES[n], H = HOUSES[t.h], r = RANGE[t.r] || RANGE[1]; if (c) for (const p of PNODES) { if (Math.hypot(p.x - c.x, p.y - c.y) > r || !['small', 'travel', 'notable'].includes(p.type)) continue; const big = p.type === 'notable', L = big ? H.big : H.small; m.set(p.id, { h: t.h, mods: L[mix(t.no, p.id) % L.length], only: !big }); }
  if (memo.size > 1500) memo.clear(); memo.set(k, m); return m;
}
type T = Pick<Save, 'passives' | 'x'>;
/** the Standards that stand: on a lit Notable, and no more than allowed */
export const planted = (s: T): { t: Standard; n: number }[] => { const w = s.x.war as ReturnType<typeof war> | undefined; if (!w?.at?.length) return []; const o: { t: Standard; n: number }[] = []; for (const a of w.at) { const t = w.st.find(q => q.id === a.id); if (t && PNODES[a.n]?.type === 'notable' && s.passives.includes(a.n)) o.push({ t, n: a.n }); } return o; };
/** what belongs to whom. Where two Houses meet, the one planted first keeps it */
export function conquest(s: T, max = 1): { on: Map<number, Won>; lit: Record<string, number>; oaths: string[] } | null { const P = planted(s).slice(0, max); if (!P.length) return null; const on = new Map<number, Won>(), lit: Record<string, number> = {}, have = new Set(s.passives); for (const { t, n } of P) for (const [k, v] of ground(t, n)) if (!on.has(k)) { on.set(k, v); if (have.has(k)) lit[v.h] = (lit[v.h] || 0) + 1; } return { on, lit, oaths: Object.keys(lit).filter(h => lit[h] >= CONQ).map(h => `flat ${HOUSES[h].oath[0]} ${HOUSES[h].oath[1]}`) }; }
/** how many Standards may be planted: one, or two for whoever carries the right helmet */ export const banners = (s: Save) => 1 + (Object.values(s.eq).some(i => i?.uniq && uniqMods(i).some(m => m.s === 'u_banners')) ? 1 : 0);
export function plant(s: Save, id: string, n: number): boolean { const w = war(s), t = w.st.find(q => q.id === id); if (!t || PNODES[n]?.type !== 'notable' || !s.passives.includes(n)) return false; const other = w.at.filter(a => a.id !== id && a.n !== n && w.st.find(q => q.id === a.id)?.h !== t.h); w.at = [...other.slice(-(banners(s) - 1) || other.length), { id, n }]; return true; }
export const pullUp = (s: Save, id: string) => { war(s).at = war(s).at.filter(a => a.id !== id); };
export const recruit = (h: HouseId): Standard => ({ id: uid(), h, no: R.int(1, 9999), r: 1, who: R.pick(HOUSES[h].gens) });
/** takes a Standard in; with no room left the plainest unplanted one is torn into Shards. Returns what happened */
export function takeStandard(s: Save, t: Standard): 'kept' | 'torn' { const w = war(s); if (w.st.length < ST_MAX) { w.st.push(t); return 'kept'; } w.sh[t.h] = (w.sh[t.h] || 0) + SCRAP[t.r]; return 'torn'; }
export function tear(s: Save, id: string): boolean { const w = war(s), t = w.st.find(q => q.id === id); if (!t || w.at.some(a => a.id === id)) return false; w.st = w.st.filter(q => q !== t); w.sh[t.h] = (w.sh[t.h] || 0) + SCRAP[t.r]; return true; }
export function muster(s: Save, h: HouseId): Standard | null { const w = war(s); if ((w.sh[h] || 0) < MUSTER || w.st.length >= ST_MAX) return null; w.sh[h] -= MUSTER; const t = recruit(h); w.st.push(t); return t; }
export function renumber(s: Save, id: string): boolean { const w = war(s), t = w.st.find(q => q.id === id); if (!t || (w.sh[t.h] || 0) < RENUMBER) return false; w.sh[t.h] -= RENUMBER; let n = t.no; while (n === t.no) n = R.int(1, 9999); t.no = n; return true; }
export function promote(s: Save, id: string): boolean { const w = war(s), t = w.st.find(q => q.id === id); if (!t || t.r >= 3 || (w.sh[t.h] || 0) < RANK_COST[t.r]) return false; w.sh[t.h] -= RANK_COST[t.r]; t.r++; return true; }
/** drops whatever a save holds that makes no sense any more */
export function mendWar(s: Save): number { const w = s.x.war; if (!w) return 0; const a = (w.st || []).length + (w.at || []).length; w.st = (Array.isArray(w.st) ? w.st : []).filter((t: Standard) => t && HOUSES[t.h] && t.no > 0 && t.r >= 1 && t.r <= 3); w.at = (Array.isArray(w.at) ? w.at : []).filter((q: any) => q && w.st.some((t: Standard) => t.id === q.id) && PNODES[q.n]?.type === 'notable'); w.sh ||= {}; if (w.hunt && !HOUSES[w.hunt]) delete w.hunt; return a - w.st.length - w.at.length; }
