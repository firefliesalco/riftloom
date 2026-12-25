/** The Still: draughts the hero brews and drinks by itself. A vessel says how long and how often, a condition says when, and two or three reagents say what. Some reagents bond, and then the draught does something none of them does alone */
import { M, at, type El, type Mod } from '../core/stats.ts'; import '../sim/bonds.ts'; import type { Save } from '../game/state.ts';
export const STILL_LVL = [16, 34, 56], THIRD_LVL = 48;
export interface Reagent { id: string; name: string; icon: string; col: string; el?: El; mods: string; price: string; desc: string }
export const REAGENTS: Record<string, Reagent> = {}; const R = (id: string, name: string, icon: string, col: string, el: El | undefined, mods: string, price: string, desc: string) => { M(mods); M(price); REAGENTS[id] = { id, name, icon, col, el, mods, price, desc }; };
R('ember', 'Cinder Salt', 'fire', '#ff7a3a', 'fire', 'inc damage 40~130 fire; flat ignite 10~35', 'flat res_fire -10', 'Do not shake.');
R('rime', 'Winter Bile', 'ice', '#7adcff', 'cold', 'inc damage 40~130 cold; flat freeze 5~16', 'inc movespeed -8', 'It has never once been warm.');
R('storm', 'Bottled Thunder', 'light', '#ffe95c', 'light', 'inc damage 40~130 light; flat shock 10~30', 'flat res_light -12', 'You can hear it asking to be let out.');
R('night', 'Night Milk', 'void', '#b45cff', 'void', 'inc damage 40~130 void; flat poison 15~45', 'flat res_void -12', 'Whoever milks it never says what it was.');
R('marrow', 'Black Marrow', 'bones', '#b0ffb0', undefined, 'flat minions 1~3; more damage 8~24 minion', 'inc life -8', 'The dead can smell it from a long way off.');
R('iron', 'Iron Filings', 'fist', '#e8d9c5', 'phys', 'more damage 8~24 attack; flat stunhit 18~54', 'inc evasion -20', 'Swallow without chewing.');
R('quick', 'Quicksilver', 'haste', '#6affe0', undefined, 'more speed 5~16; inc movespeed 10~28', 'more taken 5', 'The bottle is always a little further away than you thought.');
R('glass', 'Ground Glass', 'crit', '#a8e6ff', undefined, 'inc crit 40~130; flat critmulti 12~45', 'more taken 6', 'It makes everything so clear.');
R('honey', 'Grave Honey', 'leech', '#ffb84a', undefined, 'flat leech .4~1.4; flat regenpct 1~3.5', 'inc speed -5', 'The bees are not dead. They only live there.');
R('moth', 'Moth Dust', 'volley', '#d8c8ff', undefined, 'flat proj 1~3; flat chain 0~1', 'more aoe -14', 'Hold it to a lamp and it tries to leave.');
R('spore', 'Widow Spores', 'venom', '#8dff6a', undefined, 'more damage 10~30 dot; inc ailspeed 8~26', 'more crit -30', 'They only want somewhere to stay.');
R('yeast', "Giant's Yeast", 'giant', '#ff9a8a', undefined, 'inc aoe 15~50; flat explode 6~18', 'inc cost 30', 'Leave the lid loose.');
R('salt', "Saint's Tears", 'aura_ward', '#9fc0ff', undefined, 'inc ward 30~100; more taken -5~-15', 'more damage -7', 'Nobody asked what made the saint cry.');
R('star', 'Star Ash', 'star', '#ffd0f8', undefined, 'more damage 8~24 spell; flat level 0~1', 'inc cost 40', 'What is left when a wish has been used up.');
export interface Vessel { id: string; name: string; icon: string; need: number; dur: number; pow: number; desc: string }
export const VESSELS: Record<string, Vessel> = {}; const V = (id: string, name: string, icon: string, need: number, dur: number, pow: number, desc: string) => { VESSELS[id] = { id, name, icon, need, dur, pow, desc }; };
V('flask', 'Flask', 'bottle', 46, 9, 1, 'Neither the quickest nor the strongest. It has no bad habits.');
V('vial', 'Vial', 'drop', 20, 4, 1, 'A mouthful. Works for a short time and is soon full again.');
V('gourd', 'Gourd', 'pit', 105, 20, 1, 'Lasts long and fills slowly. One can carry a whole Boss fight.');
V('chalice', 'Chalice', 'essence', 66, 8, 1.4, 'Reagents are 40% stronger in it, and so is their price.');
V('censer', 'Censer', 'candle', 60, 7, .95, 'It is burned, not drunk. Every kill keeps it alight 0.35 seconds longer, up to 14 seconds more.');
V('drip', 'Slow Drip', 'clock', 0, 0, .34, 'Never empty and never full. Always works, at a third of its strength.');
export const WHEN: Record<string, { name: string; desc: string }> = { fight: { name: 'in any fight', desc: 'As soon as it is full and something is near.' }, crowd: { name: 'against a crowd', desc: 'With 8 or more Enemies close by.' }, rare: { name: 'against Rares and Bosses', desc: 'When a Rare Enemy or a Boss is awake and near.' }, boss: { name: 'against Bosses', desc: 'Kept for the Boss.' }, hurt: { name: 'when hurt', desc: 'Below 60% Life, or with less than half its Ward for a hero without Life.' }, after: { name: 'after the others', desc: 'Once no other Draught is working, so that one always is.' }, with: { name: 'with another', desc: 'Together with any other Draught, for one great moment.' } };
export interface Bond { id: string; a: string; b: string; name: string; law: string; lo: number; hi: number }
export const BONDS: Bond[] = []; const B = (a: string, b: string, name: string, l: string, lo: number, hi: number) => { M(`flat ${l} 1`); BONDS.push({ id: l, a, b, name, law: l, lo, hi }); };
B('ember', 'rime', 'Scald', 'bb_scald', 20, 55); B('storm', 'iron', 'Lightning Rod', 'bb_rod', 55, 150); B('night', 'honey', 'Black Leech', 'bb_leech', 16, 42); B('marrow', 'salt', 'Choir of Bones', 'bb_choir', 14, 40); B('glass', 'moth', 'Shatterwing', 'bb_wing', 14, 38); B('spore', 'yeast', 'Full Bloom', 'bb_bloom', 12, 32); B('storm', 'quick', 'Live Wire', 'bb_wire', 22, 60); B('ember', 'star', 'Falling Embers', 'bb_fall', 45, 120); B('rime', 'glass', 'Frost Flowers', 'bb_frost', 30, 85); B('iron', 'yeast', 'Tremor', 'bb_tremor', 30, 85); B('night', 'star', 'Eclipse', 'bb_eclipse', 50, 135); B('honey', 'quick', 'Second Wind', 'bb_wind', .15, .4); B('marrow', 'spore', 'Host', 'bb_host', 12, 34);
export const RG_AT = [1, 3, 7, 13, 22, 34, 50, 70, 95, 125]; export const rgN = (s: Save, id: string) => s.cur['rg_' + id] || 0; export const rgRank = (n: number) => { let r = 0; while (r < RG_AT.length && n >= RG_AT[r]) r++; return r; };
export interface Brew { v: string; r: string[]; when: string }
export interface Still { slots: (Brew | null)[]; /** brews what suits the build by itself */ fit: boolean; want: string | null }
export const still = (s: Save): Still => s.x.still ??= { slots: [null, null, null], fit: true, want: null };
export const stillSlots = (s: Save) => STILL_LVL.filter(l => s.level >= l).length;
export const room = (s: Save, more = 0) => (s.level >= THIRD_LVL ? 3 : 2) + Math.min(1, more);
export const bondsOf = (r: string[]) => BONDS.filter(b => r.includes(b.a) && r.includes(b.b));
const round = (v: number) => Math.round(v * 100) / 100;
const print = (m: Mod) => `${m.k} ${m.s} ${round(m.v)}${m.t ? ' ' + m.t.join(' ') : ''}${m.c ? ' ?' + m.c : ''}`;
const WHOLE = new Set(['proj', 'chain', 'minions', 'level']);
/** what a reagent gives at a rank. `pow` makes both sides stronger */
export function rgMods(id: string, rank: number, pow = 1, clean = false): Mod[] { const d = REAGENTS[id], up = at(M(d.mods), (Math.max(1, rank) - 1) / 9).map(m => ({ ...m, v: WHOLE.has(m.s) ? Math.floor(m.v * Math.max(pow, .5) + .01) : round(m.v * pow) })); const down = clean ? [] : M(d.price).map(m => ({ ...m, v: round(m.v * pow) })); return [...up, ...down].filter(m => m.v); }
export function bondVal(s: Save, b: Bond, pow = 1) { const r = (rgRank(rgN(s, b.a)) + rgRank(rgN(s, b.b))) / 2; return round((b.lo + (b.hi - b.lo) * (Math.max(1, r) - 1) / 9) * pow); }
/** everything a draught does, in the words the hero is added up with */
export function brewText(s: Save, b: Brew, n: Record<string, number> = {}): string { const v = VESSELS[b.v] || VESSELS.flask, pow = v.pow * (1 + (n.bf_pow || 0) / 100), r = b.r.filter(q => REAGENTS[q] && rgN(s, q)).slice(0, room(s, n.bf_more)); return [...r.flatMap(q => rgMods(q, rgRank(rgN(s, q)), pow, !!n.bf_clean)).map(print), ...bondsOf(r).map(q => `flat ${q.law} ${bondVal(s, q, pow)}`)].join('; '); }
