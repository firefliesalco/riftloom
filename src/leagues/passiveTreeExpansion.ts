import { tidyTree } from './treeTidy.ts';
export type RawPassiveNode = [
  number, // x
  number, // y
  string, // type: travel | small | notable | keystone | jewel | start | gone
  string, // name
  string, // mods (ae DSL)
  number[], // adj (bidirectional indices)
  string, // icon
  number | null, // cluster index into cU
  string | null, // cls
  string | null // desc
];

export interface RawClusterMeta {
  name: string;
  x: number;
  y: number;
  r: number;
  sec: string;
}

interface NotableDef {
  name: string;
  mods: string;
  icon: string;
}

interface ClusterTemplate {
  name: string;
  smallName: string;
  smallMods: string;
  smallIcon: string;
  notables: [NotableDef, NotableDef, NotableDef];
  sec: string;
}

interface KeystoneTemplate {
  name: string;
  mods: string;
  icon: string;
  desc: string;
  sec: string;
}

// Sector codes match Riftloom core exactly: I, ID, D, SD, S, SI
const SECTOR_CLUSTERS: Record<string, ClusterTemplate[]> = {
  // -90 deg: Intelligence (Arcane, Elemental, Ward, Mana)
  I: [
    {
      name: 'Deep Pyre',
      smallName: 'Ashen Study',
      smallMods: 'inc damage 10 fire; flat ignite 6',
      smallIcon: 'fire',
      notables: [
        { name: 'Kilnheart', mods: 'inc damage 28 fire; flat igniteblast 8; flat pen 4', icon: 'wildfire' },
        { name: 'White Cinder', mods: 'more damage 6 fire; flat prolif 1; inc aoe 10', icon: 'fire' },
        { name: 'Draught of Embers', mods: 'inc damage 24 fire; inc ailspeed 10; inc duration 12', icon: 'wildfire' },
      ],
      sec: 'I',
    },
    {
      name: 'Glacial Spire',
      smallName: 'Hoarfrost Lore',
      smallMods: 'inc damage 10 cold; flat freeze 5',
      smallIcon: 'cold',
      notables: [
        { name: 'Rime Crown', mods: 'inc damage 28 cold; flat shatter 14; flat pen 4', icon: 'freeze' },
        { name: 'Still Winter', mods: 'more damage 6 cold; inc chilleff 20; inc ward 12', icon: 'cold' },
        { name: 'Black Frost', mods: 'inc damage 26 cold; flat freeze 18; inc aoe 12', icon: 'freeze' },
      ],
      sec: 'I',
    },
    {
      name: 'High Voltage',
      smallName: 'Arc Conduct',
      smallMods: 'inc damage 10 light; flat shock 6',
      smallIcon: 'light',
      notables: [
        { name: 'Fulmination', mods: 'inc damage 28 light; flat shockblast 8; flat pen 4', icon: 'zap' },
        { name: 'Live Wire', mods: 'more damage 6 light; inc speed 6; inc shockeff 18', icon: 'shock' },
        { name: 'Step Potential', mods: 'inc damage 24 light; flat chain 1; inc crit 16', icon: 'zap' },
      ],
      sec: 'I',
    },
    {
      name: 'Aegis Weave',
      smallName: 'Layered Ward',
      smallMods: 'inc ward 11; inc wardregen 8',
      smallIcon: 'aura_ward',
      notables: [
        { name: 'Glass Bastion', mods: 'inc ward 30; flat wardkill 10; flat res_all 6', icon: 'aura_ward' },
        { name: 'Unbroken Pane', mods: 'inc ward 24; more damage 6 ?ward; inc wardregen 20', icon: 'prism' },
        { name: 'Vellum Shell', mods: 'flat ward 90; inc ward 20; flat spellblock 4', icon: 'aura_ward' },
      ],
      sec: 'I',
    },
    {
      name: 'Grand Foundry',
      smallName: 'Cast Bronze',
      smallMods: 'inc damage 9 spell; inc aoe 6',
      smallIcon: 'aoe',
      notables: [
        { name: 'Great Bell', mods: 'inc aoe 18; inc damage 26 spell; flat stunhit 20', icon: 'nova' },
        { name: 'Resonant Arc', mods: 'flat echo 1; more damage -10; inc speed 10', icon: 'echo' },
        { name: 'Overtones', mods: 'inc damage 24 spell; inc aoe 14; inc cdr 8', icon: 'nova' },
      ],
      sec: 'I',
    },
    {
      name: 'Well of Ink',
      smallName: 'Arcane Reserve',
      smallMods: 'inc mana 10; inc manaregen 12',
      smallIcon: 'mana',
      notables: [
        { name: 'Deep Inkwell', mods: 'inc mana 26; flat manakill 12; more cost -10', icon: 'frugal' },
        { name: 'Third Reading', mods: 'inc damage 24 spell; inc cdr 10; flat maxinsight 1', icon: 'insight' },
        { name: 'Margin Gloss', mods: 'inc manaregen 28; inc speed 8; inc ward 14', icon: 'mana' },
      ],
      sec: 'I',
    },
    {
      name: 'Refraction',
      smallName: 'Prism Study',
      smallMods: 'inc damage 9 ele; inc crit 10',
      smallIcon: 'prism',
      notables: [
        { name: 'Split Beam', mods: 'inc damage 26 ele; flat pen 5; inc crit 20', icon: 'pen' },
        { name: 'Chromatic Drift', mods: 'flat gain_fire_cold 10; flat gain_cold_light 10; inc speed 6', icon: 'prism' },
        { name: 'Lensmaker', mods: 'inc aoe 14; flat critmulti 18; inc damage 18 spell', icon: 'star' },
      ],
      sec: 'I',
    },
  ],
  // -30 deg: Int-Dex (Void, DoT, Minions, Hexes, Wax)
  ID: [
    {
      name: 'Abyssal Fold',
      smallName: 'Void Thread',
      smallMods: 'inc damage 10 void; inc duration 5',
      smallIcon: 'void',
      notables: [
        { name: 'Eventide', mods: 'inc damage 28 void; flat expose 6; flat pen 4', icon: 'tovoid' },
        { name: 'Hollow Echo', mods: 'more damage 6 void; inc aoe 12; flat cull 4', icon: 'void' },
        { name: 'Null Seam', mods: 'inc damage 24 void; inc cdr 10; flat res_void 16', icon: 'tovoid' },
      ],
      sec: 'ID',
    },
    {
      name: 'Blight Harvest',
      smallName: 'Creeping Venom',
      smallMods: 'inc damage 10 dot; flat poison 6',
      smallIcon: 'venom',
      notables: [
        { name: 'Black Bile', mods: 'inc damage 30 dot; inc ailspeed 12; flat spread 1', icon: 'contagion' },
        { name: 'Slow Ruin', mods: 'more damage 6 dot; inc duration 18; flat poison 18', icon: 'swiftdot' },
        { name: 'Bitter Sap', mods: 'inc damage 26 dot; flat expose 6; inc aoe 12', icon: 'venom' },
      ],
      sec: 'ID',
    },
    {
      name: 'Waxen Host',
      smallName: 'Moulded Choir',
      smallMods: 'inc damage 10 minion; inc minionlife 10',
      smallIcon: 'bones',
      notables: [
        { name: 'Living Archive', mods: 'flat minions 1; inc damage 26 minion; inc minionspeed 10', icon: 'legion' },
        { name: 'Tallow Burst', mods: 'flat minionexplode 20; inc minionlife 25; inc aoe 12', icon: 'pact' },
        { name: 'Votive Ranks', mods: 'inc damage 28 minion; inc minionlife 20; flat res_all 5', icon: 'bones' },
      ],
      sec: 'ID',
    },
    {
      name: 'Hex Ledger',
      smallName: 'Whispered Seal',
      smallMods: 'inc hexeff 8; inc damage 8 spell',
      smallIcon: 'hex_void',
      notables: [
        { name: 'Double Verdict', mods: 'flat hexmax 1; inc hexeff 18; flat hexhit 12', icon: 'hex_frail' },
        { name: 'Malediction', mods: 'inc damage 26 dot; inc duration 15; flat expose 6', icon: 'hexhit' },
        { name: 'Sealed Writ', mods: 'inc hexeff 22; inc cdr 10; inc ward 16', icon: 'hex_void' },
      ],
      sec: 'ID',
    },
    {
      name: 'Shadow Step',
      smallName: 'Duskstride',
      smallMods: 'inc evasion 10; inc movespeed 3',
      smallIcon: 'boot',
      notables: [
        { name: 'Mistwalker', mods: 'inc evasion 28; flat dodge 4; inc movespeed 8', icon: 'mirage' },
        { name: 'Night Watch', mods: 'inc crit 22; inc ward 18; flat res_void 16', icon: 'crit' },
        { name: 'Slipknot', mods: 'inc speed 10; inc evasion 24; flat cull 5', icon: 'boot' },
      ],
      sec: 'ID',
    },
    {
      name: 'Wick & Ash',
      smallName: 'Cold Tallow',
      smallMods: 'inc damage 9 dot; inc ward 8',
      smallIcon: 'aura_ward',
      notables: [
        { name: 'Dipped Seal', mods: 'inc ward 24; inc damage 24 dot; flat wardkill 8', icon: 'aura_ward' },
        { name: 'Smoke Trail', mods: 'inc duration 16; inc movespeed 6; flat dodge 4', icon: 'mirage' },
        { name: 'Quiet Pyre', mods: 'more damage 6 dot; inc ailspeed 10; flat res_all 5', icon: 'swiftdot' },
      ],
      sec: 'ID',
    },
  ],
  // 30 deg: Dexterity (Projectiles, Crit, Speed, Salt Meridian)
  D: [
    {
      name: 'True Bearing',
      smallName: 'Long Shot',
      smallMods: 'inc damage 10 projectile; inc projspeed 8',
      smallIcon: 'arrows',
      notables: [
        { name: 'Meridian Line', mods: 'flat pierce 2 projectile; inc damage 26 projectile; flat farshot 14', icon: 'pierce' },
        { name: 'Crosswind', mods: 'flat proj 1; more damage -6; inc speed 10', icon: 'volley' },
        { name: 'Dead Reckoning', mods: 'inc damage 28 projectile; inc projspeed 20; inc crit 18', icon: 'arrows' },
      ],
      sec: 'D',
    },
    {
      name: 'Keen Edge',
      smallName: 'Razor Focus',
      smallMods: 'inc crit 15; flat critmulti 5',
      smallIcon: 'crit',
      notables: [
        { name: 'Heartseeker', mods: 'inc crit 35; flat critmulti 18; flat twicecrit 4', icon: 'critdmg' },
        { name: 'Cold Calculation', mods: 'flat critmulti 24; flat cull 5; inc speed 6', icon: 'axe' },
        { name: 'Hairline', mods: 'inc crit 30; inc damage 20 projectile; inc movespeed 5', icon: 'crit' },
      ],
      sec: 'D',
    },
    {
      name: 'Salt Gale',
      smallName: 'Brine Runner',
      smallMods: 'inc speed 4; inc movespeed 3',
      smallIcon: 'haste',
      notables: [
        { name: 'Trade Wind', mods: 'inc speed 12; inc movespeed 10; inc evasion 20', icon: 'swift' },
        { name: 'Quickening', mods: 'inc cdr 12; inc speed 8; flat surgekill 14', icon: 'cdr' },
        { name: 'Squall Line', mods: 'inc speed 10; inc damage 22 attack; inc projspeed 16', icon: 'haste' },
      ],
      sec: 'D',
    },
    {
      name: 'Forked Quiver',
      smallName: 'Split Flight',
      smallMods: 'inc damage 9 projectile; inc crit 10',
      smallIcon: 'fork',
      notables: [
        { name: 'Shattered Flight', mods: 'flat fork 1; flat chain 1; inc damage 18 projectile', icon: 'chain' },
        { name: 'Homeward Bolt', mods: 'flat ret 1; inc damage 22 projectile; inc projspeed 16', icon: 'return' },
        { name: 'Skimming Stone', mods: 'flat chain 1; inc speed 8; inc crit 22', icon: 'fork' },
      ],
      sec: 'D',
    },
    {
      name: 'Evasive Art',
      smallName: 'Nimble Foot',
      smallMods: 'inc evasion 12; flat life 16',
      smallIcon: 'boot',
      notables: [
        { name: 'Ghost Step', mods: 'inc evasion 32; flat dodge 5; flat res_all 6', icon: 'mirage' },
        { name: 'Second Wind', mods: 'inc life 10; inc recovery 16; inc movespeed 6', icon: 'heart' },
        { name: 'Loose Stance', mods: 'inc evasion 28; inc speed 8; flat lifekill 12', icon: 'boot' },
      ],
      sec: 'D',
    },
    {
      name: 'Tide Chart',
      smallName: 'Sounding Line',
      smallMods: 'inc damage 9 cold; inc evasion 9',
      smallIcon: 'cold',
      notables: [
        { name: 'Brine Edge', mods: 'flat conv_phys_cold 40; inc damage 24 cold; flat freeze 14', icon: 'tocold' },
        { name: 'Sea Fog', mods: 'inc evasion 26; inc chilleff 20; flat dodge 4', icon: 'cold' },
        { name: 'Driftwood', mods: 'inc speed 10; inc damage 22 projectile; flat res_cold 18', icon: 'swift' },
      ],
      sec: 'D',
    },
  ],
  // 90 deg: Str-Dex (Melee, Bleed, Leech, Fury) — matches core sec:"SD"
  SD: [
    {
      name: 'Crimson Arc',
      smallName: 'Rending Cut',
      smallMods: 'inc damage 10 melee; flat bleed 6',
      smallIcon: 'slash',
      notables: [
        { name: 'Open Vein', mods: 'inc damage 28 melee; flat bleed 22; flat bleedburst 8', icon: 'bleed' },
        { name: 'Whirling Steel', mods: 'inc speed 10; inc aoe 14; inc damage 20 melee', icon: 'spin' },
        { name: 'Serrated Sweep', mods: 'inc damage 26 melee; flat bleed 16; inc ailspeed 10', icon: 'slash' },
      ],
      sec: 'SD',
    },
    {
      name: 'Blood Drinker',
      smallName: 'Sanguine Grit',
      smallMods: 'inc life 5; flat leech 0.25',
      smallIcon: 'leech',
      notables: [
        { name: 'Crimson Feast', mods: 'inc life 12; flat leech 1.0; flat lifekill 14', icon: 'blood' },
        { name: 'Unending Pulse', mods: 'inc life 10; inc recovery 18; flat lifehit 8', icon: 'heart' },
        { name: 'Iron Draught', mods: 'inc life 12; flat regenpct 1.0; inc damage 18 melee', icon: 'leech' },
      ],
      sec: 'SD',
    },
    {
      name: 'Fury Engine',
      smallName: 'Hot Blood',
      smallMods: 'inc damage 3 ?perfury; inc speed 3',
      smallIcon: 'fury',
      notables: [
        { name: 'Relentless', mods: 'flat maxfury 2; flat furykill 25; inc speed 8', icon: 'fury' },
        { name: 'Red Surge', mods: 'inc damage 26 attack; inc damage 3 ?rampage; inc movespeed 6', icon: 'claw' },
        { name: 'War Pulse', mods: 'flat maxfury 1; inc speed 12; inc damage 20 melee', icon: 'fury' },
      ],
      sec: 'SD',
    },
    {
      name: 'Twin Blades',
      smallName: 'Cross Guard',
      smallMods: 'inc damage 10 attack; inc crit 10',
      smallIcon: 'fist',
      notables: [
        { name: 'Steel Flurry', mods: 'inc speed 12; inc damage 24 attack; flat splash 1', icon: 'splash' },
        { name: 'Executioner', mods: 'flat cull 6; flat critmulti 18; inc damage 20 melee', icon: 'axe' },
        { name: 'Riposte', mods: 'inc crit 28; inc evasion 20; inc damage 22 melee', icon: 'fist' },
      ],
      sec: 'SD',
    },
    {
      name: 'Gladiator Step',
      smallName: 'Pit Footwork',
      smallMods: 'inc armour 8; inc evasion 8; flat life 12',
      smallIcon: 'boot',
      notables: [
        { name: 'Sand & Iron', mods: 'inc armour 24; inc evasion 24; inc movespeed 6', icon: 'shield' },
        { name: 'Crowd Roar', mods: 'inc aoe 16; inc speed 8; flat lifekill 14', icon: 'spin' },
        { name: 'Feint', mods: 'flat dodge 4; inc crit 24; inc damage 20 attack', icon: 'mirage' },
      ],
      sec: 'SD',
    },
  ],
  // 150 deg: Strength (Armour, Slam, Life, Fire, Wax)
  S: [
    {
      name: 'Iron Anvil',
      smallName: 'Heavy Plate',
      smallMods: 'inc armour 12; flat life 18',
      smallIcon: 'shield',
      notables: [
        { name: 'Bastion Plate', mods: 'inc armour 34; flat armourele 12; flat res_all 6', icon: 'shield' },
        { name: 'Stone Skin', mods: 'inc life 12; flat maxgrit 2; flat grithit 20', icon: 'grit' },
        { name: 'Riveted Seam', mods: 'flat armour 350; inc armour 24; flat life 45', icon: 'shield' },
      ],
      sec: 'S',
    },
    {
      name: 'Tectonic Rift',
      smallName: 'Tremor',
      smallMods: 'inc damage 10 phys; inc aoe 6',
      smallIcon: 'slam',
      notables: [
        { name: 'Earthbreaker', mods: 'inc damage 30 phys; flat aftershock 25; flat stunhit 30', icon: 'after' },
        { name: 'Great Clapper', mods: 'more damage 6 melee; inc aoe 16; flat knock 2', icon: 'slam' },
        { name: 'Bedrock Crack', mods: 'inc damage 28 phys; inc aoe 14; inc life 8', icon: 'after' },
      ],
      sec: 'S',
    },
    {
      name: 'Molten Core',
      smallName: 'Furnace Heat',
      smallMods: 'inc damage 10 fire; inc life 4',
      smallIcon: 'fire',
      notables: [
        { name: 'Crucible', mods: 'flat conv_phys_fire 40; inc damage 26 fire; flat ignite 20', icon: 'tofire' },
        { name: 'Cinder Wall', mods: 'inc life 10; flat res_fire 22; flat explode 15', icon: 'explode' },
        { name: 'Slag Pour', mods: 'inc damage 28 fire; inc aoe 14; flat pen 4', icon: 'fire' },
      ],
      sec: 'S',
    },
    {
      name: 'Bramble Guard',
      smallName: 'Iron Briar',
      smallMods: 'flat thorns 25; inc armour 10',
      smallIcon: 'thorns',
      notables: [
        { name: 'Spiked Bulwark', mods: 'flat thorns 90; inc armour 28; flat block 4 ?shield', icon: 'thorns' },
        { name: 'Titan Vigor', mods: 'inc life 14; flat regenpct 1.2; flat res_all 5', icon: 'heart' },
        { name: 'Barbed Mantle', mods: 'flat thorns 70; inc life 10; inc armour 22', icon: 'thorns' },
      ],
      sec: 'S',
    },
    {
      name: 'Quarry Weight',
      smallName: 'Broad Shoulders',
      smallMods: 'inc life 5; inc damage 8 phys',
      smallIcon: 'grit',
      notables: [
        { name: 'Masonry', mods: 'inc life 14; flat armour 280; flat stunhit 24', icon: 'grit' },
        { name: 'Heft', mods: 'inc damage 28 phys; more damage 5 melee; flat knock 2', icon: 'slam' },
        { name: 'Deep Footing', mods: 'inc life 12; inc recovery 18; flat res_all 5', icon: 'heart' },
      ],
      sec: 'S',
    },
  ],
  // -150 deg: Str-Int (Auras, Block, Totems, Lightning, Bellfoundry)
  SI: [
    {
      name: 'Choir Sovereign',
      smallName: 'Chorus',
      smallMods: 'inc auraeff 5; inc damage 8',
      smallIcon: 'aura_guard',
      notables: [
        { name: 'High Canticle', mods: 'inc auraeff 16; flat spirit 18; flat res_all 6', icon: 'aura_eye' },
        { name: 'Unified Banner', mods: 'inc damage 24; inc armour 20; inc ward 20', icon: 'aura_guard' },
        { name: 'Processional', mods: 'inc auraeff 14; inc aoe 14; inc life 8', icon: 'aura_guard' },
      ],
      sec: 'SI',
    },
    {
      name: 'Carved Idols',
      smallName: 'Stone Pillar',
      smallMods: 'inc damage 10 totem; inc duration 6',
      smallIcon: 'totem',
      notables: [
        { name: 'Pantheon Spire', mods: 'flat totemmax 1; inc damage 24 totem; inc aoe 12', icon: 'totem' },
        { name: 'Vigilant Idol', mods: 'inc speed 10; inc damage 22; flat res_all 6', icon: 'star' },
        { name: 'Sanctum Post', mods: 'inc damage 26 totem; inc duration 18; inc ward 16', icon: 'totem' },
      ],
      sec: 'SI',
    },
    {
      name: 'Storm Belfry',
      smallName: 'Bronze Coil',
      smallMods: 'inc damage 10 light; inc armour 8',
      smallIcon: 'light',
      notables: [
        { name: 'Thunder Forge', mods: 'flat conv_phys_light 40; inc damage 28 light; flat shock 20', icon: 'tolight' },
        { name: 'Sovereign Ward', mods: 'flat spellblock 6; flat block 4 ?shield; inc ward 22', icon: 'shield' },
        { name: 'Peal of Brass', mods: 'inc damage 24 light; inc armour 24; flat stunhit 22', icon: 'zap' },
      ],
      sec: 'SI',
    },
    {
      name: 'Prismatic Gate',
      smallName: 'Triad Lore',
      smallMods: 'inc damage 9 ele; flat res_all 3',
      smallIcon: 'prism',
      notables: [
        { name: 'Threefold Crown', mods: 'inc damage 26 ele; flat pen 6; flat maxres 2', icon: 'pen' },
        { name: 'Elemental Balance', mods: 'flat gain_phys_fire 10; flat gain_phys_cold 10; flat gain_phys_light 10', icon: 'unbound' },
        { name: 'Votive Glass', mods: 'inc damage 24 ele; inc ward 22; flat res_all 6', icon: 'prism' },
      ],
      sec: 'SI',
    },
    {
      name: 'Chancel Guard',
      smallName: 'Templar Plate',
      smallMods: 'inc armour 9; inc ward 9',
      smallIcon: 'shield',
      notables: [
        { name: 'Sacred Bastion', mods: 'inc armour 26; inc ward 26; flat block 4 ?shield', icon: 'shield' },
        { name: 'Bellringer', mods: 'inc damage 24 spell; inc aoe 14; inc life 8', icon: 'nova' },
        { name: 'Censer Flame', mods: 'inc damage 24 fire; inc wardregen 20; flat res_all 5', icon: 'aura_ward' },
      ],
      sec: 'SI',
    },
  ],
};

// 36 distinct outer keystones grouped by sector affinity so none feel copy-pasted
const OUTER_KEYSTONES: KeystoneTemplate[] = [
  // Intelligence (6)
  { name: 'Grand Resonance', mods: 'more aoe 30; more damage 16; more speed -10', icon: 'nova', desc: 'Huge resonant blasts at a slower, deliberate pace.', sec: 'I' },
  { name: 'Tallow Heart', mods: 'more ward 25; inc wardregen 35; more life -15', icon: 'aura_ward', desc: 'Trade flesh for a thick shell of luminous wax.', sec: 'I' },
  { name: 'White Furnace', mods: 'more damage 24 fire; flat pen 8; flat res_cold -18', icon: 'wildfire', desc: 'Stoke the kiln past safety until frost flees you.', sec: 'I' },
  { name: 'Zero Kelvin', mods: 'more damage 22 cold; flat shatter 30; more speed -8', icon: 'freeze', desc: 'Slow the air to stillness so every shard splits clean.', sec: 'I' },
  { name: 'Arc Welder', mods: 'more damage 22 light; flat chain 1; more cost 20', icon: 'zap', desc: 'Draw lethal current straight from your own reserves.', sec: 'I' },
  { name: 'Palimpsest', mods: 'flat echo 1; inc cdr 18; more damage -14', icon: 'echo', desc: 'Every ink-stroke repeats in the margin beneath it.', sec: 'I' },
  // Int-Dex (6)
  { name: 'Void Ledger', mods: 'more damage 22 dot; inc ailspeed 20; flat nocrit 1', icon: 'contagion', desc: 'What matters is not the blow, but what lingers after.', sec: 'ID' },
  { name: 'Iron Choir', mods: 'more damage 22 minion; flat minions 1; more damage -15 spell', icon: 'legion', desc: 'Hand your voice to the host that marches before you.', sec: 'ID' },
  { name: 'Black Seal', mods: 'flat hexmax 1; inc hexeff 28; more life -12', icon: 'hex_frail', desc: 'Bind an extra writ in wax paid with your own blood.', sec: 'ID' },
  { name: 'Carrion Loom', mods: 'flat minionexplode 35; inc aoe 20; inc minionlife -20', icon: 'pact', desc: 'Weave brittle servants meant to break in glory.', sec: 'ID' },
  { name: 'Waning Lantern', mods: 'more damage 24 void; flat cull 7; more ward -15', icon: 'tovoid', desc: 'Dim your own shelter to see the cracks in theirs.', sec: 'ID' },
  { name: 'Silent Quorum', mods: 'flat dodge 8; inc evasion 35; more armour -35', icon: 'mirage', desc: 'Trust distance and shadow over forged plate.', sec: 'ID' },
  // Dexterity (6)
  { name: 'Long Meridian', mods: 'more damage 22 projectile; flat pierce 3 projectile; inc aoe -20', icon: 'pierce', desc: 'Narrow the beam until it reaches the horizon.', sec: 'D' },
  { name: 'Saltbound Vow', mods: 'more damage 20 cold; flat pen 8; flat res_fire -15', icon: 'cold', desc: 'Embrace the deep tide at the expense of warmth.', sec: 'D' },
  { name: 'Unblinking Eye', mods: 'flat critmulti 45; inc crit 40; inc evasion -25', icon: 'critdmg', desc: 'Never flinch; every blow seeks the weak seam.', sec: 'D' },
  { name: 'High Watermark', mods: 'inc speed 20; inc movespeed 15; more cost 25', icon: 'haste', desc: 'Move with the surge and pay its full price.', sec: 'D' },
  { name: 'Ricochet Charter', mods: 'flat fork 1; flat ret 1; more damage -12 projectile', icon: 'return', desc: 'Fill the air with returning shards rather than one lance.', sec: 'D' },
  { name: 'Trade Winds', mods: 'flat proj 2; inc projspeed 25; more damage -14', icon: 'volley', desc: 'Fan every volley wide across the meridian.', sec: 'D' },
  // Str-Dex (6)
  { name: 'Crimson Tithe', mods: 'flat bleed 40; flat bleedburst 16; more life -10', icon: 'bleed', desc: 'Spill your own vitality to open deeper wounds.', sec: 'SD' },
  { name: 'Riot of Steel', mods: 'inc speed 22; flat splash 1; inc aoe -18', icon: 'spin', desc: 'Tighten your arcs until the blade blurs.', sec: 'SD' },
  { name: 'Sanguine Engine', mods: 'flat leech 1.8; flat maxfury 3; inc ward -40', icon: 'blood', desc: 'Feed the furnace solely on pulse and momentum.', sec: 'SD' },
  { name: 'Last Cut', mods: 'flat cull 10; flat critmulti 32; more speed -10', icon: 'axe', desc: 'Wait for the decisive opening and end it cleanly.', sec: 'SD' },
  { name: 'Brawler’s Oath', mods: 'more damage 24 melee; flat lifehit 16; more damage -20 projectile', icon: 'fist', desc: 'Step inside their reach and refuse to give ground.', sec: 'SD' },
  { name: 'Frenzied Tide', mods: 'inc movespeed 16; inc speed 16; more taken 8', icon: 'claw', desc: 'Outrun caution and dare the blow to land.', sec: 'SD' },
  // Strength (6)
  { name: 'Stillness of Bone', mods: 'more damage 25 ?still; flat armour 600; inc movespeed -10', icon: 'grit', desc: 'Plant your feet like a milestone.', sec: 'S' },
  { name: 'Broken Clapper', mods: 'more damage 24 melee; flat stunhit 60; inc crit -30', icon: 'slam', desc: 'Pure weight and bronze momentum over precision.', sec: 'S' },
  { name: 'Molten Charter', mods: 'more damage 20 fire; flat ignite 40; more taken 8', icon: 'tofire', desc: 'Burn twice as bright, accepting the heat returned.', sec: 'S' },
  { name: 'Iron Briar', mods: 'flat thorns 220; inc armour 40; inc evasion -40', icon: 'thorns', desc: 'Welcome every strike onto a wall of wrought spines.', sec: 'S' },
  { name: 'Tectonic Weight', mods: 'flat aftershock 45; inc aoe 24; more speed -14', icon: 'after', desc: 'Every slam drags a second tremor behind it.', sec: 'S' },
  { name: 'Granite Heart', mods: 'more life 18; flat maxgrit 3; inc speed -10', icon: 'heart', desc: 'Endure the long siege rather than race it.', sec: 'S' },
  // Str-Int (6)
  { name: 'Sovereign Mantle', mods: 'inc auraeff 28; flat spirit 25; more life -10', icon: 'aura_eye', desc: 'Pour your vitality into the banners overhead.', sec: 'SI' },
  { name: 'Belfry Sentinel', mods: 'flat totemmax 1; flat totemyou 25', icon: 'totem', desc: 'Let carved pillars carry the sermon in your stead.', sec: 'SI' },
  { name: 'Gilded Bulwark', mods: 'flat block 10 ?shield; flat spellblock 10; inc movespeed -10', icon: 'shield', desc: 'Become a walking nave of hammered brass.', sec: 'SI' },
  { name: 'Storm Choir', mods: 'flat shock 35; flat shockblast 16; flat res_cold -15', icon: 'tolight', desc: 'Call the thunder into every bronze fixture.', sec: 'SI' },
  { name: 'Triune Seal', mods: 'more damage 18 ele; flat maxres 3; more cost 22', icon: 'unbound', desc: 'Balance all three elements at steep arcane expense.', sec: 'SI' },
  { name: 'Foundry Litany', mods: 'inc auraeff 20; inc ward 30; inc evasion -30', icon: 'aura_guard', desc: 'Trade agility for an unyielding consecrated shell.', sec: 'SI' },
];

// Deterministic PRNG (mulberry32) so save files always map to identical node IDs
function createRng(seed: number): () => number {
  let s = seed >>> 0;
  return () => {
    s = (s + 0x6d2b79f5) >>> 0;
    let t = Math.imul(s ^ (s >>> 15), 1 | s);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

function sectorForAngle(deg: number): { sec: string; attrStat: string; attrName: string } {
  let a = (((deg + 180) % 360) + 360) % 360 - 180;
  // Centers: I=-90, ID=-30, D=30, SD=90, S=150, SI=-150
  if (a >= -120 && a < -60) return { sec: 'I', attrStat: 'flat int 14', attrName: 'Intelligence' };
  if (a >= -60 && a < 0) return { sec: 'ID', attrStat: 'flat int 8; flat dex 8', attrName: 'Cunning' };
  if (a >= 0 && a < 60) return { sec: 'D', attrStat: 'flat dex 14', attrName: 'Dexterity' };
  if (a >= 60 && a < 120) return { sec: 'SD', attrStat: 'flat dex 8; flat str 8', attrName: 'Prowess' };
  if (a >= 120 || a < -180) return { sec: 'S', attrStat: 'flat str 14', attrName: 'Strength' };
  return { sec: 'SI', attrStat: 'flat str 8; flat int 8', attrName: 'Resolve' };
}

function round2(v: number): number {
  return Math.round(v * 100) / 100;
}

function angDiff(a: number, b: number): number {
  let d = a - b;
  while (d > Math.PI) d -= Math.PI * 2;
  while (d < -Math.PI) d += Math.PI * 2;
  return d;
}

// 6 authentic Riftloom cluster silhouettes extracted directly from lU/cU:
// Local coordinates (dr = outward along cluster axis, dt = perpendicular tangent)
type ClusterShapeKey = 'hexHeart' | 'trident' | 'kite' | 'crescent' | 'spiral' | 'fork';

interface ClusterShapeSpec {
  discR: number;
  nodes: { dr: number; dt: number; kind: 'small' | 'notable'; nIdx?: number }[];
  edges: [number, number][];
  entry: number;
  leftStitch: number;
  rightStitch: number;
  outerExit: number;
}

const CLUSTER_SHAPES: Record<ClusterShapeKey, ClusterShapeSpec> = {
  // C72 Pyroclasm — hex wheel with heart notable
  hexHeart: {
    discR: 88,
    nodes: [
      { dr: -76, dt: 0, kind: 'small' },
      { dr: -38, dt: -66, kind: 'small' },
      { dr: 38, dt: -66, kind: 'notable', nIdx: 0 },
      { dr: 76, dt: 0, kind: 'small' },
      { dr: 38, dt: 66, kind: 'notable', nIdx: 1 },
      { dr: -38, dt: 66, kind: 'small' },
      { dr: 0, dt: 0, kind: 'notable', nIdx: 2 },
    ],
    edges: [[0, 1], [1, 2], [2, 3], [3, 4], [4, 5], [5, 0], [1, 6], [5, 6]],
    entry: 0,
    leftStitch: 1,
    rightStitch: 5,
    outerExit: 3,
  },
  // C73 Absolute Zero — three-prong trident fan
  trident: {
    discR: 88,
    nodes: [
      { dr: -84, dt: 0, kind: 'small' },
      { dr: -26, dt: 0, kind: 'small' },
      { dr: 4, dt: -55, kind: 'small' },
      { dr: 4, dt: 55, kind: 'small' },
      { dr: 33, dt: 0, kind: 'notable', nIdx: 0 },
      { dr: 63, dt: -55, kind: 'notable', nIdx: 1 },
      { dr: 63, dt: 55, kind: 'notable', nIdx: 2 },
    ],
    edges: [[0, 1], [1, 2], [1, 3], [1, 4], [2, 5], [3, 6]],
    entry: 0,
    leftStitch: 2,
    rightStitch: 3,
    outerExit: 6,
  },
  // C74 Superconduct — diamond kite with crown notable
  kite: {
    discR: 88,
    nodes: [
      { dr: -84, dt: 0, kind: 'small' },
      { dr: -35, dt: -55, kind: 'small' },
      { dr: -35, dt: 55, kind: 'small' },
      { dr: 22, dt: -62, kind: 'notable', nIdx: 0 },
      { dr: 22, dt: 62, kind: 'notable', nIdx: 1 },
      { dr: 26, dt: 0, kind: 'small' },
      { dr: 81, dt: 0, kind: 'notable', nIdx: 2 },
    ],
    edges: [[0, 1], [0, 2], [1, 3], [2, 4], [3, 5], [4, 5], [5, 6]],
    entry: 0,
    leftStitch: 1,
    rightStitch: 2,
    outerExit: 6,
  },
  // C75 Convergence — canted asymmetric crescent loop
  crescent: {
    discR: 88,
    nodes: [
      { dr: -84, dt: 0, kind: 'small' },
      { dr: -45, dt: -48, kind: 'small' },
      { dr: -3, dt: -75, kind: 'notable', nIdx: 0 },
      { dr: 61, dt: -33, kind: 'small' },
      { dr: 79, dt: 18, kind: 'notable', nIdx: 1 },
      { dr: 26, dt: 53, kind: 'small' },
      { dr: -31, dt: 55, kind: 'notable', nIdx: 2 },
    ],
    edges: [[0, 1], [1, 2], [2, 3], [3, 4], [4, 5], [5, 6], [6, 0]],
    entry: 0,
    leftStitch: 1,
    rightStitch: 5,
    outerExit: 4,
  },
  // C1 Void Studies / C50 Rampage — inward-curling spiral
  spiral: {
    discR: 78,
    nodes: [
      { dr: -74, dt: 0, kind: 'small' },
      { dr: -32, dt: -54, kind: 'small' },
      { dr: 22, dt: -52, kind: 'small' },
      { dr: 54, dt: -6, kind: 'notable', nIdx: 0 },
      { dr: 26, dt: 42, kind: 'small' },
      { dr: -20, dt: 14, kind: 'notable', nIdx: 1 },
    ],
    edges: [[0, 1], [1, 2], [2, 3], [3, 4], [4, 5]],
    entry: 0,
    leftStitch: 1,
    rightStitch: 4,
    outerExit: 3,
  },
  // C0 Pyromancy / C49 Sharp Eyes — twin-prong fork
  fork: {
    discR: 78,
    nodes: [
      { dr: -72, dt: 0, kind: 'small' },
      { dr: -24, dt: 0, kind: 'small' },
      { dr: 15, dt: -42, kind: 'small' },
      { dr: 15, dt: 42, kind: 'small' },
      { dr: 70, dt: -42, kind: 'notable', nIdx: 0 },
      { dr: 70, dt: 42, kind: 'notable', nIdx: 1 },
    ],
    edges: [[0, 1], [1, 2], [1, 3], [2, 4], [3, 5]],
    entry: 0,
    leftStitch: 2,
    rightStitch: 3,
    outerExit: 4,
  },
};

const SHAPE_POOL: ClusterShapeKey[] = ['hexHeart', 'trident', 'kite', 'crescent', 'spiral', 'fork'];

interface PlacedCluster {
  ci: number;
  cx: number;
  cy: number;
  r: number;
  ang: number;
  band: 'inner' | 'outer';
  entryId: number;
  leftId: number;
  rightId: number;
  exitId: number;
  allIds: number[];
}

export function expandPassiveTree(lU: RawPassiveNode[], cU: RawClusterMeta[]): void {
  const baseCount = lU.length; // 1582
  const targetTotal = baseCount * 2; // 3164 exact double
  const rng = createRng(0x52494654); // deterministic seed ('RIFT')

  const link = (a: number, b: number) => {
    if (a === b || a < 0 || b < 0) return;
    if (!lU[a][5].includes(b)) lU[a][5].push(b);
    if (!lU[b][5].includes(a)) lU[b][5].push(a);
  };

  // Spatial overlap guard so new nodes never pile on top of each other
  const isClear = (x: number, y: number, minDist = 48): boolean => {
    const m2 = minDist * minDist;
    for (let i = 0; i < lU.length; i++) {
      if (lU[i][2] === 'gone') continue;
      const dx = lU[i][0] - x;
      const dy = lU[i][1] - y;
      if (dx * dx + dy * dy < m2) return false;
    }
    return true;
  };

  const pushNode = (
    x: number,
    y: number,
    type: string,
    name: string,
    mods: string,
    icon: string,
    cluster: number | null = null,
    desc: string | null = null
  ): number => {
    const id = lU.length;
    lU.push([round2(x), round2(y), type, name, mods, [], icon, cluster, null, desc]);
    return id;
  };

  const pushTravelAt = (x: number, y: number, asJewel = false): number => {
    const deg = (Math.atan2(y, x) * 180) / Math.PI;
    if (asJewel) {
      return pushNode(x, y, 'jewel', 'Outer Jewel Socket', '', 'socket');
    }
    const { attrStat, attrName } = sectorForAngle(deg);
    return pushNode(x, y, 'travel', attrName, attrStat, 'attr');
  };

  // Multi-harmonic organic wave so highways and cluster bands breathe instead of forming compass circles
  const radialWave = (rad: number, ampA: number, ampB: number, phaseA: number, phaseB: number): number =>
    Math.sin(rad * 3 + phaseA) * ampA +
    Math.cos(rad * 5 + phaseB) * ampB +
    Math.sin(rad * 7 - phaseA * 0.7) * (ampB * 0.55);

  // Collect outermost active nodes from the preexisting tree (r > 2660, excluding keystones)
  const rimAnchors: { id: number; x: number; y: number; ang: number; r: number }[] = [];
  for (let i = 0; i < baseCount; i++) {
    const [x, y, type, , , adj] = lU[i];
    if (type !== 'gone' && type !== 'keystone' && adj.length > 0) {
      const r = Math.hypot(x, y);
      if (r >= 2660) {
        rimAnchors.push({ id: i, x, y, ang: Math.atan2(y, x), r });
      }
    }
  }

  // Helper to place a Riftloom-authentic cluster with organic cant, seeded flip & overlap guard
  const clusterCounters: Record<string, number> = {};
  const placeCluster = (
    cx0: number,
    cy0: number,
    band: 'inner' | 'outer',
    preferredShape?: ClusterShapeKey
  ): PlacedCluster | null => {
    const ang = Math.atan2(cy0, cx0);
    const deg = (ang * 180) / Math.PI;
    const { sec } = sectorForAngle(deg);
    const templates = SECTOR_CLUSTERS[sec];
    const idx = clusterCounters[sec] || 0;
    const tpl = templates[idx % templates.length];

    const shapeKey = preferredShape ?? SHAPE_POOL[(idx + Math.floor(rng() * 3)) % SHAPE_POOL.length];
    const spec = CLUSTER_SHAPES[shapeKey];
    const baseFlip = rng() < 0.5 ? 1 : -1;
    const cant = (rng() - 0.5) * 0.24; // subtle ±7° organic cant

    // Try candidate offsets/flips until every node in the cluster has >= 48px clearance
    let chosen: { cx: number; cy: number; flip: number; ux: number; uy: number; tx: number; ty: number } | null = null;
    const radialNudges = [0, 28, -28, 56, -56];
    for (const rNudge of radialNudges) {
      const cx = cx0 + Math.cos(ang) * rNudge;
      const cy = cy0 + Math.sin(ang) * rNudge;
      for (const flip of [baseFlip, -baseFlip]) {
        const rot = ang + cant;
        const ux = Math.cos(rot);
        const uy = Math.sin(rot);
        const tx = -uy;
        const ty = ux;
        let ok = true;
        for (const nd of spec.nodes) {
          const nx = cx + ux * nd.dr + tx * (nd.dt * flip);
          const ny = cy + uy * nd.dr + ty * (nd.dt * flip);
          if (!isClear(nx, ny, 48)) {
            ok = false;
            break;
          }
        }
        if (ok) {
          chosen = { cx, cy, flip, ux, uy, tx, ty };
          break;
        }
      }
      if (chosen) break;
    }
    if (!chosen) return null;

    clusterCounters[sec] = idx + 1;
    const { cx, cy, flip, ux, uy, tx, ty } = chosen;

    const ci = cU.length;
    cU.push({
      name: tpl.name,
      x: round2(cx),
      y: round2(cy),
      r: spec.discR,
      sec: tpl.sec,
    });

    const nodeIds: number[] = [];
    for (const nd of spec.nodes) {
      const dt = nd.dt * flip;
      const nx = cx + ux * nd.dr + tx * dt;
      const ny = cy + uy * nd.dr + ty * dt;
      if (nd.kind === 'notable') {
        const nDef = tpl.notables[(nd.nIdx ?? 0) % tpl.notables.length];
        nodeIds.push(pushNode(nx, ny, 'notable', nDef.name, nDef.mods, nDef.icon, ci));
      } else {
        nodeIds.push(pushNode(nx, ny, 'small', tpl.smallName, tpl.smallMods, tpl.smallIcon, ci));
      }
    }
    for (const [a, b] of spec.edges) {
      link(nodeIds[a], nodeIds[b]);
    }

    // Occasional subtle internal variation (e.g., cross-brace on fork)
    if (shapeKey === 'fork' && rng() < 0.45) {
      link(nodeIds[4], nodeIds[5]);
    }

    return {
      ci,
      cx,
      cy,
      r: Math.hypot(cx, cy),
      ang: Math.atan2(cy, cx),
      band,
      entryId: nodeIds[spec.entry],
      leftId: flip > 0 ? nodeIds[spec.leftStitch] : nodeIds[spec.rightStitch],
      rightId: flip > 0 ? nodeIds[spec.rightStitch] : nodeIds[spec.leftStitch],
      exitId: nodeIds[spec.outerExit],
      allIds: nodeIds,
    };
  };

  // Track jewels & keystones placed so we hit 34 new jewels and 36 unique keystones
  let jewelsPlaced = 0;
  const maxJewels = 34;

  // Build an organic, sparse, scalloped highway (matching Riftloom's 920..1015 ~300px chord highway,
  // with deliberate gaps where players weave through nearby clusters instead of walking a sterile circle)
  const buildOrganicHighway = (
    baseR: number,
    count: number,
    phaseA: number,
    phaseB: number,
    gapChance: number
  ): { id: number; ang: number; r: number }[] => {
    const pts: { id: number; ang: number; r: number }[] = [];
    const weights: number[] = [];
    let wSum = 0;
    for (let i = 0; i < count; i++) {
      const w = 0.78 + rng() * 0.44;
      weights.push(w);
      wSum += w;
    }
    let acc = -Math.PI / 2 + (rng() - 0.5) * 0.08;
    for (let i = 0; i < count; i++) {
      const rad = acc;
      acc += (weights[i] / wSum) * Math.PI * 2;
      let r = baseR + radialWave(rad, 54, 28, phaseA, phaseB) + (rng() - 0.5) * 26;
      let x = Math.cos(rad) * r;
      let y = Math.sin(rad) * r;
      if (!isClear(x, y, 54)) {
        r += 42;
        x = Math.cos(rad) * r;
        y = Math.sin(rad) * r;
      }
      if (!isClear(x, y, 48)) continue;
      const id = pushTravelAt(x, y, false);
      pts.push({ id, ang: rad, r });
    }
    let prevBroken = false;
    for (let i = 0; i < pts.length; i++) {
      const next = (i + 1) % pts.length;
      if (!prevBroken && i > 2 && i < pts.length - 2 && rng() < gapChance) {
        prevBroken = true;
        continue;
      }
      prevBroken = false;
      link(pts[i].id, pts[next].id);
    }
    return pts;
  };

  // Connect A to B with 1 or 2 overlap-free stepping stones (optionally turning one into an inline Jewel)
  const bridgeNodes = (aId: number, bId: number, steps: number, inlineJewel: boolean): number[] => {
    const ax = lU[aId][0], ay = lU[aId][1];
    const bx = lU[bId][0], by = lU[bId][1];
    const dx = bx - ax, dy = by - ay;
    const len = Math.hypot(dx, dy) || 1;
    const px = -dy / len, py = dx / len;
    const bend = (rng() - 0.5) * Math.min(34, len * 0.16);

    const created: number[] = [];
    let prev = aId;
    for (let s = 1; s <= steps; s++) {
      const t = s / (steps + 1);
      const arch = Math.sin(t * Math.PI) * bend;
      const baseX = ax + dx * t + px * arch;
      const baseY = ay + dy * t + py * arch;

      // Find an overlap-free offset along the perpendicular normal if needed
      let nx = baseX, ny = baseY;
      let found = isClear(nx, ny, 48);
      if (!found) {
        for (const off of [28, -28, 54, -54, 78, -78]) {
          const cx = baseX + px * off;
          const cy = baseY + py * off;
          if (isClear(cx, cy, 48)) {
            nx = cx;
            ny = cy;
            found = true;
            break;
          }
        }
      }
      if (!found) continue; // skip colliding stepping stone; link directly across

      const makeJewel = inlineJewel && s === Math.ceil(steps / 2) && jewelsPlaced < maxJewels;
      if (makeJewel) jewelsPlaced++;
      const nid = pushTravelAt(nx, ny, makeJewel);
      link(prev, nid);
      created.push(nid);
      prev = nid;
    }
    link(prev, bId);
    return created;
  };

  // Helper to place a staggered double-band of clusters (just like Riftloom's 2590/2830 pair bands!)
  const buildStaggeredClusterTier = (
    highway: { id: number; ang: number; r: number }[],
    innerR: number,
    outerR: number,
    totalClusters: number,
    phaseA: number,
    phaseB: number,
    jewelBudgetForTier: number
  ): { clusters: PlacedCluster[]; stitchNodes: number[] } => {
    const clusters: PlacedCluster[] = [];
    const stitchNodes: number[] = [];
    let tierJewels = 0;

    const weights: number[] = [];
    let wSum = 0;
    for (let i = 0; i < totalClusters; i++) {
      const approxAng = -Math.PI / 2 + (i / totalClusters) * Math.PI * 2;
      const macro = 1 + 0.14 * Math.sin(approxAng * 2 + phaseA) + 0.08 * Math.cos(approxAng * 5 - phaseB);
      const w = macro * (0.86 + rng() * 0.28);
      weights.push(w);
      wSum += w;
    }

    let acc = -Math.PI / 2 + (rng() - 0.5) * 0.06;
    let lastShape: ClusterShapeKey | null = null;
    for (let i = 0; i < totalClusters; i++) {
      const rad = acc;
      acc += (weights[i] / wSum) * Math.PI * 2;
      const isOuter = i % 2 === 1;
      const baseBandR = isOuter ? outerR : innerR;
      const wave = radialWave(rad, 48, 24, phaseA, phaseB);
      const r = baseBandR + wave + (rng() - 0.5) * 34;
      const cx = Math.cos(rad) * r;
      const cy = Math.sin(rad) * r;

      let tooClose = false;
      for (const existing of clusters) {
        if (Math.hypot(existing.cx - cx, existing.cy - cy) < 295) {
          tooClose = true;
          break;
        }
      }
      if (tooClose) continue;

      const candidates = SHAPE_POOL.filter((s) => s !== lastShape);
      const shape = candidates[Math.floor(rng() * candidates.length)];
      const cl = placeCluster(cx, cy, isOuter ? 'outer' : 'inner', shape);
      if (!cl) continue;
      lastShape = shape;
      clusters.push(cl);

      let nearestHw = highway[0];
      let bestDist = Infinity;
      for (const hw of highway) {
        const d = Math.hypot(lU[hw.id][0] - lU[cl.entryId][0], lU[hw.id][1] - lU[cl.entryId][1]);
        if (d < bestDist) {
          bestDist = d;
          nearestHw = hw;
        }
      }

      const connectToHw = !isOuter || rng() < 0.68;
      if (connectToHw) {
        const wantSteps = bestDist > 340 ? 2 : bestDist > 175 ? 1 : 0;
        const makeJewel =
          isOuter &&
          wantSteps >= 1 &&
          tierJewels < Math.floor(jewelBudgetForTier * 0.5) &&
          rng() < 0.34;
        if (makeJewel) tierJewels++;
        if (wantSteps === 0) {
          link(nearestHw.id, cl.entryId);
        } else {
          bridgeNodes(nearestHw.id, cl.entryId, wantSteps, makeJewel);
        }
      }
    }

    // Weave diagonal 1-or-2-node stitches between neighboring staggered clusters
    for (let i = 0; i < clusters.length; i++) {
      const a = clusters[i];
      const b = clusters[(i + 1) % clusters.length];

      const aNeedsLink = lU[a.entryId][5].every((adj) => lU[adj][7] === a.ci);
      const bNeedsLink = lU[b.entryId][5].every((adj) => lU[adj][7] === b.ci);

      if (!aNeedsLink && !bNeedsLink && rng() < 0.24) continue;

      const fromId = a.band === 'inner' ? a.exitId : a.rightId;
      const toId = b.band === 'inner' ? b.entryId : b.leftId;
      const d = Math.hypot(lU[fromId][0] - lU[toId][0], lU[fromId][1] - lU[toId][1]);

      if (d < 165) {
        link(fromId, toId);
      } else {
        const steps = d > 295 ? 2 : 1;
        const makeJewel =
          tierJewels < jewelBudgetForTier &&
          jewelsPlaced < maxJewels &&
          rng() < 0.22;
        if (makeJewel) tierJewels++;
        const mids = bridgeNodes(fromId, toId, steps, makeJewel);
        stitchNodes.push(...mids);
      }
    }

    for (let i = 0; i < clusters.length; i++) {
      const cl = clusters[i];
      const hasExt = cl.allIds.some((nid) => lU[nid][5].some((adj) => lU[adj][7] !== cl.ci));
      if (!hasExt) {
        let bestHw = highway[0];
        let bestD = Infinity;
        for (const hw of highway) {
          const d = Math.hypot(lU[hw.id][0] - lU[cl.entryId][0], lU[hw.id][1] - lU[cl.entryId][1]);
          if (d < bestD) {
            bestD = d;
            bestHw = hw;
          }
        }
        bridgeNodes(bestHw.id, cl.entryId, bestD > 280 ? 2 : 1, false);
      }
    }

    return { clusters, stitchNodes };
  };

  // =========================================================================
  // 1. TIER 5 HIGHWAY (r ≈ 3195) & ORGANIC BRIDGES FROM EXISTING RIFTLOOM RIM
  // =========================================================================
  const hw1 = buildOrganicHighway(3195, 58, 0.7, 2.1, 0.12);

  let inwardBridgeJewels = 0;
  for (let i = 0; i < hw1.length; i++) {
    const mustBridge = i % 5 === 0;
    if (!mustBridge && rng() > 0.34) continue;
    const h = hw1[i];
    let bestRim: { id: number; d: number } | null = null;
    for (const cand of rimAnchors) {
      const d = Math.hypot(cand.x - lU[h.id][0], cand.y - lU[h.id][1]);
      if (!bestRim || d < bestRim.d) bestRim = { id: cand.id, d };
    }
    if (!bestRim) continue;
    const steps = bestRim.d > 340 ? 2 : bestRim.d > 175 ? 1 : 0;
    const makeJewel = steps >= 1 && inwardBridgeJewels < 8 && rng() < 0.38;
    if (makeJewel) inwardBridgeJewels++;
    if (steps === 0) {
      link(bestRim.id, h.id);
    } else {
      bridgeNodes(bestRim.id, h.id, steps, makeJewel);
    }
  }

  // =========================================================================
  // 2. TIER 5 STAGGERED CLUSTER ARCHIPELAGO (Band 5a ≈ 3465, Band 5b ≈ 3740)
  // =========================================================================
  const tier5 = buildStaggeredClusterTier(hw1, 3465, 3740, 58, 0.9, 1.7, 10);

  // =========================================================================
  // 3. TIER 6 HIGHWAY (r ≈ 4035) & ASYMMETRIC CROSSINGS FROM TIER 5
  // =========================================================================
  const hw2 = buildOrganicHighway(4035, 68, 2.3, 0.4, 0.14);

  let midBridgeJewels = 0;
  for (let i = 0; i < hw2.length; i++) {
    const mustBridge = i % 5 === 1;
    if (!mustBridge && rng() > 0.34) continue;
    const h = hw2[i];
    let bestId = -1;
    let bestD = Infinity;
    for (const cl of tier5.clusters) {
      for (const candId of [cl.exitId, cl.leftId, cl.rightId]) {
        const d = Math.hypot(lU[candId][0] - lU[h.id][0], lU[candId][1] - lU[h.id][1]);
        if (d < bestD) {
          bestD = d;
          bestId = candId;
        }
      }
    }
    if (bestId === -1) continue;
    const steps = bestD > 320 ? 2 : bestD > 165 ? 1 : 0;
    const makeJewel = steps >= 1 && midBridgeJewels < 8 && rng() < 0.38;
    if (makeJewel) midBridgeJewels++;
    if (steps === 0) {
      link(bestId, h.id);
    } else {
      bridgeNodes(bestId, h.id, steps, makeJewel);
    }
  }

  // =========================================================================
  // 4. TIER 6 FAR-HORIZON STAGGERED CLUSTERS (Band 6a ≈ 4305, Band 6b ≈ 4580)
  // =========================================================================
  const tier6 = buildStaggeredClusterTier(hw2, 4305, 4580, 68, 1.4, 2.9, 8);

  // =========================================================================
  // 5. ASYMMETRIC LANDMARK KEYSTONES (36 unique keystones!)
  //    - 12 tucked in mid-outer pockets between Tier 5 & Highway 2
  //    - 24 perched on crooked 1–2 node headland spurs off the Tier 6 rim
  // =========================================================================
  const usedKeystones = new Set<string>();
  const pickKeystoneForSec = (sec: string): KeystoneTemplate => {
    const match = OUTER_KEYSTONES.find((k) => k.sec === sec && !usedKeystones.has(k.name));
    if (match) {
      usedKeystones.add(match.name);
      return match;
    }
    const fallback = OUTER_KEYSTONES.find((k) => !usedKeystones.has(k.name)) ?? OUTER_KEYSTONES[0];
    usedKeystones.add(fallback.name);
    return fallback;
  };

  // 5a. Place up to 12 mid-outer pocket keystones at irregular angles
  const pocketCandidates = [...tier5.clusters].sort((a, b) => a.ang - b.ang);
  const pocketKeystoneAngles: number[] = [];
  for (let attempt = 0; attempt < pocketCandidates.length && pocketKeystoneAngles.length < 12; attempt++) {
    const idx = (attempt * 3 + (attempt % 2)) % pocketCandidates.length;
    const cl = pocketCandidates[idx];
    if (pocketKeystoneAngles.some((a) => Math.abs(angDiff(a, cl.ang)) < 0.34)) continue;

    const spurCant = (rng() < 0.5 ? 1 : -1) * (0.25 + rng() * 0.32);
    const dirAng = cl.ang + spurCant;
    const anchor = cl.band === 'outer' ? (spurCant > 0 ? cl.rightId : cl.leftId) : cl.exitId;
    const ax = lU[anchor][0], ay = lU[anchor][1];
    const s1x = ax + Math.cos(dirAng) * 96;
    const s1y = ay + Math.sin(dirAng) * 96;
    const kx = ax + Math.cos(dirAng + (rng() - 0.5) * 0.25) * 194;
    const ky = ay + Math.sin(dirAng + (rng() - 0.5) * 0.25) * 194;

    if (!isClear(s1x, s1y, 50) || !isClear(kx, ky, 66)) continue;

    const { sec } = sectorForAngle((Math.atan2(ky, kx) * 180) / Math.PI);
    const ks = pickKeystoneForSec(sec);
    const s1 = pushTravelAt(s1x, s1y, false);
    const ksId = pushNode(kx, ky, 'keystone', ks.name, ks.mods, ks.icon, null, ks.desc);
    link(anchor, s1);
    link(s1, ksId);
    pocketKeystoneAngles.push(cl.ang);
  }

  // 5b. Place remaining keystones (up to all 36!) as irregular headland landmarks off the Tier 6 rim
  const rimKsAngles: number[] = [];
  const shuffledRim = [...tier6.clusters].sort((a, b) => {
    const bandBias = (b.band === 'outer' ? 1 : 0) - (a.band === 'outer' ? 1 : 0);
    if (bandBias !== 0) return bandBias;
    const ha = Math.sin(a.ci * 12.9898) * 43758.5453;
    const hb = Math.sin(b.ci * 12.9898) * 43758.5453;
    return (ha - Math.floor(ha)) - (hb - Math.floor(hb));
  });

  for (const cl of shuffledRim) {
    if (usedKeystones.size >= OUTER_KEYSTONES.length) break;
    if (rimKsAngles.some((a) => Math.abs(angDiff(a, cl.ang)) < 0.13)) continue;

    const anchor = cl.exitId;
    const ax = lU[anchor][0], ay = lU[anchor][1];
    const baseAng = Math.atan2(ay, ax);
    const cant = (rng() - 0.5) * 0.38;
    const dir = baseAng + cant;
    const twoStep = rng() < 0.44;

    if (twoStep) {
      const s1x = ax + Math.cos(dir) * 102;
      const s1y = ay + Math.sin(dir) * 102;
      const dir2 = dir + (rng() - 0.5) * 0.34;
      const kx = s1x + Math.cos(dir2) * 114;
      const ky = s1y + Math.sin(dir2) * 114;
      if (!isClear(s1x, s1y, 50) || !isClear(kx, ky, 66)) continue;
      const { sec } = sectorForAngle((Math.atan2(ky, kx) * 180) / Math.PI);
      const ks = pickKeystoneForSec(sec);
      const s1 = pushTravelAt(s1x, s1y, false);
      const ksId = pushNode(kx, ky, 'keystone', ks.name, ks.mods, ks.icon, null, ks.desc);
      link(anchor, s1);
      link(s1, ksId);
      rimKsAngles.push(cl.ang);
    } else {
      const dist = 126 + rng() * 62;
      const kx = ax + Math.cos(dir) * dist;
      const ky = ay + Math.sin(dir) * dist;
      if (!isClear(kx, ky, 66)) continue;
      const { sec } = sectorForAngle((Math.atan2(ky, kx) * 180) / Math.PI);
      const ks = pickKeystoneForSec(sec);
      const ksId = pushNode(kx, ky, 'keystone', ks.name, ks.mods, ks.icon, null, ks.desc);
      link(anchor, ksId);
      rimKsAngles.push(cl.ang);
    }
  }

  // =========================================================================
  // 6. ORGANIC BUDGET BALANCER (Hit exact 2× total = 3,164 nodes cleanly!)
  //    Add extra asymmetric outpost clusters jutting from outer valleys and
  //    remaining inline jewel/cross-bridge paths in verified clear space.
  // =========================================================================
  let guard = 0;
  const allRimOut = [...tier6.clusters].sort((a, b) => a.ang - b.ang);
  let outpostCursor = 0;
  while (targetTotal - lU.length >= 10 && outpostCursor < allRimOut.length && guard < 200) {
    guard++;
    const cl = allRimOut[outpostCursor];
    outpostCursor += 2 + (guard % 3);
    const midAng = cl.ang + (rng() - 0.5) * 0.1;
    const outR = 4810 + (rng() - 0.5) * 140;
    const cx = Math.cos(midAng) * outR;
    const cy = Math.sin(midAng) * outR;

    let clear = true;
    for (const ec of cU) {
      if (Math.hypot(ec.x - cx, ec.y - cy) < 295) {
        clear = false;
        break;
      }
    }
    if (!clear) continue;

    const shape: ClusterShapeKey = rng() < 0.45 ? 'spiral' : rng() < 0.5 ? 'fork' : 'crescent';
    const outCl = placeCluster(cx, cy, 'outer', shape);
    if (!outCl) continue;
    const d = Math.hypot(lU[cl.exitId][0] - lU[outCl.entryId][0], lU[cl.exitId][1] - lU[outCl.entryId][1]);
    const steps = d > 195 && targetTotal - lU.length >= 2 ? 1 : 0;
    const makeJewel = steps === 1 && jewelsPlaced < maxJewels;
    if (steps === 0) {
      link(cl.exitId, outCl.entryId);
    } else {
      bridgeNodes(cl.exitId, outCl.entryId, 1, makeJewel);
    }
  }

  // Fill remaining budget with organic cross-bridges & missing inline jewels in verified clear space
  const bridgeAnchors = [
    ...hw1.map((h) => h.id),
    ...hw2.map((h) => h.id),
    ...tier5.stitchNodes,
    ...tier6.stitchNodes,
    ...tier5.clusters.map((c) => c.exitId),
    ...tier6.clusters.map((c) => c.exitId),
  ];

  guard = 0;
  while (lU.length < targetTotal && guard < 4000) {
    guard++;
    const anchor = bridgeAnchors[Math.floor(rng() * bridgeAnchors.length)];
    const ax = lU[anchor][0], ay = lU[anchor][1];
    const baseAng = Math.atan2(ay, ax);
    const spread = (rng() - 0.5) * 1.4;
    const dist = 84 + rng() * 54;
    const nx = ax + Math.cos(baseAng + spread) * dist;
    const ny = ay + Math.sin(baseAng + spread) * dist;
    if (Math.hypot(nx, ny) < 3090 || Math.hypot(nx, ny) > 5100) continue;
    if (!isClear(nx, ny, 56)) continue;

    const makeJewel = jewelsPlaced < maxJewels;
    if (makeJewel) jewelsPlaced++;
    const nid = pushTravelAt(nx, ny, makeJewel);
    link(anchor, nid);

    let mate = -1;
    let bestD = 175;
    for (let j = baseCount; j < nid; j++) {
      if (j === anchor || lU[j][2] === 'keystone') continue;
      if (lU[anchor][5].includes(j)) continue;
      const d = Math.hypot(lU[j][0] - nx, lU[j][1] - ny);
      if (d > 68 && d < bestD) {
        bestD = d;
        mate = j;
      }
    }
    if (mate !== -1) link(nid, mate);
  }

  // Safety trim (should never trigger since budget is calibrated below targetTotal)
  if (lU.length > targetTotal) {
    const removed = new Set<number>();
    for (let i = targetTotal; i < lU.length; i++) removed.add(i);
    lU.length = targetTotal;
    for (let i = 0; i < lU.length; i++) {
      lU[i][5] = lU[i][5].filter((adj) => !removed.has(adj));
    }
  }

  // Final guaranteed reachability pass from start node 180
  const visited = new Set<number>();
  const queue: number[] = [180];
  visited.add(180);
  while (queue.length > 0) {
    const cur = queue.shift()!;
    for (const nxt of lU[cur][5]) {
      if (!visited.has(nxt) && lU[nxt][2] !== 'gone') {
        visited.add(nxt);
        queue.push(nxt);
      }
    }
  }
  for (let i = baseCount; i < lU.length; i++) {
    if (visited.has(i) || lU[i][2] === 'gone') continue;
    let bestV = -1;
    let bestD = Infinity;
    for (const v of visited) {
      if (lU[v][2] === 'keystone') continue;
      const d = Math.hypot(lU[v][0] - lU[i][0], lU[v][1] - lU[i][1]);
      if (d < bestD) {
        bestD = d;
        bestV = v;
      }
    }
    if (bestV !== -1) {
      link(bestV, i);
      const q2 = [i];
      visited.add(i);
      while (q2.length > 0) {
        const cur = q2.shift()!;
        for (const nxt of lU[cur][5]) {
          if (!visited.has(nxt) && lU[nxt][2] !== 'gone') {
            visited.add(nxt);
            q2.push(nxt);
          }
        }
      }
    }
  }
  tidyTree(lU, cU, baseCount);
}
