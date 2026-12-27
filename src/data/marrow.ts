/** A creature without a skeleton borrows yours. Lend individual bones and keep its better joints. */
export const marrowPieces = [
  {
    name: 'Beak',
    slot: 'weapon',
    trait: 'skull · bird',
    mods: 'inc speed 7',
    refined: 'inc speed 10',
  },
  {
    name: 'Tusk',
    slot: 'helm',
    trait: 'skull · cat',
    mods: 'inc crit 24',
    refined: 'inc crit 36',
  },
  {
    name: 'Mandible',
    slot: 'body',
    trait: 'skull · fish',
    mods: 'inc minionspeed 10',
    refined: 'inc minionspeed 15',
  },
  {
    name: 'Antler',
    slot: 'gloves',
    trait: 'skull · stag',
    mods: 'inc aoe 12',
    refined: 'inc aoe 18',
  },
  {
    name: 'Wishbone',
    slot: 'boots',
    trait: 'spine · bird',
    mods: 'inc life 6',
    refined: 'inc life 9',
  },
  {
    name: 'Scapula',
    slot: 'belt',
    trait: 'spine · cat',
    mods: 'inc ward 16',
    refined: 'inc ward 24',
  },
  {
    name: 'Vertebra',
    slot: 'ring1',
    trait: 'spine · fish',
    mods: 'inc minionlife 18',
    refined: 'inc minionlife 27',
  },
  {
    name: 'Sternum',
    slot: 'ring2',
    trait: 'spine · stag',
    mods: 'flat res_all 6',
    refined: 'flat res_all 9',
  },
  {
    name: 'Fin',
    slot: 'amulet',
    trait: 'tail · bird',
    mods: 'inc movespeed 6',
    refined: 'inc movespeed 9',
  },
  {
    name: 'Barb',
    slot: 'offhand',
    trait: 'tail · cat',
    mods: 'inc cdr 6',
    refined: 'inc cdr 9',
  },
  {
    name: 'Rattle',
    slot: 'weapon',
    trait: 'tail · fish',
    mods: 'flat critmulti 14',
    refined: 'flat critmulti 21',
  },
  {
    name: 'Stinger',
    slot: 'body',
    trait: 'tail · stag',
    mods: 'inc damage 22',
    refined: 'inc damage 33',
  },
];
export const marrowRule =
  'Choose one bone from each row. Matching species on adjacent joints add 6% more damage each. Three species give 10% increased Life and 6% more damage. Mixed joints grant 5% increased Speed.';
export const marrowHunt =
  'Every set of three different bones earns a point. Fallen enemies supply one bone each in any order. Only bones collected in the first 27 seconds score. Join a skull, spine and tail. Matching joints transmit force, mixed species make room for a second heart.';
export interface MarrowState {
  copies: number[];
  chosen: number[];
  reserve: number;
  target: number;
  manual: boolean;
  inverted: boolean;
  wins: number;
}

/** An ordered pair has both a benefit and a cost. */
export const marrowPairs = [
  {
    name: 'Grazing Teeth',
    left: 6,
    right: 10,
    mods: 'inc rarity 16; inc movespeed 6',
    price: 'inc life -3',
  },
  {
    name: 'Long Neck',
    left: 7,
    right: 11,
    mods: 'inc speed 6; inc cdr 5',
    price: 'inc aoe -8',
  },
  {
    name: 'Cat Spine',
    left: 2,
    right: 11,
    mods: 'inc armour 18; inc speed 4',
    price: 'inc movespeed -3',
  },
  {
    name: 'Canter',
    left: 3,
    right: 8,
    mods: 'inc movespeed 7; inc evasion 20',
    price: 'inc armour -10',
  },
  {
    name: 'Folded Wings',
    left: 0,
    right: 9,
    mods: 'inc damage 18 attack; flat bleed 10',
    price: 'inc damage -10 spell',
  },
  {
    name: 'Swift Kick',
    left: 1,
    right: 10,
    mods: 'inc minionspeed 7; inc minionlife 20',
    price: 'inc damage -8 attack',
  },
  {
    name: 'Compound Eye',
    left: 0,
    right: 4,
    mods: 'inc ward 20; inc cdr 5',
    price: 'inc life -3',
  },
  {
    name: 'Fishing Teeth',
    left: 1,
    right: 5,
    mods: 'inc crit 26; flat critmulti 8',
    price: 'inc cost 6',
  },
  {
    name: 'Four Legs',
    left: 2,
    right: 6,
    mods: 'inc aoe 15; inc damage 10 spell',
    price: 'inc speed -4',
  },
  {
    name: 'Shed Skin',
    left: 3,
    right: 7,
    mods: 'flat res_all 6; inc life 4',
    price: 'inc ward -8',
  },
  {
    name: 'Borrowed Voice',
    left: 4,
    right: 8,
    mods: 'inc damage 27 minion; inc movespeed 4',
    price: 'inc crit -14',
  },
  {
    name: 'Velvet Horns',
    left: 5,
    right: 9,
    mods: 'inc damage 25 spell; inc speed 3',
    price: 'inc damage -10 attack',
  },
];
