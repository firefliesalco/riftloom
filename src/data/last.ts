/** A tailor cuts the empty space between two pieces of armour and asks you to wear it. */
export const lastPieces = [
  {
    name: 'Welt',
    slot: 'weapon',
    trait: 'weapon · cross grain',
    mods: 'inc speed 6',
    refined: 'inc speed 9',
  },
  {
    name: 'Eyelet',
    slot: 'helm',
    trait: 'helm · bias grain',
    mods: 'inc damage 24 spell',
    refined: 'inc damage 36 spell',
  },
  {
    name: 'Foxing',
    slot: 'body',
    trait: 'body · straight grain',
    mods: 'inc minionspeed 9',
    refined: 'inc minionspeed 14',
  },
  {
    name: 'Insole',
    slot: 'gloves',
    trait: 'gloves · cross grain',
    mods: 'flat critmulti 14',
    refined: 'flat critmulti 21',
  },
  {
    name: 'Heel',
    slot: 'boots',
    trait: 'boots · bias grain',
    mods: 'inc ward 14',
    refined: 'inc ward 21',
  },
  {
    name: 'Counter',
    slot: 'belt',
    trait: 'belt · straight grain',
    mods: 'inc minionlife 18',
    refined: 'inc minionlife 27',
  },
  {
    name: 'Lining',
    slot: 'ring1',
    trait: 'ring1 · cross grain',
    mods: 'inc aoe 12',
    refined: 'inc aoe 18',
  },
  {
    name: 'Gusset',
    slot: 'ring2',
    trait: 'ring2 · bias grain',
    mods: 'inc cdr 7',
    refined: 'inc cdr 10',
  },
  {
    name: 'Vamp',
    slot: 'amulet',
    trait: 'amulet · straight grain',
    mods: 'inc movespeed 7',
    refined: 'inc movespeed 10',
  },
  {
    name: 'Toe',
    slot: 'offhand',
    trait: 'offhand · cross grain',
    mods: 'inc damage 22 attack',
    refined: 'inc damage 33 attack',
  },
  {
    name: 'Tongue',
    slot: 'weapon',
    trait: 'weapon · bias grain',
    mods: 'flat res_all 5',
    refined: 'flat res_all 8',
  },
  {
    name: 'Buckle',
    slot: 'body',
    trait: 'body · straight grain',
    mods: 'inc life 6',
    refined: 'inc life 9',
  },
];
export const lastRule =
  'Fit up to three different patterns. Each equipped match adds 2% more damage. At 10 quality it adds another 2%. Each adjacent pair of the same grain adds 3%.';
export const lastHunt =
  'Each wave carries chalk for 12 seconds. Defeat nine marked enemies for a bonus. Cut to the quality of the matching equipped slot. A middle gusset matches either neighbour of its own grain.';
export interface LastState {
  copies: number[];
  chosen: number[];
  reserve: number;
  target: number;
  manual: boolean;
  inverted: boolean;
  wins: number;
}

/** An ordered pair has both a benefit and a cost. */
export const lastPairs = [
  {
    name: 'Iron Stitch',
    left: 0,
    right: 3,
    mods: 'inc armour 18; inc speed 4',
    price: 'inc movespeed -3',
  },
  {
    name: 'Windproof',
    left: 1,
    right: 4,
    mods: 'inc movespeed 7; inc evasion 20',
    price: 'inc armour -10',
  },
  {
    name: 'Red Sole',
    left: 2,
    right: 5,
    mods: 'inc damage 18 attack; flat bleed 10',
    price: 'inc damage -10 spell',
  },
  {
    name: 'Soft Shoulder',
    left: 3,
    right: 6,
    mods: 'inc minionspeed 7; inc minionlife 20',
    price: 'inc damage -8 attack',
  },
  {
    name: 'The Split Seam',
    left: 4,
    right: 7,
    mods: 'inc ward 20; inc cdr 5',
    price: 'inc life -3',
  },
  {
    name: 'Threadbare',
    left: 5,
    right: 8,
    mods: 'inc crit 26; flat critmulti 8',
    price: 'inc cost 6',
  },
  {
    name: 'Broken Needle',
    left: 6,
    right: 9,
    mods: 'inc aoe 15; inc damage 10 spell',
    price: 'inc speed -4',
  },
  {
    name: 'Extra Pocket',
    left: 7,
    right: 10,
    mods: 'flat res_all 6; inc life 4',
    price: 'inc ward -8',
  },
  {
    name: 'Inside Out',
    left: 8,
    right: 11,
    mods: 'inc damage 27 minion; inc movespeed 4',
    price: 'inc crit -14',
  },
  {
    name: 'The Good Coat',
    left: 9,
    right: 0,
    mods: 'inc damage 25 spell; inc speed 3',
    price: 'inc damage -10 attack',
  },
  {
    name: 'Hard Wearing',
    left: 10,
    right: 1,
    mods: 'inc rarity 16; inc movespeed 6',
    price: 'inc life -3',
  },
  {
    name: 'Backstitch',
    left: 11,
    right: 2,
    mods: 'inc speed 6; inc cdr 5',
    price: 'inc aoe -8',
  },
];
