/** Registry callbacks keep data independent of the simulation and break module cycles. */
export function teachSilverprint(
  S: typeof import('../data/skills.ts').S,
  A: typeof import('../data/skills.ts').A,
) {
  S({
    id: 'silverprintskill0',
    name: 'Double Exposure',
    act: 'wave',
    el: 'void',
    tags: ['spell', 'area', 'void'],
    icon: 'silverprint',
    lvl: 25,
    desc: 'Send nine overlapping fractures ahead. A mirrored wave travels back through the exposure. This secondary Hit deals 24% of base damage once per enemy. Deal 24% more Damage if this skill costs more than 12 Mana.',
    use: 0.8,
    cd: 0,
    cost: 11,
    dmg: 28,
    crit: 6,
    p: { steps: 9, r: 1.4, gap: 1.1, delay: 0.065 },
    base: 'inc crit 18; flat tw_arc_silverprint0 24',
    ai: {
      range: 7,
      keep: 4,
      pick: 'dense',
      note: 'Send nine overlapping fractures ahead.',
    },
  });
  S({
    id: 'silverprintskill1',
    name: 'Camera Obscura',
    act: 'nova',
    el: 'void',
    tags: ['spell', 'area', 'void'],
    icon: 'silverprint',
    lvl: 26,
    desc: 'Scatter a ring around your feet. The negative leaves the centre unlit and Hits the rim. This secondary Hit deals 24% of base damage once per enemy. Deal 24% more Damage if this skill has no cooldown.',
    use: 0.62,
    cd: 0,
    cost: 9,
    dmg: 24,
    crit: 6,
    p: { r: 4.3 },
    base: 'inc crit 18; flat tw_arc_silverprint1 24',
    ai: {
      range: 3.6,
      keep: 0,
      pick: 'dense',
      note: 'Scatter a ring around your feet.',
    },
  });
  A(
    'silverprintskill2',
    'Still Life',
    'void',
    'silverprint',
    25,
    30,
    'flat a_silverprint0 2~4; flat a_silverprint1 1~2',
    'The photographer keeps the light. You keep an impression of everything missing from your equipment.',
  );
}
export function treasureSilverprint(
  U: typeof import('../data/uniques.ts').U,
  C: typeof import('../data/uniques.ts').C,
) {
  U(
    'silverprint0item',
    'The Amber Rule',
    'ring_int',
    26,
    45,
    'flat u_silverprint0 13~21; flat life 38~58',
    'Amber. Nobody weighed the empty box.',
  );
  U(
    'silverprint1item',
    'Azure Money',
    'helm_str',
    30,
    45,
    'flat u_silverprint1 13~21; inc armour 70~110',
    'Azure. It came back tied in a bow.',
  );
  U(
    'silverprint2item',
    'Half a Violet',
    'gloves_dex',
    34,
    45,
    'flat u_silverprint2 13~21; inc speed 7~12',
    'Violet. The instructions are under your thumb.',
  );
  U(
    'silverprint3item',
    'Scarlet House',
    'body_int',
    38,
    45,
    'flat u_silverprint3 13~21; inc ward 85~150',
    'Scarlet. Keep the warm side in.',
  );
  U(
    'silverprint4item',
    'Through the Umber',
    'boots_str',
    42,
    45,
    'flat u_silverprint4 5~9; inc movespeed 18~28',
    'Umber. Six miles. Barely a scratch.',
  );
  U(
    'silverprint5item',
    'Absent Pearl',
    'amulet_dex',
    46,
    45,
    'flat u_silverprint5 5~9; flat res_all 8~14',
    'Pearl. He wore it to the hearing.',
  );
  U(
    'silverprint6item',
    'Cyan Road',
    'belt_str',
    50,
    45,
    'flat u_silverprint6 5~9; flat life 45~70',
    'Cyan. It whistles through the keyhole.',
  );
  U(
    'silverprint7item',
    'Mister Grey’s Allowance',
    'staff_int',
    76,
    45,
    'flat u_silverprint7 10~16; inc damage 80~130 spell',
    'Sepia. The owner signed twice.',
    'silverprintmaster',
  );
  U(
    'silverprint8item',
    'Under Jade',
    'ring_dex',
    76,
    45,
    'flat u_silverprint8 10~16; inc crit 40~70',
    'Jade. Take the long way home.',
    'silverprintmaster',
  );
  U(
    'silverprint9item',
    'Ivory Without End',
    'helm_int',
    76,
    45,
    'flat u_silverprint9 10~16; inc ward 110~155',
    'Ivory. It was larger yesterday.',
    'silverprintfinal',
  );
  U(
    'silverprint10item',
    'No More Rose',
    'body_str',
    76,
    45,
    'flat u_silverprint10 10~16; inc armour 100~150',
    'Rose. There is room for one more.',
    'silverprintfinal',
  );
  U(
    'silverprint11item',
    'The Last Ochre',
    'amulet_int',
    76,
    45,
    'flat u_silverprint11 10~16; flat critmulti 22~38',
    'Ochre. Ask again when the light fails.',
    'silverprintfinal',
  );
  C(
    'silverprintfinal',
    'silverprintmyth',
    'The Plate They Kept',
    'gloves_int',
    'flat u_silverprint12 9~16; inc ward 90~130',
    'No receipt for the Plate.',
    `
silverprint0 | inc damage 25 attack
silverprint1 | inc damage 24 spell
silverprint2 | inc minionspeed 10
silverprint3 | inc damage 18
silverprint4 | inc life 6
silverprint5 | inc ward 18
silverprint6 | flat critmulti 14
silverprint7 | inc armour 18
silverprint8 | flat expose 7
silverprint9 | inc speed 5
silverprint10 | inc cdr 6
silverprint11 | flat res_all 6`,
    { lines: 4 },
  );
}
export function threadSilverprint(P: typeof import('../data/supports.ts').P) {
  P(
    'silverprint0thread',
    'Aperture',
    'r',
    'silverprint',
    12,
    115,
    '',
    'flat tw_arc_silverprint0 22~37; inc damage 9~14',
    'More damage when the skill costs more than 12 Mana.',
    'aura hex movement trigger',
  );
  P(
    'silverprint1thread',
    'Grain',
    'b',
    'silverprint',
    13,
    115,
    '',
    'flat tw_arc_silverprint1 22~37; inc damage 9~14',
    'More damage when the skill has no cooldown.',
    'aura hex movement trigger',
  );
  P(
    'silverprint2thread',
    'Diffusion',
    'g',
    'silverprint',
    14,
    115,
    '',
    'flat tw_arc_silverprint2 22~37; inc damage 9~14',
    'More damage when the skill hits an area.',
    'aura hex movement trigger',
  );
  P(
    'silverprint3thread',
    'Fixative',
    'g',
    'silverprint',
    15,
    115,
    '',
    'flat tw_arc_silverprint3 22~37; inc damage 9~14',
    'More damage when the skill has an odd support count.',
    'aura hex movement trigger',
  );
}
export function knotSilverprint(K: typeof import('../data/knots.ts').K) {
  K(
    'silverprinttie0',
    'Perfect Darkness Knot',
    'silverprint0thread>silverprint1thread',
    'flat x_still_mist 10; flat x_sixth_gray 10',
    "Leave it in the dark long enough and it shows itself.",
  );
  K(
    'silverprinttie1',
    'Proof Sheet Knot',
    'silverprint2thread>silverprint3thread',
    'flat x_calm_mark 10; flat x_full_jolt 10',
    "Twelve tries, and in every one she has moved.",
  );
}
export function populateSilverprint(
  D: typeof import('../data/world.ts').D,
  B: typeof import('../data/world.ts').BOSS,
  BOSSES: typeof import('../data/world.ts').BOSSES,
) {
  D(
    'silverprintmob0',
    'Lens Porter',
    'human',
    'melee',
    'void',
    '#352d42',
    '#d899ff',
    '#d899ff',
    1,
    0.7,
    0.8,
    3.4,
    1.2,
    1.4,
    [2, 4],
    { note: 'Keeps the Lens between its shoulders.' },
  );
  D(
    'silverprintmob1',
    'Flash Bulb',
    'human',
    'ranged',
    'void',
    '#352d42',
    '#d899ff',
    '#d899ff',
    1,
    0.78,
    0.8,
    3.85,
    1.2,
    7,
    [2, 4],
    { note: 'Shoots from the rim of the Lens.' },
  );
  D(
    'silverprintmob2',
    'Afterimage',
    'human',
    'leaper',
    'void',
    '#352d42',
    '#d899ff',
    '#d899ff',
    1,
    0.86,
    0.8,
    4.3,
    1.2,
    1.4,
    [2, 4],
    { note: 'Jumps first. Counts the Plates later.' },
  );
  B(
    'silverprintmaster',
    'Mister Grey',
    'Please Hold Still',
    'human',
    'void',
    '#24202c',
    '#9a8f86',
    '#e6c4ff',
    2.1,
    75,
    2.7,
    3.2,
    [
      'silverprintarc',
      'silverprintcut',
      'summon',
      'silverprintcut',
      'silverprintarc',
    ],
    'silverprintmob1',
  );
  Object.assign(BOSSES.silverprintmaster, {
    tier: 29,
    note: 'Watch the gaps in the Lens and step away from the crossing lines.',
  });
  B(
    'silverprintfinal',
    'The Unseen Sitter',
    'Taken Three Times, Never Seen',
    'robed',
    'void',
    '#2a1c3a',
    '#a88f5a',
    '#e2b0ff',
    2.6,
    270,
    2.7,
    3.2,
    [
      'silverprintarc',
      'silverprintcut',
      'silverprintpress',
      'silverprintcut',
      'silverprintarc',
    ],
    'silverprintmob1',
  );
  Object.assign(BOSSES.silverprintfinal, {
    omen: true,
    note: 'Watch the gaps in the Lens and step away from the crossing lines.',
  });
}
export function rememberSilverprint(E: typeof import('../sim/echoes.ts').E) {
  E(
    'silverprintecho0',
    'Perfect Darkness',
    'any',
    24,
    47,
    'silverprint',
    'damage',
    '5~9',
    '#% more Damage per 10% Critical Chance, up to 40% on skills in odd slots',
    0,
    {
      sheet: (_h, v, s) =>
        s.slot % 2 === 0
          ? 1 + (v * Math.min(4, Math.max(0, Math.floor(s.crit * 10 + 1e-6)))) / 100
          : 1,
    },
  );
  E(
    'silverprintecho1',
    'Proof Sheet',
    'any',
    24,
    47,
    'silverprint',
    'damage',
    '5~9',
    '#% more Damage per second of Cooldown rounded up, up to four on skills in even slots',
    0,
    {
      sheet: (_h, v, s) =>
        s.slot % 2 === 1
          ? 1 + (v * Math.min(4, Math.max(0, Math.ceil(s.cd)))) / 100
          : 1,
    },
  );
}
