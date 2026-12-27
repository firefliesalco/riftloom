/** The photographer keeps the light. You keep an impression of everything missing from your equipment. */
export const silverprintPieces = [
  {
    name: 'Amber',
    slot: 'weapon',
    trait: 'weapon · threshold 1',
    mods: 'inc damage 25 attack',
    refined: 'inc damage 38 attack',
  },
  {
    name: 'Azure',
    slot: 'helm',
    trait: 'helm · threshold 2',
    mods: 'inc damage 24 spell',
    refined: 'inc damage 36 spell',
  },
  {
    name: 'Violet',
    slot: 'body',
    trait: 'body · threshold 3',
    mods: 'inc minionspeed 10',
    refined: 'inc minionspeed 15',
  },
  {
    name: 'Scarlet',
    slot: 'gloves',
    trait: 'gloves · threshold 1',
    mods: 'inc damage 18',
    refined: 'inc damage 27',
  },
  {
    name: 'Umber',
    slot: 'boots',
    trait: 'boots · threshold 2',
    mods: 'inc life 6',
    refined: 'inc life 9',
  },
  {
    name: 'Pearl',
    slot: 'belt',
    trait: 'belt · threshold 3',
    mods: 'inc ward 18',
    refined: 'inc ward 27',
  },
  {
    name: 'Cyan',
    slot: 'ring1',
    trait: 'ring1 · threshold 1',
    mods: 'flat critmulti 14',
    refined: 'flat critmulti 21',
  },
  {
    name: 'Sepia',
    slot: 'ring2',
    trait: 'ring2 · threshold 2',
    mods: 'inc armour 18',
    refined: 'inc armour 27',
  },
  {
    name: 'Jade',
    slot: 'amulet',
    trait: 'amulet · threshold 3',
    mods: 'inc rarity 16',
    refined: 'inc rarity 24',
  },
  {
    name: 'Ivory',
    slot: 'offhand',
    trait: 'offhand · threshold 1',
    mods: 'inc speed 5',
    refined: 'inc speed 8',
  },
  {
    name: 'Rose',
    slot: 'weapon',
    trait: 'weapon · threshold 2',
    mods: 'inc cdr 6',
    refined: 'inc cdr 9',
  },
  {
    name: 'Ochre',
    slot: 'body',
    trait: 'body · threshold 3',
    mods: 'flat res_all 6',
    refined: 'flat res_all 9',
  },
];
export const silverprintRule =
  'Expose up to three plates. Below the rarity threshold each grants 4% more damage. Use Invert to require at least that rarity instead. Three distinct thresholds grant 6% more damage.';
export const silverprintHunt =
  'Your lens develops two plates per wave. Each flash bulb defeated within ten seconds of spawning exposes one plate automatically. Develop the absent colours of your gear. A short exposure favours plain gear. Overexposure inverts the requirement.';
export interface SilverprintState {
  copies: number[];
  chosen: number[];
  reserve: number;
  target: number;
  manual: boolean;
  inverted: boolean;
  wins: number;
}

/** An ordered pair has both a benefit and a cost. */
export const silverprintPairs = [
  {
    name: 'Redroom',
    left: 9,
    right: 4,
    mods: 'inc minionspeed 7; inc minionlife 20',
    price: 'inc damage -8 attack',
  },
  {
    name: 'Soft Focus',
    left: 10,
    right: 5,
    mods: 'inc ward 20; inc cdr 5',
    price: 'inc life -3',
  },
  {
    name: 'Open Shutter',
    left: 11,
    right: 6,
    mods: 'inc crit 26; flat critmulti 8',
    price: 'inc cost 6',
  },
  {
    name: 'Black Border',
    left: 0,
    right: 7,
    mods: 'inc aoe 15; inc damage 10 spell',
    price: 'inc speed -4',
  },
  {
    name: 'Afterglow',
    left: 1,
    right: 8,
    mods: 'flat res_all 6; inc life 4',
    price: 'inc ward -8',
  },
  {
    name: 'Fast Film',
    left: 2,
    right: 9,
    mods: 'inc damage 27 minion; inc movespeed 4',
    price: 'inc crit -14',
  },
  {
    name: 'Cold Wash',
    left: 3,
    right: 10,
    mods: 'inc damage 25 spell; inc speed 3',
    price: 'inc damage -10 attack',
  },
  {
    name: 'Second Sitting',
    left: 4,
    right: 11,
    mods: 'inc rarity 16; inc movespeed 6',
    price: 'inc life -3',
  },
  {
    name: 'Ghost Plate',
    left: 5,
    right: 0,
    mods: 'inc speed 6; inc cdr 5',
    price: 'inc aoe -8',
  },
  {
    name: 'Paper Sky',
    left: 6,
    right: 1,
    mods: 'inc armour 18; inc speed 4',
    price: 'inc movespeed -3',
  },
  {
    name: 'Silver Bath',
    left: 7,
    right: 2,
    mods: 'inc movespeed 7; inc evasion 20',
    price: 'inc armour -10',
  },
  {
    name: 'Long Exposure',
    left: 8,
    right: 3,
    mods: 'inc damage 18 attack; flat bleed 10',
    price: 'inc damage -10 spell',
  },
];
