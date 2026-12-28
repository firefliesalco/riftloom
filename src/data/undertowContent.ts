/** Registry callbacks keep data independent of the simulation and break module cycles. */
export function teachUndertow(
  S: typeof import('../data/skills.ts').S,
  A: typeof import('../data/skills.ts').A,
) {
  S({
    id: 'undertowskill0',
    name: 'Rip Current',
    act: 'orb',
    el: 'light',
    tags: ['spell', 'area', 'light', 'duration'],
    icon: 'undertow',
    lvl: 23,
    desc: 'Roll a slow globe through the pack. A rip pulls two flanking currents towards the centre. This secondary Hit deals 24% of base damage once per enemy. Deal 24% more Damage if this skill has increased duration.',
    use: 0.78,
    cd: 0,
    cost: 12,
    dmg: 5,
    crit: 6,
    p: { speed: 3.5, r: 3.5, dur: 3, tick: 0.31, max: 5 },
    base: 'flat shock 16; flat tw_arc_undertow0 24',
    ai: {
      range: 8,
      keep: 4,
      pick: 'dense',
      note: 'Roll a slow globe through the pack.',
    },
  });
  S({
    id: 'undertowskill1',
    name: 'Sounding Lead',
    act: 'meteor',
    el: 'light',
    tags: ['spell', 'area', 'light', 'duration'],
    icon: 'undertow',
    lvl: 24,
    desc: 'Drop a weight after a short delay. A heavy sounding weight Hits again on the far bank. This secondary Hit deals 24% of base damage once per enemy. Deal 24% more Damage if this skill costs at most 7 Mana.',
    use: 0.87,
    cd: 0,
    cost: 14,
    dmg: 10,
    crit: 6,
    p: { delay: 0.58, r: 2.8, count: 1 },
    base: 'flat shock 16; flat tw_arc_undertow1 24',
    ai: {
      range: 10,
      keep: 4,
      pick: 'dense',
      note: 'Drop a weight after a short delay.',
    },
  });
  A(
    'undertowskill2',
    'Air Pocket',
    'light',
    'undertow',
    23,
    30,
    'flat a_undertow0 2~4; flat a_undertow1 1~2',
    'The drowned post office delivers parcels only along rivers you have personally sunk.',
  );
}
export function treasureUndertow(
  U: typeof import('../data/uniques.ts').U,
  C: typeof import('../data/uniques.ts').C,
) {
  U(
    'undertow0item',
    'The Jetty Rule',
    'ring_int',
    26,
    45,
    'flat u_undertow0 13~21; flat life 38~58',
    'Jetty. Nobody weighed the empty box.',
  );
  U(
    'undertow1item',
    'Bilge Money',
    'helm_str',
    30,
    45,
    'flat u_undertow1 13~21; inc armour 70~110',
    'Bilge. It came back tied in a bow.',
  );
  U(
    'undertow2item',
    'Half a Shingle',
    'gloves_dex',
    34,
    45,
    'flat u_undertow2 13~21; inc speed 7~12',
    'Shingle. The instructions are under your thumb.',
  );
  U(
    'undertow3item',
    'Breakwater House',
    'body_int',
    38,
    45,
    'flat u_undertow3 13~21; inc ward 85~150',
    'Breakwater. Keep the warm side in.',
  );
  U(
    'undertow4item',
    'Through the Mooring',
    'boots_str',
    42,
    45,
    'flat u_undertow4 5~9; inc movespeed 18~28',
    'Mooring. Six miles. Barely a scratch.',
  );
  U(
    'undertow5item',
    'Absent Towpath',
    'amulet_dex',
    46,
    45,
    'flat u_undertow5 5~9; flat res_all 8~14',
    'Towpath. He wore it to the hearing.',
  );
  U(
    'undertow6item',
    'Weir Road',
    'belt_str',
    50,
    45,
    'flat u_undertow6 5~9; flat life 45~70',
    'Weir. It whistles through the keyhole.',
  );
  U(
    'undertow7item',
    'Ferryman Rusk’s Allowance',
    'staff_int',
    76,
    45,
    'flat u_undertow7 10~16; inc damage 80~130 spell',
    'Shoal. The owner signed twice.',
    'undertowmaster',
  );
  U(
    'undertow8item',
    'Under Slipway',
    'ring_dex',
    76,
    45,
    'flat u_undertow8 10~16; inc crit 40~70',
    'Slipway. Take the long way home.',
    'undertowmaster',
  );
  U(
    'undertow9item',
    'Buoy Without End',
    'helm_int',
    76,
    45,
    'flat u_undertow9 10~16; inc ward 110~155',
    'Buoy. It was larger yesterday.',
    'undertowfinal',
  );
  U(
    'undertow10item',
    'No More Channel',
    'body_str',
    76,
    45,
    'flat u_undertow10 10~16; inc armour 100~150',
    'Channel. There is room for one more.',
    'undertowfinal',
  );
  U(
    'undertow11item',
    'The Last Trench',
    'amulet_int',
    76,
    45,
    'flat u_undertow11 10~16; flat critmulti 22~38',
    'Trench. Ask again when the light fails.',
    'undertowfinal',
  );
  C(
    'undertowfinal',
    'undertowmyth',
    'The Manifest They Kept',
    'gloves_int',
    'flat u_undertow12 9~16; inc ward 90~130',
    'No receipt for the Manifest.',
    `
undertow0 | inc damage 23 attack
undertow1 | inc damage 22 spell
undertow2 | inc minionspeed 7
undertow3 | inc speed 6
undertow4 | flat critmulti 16
undertow5 | inc life 5
undertow6 | inc ward 13
undertow7 | inc evasion 16
undertow8 | inc armour 18
undertow9 | inc cdr 6
undertow10 | flat pen 6
undertow11 | inc aoe 14`,
    { lines: 4 },
  );
}
export function threadUndertow(P: typeof import('../data/supports.ts').P) {
  P(
    'undertow0thread',
    'Keelhaul',
    'r',
    'undertow',
    12,
    115,
    '',
    'flat tw_arc_undertow0 22~37; inc damage 9~14',
    'More damage when the skill has increased duration.',
    'aura hex movement trigger',
  );
  P(
    'undertow1thread',
    'Silt',
    'b',
    'undertow',
    13,
    115,
    '',
    'flat tw_arc_undertow1 22~37; inc damage 9~14',
    'More damage when the skill costs at most 7 Mana.',
    'aura hex movement trigger',
  );
  P(
    'undertow2thread',
    'Flotsam',
    'g',
    'undertow',
    14,
    115,
    '',
    'flat tw_arc_undertow2 22~37; inc damage 9~14',
    'More damage when the skill has increased area.',
    'aura hex movement trigger',
  );
  P(
    'undertow3thread',
    'Ballast',
    'g',
    'undertow',
    15,
    115,
    '',
    'flat tw_arc_undertow3 22~37; inc damage 9~14',
    'More damage when the skill is a spell.',
    'aura hex movement trigger',
  );
}
export function knotUndertow(K: typeof import('../data/knots.ts').K) {
  K(
    'undertowtie0',
    'Safe Passage Knot',
    'undertow0thread>undertow1thread',
    'flat x_pack_mist 10; flat x_dry_draw 10',
    "The water is only brown if you look at it.",
  );
  K(
    'undertowtie1',
    'Low Water Knot',
    'undertow2thread>undertow3thread',
    'flat x_kill_stun 10; flat x_rest_boomer 10',
    "It went down slowly, and then the rest of the ship did.",
  );
}
export function populateUndertow(
  D: typeof import('../data/world.ts').D,
  B: typeof import('../data/world.ts').BOSS,
  BOSSES: typeof import('../data/world.ts').BOSSES,
) {
  D(
    'undertowmob0',
    'Dock Runner',
    'human',
    'melee',
    'light',
    '#352d42',
    '#45dfda',
    '#45dfda',
    1,
    0.7,
    0.8,
    3.4,
    1.2,
    1.4,
    [2, 4],
    { note: 'Keeps the Diving bell between its shoulders.' },
  );
  D(
    'undertowmob1',
    'Anchor Guard',
    'human',
    'ranged',
    'light',
    '#352d42',
    '#45dfda',
    '#45dfda',
    1,
    0.78,
    0.8,
    3.85,
    1.2,
    7,
    [2, 4],
    { note: 'Shoots from the rim of the Diving bell.' },
  );
  D(
    'undertowmob2',
    'Lantern Eel',
    'human',
    'leaper',
    'light',
    '#352d42',
    '#45dfda',
    '#45dfda',
    1,
    0.86,
    0.8,
    4.3,
    1.2,
    1.4,
    [2, 4],
    { note: 'Jumps first. Counts the Manifests later.' },
  );
  B(
    'undertowmaster',
    'Ferryman Rusk',
    'Who Rows for Whoever Pays',
    'human',
    'light',
    '#23424a',
    '#8a7a52',
    '#7ff2e2',
    2.1,
    75,
    2.7,
    3.2,
    ['undertowarc', 'undertowcut', 'summon', 'undertowcut', 'undertowarc'],
    'undertowmob1',
  );
  Object.assign(BOSSES.undertowmaster, {
    tier: 27,
    note: 'Watch the gaps in the Diving bell and step away from the crossing lines.',
  });
  B(
    'undertowfinal',
    'The Sea Below',
    'What the Rivers Were Hiding',
    'float',
    'light',
    '#0d2c3a',
    '#1f6d78',
    '#5ff5e6',
    2.6,
    270,
    2.7,
    3.2,
    [
      'undertowarc',
      'undertowcut',
      'undertowpress',
      'undertowcut',
      'undertowarc',
    ],
    'undertowmob1',
  );
  Object.assign(BOSSES.undertowfinal, {
    omen: true,
    note: 'Watch the gaps in the Diving bell and step away from the crossing lines.',
  });
}
export function rememberUndertow(E: typeof import('../sim/echoes.ts').E) {
  E(
    'undertowecho0',
    'Safe Passage',
    'any',
    24,
    47,
    'undertow',
    'damage',
    '5~9',
    '#% more Damage per four Mana spent, up to 16 Mana on skills in odd slots',
    0,
    {
      sheet: (_h, v, s) =>
        s.slot % 2 === 0
          ? 1 + (v * Math.min(4, Math.max(0, Math.floor(s.cost / 4)))) / 100
          : 1,
    },
  );
  E(
    'undertowecho1',
    'Low Water',
    'any',
    24,
    47,
    'undertow',
    'damage',
    '5~9',
    '#% more Damage per five skill levels, up to level 20 on skills in even slots',
    0,
    {
      sheet: (_h, v, s) =>
        s.slot % 2 === 1
          ? 1 + (v * Math.min(4, Math.max(0, Math.floor(s.lvl / 5)))) / 100
          : 1,
    },
  );
}
