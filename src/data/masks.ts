/** The Masquerade. A Mask lends one power of an Ascendancy that is not yours. On its Cue that power counts twice, and it always has a Price.
 *  Golden Masks show a Crown instead. Crowns: every Ascendancy has two, and wears one */
import { M } from '../core/stats.ts'; import { ASC, CLASSES, type AscNode } from './classes.ts'; import type { Save } from '../game/state.ts'; import { R, uid } from '../core/rng.ts';
export const MASK_LVL = 16, MASK_MAX = 16, CROWN_AT = 4;
export interface Cue { id: string; name: string; txt: string; /** seconds on Cue */ dur: number } export interface Price { id: string; name: string; mods: string }
export const CUES: Record<string, Cue> = {}, PRICES: Record<string, Price> = {};
const Q = (id: string, name: string, dur: number, txt: string) => { CUES[id] = { id, name, dur, txt }; }, P = (id: string, name: string, mods: string) => { M(mods); PRICES[id] = { id, name, mods }; };
Q('enter', 'Entrance', 6, 'When a fight begins after 4 seconds of quiet'); Q('rare', 'Applause', 8, 'When you kill a Rare Enemy or a Boss'); Q('tenth', 'Refrain', 4, 'Every tenth skill you use'); Q('wound', 'Wounded', 6, 'When a Hit takes at least 8% of your Life'); Q('crits', 'Five Strikes', 2.5, 'When you Critically Strike 5 times within 2 seconds'); Q('still', 'Tableau', 1.2, 'While you have stood still for 1.5 seconds'); Q('run', 'Pursuit', 4, 'When you have moved 14 metres'); Q('dry', 'Forgotten Line', 5, 'When your Mana falls below 35%'); Q('drink', 'Toast', 8, 'When you drink'); Q('break', 'Fall', 6, 'When you Break a Rare Enemy or a Boss'); Q('crowd', 'Full House', 1.2, 'While 6 or more Enemies are within 6 metres'); Q('lone', 'Soliloquy', 1.2, 'While only one Enemy is within 10 metres'); Q('loss', 'Elegy', 5, 'When a Minion or Totem of yours is gone'); Q('miss', 'Near Miss', 3, 'When you Evade or Block a Hit'); Q('ten', 'Interval', 5, 'Every 12 seconds of a fight');
P('thin', 'Thin Skin', 'more life -8'); P('train', 'Long Train', 'inc movespeed -14'); P('late', 'Late Entrance', 'more speed -6'); P('loud', 'Loud', 'more taken 8'); P('fee', 'Appearance Fee', 'inc cost 35'); P('stale', 'Stale Bread', 'inc recovery -35'); P('paper', 'Paper Armour', 'more armour -35; more evasion -35'); P('moth', 'Moth Holes', 'more ward -30'); P('draught', 'Draughty', 'flat res_all -14'); P('breath', 'Short of Breath', 'inc duration -18'); P('small', 'Small Voice', 'inc aoe -16'); P('dull', 'Blunted Props', 'more crit -35');
export interface Mask { id: string; /** the Ascendancy, and which of its powers. With `g`, which of its Crowns */ a: string; i: number; q: string; p: string; g?: 1; /** how often it was repainted: decides what is offered next */ n: number }
export interface MaskSave { l: Mask[]; on?: string; rose: number; /** whose plays are wanted */ bill?: string; seen: number; gold?: 1 }
export const masks = (s: Save): MaskSave => s.x.masks ||= { l: [], rose: 0, seen: 0 }; export const COST = { face: 6, cue: 4, price: 3, forgive: 24 }, TORN = 2;
export interface Crown { id: string; name: string; law: string; v: number } export const CROWNS: Record<string, [Crown, Crown]> = {};
export const crownRow = (a: string, x: [string, string, number], y: [string, string, number]) => { CROWNS[a] = [x, y].map(([law, name, v], i) => ({ id: `${a}:${i}`, name, law, v })) as [Crown, Crown]; };
/** the Crown a hero wears, if enough points are spent */ export const crownOf = (s: Pick<Save, 'asc' | 'ascN' | 'x'>): Crown | null => s.asc && s.ascN.length >= CROWN_AT ? CROWNS[s.asc]?.find(c => c.id === s.x.crown) || null : null;
export const faceNode = (m: Mask): AscNode => ASC[m.a].nodes[m.i]; export const faceName = (m: Mask) => m.g ? CROWNS[m.a][m.i].name : faceNode(m).name; export const faceMods = (m: Mask) => m.g ? `flat ${CROWNS[m.a][m.i].law} ${CROWNS[m.a][m.i].v}` : faceNode(m).mods;
export const worn = (s: Pick<Save, 'asc' | 'x'>): Mask | null => { const k = s.x.masks as MaskSave | undefined, m = k?.on ? k.l.find(q => q.id === k.on) : null; return m && m.a !== s.asc ? m : null; };
/** no Mask shows what you already are */ export const fits = (s: Pick<Save, 'asc'>, m: Mask) => m.a !== s.asc;
export const classOf = (a: string) => Object.values(CLASSES).find(c => c.asc.includes(a))!;
export function newMask(s: Pick<Save, 'asc'>, cls?: string, gold = false): Mask { const all = Object.keys(ASC).filter(a => a !== s.asc), own = cls ? CLASSES[cls].asc.filter(a => a !== s.asc) : [], a = R.pick(own.length ? own : all); return { id: uid(), a, i: gold ? R.int(0, 1) : R.int(0, 7), q: R.pick(Object.keys(CUES)), p: R.pick(Object.keys(PRICES)), n: 0, ...(gold ? { g: 1 as const } : {}) }; }
export function takeMask(s: Save, m: Mask): 'kept' | 'torn' { const k = masks(s); k.seen++; if (k.l.length < MASK_MAX) { k.l.push(m); return 'kept'; } k.rose += m.g ? 20 : TORN; return 'torn'; }
/** three things to choose from. They stay the same until one is paid for */
export function offers(m: Mask, what: 'face' | 'cue' | 'price'): string[] { let h = 0; for (const c of m.id + what + m.n) h = Math.imul(h ^ c.charCodeAt(0), 0x5bd1e995) >>> 0; const L = what === 'face' ? (m.g ? ['0', '1'] : ['0', '1', '2', '3', '4', '5', '6', '7']).filter(i => +i !== m.i) : Object.keys(what === 'cue' ? CUES : PRICES).filter(k => k !== (what === 'cue' ? m.q : m.p)), o: string[] = []; while (o.length < 3 && L.length) { h = Math.imul(h ^ h >>> 13, 0x2c1b3c6d) >>> 0; o.push(L.splice(h % L.length, 1)[0]); } return o; }
export function repaint(s: Save, id: string, what: 'face' | 'cue' | 'price', to: string): boolean { const k = masks(s), m = k.l.find(q => q.id === id), c = COST[what] * (m?.g && what === 'face' ? 4 : 1); if (!m || k.rose < c || !offers(m, what).includes(to) || what === 'cue' && m.g || what === 'price' && !m.p) return false; k.rose -= c; if (what === 'face') m.i = +to; else if (what === 'cue') m.q = to; else m.p = to; m.n++; return true; }
export function forgive(s: Save, id: string): boolean { const k = masks(s), m = k.l.find(q => q.id === id), c = COST.forgive * (m?.g ? 2 : 1); if (!m || !m.p || k.rose < c) return false; k.rose -= c; m.p = ''; return true; }
export function discard(s: Save, id: string): boolean { const k = masks(s), m = k.l.find(q => q.id === id); if (!m || k.on === id) return false; k.l = k.l.filter(q => q !== m); k.rose += m.g ? 20 : TORN; return true; }
export function mendMasks(s: Save): number { const k = s.x.masks; let n = 0; if (s.x.crown && !Object.values(CROWNS).flat().some(c => c.id === s.x.crown)) { delete s.x.crown; n++; } if (!k) return n; const c = (k.l || []).length; k.l = (Array.isArray(k.l) ? k.l : []).filter((m: Mask) => m && ASC[m.a] && (m.g ? m.i === 0 || m.i === 1 : ASC[m.a].nodes[m.i]) && CUES[m.q] && (!m.p || PRICES[m.p])); k.rose = Math.max(0, k.rose | 0); if (!k.l.some((m: Mask) => m.id === k.on)) delete k.on; if (k.bill && !CLASSES[k.bill]) delete k.bill; return n + c - k.l.length; }
crownRow('stormcaller', ['cr_grid', 'The Grid', 17], ['cr_twice', 'Never Twice', 45]);
crownRow('pyromancer', ['cr_ash', 'Nothing Left', 60], ['cr_fifth', 'The Fifth Match', 150]);
crownRow('necromancer', ['cr_king', 'King of the Barrow', 75], ['cr_tithe', 'The Tithe', 30]);
crownRow('plaguebearer', ['cr_host', 'The Perfect Host', 11], ['cr_bloom', 'Every Garden', 13]);
crownRow('deadeye', ['cr_arrow', 'One Long Arrow', 170], ['cr_vantage', 'Vantage', 4]);
crownRow('venomancer', ['cr_thicket', 'The Thicket', 60], ['cr_third', 'Six Thorns', 120]);
crownRow('bloodletter', ['cr_debt', 'The Whole Debt', 40], ['cr_feast', 'The Red Table', 110]);
crownRow('whirlwind', ['cr_waltz', 'The Waltz', 65], ['cr_flaw', 'Without a Flaw', 4]);
crownRow('warbringer', ['cr_fault', 'Faultline', 180], ['cr_weight', 'The Whole Weight', 40]);
crownRow('ironbound', ['cr_answer', 'The Answer', 90], ['cr_iron', 'All That Iron', 28]);
crownRow('effigist', ['cr_idols', 'Procession of Idols', 120], ['cr_flames', 'Three Flames', 100]);
crownRow('hierophant', ['cr_dawn', 'The Dawn Kept Back', 320], ['cr_judge', 'The Judgement', 140]);
crownRow('shardwright', ['cr_vitrine', 'The Display Case', 2.6], ['cr_weather', 'Broken Weather', 65]);
crownRow('breathkeeper', ['cr_count', 'The Long Count', 85], ['cr_hush', 'Nobody Breathes', 75]);
crownRow('weftwitch', ['cr_cloth', 'The Whole Cloth', 38], ['cr_kin', 'Next of Kin', 38]);
crownRow('barrowkeeper', ['cr_heir', 'The Heir', 110], ['cr_barrow', 'Under the Barrow', 90]);
crownRow('needlewright', ['cr_cushion', 'The Cushion', 35], ['cr_haystack', 'The Haystack', 55]);
crownRow('stillhunter', ['cr_perch', 'The Perch', 7], ['cr_heard', 'The Last Thing It Heard', 55]);
crownRow('riposteur', ['cr_salute', 'The Salute', 32], ['cr_touche', 'Touché', 60]);
crownRow('quickchange', ['cr_programme', 'The Whole Programme', 100], ['cr_partner', 'Dancing Partner', 70]);
crownRow('landslide', ['cr_mountain', 'The Mountain Comes Along', 150], ['cr_scree', 'Loose Ground', 65]);
crownRow('drumbearer', ['cr_drum', 'The Great Drum', 38], ['cr_anthem', 'The Anthem', 8]);
crownRow('castellan', ['cr_master', 'Master of the House', 9], ['cr_door', 'Shown the Door', 140]);
crownRow('lamplighter', ['cr_street', 'The Whole Street', 40], ['cr_night', 'The Long Night', 34]);
