import { M, at, type Mod } from '../core/stats.ts';
/** ORIGINAL SYSTEM: the Tapestry. Patches of cloth in odd shapes are laid on a frame. Every patch has one behaviour of its own,
 *  and grows from what it touches. A row with no gaps is hemmed into a Seam, as long as one colour fills four or more of its seven squares. */
export type TCol = 'r' | 'g' | 'b' | 'w';
export type Link = 'same' | 'diff' | 'empty' | 'edge' | 'seam' | TCol;
export interface PatchDef { id: string; name: string; col: TCol; icon: string; base: string; link: Link; mods: string; max: number }
export interface Patch { id: string; k: string; shape: number; rank: number; at?: { x: number; y: number; r: number }; isNew?: boolean }
export const TW = 7, TH = 6, TAP_LVL = 45, PATCH_CAP = 60; export const ROW_LVL = [45, 45, 45, 54, 63, 72];
export const COLN: Record<TCol, string> = { r: 'Crimson', g: 'Viridian', b: 'Cobalt', w: 'Pale' }; export const COLC: Record<TCol, string> = { r: '#ff6a55', g: '#5ee07a', b: '#5f97ff', w: '#e9dfff' };
export const RANKN = ['', 'Coarse', 'Fine', 'Exquisite']; export const RANKM = [0, 1, 1.5, 2.1];
export const LINKT: Record<Link, string> = { same: 'For each touching patch of its own colour', diff: 'For each touching patch of another colour', empty: 'For each empty square beside it', edge: 'For each of its squares on the border', seam: 'For each finished row it runs through', r: 'For each Crimson patch it touches', g: 'For each Viridian patch it touches', b: 'For each Cobalt patch it touches', w: 'For each Pale patch it touches' };
export const SHAPES: { n: string; c: [number, number][] }[] = ([['Strip', '000,010,020'], ['Corner', '000,010,011'], ['Long strip', '000,010,020,030'], ['Square', '000,010,001,011'], ['Tee', '000,010,020,011'], ['Step', '010,020,001,011'], ['Hook', '000,001,011,021'], ['Crook', '020,001,011,021'], ['Slab', '000,010,001,011,002'], ['Horseshoe', '000,020,001,011,021'], ['Cross', '010,001,011,021,012']] as [string, string][]).map(([n, s]) => ({ n, c: s.split(',').map(q => [+q[1], +q[2]] as [number, number]) }));
/** cells of a shape turned r quarter turns, moved so it starts at 0,0 */
const rc = new Map<number, [number, number][]>();
export function cells(shape: number, r: number): [number, number][] { const k = shape * 4 + r; let c = rc.get(k); if (!c) { c = SHAPES[shape].c.map(([x, y]) => { for (let i = 0; i < r; i++) [x, y] = [-y, x]; return [x, y]; }); const mx = Math.min(...c.map(q => q[0])), my = Math.min(...c.map(q => q[1])); c = c.map(([x, y]) => [x - mx, y - my]); rc.set(k, c); } return c; }
export const SEAM_NEED = 4;
export const PATCHES: Record<string, PatchDef> = {};
const P = (id: string, name: string, col: TCol, icon: string, base: string, link: Link, mods: string, max: number) => { M(base); M(mods); PATCHES[id] = { id, name, col, icon, base, link, mods, max }; };
P('cinder', 'Cindercloth', 'r', 'wildfire', 'flat ignite 15', 'same', 'flat igniteblast 5', 4);
P('bloodlinen', 'Bloodlinen', 'r', 'blood', 'flat bleed 18', 'same', 'flat bleedburst 5', 4);
P('drumhide', 'Drumhide', 'r', 'after', 'flat aftershock 12 area', 'diff', 'flat aftershock 6 area', 4);
P('apron', "Butcher's Apron", 'r', 'axe', 'flat cull 5', 'edge', 'more damage 4 ?vlow', 5);
P('felt', 'Volcanic Felt', 'r', 'explode', 'flat explode 10', 'empty', 'flat explodepow 2', 6);
P('boar', 'Boarhide Quilt', 'r', 'grit', 'flat grithit 20; flat maxgrit 1', 'edge', 'more taken -1.5 ?hurt', 5);
P('gale', 'Gale Silk', 'g', 'volley', 'flat pierce 2 projectile', 'same', 'flat proj .5 projectile', 4);
P('wind', 'Windweave', 'g', 'fork', 'flat fork 1 projectile', 'diff', 'flat farshot 9 projectile', 4);
P('snake', 'Snakeskin', 'g', 'venom', 'flat poison 20', 'same', 'flat poisoncloud 1; flat spread .5', 4);
P('chain', 'Chainstitch', 'g', 'chain', 'flat chain 1', 'seam', 'flat chain 1', 2);
P('ribbon', 'Blade Ribbon', 'g', 'slash', 'flat bladering 2', 'edge', 'flat bladering 1', 4);
P('fox', 'Foxfire Fur', 'g', 'fury', 'flat furykill 12; flat maxfury 1', 'r', 'more damage 1.5 ?perfury', 3);
P('frost', 'Frostlace', 'b', 'freeze', 'flat frostpulse 3.2', 'same', 'flat shatter 15', 4);
P('storm', 'Stormthread', 'b', 'zap', 'flat zap 12', 'same', 'flat stormcall 5', 4);
P('vellum', 'Inked Vellum', 'b', 'insight', 'flat insightcrit 12; flat maxinsight 1', 'g', 'more damage 1.5 ?perinsight', 3);
P('prism', 'Prism Gauze', 'b', 'prism', 'flat ailany 1', 'diff', 'flat split 1 projectile; more aoe 4', 4);
P('tide', 'Tidecloth', 'b', 'cascade', 'flat cascade 1 area; more damage -10 area', 'empty', 'more aoe 4', 6);
P('ward', 'Wardsilk', 'b', 'shield', 'flat wardkill 8', 'w', 'more damage 2 ?perward; flat wardkill 6', 3);
P('shroud', 'Mourning Shroud', 'w', 'souls', 'flat echosummon 6', 'same', 'flat minions .5; flat minionexplode 6', 4);
P('canvas', 'Effigy Canvas', 'w', 'totem', 'flat totemmax 1', 'edge', 'more damage 5 totem', 5);
P('hex', 'Hexcloth', 'w', 'hexhit', 'flat hexhit 12', 'same', 'flat hexblast 5', 4);
P('rift', 'Riftgauze', 'w', 'tovoid', 'flat voidmark 14', 'b', 'flat souls 1', 3);
P('mirror', 'Mirror Satin', 'w', 'mirage', 'flat mirage 10', 'diff', 'flat mirage 4', 4);
P('mender', "Mender's Quilt", 'w', 'heart', 'flat lifekill 15', 'seam', 'flat leech .6; more damage 6 ?fulllife', 3);
/** the nth Seam of a colour adds its nth line */
export const SEAMS: Record<TCol, { name: string; mods: string }[]> = {
  r: [{ name: 'Seam of Slaughter', mods: 'flat explode 15; more damage 12' }, { name: 'Second Seam of Slaughter', mods: 'flat burst 15; flat explodepow 6' }, { name: 'Third Seam of Slaughter', mods: 'flat echo 1; more damage -10' }],
  g: [{ name: 'Seam of the Hunt', mods: 'flat proj 1 projectile; more speed 8' }, { name: 'Second Seam of the Hunt', mods: 'flat chain 1; flat pierce 1' }, { name: 'Third Seam of the Hunt', mods: 'flat fork 1 projectile; flat homing 1 projectile' }],
  b: [{ name: 'Seam of the Tempest', mods: 'more aoe 18; flat zap 12' }, { name: 'Second Seam of the Tempest', mods: 'flat stormcall 12; flat frostpulse 1.8' }, { name: 'Third Seam of the Tempest', mods: 'flat cascade 1 area; flat pen 10' }],
  w: [{ name: 'Seam of the Choir', mods: 'flat souls 2; flat minions 1' }, { name: 'Second Seam of the Choir', mods: 'flat mirage 15; flat totemmax 1' }, { name: 'Third Seam of the Choir', mods: 'flat voidmark 9; more damage 15' }],
};
const WHOLE = new Set(['proj', 'pierce', 'chain', 'fork', 'split', 'souls', 'spread', 'cascade', 'totemmax', 'minions', 'bladering', 'echo']);
export const linkMods = (d: PatchDef, n: number, rank: number): Mod[] => n <= 0 ? [] : at(M(d.mods), 1, Math.min(n, d.max) * RANKM[rank]).map(m => ({ ...m, v: WHOLE.has(m.s) ? Math.floor(m.v + 1e-6) : Math.round(m.v * 10) / 10 })).filter(m => m.v);
export const rowsOpen = (lvl: number) => ROW_LVL.filter(l => lvl >= l).length;
export interface Weave { g: (Patch | null)[]; info: Map<string, { n: number; mods: Mod[] }>; seams: { y: number; col: TCol; i: number }[]; mods: Mod[] }
export const fits = (g: (Patch | null)[], p: Patch, x: number, y: number, r: number, rows: number) => cells(p.shape, r).every(([a, b]) => { const X = x + a, Y = y + b; return X >= 0 && X < TW && Y >= 0 && Y < rows && (!g[Y * TW + X] || g[Y * TW + X] === p); });
export function weave(ps: Patch[], lvl: number): Weave {
  const rows = rowsOpen(lvl); const g: (Patch | null)[] = Array(TW * TH).fill(null); const on: Patch[] = []; for (const p of ps) if (p.at && PATCHES[p.k] && fits(g, p, p.at.x, p.at.y, p.at.r, rows)) { on.push(p); for (const [a, b] of cells(p.shape, p.at.r)) g[(p.at.y + b) * TW + p.at.x + a] = p; }
  const seams: Weave['seams'] = [], cnt: Record<string, number> = {}, full = new Set<number>(); const mods: Mod[] = [];
  for (let y = 0; y < rows; y++) { const c: Record<string, number> = {}; let ok = true; for (let x = 0; x < TW; x++) { const p = g[y * TW + x]; if (!p) { ok = false; break; } const k = PATCHES[p.k].col; c[k] = (c[k] || 0) + 1; } if (!ok) continue; full.add(y); const col = (Object.keys(c) as TCol[]).sort((a, b) => c[b] - c[a])[0]; if (c[col] < SEAM_NEED) { seams.push({ y, col: 'w', i: -1 }); continue; } const i = cnt[col] = (cnt[col] ?? -1) + 1; seams.push({ y, col, i }); if (SEAMS[col][i]) mods.push(...M(SEAMS[col][i].mods)); }
  const info: Weave['info'] = new Map(); for (const p of on) { const d = PATCHES[p.k]; const cs = cells(p.shape, p.at!.r).map(([a, b]) => [p.at!.x + a, p.at!.y + b]); const nb = new Set<Patch>(), em = new Set<number>(); let edge = 0; for (const [x, y] of cs) { if (x === 0 || y === 0 || x === TW - 1 || y === rows - 1) edge++; for (const [dx, dy] of [[1, 0], [-1, 0], [0, 1], [0, -1]]) { const X = x + dx, Y = y + dy; if (X < 0 || Y < 0 || X >= TW || Y >= rows) continue; const o = g[Y * TW + X]; if (!o) em.add(Y * TW + X); else if (o !== p) nb.add(o); } }
    const cols = [...nb].map(o => PATCHES[o.k].col); const n = d.link === 'same' ? cols.filter(c => c === d.col).length : d.link === 'diff' ? cols.filter(c => c !== d.col).length : d.link === 'empty' ? em.size : d.link === 'edge' ? edge : d.link === 'seam' ? new Set(cs.map(c => c[1]).filter(y => full.has(y))).size : cols.filter(c => c === d.link).length; const ms = [...M(d.base), ...linkMods(d, n, p.rank)]; info.set(p.id, { n, mods: ms }); mods.push(...ms); }
  return { g, info, seams, mods };
}
