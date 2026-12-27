/** Time is collected in kind. Strike three hours from a day and the taxman has to live through them. */
export const tithehourPieces = [
  {
    name: 'Matins',
    slot: 'weapon',
    trait: '1 o’clock · first watch',
    mods: 'inc speed 6',
    refined: 'inc speed 9',
  },
  {
    name: 'Cockcrow',
    slot: 'helm',
    trait: '2 o’clock · first watch',
    mods: 'inc damage 23 spell',
    refined: 'inc damage 34 spell',
  },
  {
    name: 'Breakfast',
    slot: 'body',
    trait: '3 o’clock · first watch',
    mods: 'inc minionspeed 8',
    refined: 'inc minionspeed 12',
  },
  {
    name: 'Opening',
    slot: 'gloves',
    trait: '4 o’clock · first watch',
    mods: 'inc life 6',
    refined: 'inc life 9',
  },
  {
    name: 'Market',
    slot: 'boots',
    trait: '5 o’clock · second watch',
    mods: 'inc ward 16',
    refined: 'inc ward 24',
  },
  {
    name: 'Noon',
    slot: 'belt',
    trait: '6 o’clock · second watch',
    mods: 'inc minionlife 19',
    refined: 'inc minionlife 28',
  },
  {
    name: 'Siesta',
    slot: 'ring1',
    trait: '7 o’clock · second watch',
    mods: 'inc aoe 11',
    refined: 'inc aoe 16',
  },
  {
    name: 'Vespers',
    slot: 'ring2',
    trait: '8 o’clock · second watch',
    mods: 'inc crit 30',
    refined: 'inc crit 45',
  },
  {
    name: 'Supper',
    slot: 'amulet',
    trait: '9 o’clock · third watch',
    mods: 'inc movespeed 7',
    refined: 'inc movespeed 10',
  },
  {
    name: 'Closing',
    slot: 'offhand',
    trait: '10 o’clock · third watch',
    mods: 'flat critmulti 13',
    refined: 'flat critmulti 20',
  },
  {
    name: 'Curfew',
    slot: 'weapon',
    trait: '11 o’clock · third watch',
    mods: 'inc rarity 14',
    refined: 'inc rarity 21',
  },
  {
    name: 'Midnight',
    slot: 'body',
    trait: '12 o’clock · third watch',
    mods: 'inc cdr 6',
    refined: 'inc cdr 9',
  },
];
export const tithehourRule =
  'Select up to three hours. Adjacent hours extend the deadline by 4 seconds per pair. Opposite hours grant 8% more damage per pair. Three watches grant 6% more damage and double the final piece.';
export const tithehourHunt =
  'Each enemy defeated within seven seconds of its own wave earns one hour. Reserve the difficult watches of a twelve hour dial. Well spaced hours increase returns. Neighbours buy time for slow builds.';
export interface TithehourState {
  copies: number[];
  chosen: number[];
  reserve: number;
  target: number;
  manual: boolean;
  inverted: boolean;
  wins: number;
}

/** An ordered pair has both a benefit and a cost. */
export const tithehourPairs = [
  {
    name: 'Half Past',
    left: 0,
    right: 6,
    mods: 'inc damage 27 minion; inc movespeed 4',
    price: 'inc crit -14',
  },
  {
    name: 'Last Orders',
    left: 1,
    right: 7,
    mods: 'inc damage 25 spell; inc speed 3',
    price: 'inc damage -10 attack',
  },
  {
    name: 'No Lunch',
    left: 2,
    right: 8,
    mods: 'inc rarity 16; inc movespeed 6',
    price: 'inc life -3',
  },
  {
    name: 'Double Shift',
    left: 3,
    right: 9,
    mods: 'inc speed 6; inc cdr 5',
    price: 'inc aoe -8',
  },
  {
    name: 'Quiet Hours',
    left: 4,
    right: 10,
    mods: 'inc armour 18; inc speed 4',
    price: 'inc movespeed -3',
  },
  {
    name: 'Sunday Best',
    left: 5,
    right: 11,
    mods: 'inc movespeed 7; inc evasion 20',
    price: 'inc armour -10',
  },
  {
    name: 'Curtain Call',
    left: 6,
    right: 7,
    mods: 'inc damage 18 attack; flat bleed 10',
    price: 'inc damage -10 spell',
  },
  {
    name: 'Early Closing',
    left: 7,
    right: 8,
    mods: 'inc minionspeed 7; inc minionlife 20',
    price: 'inc damage -8 attack',
  },
  {
    name: 'Bank Holiday',
    left: 8,
    right: 9,
    mods: 'inc ward 20; inc cdr 5',
    price: 'inc life -3',
  },
  {
    name: 'Night Watch',
    left: 9,
    right: 10,
    mods: 'inc crit 26; flat critmulti 8',
    price: 'inc cost 6',
  },
  {
    name: 'First Light',
    left: 10,
    right: 11,
    mods: 'inc aoe 15; inc damage 10 spell',
    price: 'inc speed -4',
  },
  {
    name: 'Late Fee',
    left: 11,
    right: 0,
    mods: 'flat res_all 6; inc life 4',
    price: 'inc ward -8',
  },
];
