/** Registry callbacks keep data independent of the simulation and break module cycles. */
export function teachMarrow(
  S: typeof import('../data/skills.ts').S,
  A: typeof import('../data/skills.ts').A,
) {
  S({
    id: 'marrowskill0',
    name: 'Jawbreaker',
    act: 'slam',
    el: 'phys',
    tags: ['attack', 'melee', 'slam', 'area', 'phys'],
    icon: 'marrow',
    lvl: 24,
    weapon: 'melee',
    desc: 'Split the ground into four ridges. Loose teeth spray across the far side of the impact. This secondary Hit deals 24% of base damage once per enemy. Deal 24% more Damage if this skill has at most two Threads.',
    use: 1.14,
    cd: 0,
    cost: 8,
    dmg: 1.2,
    crit: 6,
    p: { r: 2.6, fissures: 4, len: 6 },
    base: 'flat bleed 24; flat tw_arc_marrow0 24',
    ai: {
      range: 2.5,
      keep: 0,
      pick: 'dense',
      note: 'Split the ground into four ridges.',
    },
  });
  S({
    id: 'marrowskill1',
    name: 'Spinal Tap',
    act: 'chain',
    el: 'phys',
    tags: ['spell', 'chaining', 'phys'],
    icon: 'marrow',
    lvl: 25,
    desc: 'Jump five times between nearby enemies. A second arc runs back through the nearest injured monster. This secondary Hit deals 24% of base damage once per enemy. Deal 24% more Damage if this skill can chain.',
    use: 0.74,
    cd: 0,
    cost: 8,
    dmg: 12,
    crit: 6,
    p: { count: 1, chains: 5, reach: 5 },
    base: 'flat bleed 24; flat tw_arc_marrow1 24',
    ai: {
      range: 9,
      keep: 4,
      pick: 'dense',
      note: 'Jump five times between nearby enemies.',
    },
  });
  A(
    'marrowskill2',
    'Second Heart',
    'phys',
    'marrow',
    24,
    30,
    'flat a_marrow0 2~4; flat a_marrow1 1~2',
    'A creature without a skeleton borrows yours. Lend individual bones and keep its better joints.',
  );
}
export function treasureMarrow(
  U: typeof import('../data/uniques.ts').U,
  C: typeof import('../data/uniques.ts').C,
) {
  U(
    'marrow0item',
    'The Beak Rule',
    'ring_int',
    26,
    45,
    'flat u_marrow0 13~21; flat life 38~58',
    'Beak. Nobody weighed the empty box.',
  );
  U(
    'marrow1item',
    'Tusk Money',
    'helm_str',
    30,
    45,
    'flat u_marrow1 13~21; inc armour 70~110',
    'Tusk. It came back tied in a bow.',
  );
  U(
    'marrow2item',
    'Half a Mandible',
    'gloves_dex',
    34,
    45,
    'flat u_marrow2 13~21; inc speed 7~12',
    'Mandible. The instructions are under your thumb.',
  );
  U(
    'marrow3item',
    'Antler House',
    'body_int',
    38,
    45,
    'flat u_marrow3 13~21; inc ward 85~150',
    'Antler. Keep the warm side in.',
  );
  U(
    'marrow4item',
    'Through the Wishbone',
    'boots_str',
    42,
    45,
    'flat u_marrow4 5~9; inc movespeed 18~28',
    'Wishbone. Six miles. Barely a scratch.',
  );
  U(
    'marrow5item',
    'Absent Scapula',
    'amulet_dex',
    46,
    45,
    'flat u_marrow5 5~9; flat res_all 8~14',
    'Scapula. He wore it to the hearing.',
  );
  U(
    'marrow6item',
    'Vertebra Road',
    'belt_str',
    50,
    45,
    'flat u_marrow6 5~9; flat life 45~70',
    'Vertebra. It whistles through the keyhole.',
  );
  U(
    'marrow7item',
    'Doctor Sinew’s Allowance',
    'staff_int',
    76,
    45,
    'flat u_marrow7 10~16; inc damage 80~130 spell',
    'Sternum. The owner signed twice.',
    'marrowmaster',
  );
  U(
    'marrow8item',
    'Under Fin',
    'ring_dex',
    76,
    45,
    'flat u_marrow8 10~16; inc crit 40~70',
    'Fin. Take the long way home.',
    'marrowmaster',
  );
  U(
    'marrow9item',
    'Barb Without End',
    'helm_int',
    76,
    45,
    'flat u_marrow9 10~16; inc ward 110~155',
    'Barb. It was larger yesterday.',
    'marrowfinal',
  );
  U(
    'marrow10item',
    'No More Rattle',
    'body_str',
    76,
    45,
    'flat u_marrow10 10~16; inc armour 100~150',
    'Rattle. There is room for one more.',
    'marrowfinal',
  );
  U(
    'marrow11item',
    'The Last Stinger',
    'amulet_int',
    76,
    45,
    'flat u_marrow11 10~16; flat critmulti 22~38',
    'Stinger. Ask again when the light fails.',
    'marrowfinal',
  );
  C(
    'marrowfinal',
    'marrowmyth',
    'The Bone They Kept',
    'gloves_int',
    'flat u_marrow12 9~16; inc ward 90~130',
    'No receipt for the Bone.',
    `
marrow0 | inc speed 7
marrow1 | inc crit 24
marrow2 | inc minionspeed 10
marrow3 | inc aoe 12
marrow4 | inc life 6
marrow5 | inc ward 16
marrow6 | inc minionlife 18
marrow7 | flat res_all 6
marrow8 | inc movespeed 6
marrow9 | inc cdr 6
marrow10 | flat critmulti 14
marrow11 | inc damage 22`,
    { lines: 4 },
  );
}
export function threadMarrow(P: typeof import('../data/supports.ts').P) {
  P(
    'marrow0thread',
    'Suture',
    'r',
    'marrow',
    12,
    115,
    '',
    'flat tw_arc_marrow0 22~37; inc damage 9~14',
    'More damage when the skill has at most two Threads.',
    'aura hex movement trigger',
  );
  P(
    'marrow1thread',
    'Brace',
    'b',
    'marrow',
    13,
    115,
    '',
    'flat tw_arc_marrow1 22~37; inc damage 9~14',
    'More damage when the skill can chain.',
    'aura hex movement trigger',
  );
  P(
    'marrow2thread',
    'Cartilage',
    'g',
    'marrow',
    14,
    115,
    '',
    'flat tw_arc_marrow2 22~37; inc damage 9~14',
    'More damage when the skill has at least 15% critical chance.',
    'aura hex movement trigger',
  );
  P(
    'marrow3thread',
    'Hollow Bone',
    'g',
    'marrow',
    15,
    115,
    '',
    'flat tw_arc_marrow3 22~37; inc damage 9~14',
    'More damage when the skill takes .8 seconds or longer.',
    'aura hex movement trigger',
  );
}
export function knotMarrow(K: typeof import('../data/knots.ts').K) {
  K(
    'marrowtie0',
    'The Other Leg Knot',
    'marrow0thread>marrow1thread',
    'flat x_bld_stun 10; flat x_hurt_gash 10',
    "It holds. Do not run on it.",
  );
  K(
    'marrowtie1',
    'Fossil Record Knot',
    'marrow2thread>marrow3thread',
    'flat x_move_shade 10; flat x_far_hasten 10',
    "Blow across the end, and something old answers.",
  );
}
export function populateMarrow(
  D: typeof import('../data/world.ts').D,
  B: typeof import('../data/world.ts').BOSS,
  BOSSES: typeof import('../data/world.ts').BOSSES,
) {
  D(
    'marrowmob0',
    'Bone Thief',
    'human',
    'melee',
    'phys',
    '#352d42',
    '#c5ef89',
    '#c5ef89',
    1,
    0.7,
    0.8,
    3.4,
    1.2,
    1.4,
    [2, 4],
    { note: 'Keeps the Rib cage between its shoulders.' },
  );
  D(
    'marrowmob1',
    'Vivisectionist',
    'human',
    'ranged',
    'phys',
    '#352d42',
    '#c5ef89',
    '#c5ef89',
    1,
    0.78,
    0.8,
    3.85,
    1.2,
    7,
    [2, 4],
    { note: 'Shoots from the rim of the Rib cage.' },
  );
  D(
    'marrowmob2',
    'Loose Jaw',
    'human',
    'leaper',
    'phys',
    '#352d42',
    '#c5ef89',
    '#c5ef89',
    1,
    0.86,
    0.8,
    4.3,
    1.2,
    1.4,
    [2, 4],
    { note: 'Jumps first. Counts the Bones later.' },
  );
  B(
    'marrowmaster',
    'Doctor Sinew',
    'Lender of Last Bones',
    'human',
    'phys',
    '#2d3a2c',
    '#d8d2b4',
    '#c5ef89',
    2.1,
    75,
    2.7,
    3.2,
    ['marrowarc', 'marrowcut', 'summon', 'marrowcut', 'marrowarc'],
    'marrowmob1',
  );
  Object.assign(BOSSES.marrowmaster, {
    tier: 28,
    note: 'Watch the gaps in the Rib cage and step away from the crossing lines.',
  });
  B(
    'marrowfinal',
    'A Thousand Knees',
    'Which Bends and Bends',
    'spider',
    'phys',
    '#4a2f33',
    '#d6cba8',
    '#d9ff9a',
    2.6,
    270,
    2.7,
    3.2,
    ['marrowarc', 'marrowcut', 'marrowpress', 'marrowcut', 'marrowarc'],
    'marrowmob1',
  );
  Object.assign(BOSSES.marrowfinal, {
    omen: true,
    note: 'Watch the gaps in the Rib cage and step away from the crossing lines.',
  });
}
export function rememberMarrow(E: typeof import('../sim/echoes.ts').E) {
  E(
    'marrowecho0',
    'The Other Leg',
    'any',
    24,
    47,
    'marrow',
    'damage',
    '5~9',
    '#% more Damage per quarter second of use time, up to one second on skills in odd slots',
    0,
    {
      sheet: (_h, v, s) =>
        s.slot % 2 === 0
          ? 1 + (v * Math.min(4, Math.max(0, Math.floor(s.time * 4)))) / 100
          : 1,
    },
  );
  E(
    'marrowecho1',
    'Fossil Record',
    'any',
    24,
    47,
    'marrow',
    'damage',
    '5~9',
    '#% more Damage per slot up to and including this skill, up to four on skills in even slots',
    0,
    {
      sheet: (_h, v, s) =>
        s.slot % 2 === 1
          ? 1 + (v * Math.min(4, Math.max(0, s.slot + 1))) / 100
          : 1,
    },
  );
}
