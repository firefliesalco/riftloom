import { EXT } from '../leagues/index.ts'; import { FORE_TIER, foreFx, rollFore } from './fore.ts'; import { endFx } from './endgame.ts'; import { M, type Mod } from '../core/stats.ts';
import { R, Rng, uid } from '../core/rng.ts';
import type { RiftMap, Save } from '../game/state.ts';
import { perilLoot } from './treasure.ts'; import { BOSSES, type Theme } from './world.ts';
/** Rift modifiers make maps harder and more rewarding in ways a build has to answer */
export interface RiftMod { id: string; name: string; text: string; q: number; a: number; b: number; fx: string; tier: number; /** what it pays in: more loot, rarer loot, or bigger packs */ pay: 'q' | 'r' | 'p' }
export const RMODS: Record<string, RiftMod> = {};
/** the modifiers that hurt pay in rarity, the ones that crowd in pack size, and the ones that slow a build down in quantity */
const PAY: Record<string, 'q' | 'r' | 'p'> = { dmg: 'r', crit: 'r', xvoid: 'r', noregen: 'r', twin: 'r', rares: 'r', evade: 'r', fast: 'p', packs: 'p', explode: 'p', unquiet: 'p', warded: 'r', mired: 'p', ground: 'p', rphys: 'p', xfire: 'p' };
const X = (id: string, name: string, tier: number, q: number, a: number, b: number, fx: string, text: string) => { RMODS[id] = { id, name, tier, q: Math.round(q * ({ q: 1.3, r: 1.9, p: .8 })[PAY[id] || 'q']), a, b, fx, text, pay: PAY[id] || 'q' }; };
X('life', 'Bloated', 1, 14, 25, 50, 'hp', 'Monsters have #% more Life'); X('dmg', 'Cruel', 1, 14, 15, 32, 'dmg', 'Monsters deal #% more Damage'); X('fast', 'Frantic', 1, 14, 15, 30, 'speed', 'Monsters move and act #% faster'); X('packs', 'Teeming', 1, 8, 20, 45, 'packs', '#% more Monsters'); X('rares', 'Regal', 3, 12, 40, 80, 'rares', '#% more Rare Monsters');
X('rfire', 'Fireproof', 1, 10, 25, 45, 'res_fire', 'Monsters have +#% Fire Resistance'); X('rcold', 'Coldproof', 1, 10, 25, 45, 'res_cold', 'Monsters have +#% Cold Resistance'); X('rlight', 'Grounded', 1, 10, 25, 45, 'res_light', 'Monsters have +#% Lightning Resistance'); X('rvoid', 'Hollow-touched', 1, 10, 25, 45, 'res_void', 'Monsters have +#% Void Resistance'); X('rphys', 'Armoured', 1, 10, 20, 35, 'res_phys', 'Monsters take #% less Physical Damage');
X('xfire', 'Burning', 4, 13, 25, 50, 'as_fire', 'Monsters gain #% of Damage as extra Fire'); X('xvoid', 'Riven', 6, 15, 20, 40, 'as_void', 'Monsters gain #% of Damage as extra Void'); X('crit', 'Deadly', 4, 14, 12, 24, 'crit', 'Monsters have #% chance to Crit'); X('ail', 'Stubborn', 5, 12, 35, 60, 'ailres', 'Ailments on Monsters are #% weaker'); X('noregen', 'Smothering', 6, 16, 40, 70, 'noregen', 'You recover Life and Ward #% slower'); X('nomana', 'Draining', 4, 11, 30, 55, 'nomana', 'You regenerate Mana #% slower'); X('explode', 'Unstable', 7, 16, 12, 22, 'mboom', 'Slain Monsters detonate after a moment for #% of their Life'); X('ground', 'Scarred', 5, 13, 1, 2, 'hazard', 'Patches of ruinous ground (intensity #)'); X('twin', 'Twinned', 9, 28, 2, 2, 'twin', 'The Boss has a twin'); X('evade', 'Flickering', 6, 13, 12, 22, 'mevade', 'Monsters evade #% of Hits');
/* the ones that ask a question of the build: how it kills, from where, and whether it can stand still */
X('unquiet', 'Unquiet', 8, 15, 12, 24, 'restless', '#% of the slain rise once more'); X('warded', 'Warded', 8, 15, 20, 40, 'mshield', 'Monsters start with a shield worth #% of their Life'); X('farsight', 'Shrouded', 10, 14, 20, 38, 'mfar', 'Monsters take #% less Damage from more than 5 metres away'); X('close', 'Bristling', 10, 14, 20, 38, 'mnear', 'Monsters take #% less Damage from within 4 metres'); X('mired', 'Mired', 8, 12, 15, 28, 'mslow', 'You move #% slower'); X('dull', 'Blunting', 9, 13, 25, 45, 'mcrit', 'Your Critical Strikes deal #% less extra Damage');
export const riftText = (m: { id: string; r: number }) => { const d = RMODS[m.id]; return d.text.replace('#', String(Math.round(d.a + (d.b - d.a) * m.r))); };
export const riftVal = (m: { id: string; r: number }) => { const d = RMODS[m.id]; return d.a + (d.b - d.a) * m.r; };
const TN: Record<Theme, string[]> = { moor: ['Gallows', 'Heath', 'Barrow'], crypt: ['Ossuary', 'Vault', 'Reliquary'], ember: ['Caldera', 'Foundry', 'Furnace'], frost: ['Glacier', 'Floe', 'Hollow'], mire: ['Fen', 'Rootwell', 'Garden'], storm: ['Spire', 'Causeway', 'Eyrie'], rift: ['Tear', 'Seam', 'Wound'] };
const ADJ = ['Forgotten', 'Weeping', 'Sundered', 'Ashen', 'Drowned', 'Blind', 'Starless', 'Hungering', 'Silent', 'Broken', 'Gilded', 'Unwoven'];
export const MAXT = 200;
/** seconds a Rift holds together. Past this it unravels, unless its Boss is nearly dead */
export const RIFT_TIME = 480;
export const riftLvl = (t: number) => Math.min(200, 72 + t);
/** on top of monster level, every tier multiplies: a tier is worth roughly a third more damage */
/** the first tiers start gently, for heroes fresh from the campaign, and meet the full curve at Tier 8 */
export const riftHp = (t: number) => Math.pow(1.3, t - 1) * (.35 + .65 * Math.min(1, (t - 1) / 7)); export const riftDmg = (t: number) => Math.pow(1.06, t - 1);
/** the Bosses a Rift of this Tier can hold */
export const riftBosses = (tier: number) => Object.keys(BOSSES).filter(b => b !== 'loom' && !BOSSES[b].hidden && !BOSSES[b].omen && (BOSSES[b].tier || 0) <= tier);
export function makeRift(tier: number, r: Rng = R, rar?: number, theme?: Theme): RiftMap {
  const th = theme || r.pick(Object.keys(TN) as Theme[]); const m: RiftMap = { id: uid(), tier, theme: th, mods: [], name: r.pick(ADJ) + ' ' + r.pick(TN[th]), boss: r.pick(riftBosses(tier)), rar: rar ?? (r.chance(.3) ? 2 : r.chance(.6) ? 1 : 0) }; rollRift(m, r); if (tier >= FORE_TIER && rar !== 0 && r.chance(.16)) m.fore = rollFore(tier, r); return m;
}
export function rollRift(m: RiftMap, r: Rng = R) { m.mods = []; const n = [0, 2, 4, 6][m.rar] + (m.rar === 2 ? r.int(0, 1) : 0); for (let i = 0; i < n; i++) addRiftMod(m, r); }
export function addRiftMod(m: RiftMap, r: Rng = R): boolean { const p = Object.values(RMODS).filter(x => x.tier <= m.tier && !m.mods.some(y => y.id === x.id)); if (!p.length || m.mods.length >= 8) return false; m.mods.push({ id: r.pick(p).id, r: r.next() }); return true; }
export interface Payout { q: number; r: number; p: number }
/** loot bonuses of a Rift in percent: quantity, rarity and pack size. From its Tier, its modifiers and its Peril */
export function riftLoot(m: RiftMap, more = 0): Payout { const o = { q: 0, r: 0, p: 0 }; for (const x of m.mods) o[RMODS[x.id].pay] += RMODS[x.id].q * (1 + more / 100); const e = perilLoot(m.peril || 0), f = m.floor || 0; o.q += m.tier * 1.2 + e.q + f * 8; o.r += m.tier * 2 + e.r + f * 12; o.p = Math.min(70, o.p + Math.min(20, m.tier * .5) + e.p); return { q: Math.round(o.q), r: Math.round(o.r), p: Math.round(o.p) }; }
/** the Rift Chart: a small endgame tree that changes what Rifts contain, never raw power */
export interface AtlasNode { id: string; name: string; desc: string; fx: Record<string, number>; x: number; y: number; req: string[]; icon: string; big?: boolean }
export const ATLAS: AtlasNode[] = [];
export function atlasFx(s: Save, k: string): number { let v = 0; for (const id of s.atlas) { const n = ATLAS_BY.get(id); if (n) v += n.fx[k] || 0; } return v + endFx(s, k) + (s.mode === 'rift' && s.rift && !s.rift.floor ? foreFx(s.rift.fore, k) + (s.rift.cell?.fx[k] || 0) : 0); }
export const ATLAS_BY = new Map<string, AtlasNode>();
const T = (branch: number, rows: string) => rows.trim().split('\n').forEach((l, i) => { const [name, icon, fx, desc] = l.split('|'); const id = branch + '_' + i; const a = -Math.PI / 2 + branch * Math.PI / 3; const depth = [0, 1, 1, 2, 3, 3, 4][i], side = [0, -1, 1, 0, -1, 1, 0][i]; const rad = 110 + depth * 88; const an = a + side * 38 / rad * 1.25; const req = [[], ['0'], ['0'], ['1', '2'], ['3'], ['3'], ['4', '5']][i].map(q => branch + '_' + q); const f: Record<string, number> = {}; for (const p of fx.split(',')) { const [k, v] = p.split(':'); f[k] = +v; } const n = { id, name, desc, fx: f, x: Math.cos(an) * rad, y: Math.sin(an) * rad, req, icon, big: i === 3 || i === 6 }; ATLAS.push(n); ATLAS_BY.set(id, n); });
T(0, `Crowded Rifts|legion|packs:15|15% more Monsters in Rifts
Old Blood|star|rares:30|30% more Rare Monsters
Restless|haste|packs:10|10% more Monsters
Champions' Due|giant|rareloot:1|Rare Monsters drop an additional item
Royal Guard|grit|rares:35|35% more Rare Monsters
Swollen Ranks|legion|packs:15|15% more Monsters
Procession of Kings|insight|raremod:1,rares:25|Rare Monsters have an extra modifier, and drop as if 5 levels higher`);
T(1, `Seamstress|hexhit|runes:40|40% more Runes found
Rune Song|star|runes:40|40% more Runes found
Deep Letters|insight|runelvl:12|Runes drop as if from 12 levels higher
Lost Alphabet|prism|runes:60,runeword:1|Bosses always drop a Rune
Careful Hands|crit|craft:20|20% more crafting Motes found
Spare Thread|frugal|craft:20|20% more crafting Motes found
Master Weaver|star|tierup:25|25% chance for Rare items found in Rifts to have one affix a tier higher`);
T(2, `Hunter of Kings|axe|bossloot:1|Bosses drop an additional item
Grudge|fist|bosshp:20,bossloot:1|Bosses have 20% more Life and drop an additional item
Trophies|leech|bossuniq:40|40% more Uniques from Bosses
Crown Collector|giant|bossspecial:60|Boss-only Uniques are 60% more likely
Twin Thrones|mirage|twin:12|12% chance for a second Boss
Old Enmity|hurt|nemesis:40|Nemeses appear 40% more often
Regicide|star|bossloot:2,bosshp:30|Bosses have 30% more Life, and drop 2 more items`);
T(3, `Mapmaker|far|maps:20|20% more Rift Maps found
Steady Course|clock|maps:15|15% more Rift Maps found
Annotated|insight|mapquant:15|Rift modifiers grant 15% more of their bonus
Uncharted|star|mapup:15|Rift Maps found have 15% chance to be one tier higher
Bold Lines|thorns|mapquant:15|Rift modifiers grant 15% more of their bonus
Longer Roads|boot|size:20|Rifts are 20% larger
Edge of the Chart|void|mapup:15,maps:20|Rift Maps are more plentiful and climb faster`);
T(4, `Echo Hunter|echo|echo:20|20% more Legendary Echoes
Listening|aura_eye|echo:20|20% more Legendary Echoes
Louder|star|echoroll:15|Echoes roll 15% higher
Reverberation|cascade|echo:35,echoroll:10|35% more Echoes, rolling 10% higher
Kindred|puppet|gems:30|30% more Threads and Skill sigils
Threadbare|frugal|gems:30|30% more Threads and Skill sigils
The First Voice|prism|uniqpot:1|Uniques found in Rifts have better Potential`);
T(5, `Fracture|void|frac:15|15% chance for a Fracture: waves of monsters pour from a tear
Hairline|expose|frac:10|10% more chance for a Fracture
Wide Open|aoe|fracsize:30|Fractures release 30% more monsters
Undertow|pull|fracloot:40|Fracture monsters drop 40% more
Shrines|totem|shrine:25|25% more Shrines
Pilgrim|aura_war|shrine:25,shrinedur:50|25% more Shrines, and they last 50% longer
All Doors|star|frac:25,fracsize:20|25% more chance for a Fracture, and larger waves`);
/** the older leagues each have a branch of their own between the first six, further out, open from the middle */
export const CORE_CHART = 42; const OLD = (at: number, rows: string) => rows.trim().split('\n').forEach((l, i) => { const [name, icon, fx, desc] = l.split('|'), id = 'L' + at + '_' + i, a = -Math.PI / 2 + (at + .5) * Math.PI / 3, depth = [0, 1, 1, 2][i], side = [0, -1, 1, 0][i], rad = (345 + 275 * Math.floor(at / 6)) + depth * 88, an = a + side * 44 / rad; const f: Record<string, number> = {}; for (const p of fx.split(',')) { const [k, v] = p.split(':'); f[k] = +v; } const n = { id, name, desc, fx: f, x: Math.cos(an) * rad, y: Math.sin(an) * rad, req: [[], ['0'], ['0'], ['1', '2']][i].map(q => 'L' + at + '_' + q), icon, big: i === 3 }; ATLAS.push(n); ATLAS_BY.set(id, n); });
OLD(0, `Kiln Yard|kiln|kiln:30|30% more chance for a Kiln
Long Pour|lens|kilnpay:30|Kilns give 30% more glass
Banked Fire|fire|kiln:30|30% more chance for a Kiln
The Glazier's Road|star|kilnpay:40,kilnomen:70|Kilns give 40% more glass, and Molten Omens are 70% more likely`);
OLD(1, `Game Trail|hart|quarry:30|30% more chance for a pale beast
Fresh Tracks|movement|quarry:30|30% more chance for a pale beast
Salt Lick|leech|quarryomen:40|Pale Omens are 40% more likely
The Huntsman's Wood|star|quarry:40,quarryomen:70|40% more chance for a pale beast, and Pale Omens are 70% more likely`);
OLD(2, `Long Shadows|corona|umbra:30|30% more chance for an Umbra
Almost Night|hexblast|umbra:30|30% more chance for an Umbra
Wax and String|rune|seal:40|Dusk Seals are 40% more likely
The Astronomer's Folly|star|umbra:40,seal:70|40% more chance for an Umbra, and Dusk Seals are 70% more likely`);
OLD(3, `Old Grudges|shield|field:30|30% more chance for a Battlefield
Older Grudges|sword|field:30|30% more chance for a Battlefield
Terms of Surrender|rune|fieldomen:40|Iron Omens are 40% more likely
Both Sides|standard|field:40,fieldomen:70|40% more chance for a Battlefield, and Iron Omens are 70% more likely`);
OLD(4, `Playbill|mask|stage:30|30% more chance for a Stage
Second Night|spotlight|stage:30|30% more chance for a Stage
Ticket Touts|rose|ticket:40|Torn Tickets are 40% more likely
The Whole Company|strings|stage:40,ticket:40,maskmore:30|40% more chance for a Stage, Torn Tickets are 40% more likely, and Masks 30%`);
OLD(5, `Driftwood|ship|wreck:30|30% more chance for a wreck
Low Tide|tide|wreck:30|30% more chance for a wreck
Chartmakers|map|seachart:40|Torn Sea Charts are 40% more likely
The Whole Fleet|anchor|wreck:40,seachart:70|40% more chance for a wreck, and Torn Sea Charts are 70% more likely`);
OLD(6, `Loud Ticking|clock|clock:30|30% more chance for a clock
Louder Ticking|metronome|clock:30|30% more chance for a clock
A Quarter Past Twelve|bell|stroke:40|Thirteenth Strokes are 40% more likely
Every Hour|star|clock:40,stroke:70|40% more chance for a clock, and Thirteenth Strokes are 70% more likely`);
OLD(7, `Ore Veins|ingot|forge:30|30% more chance for a Cold Forge
Warm Ash|fire|forge:30|30% more chance for a Cold Forge
The Coin Tray|coin|coinage:40|Unstruck Coins are 40% more likely
The Guild Road|star|forge:40,coinage:70|40% more chance for a Cold Forge, and Unstruck Coins are 70% more likely`);
OLD(8, `White Edges|map|patch:30|30% more chance for a White Patch
Fraying Paper|map|patch:30|30% more chance for a White Patch
A Clean Copy|scroll|patchmore:40|White Patches give a second Parcel 40% more often
The Survey Office|star|patch:40,patchmore:70|40% more chance for a White Patch, and they give a second Parcel 70% more often`);
OLD(9, `Night Ward|vial|fever:30|30% more chance for a Patient
The Long Corridor|vial|fever:30|30% more chance for a Patient
Second Chart|scroll|feverchart:50|50% more Fever Charts
Visiting Hours|star|fever:40,feverchart:50|40% more chance for a Patient, and 50% more Fever Charts`);
OLD(10, `The Loft|note|choir:30|30% more chance for Choir Stones
A Seventh Voice|note|choir:30|30% more chance for Choir Stones
Loose Leaves|scroll|lastpage:50|50% more Last Pages
Evensong|star|choir:40,lastpage:50|40% more chance for Choir Stones, and 50% more Last Pages`);
OLD(11, `A Second Table|scales|owed:30|30% more chance for a Counting Table
Long Columns|scales|owed:30|30% more chance for a Counting Table
Red Ink|scroll|demand:50|50% more Final Demands
The Head Office|star|owed:40,demand:50|40% more chance for a Counting Table, and 50% more Final Demands`);
OLD(12, `A Second Cocoon|cocoon|moult:30|30% more chance for a Cocoon
Long Threads|cocoon|moult:30|30% more chance for a Cocoon
Left Behind|skin|emptyskin:50|50% more Empty Skins
The Hanging Garden|star|moult:40,emptyskin:50|40% more chance for a Cocoon, and 50% more Empty Skins`);
OLD(13, `A Second Vessel|urn|seam:30|30% more chance for a Vessel
Old Clay|urn|seam:30|30% more chance for a Vessel
Perfect Pieces|crack|flawless:50|50% more Flawless Sherds
The Potter's Field|star|seam:40,flawless:50|40% more chance for a Vessel, and 50% more Flawless Sherds`);
OLD(14, `A Known Road|goblet|guest:30|30% more chance for a Guest
One More for Dinner|goblet|guest:30|30% more chance for a Guest
Walls Have Ears|mask|secret:40|Guests tell you 40% more Secrets
The Butler's Notebook|star|guest:40,secret:40|40% more chance for a Guest, and 40% more Secrets`);
OLD(15, `Clear Skies|comet|star:30|30% more chance for falling stars
No Lamps for Miles|comet|star:30|30% more chance for falling stars
Brighter Than They Look|star|bright:150|Stars are Bright 15% more often
The Observatory|telescope|star:40,darkstar:50|40% more chance for falling stars, and Black Stars are 50% more likely`);
OLD(16, `Vacancies|door|letting:30|30% more chance for people looking for a room
Well-Known Address|door|letting:30|30% more chance for people looking for a room
Peculiar People|polter|quirky:20|20% more of them have a Quirk
The Residents' Association|home|letting:40,latches:30,notices:50|40% more chance for people looking for a room, 30% more Latchkeys, and Eviction Notices are 50% more likely`);
OLD(17, `Request Stop|rails|halt:30|30% more chance for the Night Train to stop
Double Track|rails|halt:30|30% more chance for the Night Train to stop
Coal Yard|coal|coal:40|40% more Coal
The Night Mail|loco|halt:40,grades:10,stubs:50|40% more chance for the Night Train to stop, its Carriages are as good as 10 levels further on, and Unstamped Tickets are 50% more likely`);
OLD(18, `Another Table|cards|dealer:30|30% more chance for a Dealer’s table
High Stakes|dice|dealer:30|30% more chance for a Dealer’s table
Marked Deck|inkpot|marks:60,ink:50|Cards are 60% more likely to be marked, and there is a 50% chance for one more Ink with each card
The Back Room|joker|dealer:40,jokers:60,aces:50|40% more chance for a Dealer’s table, Jokers are 60% more likely, and Torn Aces 50%`);
EXT.registerLoomNodes({ ko: OLD, zl: ATLAS, S3: ATLAS_BY });
export function atlasMods(_s: Save): Mod[] { return []; }
export { M };

OLD(22, `Welt Gate|last|last:30|30% more chance for a Last
A Spare Pattern|last|lastextra:30|30% chance to receive another Pattern
Counter Tools|last|lasttime:6|6 more seconds at the Last
Gusset Toll|last|lastomen:50|50% more chance for a Copper Thimble`);

OLD(23, `Jetty Gate|undertow|undertow:30|30% more chance for a Diving bell
A Spare Manifest|undertow|undertowextra:30|30% chance to receive another Manifest
Towpath Tools|undertow|undertowtime:6|6 more seconds at the Diving bell
Shoal Toll|undertow|undertowomen:50|50% more chance for a Waterlogged Fare`);

OLD(24, `Beak Gate|marrow|marrow:30|30% more chance for a Rib cage
A Spare Bone|marrow|marrowextra:30|30% chance to receive another Bone
Scapula Tools|marrow|marrowtime:6|6 more seconds at the Rib cage
Sternum Toll|marrow|marrowomen:50|50% more chance for a Milk Tooth`);

OLD(25, `Amber Gate|silverprint|silverprint:30|30% more chance for a Lens
A Spare Plate|silverprint|silverprintextra:30|30% chance to receive another Plate
Pearl Tools|silverprint|silverprinttime:6|6 more seconds at the Lens
Sepia Toll|silverprint|silverprintomen:50|50% more chance for a Glass Eye`);

OLD(26, `Matins Gate|tithehour|tithehour:30|30% more chance for a Sundial
A Spare Hour|tithehour|tithehourextra:30|30% chance to receive another Hour
Noon Tools|tithehour|tithehourtime:6|6 more seconds at the Sundial
Vespers Toll|tithehour|tithehouromen:50|50% more chance for a Overdue Minute`);

OLD(27, `Another Bar|strings|strung:30|30% more chance for a Hanging
Box of Limbs|strings|hanglimb:30|30% chance to receive another copy of the Limb
Long Strings|strings|hangtime:10|10 more seconds at the Hanging
Loose Weave|strings|hangend:50|50% more chance for a Loose End`);
