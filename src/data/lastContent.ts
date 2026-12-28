/** Registry callbacks keep data independent of the simulation and break module cycles. */
export function teachLast(
  S: typeof import('../data/skills.ts').S,
  A: typeof import('../data/skills.ts').A,
) {
  S({
    id: 'lastskill0',
    name: 'Pinwheel',
    act: 'nova',
    el: 'cold',
    tags: ['spell', 'area', 'cold'],
    icon: 'last',
    lvl: 22,
    desc: 'Scatter a ring around your feet. A second ring catches foes along the hem at 2 to 4 metres. This secondary Hit deals 24% of base damage once per enemy. Deal 24% more Damage if this skill costs at least 8 Mana.',
    use: 0.62,
    cd: 0,
    cost: 9,
    dmg: 24,
    crit: 6,
    p: { r: 4.3 },
    base: 'flat freeze 18; flat tw_arc_last0 24',
    ai: {
      range: 3.6,
      keep: 0,
      pick: 'dense',
      note: 'Scatter a ring around your feet.',
    },
  });
  S({
    id: 'lastskill1',
    name: 'Seam Ripper',
    act: 'wave',
    el: 'cold',
    tags: ['spell', 'area', 'cold'],
    icon: 'last',
    lvl: 23,
    desc: 'Send nine overlapping fractures ahead. The needle returns through the targets it passed. This secondary Hit deals 24% of base damage once per enemy. Deal 24% more Damage if this skill takes less than .7 seconds.',
    use: 0.8,
    cd: 0,
    cost: 11,
    dmg: 28,
    crit: 6,
    p: { steps: 9, r: 1.4, gap: 1.1, delay: 0.065 },
    base: 'flat freeze 18; flat tw_arc_last1 24',
    ai: {
      range: 7,
      keep: 4,
      pick: 'dense',
      note: 'Send nine overlapping fractures ahead.',
    },
  });
  A(
    'lastskill2',
    'Good Measure',
    'cold',
    'last',
    22,
    30,
    'flat a_last0 2~4; flat a_last1 1~2',
    'A tailor cuts the empty space between two pieces of armour and asks you to wear it.',
  );
}
export function treasureLast(
  U: typeof import('../data/uniques.ts').U,
  C: typeof import('../data/uniques.ts').C,
) {
  U(
    'last0item',
    'The Welt Rule',
    'ring_int',
    26,
    45,
    'flat u_last0 13~21; flat life 38~58',
    'Welt. Nobody weighed the empty box.',
  );
  U(
    'last1item',
    'Eyelet Money',
    'helm_str',
    30,
    45,
    'flat u_last1 13~21; inc armour 70~110',
    'Eyelet. It came back tied in a bow.',
  );
  U(
    'last2item',
    'Half a Foxing',
    'gloves_dex',
    34,
    45,
    'flat u_last2 13~21; inc speed 7~12',
    'Foxing. The instructions are under your thumb.',
  );
  U(
    'last3item',
    'Insole House',
    'body_int',
    38,
    45,
    'flat u_last3 13~21; inc ward 85~150',
    'Insole. Keep the warm side in.',
  );
  U(
    'last4item',
    'Through the Heel',
    'boots_str',
    42,
    45,
    'flat u_last4 5~9; inc movespeed 18~28',
    'Heel. Six miles. Barely a scratch.',
  );
  U(
    'last5item',
    'Absent Counter',
    'amulet_dex',
    46,
    45,
    'flat u_last5 5~9; flat res_all 8~14',
    'Counter. He wore it to the hearing.',
  );
  U(
    'last6item',
    'Lining Road',
    'belt_str',
    50,
    45,
    'flat u_last6 5~9; flat life 45~70',
    'Lining. It whistles through the keyhole.',
  );
  U(
    'last7item',
    'Foreman Stitch’s Allowance',
    'staff_int',
    76,
    45,
    'flat u_last7 10~16; inc damage 80~130 spell',
    'Gusset. The owner signed twice.',
    'lastmaster',
  );
  U(
    'last8item',
    'Under Vamp',
    'ring_dex',
    76,
    45,
    'flat u_last8 10~16; inc crit 40~70',
    'Vamp. Take the long way home.',
    'lastmaster',
  );
  U(
    'last9item',
    'Toe Without End',
    'helm_int',
    76,
    45,
    'flat u_last9 10~16; inc ward 110~155',
    'Toe. It was larger yesterday.',
    'lastfinal',
  );
  U(
    'last10item',
    'No More Tongue',
    'body_str',
    76,
    45,
    'flat u_last10 10~16; inc armour 100~150',
    'Tongue. There is room for one more.',
    'lastfinal',
  );
  U(
    'last11item',
    'The Last Buckle',
    'amulet_int',
    76,
    45,
    'flat u_last11 10~16; flat critmulti 22~38',
    'Buckle. Ask again when the light fails.',
    'lastfinal',
  );
  C(
    'lastfinal',
    'lastmyth',
    'The Pattern They Kept',
    'gloves_int',
    'flat u_last12 9~16; inc ward 90~130',
    'No receipt for the Pattern.',
    `
last0 | inc speed 6
last1 | inc damage 24 spell
last2 | inc minionspeed 9
last3 | flat critmulti 14
last4 | inc ward 14
last5 | inc minionlife 18
last6 | inc aoe 12
last7 | inc cdr 7
last8 | inc movespeed 7
last9 | inc damage 22 attack
last10 | flat res_all 5
last11 | inc life 6`,
    { lines: 4 },
  );
}
export function threadLast(P: typeof import('../data/supports.ts').P) {
  P(
    'last0thread',
    'Baste',
    'r',
    'last',
    12,
    115,
    '',
    'flat tw_arc_last0 22~37; inc damage 9~14',
    'More damage when the skill costs at least 8 Mana.',
    'aura hex movement trigger',
  );
  P(
    'last1thread',
    'Pinking',
    'b',
    'last',
    13,
    115,
    '',
    'flat tw_arc_last1 22~37; inc damage 9~14',
    'More damage when the skill takes less than .7 seconds.',
    'aura hex movement trigger',
  );
  P(
    'last2thread',
    'Overlock',
    'g',
    'last',
    14,
    115,
    '',
    'flat tw_arc_last2 22~37; inc damage 9~14',
    'More damage when the skill has three or more supports.',
    'aura hex movement trigger',
  );
  P(
    'last3thread',
    'Darning',
    'g',
    'last',
    15,
    115,
    '',
    'flat tw_arc_last3 22~37; inc damage 9~14',
    'More damage when the skill has the Cold tag.',
    'aura hex movement trigger',
  );
}
export function knotLast(K: typeof import('../data/knots.ts').K) {
  K(
    'lasttie0',
    'Cut Twice Knot',
    'last0thread>last1thread',
    'flat x_brim_blades 10; flat x_move_scald 10',
    "Two passes of the shears, and nobody asked for the second.",
  );
  K(
    'lasttie1',
    'Shoe Money Knot',
    'last2thread>last3thread',
    'flat x_pack_mend 10; flat x_chl_gash 10',
    "Somebody mended these with what the last customer left behind.",
  );
}
export function populateLast(
  D: typeof import('../data/world.ts').D,
  B: typeof import('../data/world.ts').BOSS,
  BOSSES: typeof import('../data/world.ts').BOSSES,
) {
  D(
    'lastmob0',
    'Needle Clerk',
    'human',
    'melee',
    'cold',
    '#352d42',
    '#eab073',
    '#eab073',
    1,
    0.7,
    0.8,
    3.4,
    1.2,
    1.4,
    [2, 4],
    { note: 'Keeps the Last between its shoulders.' },
  );
  D(
    'lastmob1',
    'Wooden Model',
    'human',
    'ranged',
    'cold',
    '#352d42',
    '#eab073',
    '#eab073',
    1,
    0.78,
    0.8,
    3.85,
    1.2,
    7,
    [2, 4],
    { note: 'Shoots from the rim of the Last.' },
  );
  D(
    'lastmob2',
    'Heel Hound',
    'human',
    'leaper',
    'cold',
    '#352d42',
    '#eab073',
    '#eab073',
    1,
    0.86,
    0.8,
    4.3,
    1.2,
    1.4,
    [2, 4],
    { note: 'Jumps first. Counts the Patterns later.' },
  );
  B(
    'lastmaster',
    'Foreman Stitch',
    'Every Foot Has Its Price',
    'human',
    'cold',
    '#5a3d2c',
    '#c99a68',
    '#ffd9a0',
    2.1,
    75,
    2.7,
    3.2,
    ['lastarc', 'lastcut', 'summon', 'lastcut', 'lastarc'],
    'lastmob1',
  );
  Object.assign(BOSSES.lastmaster, {
    tier: 26,
    note: 'Watch the gaps in the Last and step away from the crossing lines.',
  });
  B(
    'lastfinal',
    'The Barefoot King',
    'For Whom No Shoe Was Ever Cut',
    'human',
    'cold',
    '#6a1f33',
    '#e4d3b0',
    '#ffc27a',
    2.6,
    270,
    2.7,
    3.2,
    ['lastarc', 'lastcut', 'lastpress', 'lastcut', 'lastarc'],
    'lastmob1',
  );
  Object.assign(BOSSES.lastfinal, {
    omen: true,
    note: 'Watch the gaps in the Last and step away from the crossing lines.',
  });
}
export function rememberLast(E: typeof import('../sim/echoes.ts').E) {
  E(
    'lastecho0',
    'Cut Twice',
    'any',
    24,
    47,
    'last',
    'damage',
    '5~9',
    '#% more Damage per Thread, up to four on skills in odd slots',
    0,
    {
      sheet: (_h, v, s) =>
        s.slot % 2 === 0
          ? 1 + (v * Math.min(4, Math.max(0, s.sup.length))) / 100
          : 1,
    },
  );
  E(
    'lastecho1',
    'Shoe Money',
    'any',
    24,
    47,
    'last',
    'damage',
    '5~9',
    '#% more Damage per skill tag, up to four on skills in even slots',
    0,
    {
      sheet: (_h, v, s) =>
        s.slot % 2 === 1
          ? 1 + (v * Math.min(4, Math.max(0, s.def.tags.length))) / 100
          : 1,
    },
  );
}
