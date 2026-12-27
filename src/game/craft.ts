import { EXT } from '../leagues/index.ts'; import { sweep } from './seam.ts'; import { R, clamp } from '../core/rng.ts';
import { AFFIX, AFFIX_LIST, BASES, MAX_CRAFT_TIER, TIER_LVL } from '../data/items.ts';
import { ECHOES, UNIQUES } from '../data/uniques.ts';
import { M } from '../core/stats.ts';
import { RUNES } from '../data/runes.ts';
import { MYTH, MYTH_NEED, MYTH_SLOT, WONDERS, openUniques } from '../data/treasure.ts';
import { DARKS, canSwallow, eclCost, offer } from '../data/eclipse.ts'; import { addAffix, canAff, echoMods, gradeOf, makeUnique, uniqMods, maxAff, nAff, nPre, nSuf, rareName, rollTier } from './item.ts';
import { STARS } from '../data/stars.ts'; import { evict, prune } from './stars.ts'; import { BAG, bagN, stat, uidOf, type Item, type Save } from './state.ts';
export interface CurDef { id: string; name: string; desc: string; col: string; w: number; lvl: number; icon: string }
export const CUR: Record<string, CurDef> = {};
const C = (id: string, name: string, w: number, lvl: number, col: string, icon: string, desc: string) => { CUR[id] = { id, name, w, lvl, col, icon, desc }; };
C('dust', 'Loom Dust', 60, 1, '#b8b0c8', 'dust', 'Salvaged from unwanted items. Pays for tier upgrades and respecs.');
C('kindle', 'Mote of Kindling', 100, 1, '#7a9cff', 'mote_a', 'Turns a Common item Magic, or adds an affix to a Magic item with room.');
C('crown', 'Crown Ember', 55, 5, '#ffe066', 'mote_b', 'Turns a Magic item Rare and adds an affix. Turns a Common item straight to Rare.');
C('corona', 'Black Corona', 0, 10, '#c9a0ff', 'corona', 'Eclipses a Unique: one of its lines is swallowed, and a dark line you choose takes its place. Left behind by Heralds.');
C('lacquer', 'Gold Lacquer', 0, 28, '#ffcf5a', 'lacquer', 'Joins Sherds, and gilds the Seams between them. Out of Vessels. See Forge > Sherds.');
C('latch', 'Latchkey', 0, 30, '#7fe0b0', 'latchkey', 'Opens one door inside an item. From people who are looking for a room. See Forge > Lodgers.');
C('coal', 'Coal', 0, 38, '#ffb648', 'coal', 'The Night Train burns two for each Carriage. From the halts where it stops. See World > The Night Train.');
C('ink', 'Ink', 0, 26, '#c8b8ff', 'inkpot', 'Marks a card in your deck. Comes with every card you win. See Passives > Deck.');
C('lead', 'Lead', 0, 28, '#a8c8ff', 'quill', 'Writes a Line on an item. Comes with every Word you win. See Forge > Lines.');
C('omen_lastfinal','Copper Thimble',0,70,'#eab073','last','Four open the Convergence of lastfinal in the World panel.');
C('omen_undertowfinal','Waterlogged Fare',0,70,'#45dfda','undertow','Four open the Convergence of undertowfinal in the World panel.');
C('omen_marrowfinal','Milk Tooth',0,70,'#c5ef89','marrow','Four open the Convergence of marrowfinal in the World panel.');
C('omen_silverprintfinal','Glass Eye',0,70,'#d899ff','silverprint','Four open the Convergence of silverprintfinal in the World panel.');
C('omen_tithehourfinal','Overdue Minute',0,70,'#ff8c8c','tithehour','Four open the Convergence of tithehourfinal in the World panel.');
EXT.registerCurrencies({ Ca: C, $n: CUR });
C('tally', 'Tally', 0, 34, '#e8c070', 'tallystick', 'What the House counts in. Pays back what you have borrowed, and buys what others owe. From Counting Tables.');
C('silk', 'Silk', 0, 22, '#d8b8ff', 'silk', 'What a Cocoon is made of. A skill is wrapped in it to change its Nature, and gives it back. See Skills > Natures.');
C('peg', 'Tuning Peg', 0, 30, '#b8c8ff', 'peg', 'Tunes an item to the next Note. From Choir Stones.');
C('rosin', 'Rosin', 0, 30, '#e8b070', 'rosin', 'Pays for Modulation and Unison: raise one affix by a tier while another falls, or learn a value from an item that sounds the same. From Choir Stones.');
C('flux', 'Shard of Flux', 60, 5, '#6affe0', 'mote_c', 'Rerolls every unlocked affix on a Magic or Rare item. Each one spent on the same item makes higher Tiers likelier, up to ten times.');
C('zenith', 'Zenith Mote', 14, 20, '#ff9a5a', 'mote_d', 'Adds a high-rolling affix to a Rare item with room.');
C('hollow', 'Hollow Mote', 14, 20, '#b06aff', 'mote_e', 'Removes one random unlocked affix.');
C('truth', 'Mote of Truth', 8, 30, '#ffffff', 'mote_f', 'Rerolls the numbers on every affix, unique power, or Echo.');
C('binding', 'Binding Thread', 6, 35, '#ffd76a', 'mote_g', 'Protects one affix from the next Flux, Hollow Mote or Essence.');
C('ichor', 'Rift Ichor', 5, 40, '#ff3a8a', 'mote_h', 'Corrupts an item. The result cannot be undone, or crafted again.');
C('mend', 'Mending Loop', 5, 45, '#8aff9a', 'mote_i', 'Takes back the last Flux, Hollow Mote, Zenith Mote or Essence used on a Rare item. Its affixes return exactly as they were.');
C('unlace', 'Unlacer', 16, 15, '#c0c0d8', 'mote_j', 'Refunds a passive point without paying Dust.');
C('link', 'Socket Needle', 12, 6, '#ffb8f0', 'mote_k', 'Opens another Thread socket on a skill slot.');
C('filament', 'Filament', 40, 6, '#aef', 'mote_l', 'Raises the rank of any Thread you own.');
export const ESS: Record<string, { name: string; tag: string; col: string; lvl: number }> = { fire: { name: 'Ember Essence', tag: 'fire', col: '#ff7a2a', lvl: 10 }, cold: { name: 'Rime Essence', tag: 'cold', col: '#5fd4ff', lvl: 10 }, light: { name: 'Storm Essence', tag: 'light', col: '#ffe95c', lvl: 10 }, void: { name: 'Void Essence', tag: 'void', col: '#b45cff', lvl: 10 }, phys: { name: 'Iron Essence', tag: 'phys', col: '#e8d9c5', lvl: 10 }, life: { name: 'Blood Essence', tag: 'life', col: '#ff5a6a', lvl: 10 }, ward: { name: 'Light Essence', tag: 'ward', col: '#8ab4ff', lvl: 14 }, speed: { name: 'Wind Essence', tag: 'speed', col: '#aaffd0', lvl: 14 }, crit: { name: 'Keen Essence', tag: 'crit', col: '#ff9ad0', lvl: 14 }, dot: { name: 'Rot Essence', tag: 'dot', col: '#8dff4a', lvl: 14 }, minion: { name: 'Grave Essence', tag: 'minion', col: '#c8d8c0', lvl: 14 }, res: { name: 'Prism Essence', tag: 'res', col: '#f0c0ff', lvl: 10 } };
for (const k in ESS) C('ess_' + k, ESS[k].name, 4.5, ESS[k].lvl, ESS[k].col, 'essence', `Makes an item Rare with a guaranteed strong ${k === 'light' ? 'Lightning' : k} affix, and rerolls the rest. A Binding Thread keeps one affix through it.`);
for (const w of Object.values(WONDERS)) C(w.id, w.name, 0, w.lvl, w.col, w.icon, w.desc); C(MYTH.id, MYTH.name, 0, 75, MYTH.col, MYTH.icon, MYTH.desc);
const spend = (s: Save, k: string, n = 1) => { if ((s.cur[k] || 0) < n) return false; s.cur[k] -= n; return true; };
export const salvageValue = (i: Item) => Math.round((1 + i.ilvl / 12) * [1, 2.5, 7, 22][i.rar] * (i.echo ? 2 : 1) * [1, 4, 12][Math.max(0, gradeOf(i))] + i.affs.reduce((a, b) => a + b.t * b.t, 0) * .35);
/** ORIGINAL: nothing worth knowing is lost to salvage. Echoes go to the Codex, Uniques to the Ledger (from which the Forge can remake them), and strong affixes leave a shard behind */
export interface Entry { r: number[]; lvl: number; pot: number; n: number; /** the kind of Lodestar or Kinstone */ v?: string }
export const ledger = (s: Save): Record<string, Entry> => s.x.ledger ||= {}; export const shards = (s: Save): Record<string, number> => s.x.shards ||= {};
export const rollAvg = (r: number[] = []) => r.length ? r.reduce((a, b) => a + b, 0) / r.length : 0;
/** affixes at tier 4 or better leave a shard; at tier 7 or better, two */
export const shardsOf = (i: Item) => i.rar === 2 && !i.uniq ? i.affs.filter(a => a.t >= 4).map(a => ({ id: a.id, n: a.t >= 7 ? 2 : 1 })) : [];
/** a copy that drew more lines is the better one, whatever its rolls */ export const copyWorth = (id: string, r?: number[], v?: string) => rollAvg(r) + (UNIQUES[id]?.pool ? (v || '').split('+').length : 0);
/** which lines a copy drew, whatever their order */ const linesOf = (v?: string) => (v || '').split('+').sort().join('+');
export const betterUnique = (s: Save, i: Item) => { if (!i.uniq) return false; /* a copy with other lines is another item, so it is never beaten by one you already have */ if (UNIQUES[i.uniq]?.pool) { const e = ledger(s)[i.uniq], w = rollAvg(i.rolls) + .001, same = [...s.inv, ...s.stash, ...Object.values(s.eq), ...Object.values(s.jewels)].some(q => q && q !== i && q.uniq === i.uniq && linesOf(q.var) === linesOf(i.var) && rollAvg(q.rolls) >= w - .001); return !same && !(e && linesOf(e.v) === linesOf(i.var) && rollAvg(e.r) + .001 >= w); } /* these work in numbers, and each may pay in something else */ if (STARS[i.uniq] && s.inv.filter(q => q.uniq === i.uniq && q !== i).length < 5) return true; const e = ledger(s)[i.uniq]; return !e || copyWorth(i.uniq, i.rolls, i.var) > copyWorth(i.uniq, e.r, e.v) + .001; };
export const betterEcho = (s: Save, i: Item) => !!i.echo && i.echo.r > (s.codex[i.echo.id] ?? -1) + .001;
/** would salvaging this teach the Codex or the Ledger something? */
export const teaches = (s: Save, i: Item) => betterEcho(s, i) || betterUnique(s, i);
export function ledgerAdd(s: Save, i: Item) { if (!i.uniq || i.cor !== undefined) return; const L = ledger(s), e = L[i.uniq]; if (!e) { L[i.uniq] = { r: (i.rolls || []).slice(), lvl: i.ilvl, pot: i.pot || 0, n: 1, v: i.var }; return; } e.n++; e.lvl = Math.max(e.lvl, i.ilvl); e.pot = Math.max(e.pot, i.pot || 0); if (copyWorth(i.uniq, i.rolls, i.var) > copyWorth(i.uniq, e.r, e.v)) { e.r = (i.rolls || []).slice(); e.v = i.var; } }
export const remakeCost = (s: Save, id: string) => { const e = ledger(s)[id]; return Math.round((300 + e.lvl * 45) * (1 + rollAvg(e.r)) * [1, 6, 15][UNIQUES[id].g]); };
/** a Mythic asks for Splinters as well, or one find would be worth endless copies */ export const remakeMyth = (id: string) => UNIQUES[id].g === 2 ? 6 : 0;
/** remakes the best copy ever salvaged. Its Potential does not come back */
export function remake(s: Save, id: string): Res { const e = ledger(s)[id]; if (!e) return no('Not in your Ledger'); if (!UNIQUES[id].g && bagN(s) >= BAG) return no('Your bag is full'); const sp = remakeMyth(id); if (sp && (s.cur.myth || 0) < sp) return no(`Needs ${sp} Splinters of Myth`); if (!spend(s, 'dust', remakeCost(s, id))) return no(`Needs ${remakeCost(s, id)} Dust`); if (sp) spend(s, 'myth', sp); const i = makeUnique(UNIQUES[id], e.lvl); i.rolls = e.r.slice(); if (e.v) i.var = e.v; i.pot = 0; i.held = 'Remade from the Ledger'; s.inv.push(i); return yes(`${i.name} is in your bag again`); }
/** one graft per item, ever: shards finish an item, they do not build it */ export const GRAFT = 8; export const graftTier = (i: Item) => { let m = 1; for (let t = 1; t <= MAX_CRAFT_TIER; t++) if (i.ilvl >= TIER_LVL[t - 1]) m = t; return Math.max(1, m - 2); };
/** shards of an affix put that affix, and no other, on a Rare with room */
export function graft(s: Save, i: Item, id: string): Res { const c = canCraft(i); if (c) return no(c); if (i.uniq || i.rar !== 2) return no('Only Rare items take a graft'); if (i.graft) return no('It carries a graft already'); if ((shards(s)[id] || 0) < GRAFT) return no(`Needs ${GRAFT} shards of ${AFFIX[id].name}`); const a = addAffix(i, R, { id }); if (!a) return no('No room for that affix here'); a.t = graftTier(i); i.graft = 1; shards(s)[id] -= GRAFT; delete i.prev; return yes(`${AFFIX[id].name} is grafted on`); }
export function salvage(s: Save, i: Item) { sweep(s, i); if (i.mend) { if (i.runes) for (const r of i.runes) s.cur['rune_' + r] = (s.cur['rune_' + r] || 0) + 1; stat(s, 'salvaged'); return; } s.cur.dust = (s.cur.dust || 0) + salvageValue(i); stat(s, 'salvaged'); if (gradeOf(i) === 2 && !i.copy) s.cur.myth = (s.cur.myth || 0) + 5; ledgerAdd(s, i); const S = shards(s); for (const q of shardsOf(i)) S[q.id] = (S[q.id] || 0) + q.n; if (i.echo) codexAdd(s, i.echo); if (i.echo2) codexAdd(s, i.echo2); if (i.runes) for (const r of i.runes) s.cur['rune_' + r] = (s.cur['rune_' + r] || 0) + 1; }
export function codexAdd(s: Save, e: { id: string; r: number }) { if ((s.codex[e.id] ?? -1) < e.r) s.codex[e.id] = e.r; }
export interface Res { ok: boolean; msg: string; /** the item it became */ to?: Item; /** destroyed */ gone?: boolean }
/** Second Drafts: each Flux on the same item makes higher Tiers likelier, so many times at most */ export const DRAFT = .02, DRAFTS = 10;
const no = (msg: string): Res => ({ ok: false, msg }), yes = (msg: string): Res => ({ ok: true, msg });
const locks = (i: Item) => { const x = i as any; return x.lock as string | undefined; }; const unlock = (i: Item) => { delete (i as any).lock; };
/** an item can be worked on for as long as there are materials. Only corruption seals it */
export function canCraft(i: Item): string | null { return i.loan ? 'It is only borrowed' : i.mend ? 'It is mended. Take it apart to change it' : i.cor !== undefined ? 'Corrupted items cannot be changed' : null; }
/** what a Mending Loop would bring back. Anything else done to the affixes forgets it */
const keepPrev = (i: Item) => { if (i.rar === 2 && !i.uniq) i.prev = i.affs.map(a => ({ ...a })); else delete i.prev; };
export function useCur(s: Save, i: Item, k: string, arg?: string): Res {
  if ((s.cur[k] || 0) < 1) return no(`You have no ${CUR[k]?.name || k}`); if (WONDERS[k]) return useWonder(s, i, k, arg); if (i.mend) return no('It is mended. Take it apart to change it'); if (i.cor !== undefined) return no('Corrupted items cannot be changed'); const b = BASES[i.base]; const jewel = b.slot === 'jewel'; if (i.uniq && !['truth', 'ichor'].includes(k)) return no('Uniques only accept Truth and Ichor');
  const full = () => nAff(i) >= maxAff(i) * 2;
  switch (k) {
    case 'kindle': if (i.rar === 0) { i.rar = 1; addAffix(i); spend(s, k); return yes('The item kindles'); } if (i.rar === 1 && i.affs.length < 2) { addAffix(i); spend(s, k); return yes('An affix catches light'); } return no('Needs a Common item, or a Magic item with room');
    case 'crown': if (i.rar >= 2) return no('Already Rare'); { const n = i.rar === 0 ? 3 : 1; i.rar = 2; i.name = rareName(b.slot); for (let q = 0; q < n; q++) addAffix(i); spend(s, k); return yes('Crowned'); }
    case 'flux': { if (i.rar === 0) return no('Common items have nothing to reroll'); const l = locks(i); const keep = i.affs.filter(a => a.id === l); const n = i.rar === 1 ? R.int(1, 2) : Math.min(maxAff(i) * 2, R.weighted([4, 5, 6], x => [0, 0, 0, 0, 60, 30, 10][x])); keepPrev(i); i.affs = keep; /* a Second Draft is better than the first */ const b = DRAFT * Math.min(DRAFTS, i.tries || 0); i.tries = Math.min(DRAFTS, (i.tries || 0) + 1); while (i.affs.length < n) { const a = addAffix(i, R, { bias: b }); if (!a) break; if (a.t > MAX_CRAFT_TIER && R.chance(b / (.16 + b))) a.t = MAX_CRAFT_TIER; } unlock(i); spend(s, k); return yes('Everything shifts'); }
    case 'zenith': if (i.rar !== 2) return no('Needs a Rare item'); if (full()) return no('No room for another affix'); { const was = i.affs.map(a => ({ ...a })); if (!addAffix(i, R, { bias: .2 })) return no('No affix fits'); i.prev = was; } spend(s, k); return yes('Something rises');
    case 'hollow': { const l = locks(i); const p = i.affs.filter(a => a.id !== l); if (!p.length) return no('Nothing to remove'); const a = R.pick(p); keepPrev(i); i.affs = i.affs.filter(x => x !== a); unlock(i); spend(s, k); return yes(`${AFFIX[a.id].name} is gone`); }
    case 'truth': if (i.uniq) { i.rolls = i.rolls!.map(() => R.next()); if (STARS[i.uniq]) i.var = R.pick(STARS[i.uniq]).id; } if (i.echo) i.echo.r = R.next(); if (!i.uniq && !i.echo && !i.affs.length) return no('No numbers to reroll'); for (const a of i.affs) a.r = R.next(); delete i.prev; spend(s, k); return yes('The numbers settle again');
    case 'binding': if (!arg || !i.affs.some(a => a.id === arg)) return no('Choose an affix to protect'); (i as any).lock = arg; spend(s, k); return yes(`${AFFIX[arg].name} is bound`);
    case 'mend': if (!i.prev) return no('There is no Flux, Hollow Mote, Zenith Mote or Essence to take back'); i.affs = i.prev; delete i.prev; unlock(i); spend(s, k); return yes('The affixes are as they were before');
    case 'ichor': { spend(s, k); delete i.prev; const r = R.next(); if (r < .3) { i.cor = ''; return yes('Nothing happens. It is sealed.'); } if (r < .72) { const pool = jewel ? ['inc damage 12', 'inc speed 5', 'flat res_all 6'] : IMPL; i.cor = R.pick(pool); return yes('A new power seeps in'); } if (r < .88 && !i.uniq) { for (const a of i.affs) a.t = clamp(a.t + R.pick([-1, 1, 1, 2]), 1, 10); i.cor = 'more damage 0.1'; return yes('Every affix lurches'); } if (i.uniq) { i.rolls = i.rolls!.map(x => x * 1.35 - .05); i.cor = ''; return yes('Its power overflows'); } i.affs = []; i.rar = 2; while (i.affs.length < 5 && addAffix(i)) { /* fill */ } i.cor = ''; return yes('It becomes something else entirely'); }
  }
  if (k.startsWith('ess_')) { const e = ESS[k.slice(4)]; if (!AFFIX_LIST.some(a => a.tags.includes(e.tag) && canAff(a, b))) return no(`${e.name} cannot affect this item type`); keepPrev(i); i.rar = 2; if (!i.name) i.name = rareName(b.slot); const l = locks(i); i.affs = i.affs.filter(q => q.id === l); unlock(i); const a = addAffix(i, R, { tag: e.tag }); if (a) { let m = 1; for (let t = 1; t <= MAX_CRAFT_TIER; t++) if (i.ilvl >= TIER_LVL[t - 1]) m = t; a.t = Math.max(a.t, m - R.int(0, 1)); } const n = R.int(3, 5); while (nAff(i) < Math.min(n, maxAff(i) * 2) && addAffix(i)) { /* fill */ } spend(s, k); return yes('The essence takes hold'); }
  return no('That does nothing here');
}
const IMPL = ['flat proj 1', 'flat chain 1', 'inc aoe 15', 'more damage 7', 'inc speed 8', 'flat minions 1', 'inc life 8', 'flat maxres 2', 'flat pen 8', 'flat critmulti 25', 'inc cdr 15', 'flat spirit 20', 'flat explode 12', 'flat level 1', 'flat leech 0.6', 'flat gain_phys_void 12', 'more damage 12 dot', 'flat twicecrit 6']; IMPL.forEach(M);
export const tierDust = (t: number) => Math.round(6 * Math.pow(1.95, t)); export const tierReq = (t: number) => TIER_LVL[t];
/** raise one chosen affix by a tier (nothing left to chance, but Dust grows dear) */
export function upTier(s: Save, i: Item, id: string): Res { const c = canCraft(i); if (c) return no(c); const a = i.affs.find(x => x.id === id); if (!a) return no('No such affix'); if (a.t >= MAX_CRAFT_TIER) return no('Tiers above 8 only drop, or come from Ichor'); if (i.ilvl < TIER_LVL[a.t]) return no(`Needs item level ${TIER_LVL[a.t]}`); if (!spend(s, 'dust', tierDust(a.t))) return no(`Needs ${tierDust(a.t)} Dust`); a.t++; delete i.prev; return yes(`${AFFIX[id].name} is now tier ${a.t}`); }
export const extractCost = (i: Item) => 40 + i.ilvl * 4; export const imprintCost = (i: Item) => 120 + i.ilvl * 14;
export function extract(s: Save, i: Item): Res { if (!i.echo) return no('No Echo to extract'); if (!spend(s, 'dust', extractCost(i))) return no(`Needs ${extractCost(i)} Dust`); codexAdd(s, i.echo); return yes(`${ECHOES[i.echo.id].name} Echo written to the Codex`); }
export function imprint(s: Save, i: Item, id: string): Res { const c = canCraft(i); if (c) return no(c); if (i.rar !== 2) return no('Only Rare items can hold an Echo'); if (i.mw) return no('A Masterwork has a voice of its own'); const e = ECHOES[id]; if (s.codex[id] === undefined) return no('Not in your Codex'); if (!e.slots.includes(BASES[i.base].slot)) return no('That Echo does not fit this slot'); if (!spend(s, 'dust', imprintCost(i))) return no(`Needs ${imprintCost(i)} Dust`); i.echo = { id, r: s.codex[id] }; return yes(`${e.name} Echo imprinted`); }
/** ORIGINAL: Transference. A Unique with Potential can absorb affixes from a Rare of the same slot */
/** eclipse a Unique: line n is swallowed, and one of the three Darks on offer takes its place */
export function eclipse(s: Save, i: Item, n: number, k: number): Res { const c = canCraft(i); if (c) return no(c); if (!i.uniq) return no('Only Uniques can be eclipsed'); if (i.copy) return no('A copy cannot be changed'); if (!canSwallow(i).includes(n)) return no('That line cannot be swallowed'); const o = offer(i)[k]; if (!o) return no('Nothing is offered'); const q = eclCost(i); if (!spend(s, 'corona', q)) return no(`Needs ${q} Black Coronas`); i.ecl = { n, d: o.d, r: o.r }; i.ecln = (i.ecln || 0) + 1; return yes(`${DARKS[o.d].name} rises over ${i.name}`); }
/** the light comes back: nothing is lost but the Dark */
export function unveil(i: Item): Res { const c = canCraft(i); if (c) return no(c); if (!i.ecl) return no('It is not eclipsed'); delete i.ecl; return yes('The light comes back'); }
export function transfer(s: Save, u: Item, r: Item): Res { if (!u.uniq || !u.pot) return no('Needs a Unique with Potential'); if (r.rar !== 2 || r.uniq || r.mend) return no('Needs a Rare to unravel'); if (BASES[u.base].slot !== BASES[r.base].slot) return no('Both items must share a slot'); const cost = 400 * u.pot; if (!spend(s, 'dust', cost)) return no(`Needs ${cost} Dust`); const p = R.shuffle(r.affs.slice()).slice(0, u.pot); u.affs.push(...p.slice(0, Math.max(0, 4 - u.affs.length))); u.name = UNIQUES[u.uniq].name + ', Rewoven'; u.pot = 0; s.inv = s.inv.filter(x => x !== r); return yes(`${p.length} affix${p.length > 1 ? 'es' : ''} rewoven into ${UNIQUES[u.uniq].name}`); }
export function socketRune(s: Save, i: Item, r: string): Res { if (!i.sock) return no('No Rune sockets'); i.runes ??= []; if (i.runes.length >= i.sock) return no('Every socket is full'); if (!spend(s, 'rune_' + r)) return no(`You have no ${RUNES[r].name} Rune`); i.runes.push(r); return yes(`${RUNES[r].name} set`); }
export function clearRunes(s: Save, i: Item): Res { if (!i.runes?.length) return no('No Runes set'); const c = 30 + i.ilvl * 3; if (!spend(s, 'dust', c)) return no(`Needs ${c} Dust`); for (const r of i.runes) s.cur['rune_' + r] = (s.cur['rune_' + r] || 0) + 1; i.runes = []; return yes('Runes recovered'); }
/** every place an item can be */
const swap = (s: Save, i: Item, to: Item | null) => { const k = s.inv.indexOf(i); if (k >= 0) { if (to) s.inv[k] = to; else s.inv.splice(k, 1); } for (const o of [s.eq, s.jewels] as any[]) for (const q in o) if (o[q] === i) { if (to) o[q] = to; else delete o[q]; } evict(s); prune(s); };
/** can this Wonder touch this item? null if so, otherwise why not */
export function wonderFits(s: Save, i: Item, k: string): string | null {
  if (i.loan) return 'It is only borrowed'; if (i.mend) return 'It is mended. Take it apart to change it'; if (i.copy) return 'A copy can never be changed'; const cor = i.cor !== undefined; if (cor && !['w_black', 'w_heart', 'w_salt'].includes(k)) return 'Corrupted items cannot be changed';
  switch (k) {
    case 'w_truth': return i.uniq || i.echo || i.affs.length ? null : 'No numbers to reroll';
    case 'w_salt': return !cor ? 'Needs a corrupted Rare item' : i.uniq || i.rar !== 2 ? 'Only Rare items can be cleansed' : null;
    case 'w_seed': return !i.uniq ? 'Needs a Unique' : gradeOf(i) === 2 ? 'A Mythic cannot be planted' : null;
    case 'w_fate': return !i.uniq ? 'Needs a Unique' : (i.pot || 0) + i.affs.length >= 4 ? 'It can hold no more' : null;
    case 'w_ascend': return i.affs.some(a => (a.t === 8 || a.t === 9) && !AFFIX[a.id].step) ? null : 'Needs an affix of tier 8 or 9';
    case 'w_black': return !cor ? 'Needs a corrupted item' : i.cor2 ? 'Corrupted twice already' : null;
    case 'w_seventh': return i.rar !== 2 || i.uniq ? 'Needs a Rare item' : i.seven ? 'It already carries one' : nAff(i) < maxAff(i) * 2 ? 'Fill every affix first' : null;
    case 'w_voice': return i.rar !== 2 || !i.echo ? 'Needs a Rare item with an Echo' : i.echo2 ? 'It already has two voices' : voices(s, i).length ? null : 'Your Codex holds no other Echo for this slot';
    case 'w_heart': return gradeOf(i) === 2 ? 'Mythics cannot be copied' : s.inv.length >= 60 ? 'Your bag is full' : null;
  } return 'That does nothing here';
}
/** the Echoes a Second Voice could give */ export const voices = (s: Save, i: Item) => Object.values(ECHOES).filter(e => s.codex[e.id] !== undefined && e.id !== i.echo?.id && e.slots.includes(BASES[i.base].slot));
export function useWonder(s: Save, i: Item, k: string, arg?: string): Res {
  if ((s.cur[k] || 0) < 1) return no(`You have no ${CUR[k]?.name || k}`); const c = wonderFits(s, i, k); if (c) return no(c); const up = (v: number) => Math.max(v, R.next()), slot = BASES[i.base].slot; delete i.prev;
  switch (k) {
    case 'w_truth': if (i.rolls) i.rolls = i.rolls.map(up); for (const a of i.affs) a.r = up(a.r); if (i.echo) i.echo.r = up(i.echo.r); if (i.echo2) i.echo2.r = up(i.echo2.r); spend(s, k); return yes('Every number is as good as it was, or better');
    case 'w_salt': delete i.cor; delete i.cor2; spend(s, k); return yes('The corruption drains away, and it can be crafted again');
    case 'w_seed': { const g = gradeOf(i), lv = Math.max(i.ilvl, Math.min(200, s.level)), o = { lvl: lv, tier: s.riftBest, peril: 10 }; const pool = (q: number) => (q ? openUniques(q, o) : Object.values(UNIQUES).filter(u => !u.g && !u.boss && u.lvl <= lv)).filter(u => u.id !== i.uniq && slotOfBase(u.base) === slot); let p = R.chance(g ? .04 : .12) ? pool(g + 1) : []; const rose = p.length > 0; if (!p.length) p = pool(g); if (!p.length) return no('Nothing else grows in this slot'); spend(s, k); const n = makeUnique(R.weighted(p, u => u.w), lv); n.pot = Math.max(n.pot || 0, i.pot || 0); swap(s, i, n); return { ...yes(rose ? `It comes up as ${n.name}, and it is ${rose && g ? 'Mythic' : 'Fabled'}` : `It comes up as ${n.name}`), to: n }; }
    case 'w_fate': i.pot = (i.pot || 0) + 1; spend(s, k); return yes(`Potential ${i.pot}`);
    case 'w_ascend': { const a = i.affs.filter(q => (q.t === 8 || q.t === 9) && !AFFIX[q.id].step).sort((p, q) => q.t - p.t)[0]; a.t++; spend(s, k); return yes(`${AFFIX[a.id].name} reaches tier ${a.t}`); }
    case 'w_black': { spend(s, k); const r = R.next(); i.cor2 = true; if (r < .22) { swap(s, i, null); return { ...yes(`${i.name || BASES[i.base].name} is unmade`), gone: true }; } if (r < .7) { const pool = (slot === 'jewel' ? ['inc damage 12', 'inc speed 5', 'flat res_all 6'] : IMPL).filter(q => !i.cor?.includes(q)); i.cor = [i.cor, R.pick(pool)].filter(Boolean).join('; '); return yes('A second power seeps in'); } if (i.uniq && i.rolls) i.rolls = i.rolls.map(x => Math.max(x, 1) + .2); else for (const a of i.affs) a.t = Math.min(10, a.t + 1); return yes('Everything it does grows stronger'); }
    case 'w_seventh': if (!addAffix(i, R, { bias: .25, over: true })) return no('No affix fits'); i.seven = true; spend(s, k); return yes('A seventh thread takes hold');
    case 'w_voice': { const e = voices(s, i).find(q => q.id === arg); if (!e) return no('Choose an Echo'); i.echo2 = { id: e.id, r: s.codex[e.id] }; spend(s, k); return yes(`It speaks with the voice of ${e.name} too`); }
    case 'w_heart': { const n: Item = { ...structuredClone(i), id: uidOf(), copy: true, fav: false, isNew: true, cor: i.cor ?? '' }; delete n.wake; s.inv.push(n); spend(s, k); return yes('There are two of them now'); }
  } return no('That does nothing here');
}
/** Splinters of Myth: a Mythic at last, whatever the luck */
export function callMyth(s: Save, slot = ''): Res { const n = slot ? MYTH_SLOT : MYTH_NEED; if ((s.cur.myth || 0) < n) return no(`Needs ${n} Splinters of Myth`); const p = mythsFor(s, slot); if (!p.length) return no('No Mythic you could find yet is worn there'); spend(s, 'myth', n); const i = makeUnique(R.weighted(p, u => u.w), Math.max(75, Math.min(200, s.level))); s.inv.push(i); s.uniqSeen[i.uniq!] = (s.uniqSeen[i.uniq!] || 0) + 1; return { ...yes(`${i.name} answers`), to: i }; }
/** the Mythics a hero has gone deep enough to find */ export const mythsFor = (s: Save, slot = '') => openUniques(2, { lvl: Math.max(s.level, 72 + s.riftBest), tier: s.riftBest, peril: 10 }).filter(u => !slot || slotOfBase(u.base) === slot);
export const slotOfBase = (b: string) => Object.values(BASES).find(q => q.id.startsWith(b))!.slot; void uniqMods;
void nPre; void nSuf; void rollTier; void echoMods;
