import { M } from '../core/stats.ts';
export type Slot = 'weapon' | 'offhand' | 'helm' | 'body' | 'gloves' | 'boots' | 'belt' | 'amulet' | 'ring' | 'jewel';
export type EqSlot = 'weapon' | 'offhand' | 'helm' | 'body' | 'gloves' | 'boots' | 'belt' | 'amulet' | 'ring1' | 'ring2';
export const EQ_SLOTS: EqSlot[] = ['weapon', 'offhand', 'helm', 'body', 'gloves', 'boots', 'belt', 'amulet', 'ring1', 'ring2'];
export const SLOT_NAME: Record<string, string> = { weapon: 'Weapon', offhand: 'Off-hand', helm: 'Helmet', body: 'Body Armour', gloves: 'Gloves', boots: 'Boots', belt: 'Belt', amulet: 'Amulet', ring: 'Ring', ring1: 'Ring', ring2: 'Ring', jewel: 'Jewel' };
export type WClass = 'sword' | 'axe' | 'dagger' | 'mace' | 'greatsword' | 'bow' | 'staff' | 'wand' | 'shield' | 'focus' | 'quiver' | '';
export const TWO_HAND = new Set(['mace', 'greatsword', 'bow', 'staff']);
export const MELEE = new Set(['sword', 'axe', 'dagger', 'mace', 'greatsword', 'staff']);
export const CLASS_NAME: Record<string, string> = { sword: 'Sword', axe: 'Axe', dagger: 'Dagger', mace: 'Great Mace', greatsword: 'Greatsword', bow: 'Bow', staff: 'Staff', wand: 'Wand', shield: 'Shield', focus: 'Focus', quiver: 'Quiver' };
export interface Base { id: string; name: string; slot: Slot; cls: WClass; lvl: number; attr: string; impl: string; dmg?: number; aps?: number; crit?: number; arm?: number; eva?: number; ward?: number; block?: number }
export const BASES: Record<string, Base> = {};
const TL = [1, 14, 30, 48, 66];
/** weapon damage per tier */
const WD = [7, 24, 70, 170, 340];
const DEF = [14, 70, 190, 400, 720];
function fam(slot: Slot, cls: WClass, attr: string, names: string[], impl: (i: number) => string, o: { dm?: number; aps?: number; crit?: number; a?: number; e?: number; w?: number; block?: number } = {}) {
  names.forEach((n, i) => {
    const id = (cls || slot) + '_' + attr + '_' + i; const im = impl(i); if (im) M(im);
    BASES[id] = { id, name: n, slot, cls, lvl: TL[i], attr, impl: im, dmg: o.dm ? Math.round(WD[i] * o.dm) : undefined, aps: o.aps, crit: o.crit, arm: o.a ? Math.round(DEF[i] * o.a) : undefined, eva: o.e ? Math.round(DEF[i] * o.e) : undefined, ward: o.w ? Math.round([8, 28, 62, 115, 180][i] * o.w) : undefined, block: o.block };
  });
}
const V = (a: number[]) => (i: number) => a[i];
fam('weapon', 'sword', 'dex', ['Tin Falchion', 'Duskblade', 'Reaver Sabre', 'Moonsteel Edge', 'Oathbreaker'], i => `flat critmulti ${V([10, 13, 16, 20, 25])(i)}`, { dm: 1, aps: 1.45, crit: 6 });
fam('weapon', 'axe', 'str', ['Hatchet', 'Bone Cleaver', 'Warsplitter', 'Gorefang', 'Headtaker'], i => `flat bleed ${V([15, 18, 21, 25, 30])(i)}`, { dm: 1.15, aps: 1.25, crit: 5 });
fam('weapon', 'dagger', 'int', ['Shiv', 'Needle', 'Ritual Knife', 'Whisperfang', 'Soulpiercer'], i => `inc crit ${V([25, 32, 40, 48, 60])(i)}; inc damage ${V([10, 20, 32, 46, 60])(i)} spell`, { dm: .8, aps: 1.55, crit: 8 });
fam('weapon', 'mace', 'str', ['Stone Maul', 'Bell Hammer', 'Ruinmaul', 'Tombbreaker', 'Worldhammer'], i => `flat stunhit ${V([12, 14, 16, 18, 22])(i)}; inc aoe ${V([6, 8, 10, 12, 15])(i)}`, { dm: 2.1, aps: 1, crit: 5 });
fam('weapon', 'greatsword', 'str', ['Longblade', 'Mourning Edge', 'Titan Claymore', 'Dreadcleaver', 'Kingsfall'], i => `more damage ${V([5, 6, 7, 8, 10])(i)} melee`, { dm: 1.8, aps: 1.2, crit: 6 });
fam('weapon', 'bow', 'dex', ['Hunting Bow', 'Thornbow', 'Stormstring', 'Widowmaker Bow', 'Skyrender'], i => `inc projspeed ${V([10, 14, 18, 22, 28])(i)}`, { dm: 1.65, aps: 1.3, crit: 6 });
fam('weapon', 'staff', 'int', ['Gnarled Staff', 'Embered Staff', 'Runewood Staff', 'Astral Staff', 'Staff of Endings'], i => `inc damage ${V([22, 45, 72, 105, 140])(i)} spell; inc aoe ${V([5, 7, 9, 12, 15])(i)}`, { dm: 1.5, aps: 1.1, crit: 7 });
fam('weapon', 'wand', 'int', ['Driftwood Wand', 'Bone Wand', 'Crystal Wand', 'Whisperwood', 'Voidglass Wand'], i => `inc damage ${V([12, 26, 42, 60, 80])(i)} spell; inc speed ${V([3, 4, 5, 7, 9])(i)} spell`, { dm: .7, aps: 1.4, crit: 7 });
fam('offhand', 'shield', 'str', ['Plank Shield', 'Iron Kite', 'Warded Bulwark', 'Sunsteel Aegis', 'Aegis of the Last'], () => '', { a: 1, block: 24 });
fam('offhand', 'focus', 'int', ['Cracked Orb', 'Seer Stone', 'Bound Tome', 'Living Idol', 'Eye of the Rift'], i => `inc damage ${V([10, 22, 35, 50, 66])(i)} spell; inc manaregen ${V([10, 14, 18, 24, 30])(i)}`, { w: 1 });
fam('offhand', 'quiver', 'dex', ['Hide Quiver', 'Barbed Quiver', 'Feathered Quiver', 'Venom Quiver', 'Quiver of Stars'], i => `inc speed ${V([5, 6, 8, 10, 12])(i)} attack; inc damage ${V([10, 20, 30, 42, 55])(i)} projectile`, {});
for (const [slot, m, nm] of [['helm', .55, [['Iron Cap', 'Visored Helm', 'War Helm', 'Dread Helm', 'Crown of Iron'], ['Leather Hood', 'Stalker Hood', 'Raven Mask', 'Shade Mask', 'Phantom Hood'], ['Cloth Circlet', 'Bone Circlet', 'Seer Circlet', 'Star Circlet', 'Void Diadem']]], ['body', 1.5, [['Chain Vest', 'Splint Mail', 'Warplate', 'Siege Plate', 'Titan Plate'], ['Hide Vest', 'Studded Coat', 'Nightweave', 'Wyrmhide', 'Shadowskin'], ['Acolyte Robe', 'Silk Robe', 'Runed Robe', 'Astral Vestment', 'Riftweave Robe']]], ['gloves', .4, [['Iron Gauntlets', 'Plated Gauntlets', 'War Fists', 'Dread Grips', 'Titan Grips'], ['Hide Gloves', 'Stalker Gloves', 'Raven Claws', 'Shade Grips', 'Phantom Hands'], ['Cloth Wraps', 'Silk Gloves', 'Seer Gloves', 'Star Wraps', 'Void Touch']]], ['boots', .4, [['Iron Boots', 'Plated Greaves', 'War Treads', 'Dread Greaves', 'Titan Greaves'], ['Hide Boots', 'Stalker Boots', 'Raven Steps', 'Shade Steps', 'Phantom Tread'], ['Cloth Slippers', 'Silk Slippers', 'Seer Sandals', 'Star Sandals', 'Void Walkers']]]] as [Slot, number, string[][]][]) {
  const im = slot === 'boots' ? (i: number) => `inc movespeed ${[8, 11, 14, 17, 20][i]}` : () => '';
  fam(slot, '', 'str', nm[0], im, { a: m }); fam(slot, '', 'dex', nm[1], im, { e: m }); fam(slot, '', 'int', nm[2], im, { w: m * .9 });
}
fam('belt', '', 'str', ['Rope Belt', 'Leather Belt', 'Studded Belt', 'Champion Belt', 'Titan Girdle'], i => `flat life ${V([12, 25, 42, 62, 85])(i)}`);
fam('belt', '', 'int', ['Woven Sash', 'Silk Sash', 'Runed Sash', 'Astral Sash', 'Riftweave Sash'], i => `flat ward ${V([8, 18, 32, 50, 70])(i)}`);
fam('amulet', '', 'str', ['Coral Amulet', 'Garnet Amulet', 'Ruby Amulet', 'Blood Amulet', 'Heartstone'], i => `flat str ${V([10, 16, 24, 32, 42])(i)}; flat regen ${V([1, 4, 9, 17, 28])(i)}`);
fam('amulet', '', 'dex', ['Jade Amulet', 'Fang Amulet', 'Emerald Amulet', 'Serpent Amulet', 'Eye of Jade'], i => `flat dex ${V([10, 16, 24, 32, 42])(i)}; inc crit ${V([8, 12, 16, 20, 26])(i)}`);
fam('amulet', '', 'int', ['Lapis Amulet', 'Azure Amulet', 'Sapphire Amulet', 'Star Amulet', 'Tear of the Loom'], i => `flat int ${V([10, 16, 24, 32, 42])(i)}; inc manaregen ${V([10, 15, 20, 26, 34])(i)}`);
fam('ring', '', 'str', ['Ember Ring', 'Coal Ring', 'Ruby Ring', 'Pyre Ring', 'Sunheart Ring'], i => `flat res_fire ${V([12, 16, 20, 24, 30])(i)}`);
fam('ring', '', 'dex', ['Frost Ring', 'Ice Ring', 'Sapphire Ring', 'Glacier Ring', 'Winterheart Ring'], i => `flat res_cold ${V([12, 16, 20, 24, 30])(i)}`);
fam('ring', '', 'int', ['Spark Ring', 'Storm Ring', 'Topaz Ring', 'Tempest Ring', 'Stormheart Ring'], i => `flat res_light ${V([12, 16, 20, 24, 30])(i)}`);
fam('ring', '', 'void', ['Gloom Ring', 'Hollow Ring', 'Amethyst Ring', 'Rift Ring', 'Voidheart Ring'], i => `flat res_void ${V([8, 11, 14, 17, 21])(i)}`);
const jw = (id: string, name: string) => { BASES[id] = { id, name, slot: 'jewel', cls: '', lvl: 20, attr: id.slice(6), impl: '' }; };
jw('jewel_str', 'Crimson Knot'); jw('jewel_dex', 'Viridian Knot'); jw('jewel_int', 'Cobalt Knot');
export const BASE_LIST = Object.values(BASES);

// ------------------------------------------------------------------ affixes
export const TIER_LVL = [1, 8, 18, 30, 42, 54, 66, 76, 86, 100];
const LIN = [.14, .24, .35, .46, .58, .7, .85, 1, 1.2, 1.45];
const EXP = [.012, .035, .08, .16, .28, .45, .7, 1, 1.3, 1.65];
export const MAX_CRAFT_TIER = 8;
export interface Affix { id: string; pre: boolean; name: string; group: string; slots: string[]; w: number; mods: string; exp: boolean; tags: string[]; step?: boolean }
export const AFFIX: Record<string, Affix> = {};
/** slot tokens: slot names, weapon classes, or groups */
const GROUPS: Record<string, string[]> = {
  wmelee: ['sword', 'axe', 'dagger', 'mace', 'greatsword'], wspell: ['staff', 'wand', 'dagger', 'focus'], watk: ['sword', 'axe', 'dagger', 'mace', 'greatsword', 'bow'], wall: ['sword', 'axe', 'dagger', 'mace', 'greatsword', 'bow', 'staff', 'wand'],
  armour: ['helm', 'body', 'gloves', 'boots', 'shield'], jewelry: ['amulet', 'ring'], gear: ['helm', 'body', 'gloves', 'boots', 'belt', 'shield', 'amulet', 'ring'],
};
const af = (id: string, ps: 'P' | 'S', name: string, slots: string, w: number, mods: string, tags = '', o: { exp?: boolean; step?: boolean; group?: string } = {}) => {
  M(mods); const sl = slots.split(' ').flatMap(s => GROUPS[s] || [s]); AFFIX[id] = { id, pre: ps === 'P', name, group: o.group || id, slots: sl, w, mods, exp: !!o.exp, step: o.step, tags: tags.split(' ').filter(Boolean) };
};
// weapons
af('wphys', 'P', 'Cruel', 'watk', 100, 'inc wdmg 170', 'phys attack');
af('wfire', 'P', 'Blazing', 'watk', 70, 'flat added_fire 160 attack', 'fire attack', { exp: true });
af('wcold', 'P', 'Frigid', 'watk', 70, 'flat added_cold 145 attack', 'cold attack', { exp: true });
af('wlight', 'P', 'Crackling', 'watk', 70, 'flat added_light 175 attack', 'light attack', { exp: true });
af('wvoid', 'P', 'Hollowed', 'watk', 50, 'flat added_void 130 attack', 'void attack', { exp: true });
af('wspeed', 'S', 'of Haste', 'watk', 80, 'inc wspeed 27', 'speed attack');
af('wcrit', 'S', 'of Precision', 'watk', 70, 'inc wcrit 60', 'crit attack');
af('spelldmg', 'P', "Archmage's", 'wspell', 100, 'inc damage 125 spell', 'spell');
af('sfire', 'P', 'Pyromantic', 'wspell', 60, 'inc damage 120 fire; flat ignite 20', 'fire spell');
af('scold', 'P', 'Cryomantic', 'wspell', 60, 'inc damage 120 cold; flat freeze 10', 'cold spell');
af('slight', 'P', 'Voltaic', 'wspell', 60, 'inc damage 120 light; flat shock 15', 'light spell');
af('svoid', 'P', 'Abyssal', 'wspell', 60, 'inc damage 120 void; flat poison 20', 'void spell');
af('sdot', 'P', 'Withering', 'wspell bow', 55, 'inc damage 115 dot', 'dot');
af('sminion', 'P', "Overlord's", 'staff wand focus', 55, 'inc damage 125 minion', 'minion');
af('scast', 'S', 'of Casting', 'wspell', 80, 'inc speed 32 spell', 'speed spell');
af('scrit', 'S', 'of Insight', 'wspell', 70, 'inc crit 100 spell', 'crit spell');
af('wcm', 'S', 'of Ruin', 'wall focus', 60, 'flat critmulti 40', 'crit');
af('wlevel', 'S', 'of Mastery', 'staff wand bow', 22, 'flat level 3', 'spell attack', { step: true });
af('wmlevel', 'S', 'of the Warmaster', 'wmelee', 22, 'flat level 3', 'attack', { step: true });
af('bproj', 'S', 'of Splitting', 'bow quiver', 16, 'flat proj 1', 'projectile', { step: true });
af('bpierce', 'S', 'of Skewering', 'bow quiver', 45, 'flat pierce 3 projectile', 'projectile', { step: true });
af('wcull', 'S', 'of the Headsman', 'axe greatsword mace', 25, 'flat cull 10', 'attack');
// added damage on accessories
for (const [e, n] of [['phys', 'Honed'], ['fire', 'Smouldering'], ['cold', 'Chilling'], ['light', 'Sparking'], ['void', 'Murky']]) af('a' + e, 'P', n, 'gloves ring amulet quiver', 45, `flat added_${e} ${e === 'light' ? 34 : e === 'phys' ? 24 : 28}`, e, { exp: true });
for (const [e, n] of [['phys', 'Brutal'], ['fire', 'Fiery'], ['cold', 'Icy'], ['light', 'Charged'], ['void', 'Dark']]) af('i' + e, 'P', n, 'amulet ring helm focus', 38, `inc damage 42 ${e}`, e);
af('iarea', 'P', 'Sweeping', 'amulet helm gloves', 35, 'inc aoe 26', 'area');
af('iproj', 'P', "Fletcher's", 'amulet gloves quiver', 40, 'inc damage 45 projectile', 'projectile');
af('idot', 'P', 'Festering', 'amulet gloves belt ring', 40, 'inc damage 45 dot', 'dot');
af('iminion', 'P', "Shepherd's", 'amulet helm ring', 40, 'inc damage 45 minion; inc minionlife 30', 'minion');
// defences
af('life', 'P', 'Vital', 'gear', 130, 'flat life 115', 'life');
af('lifepct', 'P', "Colossus'", 'body belt', 30, 'inc life 11', 'life');
af('ward', 'P', 'Warded', 'gear focus', 85, 'flat ward 70', 'ward');
af('wardpct', 'P', 'Luminous', 'body helm shield focus', 45, 'inc ward 42', 'ward');
af('arm', 'P', 'Plated', 'armour belt', 70, 'flat armour 620', 'armour', { exp: true });
af('armpct', 'P', 'Fortified', 'armour', 45, 'inc armour 45', 'armour');
af('eva', 'P', 'Evasive', 'armour belt', 70, 'flat evasion 620', 'evasion', { exp: true });
af('evapct', 'P', 'Shadowed', 'armour', 45, 'inc evasion 45', 'evasion');
af('mana', 'P', 'Azure', 'gear focus wand staff', 55, 'flat mana 95', 'mana');
af('rfire', 'S', 'of Embers', 'gear quiver', 90, 'flat res_fire 45', 'res fire'); af('rcold', 'S', 'of Frost', 'gear quiver', 90, 'flat res_cold 45', 'res cold'); af('rlight', 'S', 'of Storms', 'gear quiver', 90, 'flat res_light 45', 'res light'); af('rvoid', 'S', 'of the Hollow', 'gear quiver', 55, 'flat res_void 34', 'res void');
af('rall', 'S', 'of the Prism', 'jewelry shield body', 30, 'flat res_all 18', 'res');
af('sstr', 'S', 'of the Ox', 'gear', 50, 'flat str 52', 'attr'); af('sdex', 'S', 'of the Fox', 'gear quiver', 50, 'flat dex 52', 'attr'); af('sint', 'S', 'of the Owl', 'gear focus', 50, 'flat int 52', 'attr');
af('regen', 'S', 'of Renewal', 'body belt amulet boots ring', 45, 'flat regen 34', 'life', { exp: true });
af('manaregen', 'S', 'of Clarity', 'amulet ring helm wand staff focus', 50, 'inc manaregen 65', 'mana');
af('wardrec', 'S', 'of Weaving', 'body helm focus gloves', 35, 'inc wardregen 50', 'ward');
af('leech', 'S', 'of the Leech', 'gloves ring amulet', 32, 'flat leech 1.2', 'life');
af('lok', 'S', 'of Reaping', 'gloves ring wall', 35, 'flat lifekill 26; flat manakill 6', 'life', { exp: true });
af('ms', 'S', 'of Swiftness', 'boots', 110, 'inc movespeed 30', 'speed');
af('atkspd', 'S', 'of Alacrity', 'gloves ring quiver', 45, 'inc speed 13 attack', 'speed attack'); af('castspd', 'S', 'of Fluency', 'gloves ring amulet', 45, 'inc speed 13 spell', 'speed spell');
af('gcrit', 'S', 'of Focus', 'gloves amulet ring helm quiver', 50, 'inc crit 38', 'crit'); af('gcm', 'S', 'of Fury', 'amulet gloves quiver', 42, 'flat critmulti 28', 'crit');
af('cdr', 'S', 'of Urgency', 'boots helm belt focus', 40, 'inc cdr 22', 'speed'); af('dur', 'S', 'of Permanence', 'belt helm amulet', 35, 'inc duration 28', 'dot');
af('ailch', 'S', 'of Affliction', 'gloves ring quiver', 38, 'flat ignite 16; flat shock 16; flat freeze 8', 'fire cold light'); af('poich', 'S', 'of Venom', 'gloves ring quiver', 35, 'flat poison 30', 'dot void'); af('blch', 'S', 'of Bloodletting', 'gloves ring quiver', 35, 'flat bleed 30', 'dot phys');
af('spirit', 'S', 'of Communion', 'amulet body helm', 26, 'flat spirit 28', 'aura');
af('minspd', 'S', 'of the Pack', 'gloves boots ring focus', 30, 'inc minionspeed 24', 'minion');
af('minmax', 'S', 'of the Horde', 'helm staff wand', 13, 'flat minions 2', 'minion', { step: true });
af('blockc', 'S', 'of Deflection', 'shield', 80, 'flat block 14', 'armour'); af('thorn', 'S', 'of Thorns', 'shield body belt', 25, 'flat thorns 260', 'armour', { exp: true });
af('raritys', 'S', 'of Fortune', 'ring amulet boots', 22, 'inc rarity 40', 'loot');
af('hexe', 'S', 'of Malice', 'helm focus wand', 22, 'inc hexeff 28', 'void');
af('auraf', 'S', 'of Resonance', 'helm shield body', 18, 'inc auraeff 20', 'aura');
// jewels
const J = (id: string, ps: 'P' | 'S', name: string, w: number, mods: string, tags: string) => af('j_' + id, ps, name, 'jewel', w, mods, tags);
J('fire', 'P', 'Ember', 50, 'inc damage 26 fire', 'fire'); J('cold', 'P', 'Rime', 50, 'inc damage 26 cold', 'cold'); J('light', 'P', 'Storm', 50, 'inc damage 26 light', 'light'); J('void', 'P', 'Void', 50, 'inc damage 26 void', 'void'); J('phys', 'P', 'Iron', 50, 'inc damage 26 phys', 'phys');
J('proj', 'P', 'Flighted', 45, 'inc damage 24 projectile; inc projspeed 10', 'projectile'); J('area', 'P', 'Vast', 45, 'inc aoe 13; inc damage 12 area', 'area'); J('dot', 'P', 'Withered', 45, 'inc damage 26 dot', 'dot'); J('min', 'P', 'Bonded', 45, 'inc damage 24 minion', 'minion');
J('life', 'P', 'Hearty', 60, 'inc life 7', 'life'); J('ward', 'P', 'Shining', 50, 'inc ward 13', 'ward'); J('trig', 'P', 'Echoing', 20, 'inc damage 30 trigger; inc cdr 9', 'trigger'); J('tot', 'P', 'Carved', 20, 'inc damage 30 totem', 'totem');
J('crit', 'S', 'of Eyes', 50, 'inc crit 24', 'crit'); J('cm', 'S', 'of Fangs', 40, 'flat critmulti 16', 'crit'); J('spd', 'S', 'of Tempo', 40, 'inc speed 6', 'speed'); J('res', 'S', 'of Balance', 45, 'flat res_all 10', 'res'); J('dur', 'S', 'of Ages', 35, 'inc duration 16', 'dot'); J('ms', 'S', 'of Wind', 30, 'inc movespeed 6', 'speed'); J('aur', 'S', 'of Chorus', 18, 'inc auraeff 8', 'aura'); J('ail', 'S', 'of Sickness', 30, 'inc ailspeed 9', 'dot'); J('chg', 'S', 'of Charges', 20, 'inc chargedur 30; inc damage 3 ?perfury', 'crit');
export const AFFIX_LIST = Object.values(AFFIX);
export function affixVal(a: Affix, tier: number): number { return a.step ? 0 : (a.exp ? EXP : LIN)[tier - 1]; }
export const stepVal = (max: number, tier: number) => tier >= 9 ? max + 1 : Math.max(1, Math.ceil(max * tier / 8));
