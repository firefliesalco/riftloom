/** The drowned post office delivers parcels only along rivers you have personally sunk. */
export const undertowPieces = [
  {
    name: 'Jetty',
    slot: 'weapon',
    trait: 'depth 1 · ore',
    mods: 'inc damage 23 attack',
    refined: 'inc damage 34 attack',
  },
  {
    name: 'Bilge',
    slot: 'helm',
    trait: 'depth 2 · ore',
    mods: 'inc damage 22 spell',
    refined: 'inc damage 33 spell',
  },
  {
    name: 'Shingle',
    slot: 'body',
    trait: 'depth 3 · ore',
    mods: 'inc minionspeed 7',
    refined: 'inc minionspeed 10',
  },
  {
    name: 'Breakwater',
    slot: 'gloves',
    trait: 'depth 4 · ore',
    mods: 'inc speed 6',
    refined: 'inc speed 9',
  },
  {
    name: 'Mooring',
    slot: 'boots',
    trait: 'depth 1 · silk',
    mods: 'flat critmulti 16',
    refined: 'flat critmulti 24',
  },
  {
    name: 'Towpath',
    slot: 'belt',
    trait: 'depth 2 · silk',
    mods: 'inc life 5',
    refined: 'inc life 8',
  },
  {
    name: 'Weir',
    slot: 'ring1',
    trait: 'depth 3 · silk',
    mods: 'inc ward 13',
    refined: 'inc ward 20',
  },
  {
    name: 'Shoal',
    slot: 'ring2',
    trait: 'depth 4 · silk',
    mods: 'inc evasion 16',
    refined: 'inc evasion 24',
  },
  {
    name: 'Slipway',
    slot: 'amulet',
    trait: 'depth 1 · spice',
    mods: 'inc armour 18',
    refined: 'inc armour 27',
  },
  {
    name: 'Buoy',
    slot: 'offhand',
    trait: 'depth 2 · spice',
    mods: 'inc cdr 6',
    refined: 'inc cdr 9',
  },
  {
    name: 'Channel',
    slot: 'weapon',
    trait: 'depth 3 · spice',
    mods: 'inc rarity 14',
    refined: 'inc rarity 21',
  },
  {
    name: 'Trench',
    slot: 'body',
    trait: 'depth 4 · spice',
    mods: 'inc aoe 14',
    refined: 'inc aoe 21',
  },
];
export const undertowRule =
  'Plot up to three distinct docks. Each descent adds one manifest at victory. Each climb adds 5% more damage. Equal depths grant 4% increased Life. Three cargo types add 5% more damage.';
export const undertowHunt =
  'Free a trapped diver automatically by clearing all six captors within 12 seconds of their arrival. Each rescue earns one point. Chain three docks by depth. Descending routes increase salvage, uphill journeys strengthen your cargo instead.';
export interface UndertowState {
  copies: number[];
  chosen: number[];
  reserve: number;
  target: number;
  manual: boolean;
  inverted: boolean;
  wins: number;
}

/** An ordered pair has both a benefit and a cost. */
export const undertowPairs = [
  {
    name: 'Ferry Rights',
    left: 3,
    right: 8,
    mods: 'inc crit 26; flat critmulti 8',
    price: 'inc cost 6',
  },
  {
    name: 'Pressure Lock',
    left: 4,
    right: 9,
    mods: 'inc aoe 15; inc damage 10 spell',
    price: 'inc speed -4',
  },
  {
    name: 'Safe Harbour',
    left: 5,
    right: 10,
    mods: 'flat res_all 6; inc life 4',
    price: 'inc ward -8',
  },
  {
    name: 'Running Lights',
    left: 6,
    right: 11,
    mods: 'inc damage 27 minion; inc movespeed 4',
    price: 'inc crit -14',
  },
  {
    name: 'Back Channel',
    left: 7,
    right: 0,
    mods: 'inc damage 25 spell; inc speed 3',
    price: 'inc damage -10 attack',
  },
  {
    name: 'Trawler',
    left: 8,
    right: 1,
    mods: 'inc rarity 16; inc movespeed 6',
    price: 'inc life -3',
  },
  {
    name: 'Wake Rider',
    left: 9,
    right: 2,
    mods: 'inc speed 6; inc cdr 5',
    price: 'inc aoe -8',
  },
  {
    name: 'The Dry Berth',
    left: 10,
    right: 3,
    mods: 'inc armour 18; inc speed 4',
    price: 'inc movespeed -3',
  },
  {
    name: 'Dead Calm',
    left: 11,
    right: 4,
    mods: 'inc movespeed 7; inc evasion 20',
    price: 'inc armour -10',
  },
  {
    name: 'Tidal Pool',
    left: 0,
    right: 5,
    mods: 'inc damage 18 attack; flat bleed 10',
    price: 'inc damage -10 spell',
  },
  {
    name: 'Bottle Mail',
    left: 1,
    right: 6,
    mods: 'inc minionspeed 7; inc minionlife 20',
    price: 'inc damage -8 attack',
  },
  {
    name: 'Headwind',
    left: 2,
    right: 7,
    mods: 'inc ward 20; inc cdr 5',
    price: 'inc life -3',
  },
];
