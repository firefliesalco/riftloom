/** Registry callbacks keep data independent of the simulation and break module cycles. */
export function teachTithehour(
  S: typeof import('../data/skills.ts').S,
  A: typeof import('../data/skills.ts').A,
) {
  S({
    id: 'tithehourskill0',
    name: 'Arrears',
    act: 'meteor',
    el: 'fire',
    tags: ['spell', 'area', 'fire', 'duration'],
    icon: 'tithehour',
    lvl: 26,
    desc: 'Drop a weight after a short delay. A second payment lands where the target was standing. This secondary Hit deals 24% of base damage once per enemy. Deal 24% more Damage if this skill takes half a second or less.',
    use: 0.87,
    cd: 0,
    cost: 14,
    dmg: 11,
    crit: 6,
    p: { delay: 0.58, r: 2.8, count: 1 },
    base: 'flat ignite 25; flat tw_arc_tithehour0 24',
    ai: {
      range: 10,
      keep: 4,
      pick: 'dense',
      note: 'Drop a weight after a short delay.',
    },
  });
  S({
    id: 'tithehourskill1',
    name: 'Deadline',
    act: 'orb',
    el: 'fire',
    tags: ['spell', 'area', 'fire', 'duration'],
    icon: 'tithehour',
    lvl: 27,
    desc: 'Roll a slow globe through the pack. The last two ticks form a pair of crossing hands. This secondary Hit deals 24% of base damage once per enemy. Deal 24% more Damage if this skill occupies the second slot.',
    use: 0.78,
    cd: 0,
    cost: 12,
    dmg: 5.75,
    crit: 6,
    p: { speed: 3.5, r: 3.5, dur: 3, tick: 0.31, max: 5 },
    base: 'flat ignite 25; flat tw_arc_tithehour1 24',
    ai: {
      range: 8,
      keep: 4,
      pick: 'dense',
      note: 'Roll a slow globe through the pack.',
    },
  });
  A(
    'tithehourskill2',
    'Time Enough',
    'fire',
    'tithehour',
    26,
    30,
    'flat a_tithehour0 2~4; flat a_tithehour1 1~2',
    'Time is collected in kind. Strike three hours from a day and the taxman has to live through them.',
  );
}
export function treasureTithehour(
  U: typeof import('../data/uniques.ts').U,
  C: typeof import('../data/uniques.ts').C,
) {
  U(
    'tithehour0item',
    'The Matins Rule',
    'ring_int',
    26,
    45,
    'flat u_tithehour0 13~21; flat life 38~58',
    'Matins. Nobody weighed the empty box.',
  );
  U(
    'tithehour1item',
    'Cockcrow Money',
    'helm_str',
    30,
    45,
    'flat u_tithehour1 13~21; inc armour 70~110',
    'Cockcrow. It came back tied in a bow.',
  );
  U(
    'tithehour2item',
    'Half a Breakfast',
    'gloves_dex',
    34,
    45,
    'flat u_tithehour2 13~21; inc speed 7~12',
    'Breakfast. The instructions are under your thumb.',
  );
  U(
    'tithehour3item',
    'Opening House',
    'body_int',
    38,
    45,
    'flat u_tithehour3 13~21; inc ward 85~150',
    'Opening. Keep the warm side in.',
  );
  U(
    'tithehour4item',
    'Through the Market',
    'boots_str',
    42,
    45,
    'flat u_tithehour4 5~9; inc movespeed 18~28',
    'Market. Six miles. Barely a scratch.',
  );
  U(
    'tithehour5item',
    'Absent Noon',
    'amulet_dex',
    46,
    45,
    'flat u_tithehour5 5~9; flat res_all 8~14',
    'Noon. He wore it to the hearing.',
  );
  U(
    'tithehour6item',
    'Siesta Road',
    'belt_str',
    50,
    45,
    'flat u_tithehour6 5~9; flat life 45~70',
    'Siesta. It whistles through the keyhole.',
  );
  U(
    'tithehour7item',
    'Auditor Pike’s Allowance',
    'staff_int',
    76,
    45,
    'flat u_tithehour7 10~16; inc damage 80~130 spell',
    'Vespers. The owner signed twice.',
    'tithehourmaster',
  );
  U(
    'tithehour8item',
    'Under Supper',
    'ring_dex',
    76,
    45,
    'flat u_tithehour8 10~16; inc crit 40~70',
    'Supper. Take the long way home.',
    'tithehourmaster',
  );
  U(
    'tithehour9item',
    'Closing Without End',
    'helm_int',
    76,
    45,
    'flat u_tithehour9 10~16; inc ward 110~155',
    'Closing. It was larger yesterday.',
    'tithehourfinal',
  );
  U(
    'tithehour10item',
    'No More Curfew',
    'body_str',
    76,
    45,
    'flat u_tithehour10 10~16; inc armour 100~150',
    'Curfew. There is room for one more.',
    'tithehourfinal',
  );
  U(
    'tithehour11item',
    'The Last Midnight',
    'amulet_int',
    76,
    45,
    'flat u_tithehour11 10~16; flat critmulti 22~38',
    'Midnight. Ask again when the light fails.',
    'tithehourfinal',
  );
  C(
    'tithehourfinal',
    'tithehourmyth',
    'The Hour They Kept',
    'gloves_int',
    'flat u_tithehour12 9~16; inc ward 90~130',
    'No receipt for the Hour.',
    `
tithehour0 | inc speed 6
tithehour1 | inc damage 23 spell
tithehour2 | inc minionspeed 8
tithehour3 | inc life 6
tithehour4 | inc ward 16
tithehour5 | inc minionlife 19
tithehour6 | inc aoe 11
tithehour7 | inc crit 30
tithehour8 | inc movespeed 7
tithehour9 | flat critmulti 13
tithehour10 | inc duration 18
tithehour11 | inc cdr 6`,
    { lines: 4 },
  );
}
export function threadTithehour(P: typeof import('../data/supports.ts').P) {
  P(
    'tithehour0thread',
    'Advance',
    'r',
    'tithehour',
    12,
    115,
    '',
    'flat tw_arc_tithehour0 22~37; inc damage 9~14',
    'More damage when the skill takes half a second or less.',
    'aura hex movement trigger',
  );
  P(
    'tithehour1thread',
    'Interest Free',
    'b',
    'tithehour',
    13,
    115,
    '',
    'flat tw_arc_tithehour1 22~37; inc damage 9~14',
    'More damage when the skill occupies the second slot.',
    'aura hex movement trigger',
  );
  P(
    'tithehour2thread',
    'Overtime',
    'g',
    'tithehour',
    14,
    115,
    '',
    'flat tw_arc_tithehour2 22~37; inc damage 9~14',
    'More damage when the skill occupies the first slot.',
    'aura hex movement trigger',
  );
  P(
    'tithehour3thread',
    'Recess',
    'g',
    'tithehour',
    15,
    115,
    '',
    'flat tw_arc_tithehour3 22~37; inc damage 9~14',
    'More damage when the skill is level 15 or higher.',
    'aura hex movement trigger',
  );
}
export function knotTithehour(K: typeof import('../data/knots.ts').K) {
  K(
    'tithehourtie0',
    'Borrowed Noon Knot',
    'tithehour0thread>tithehour1thread',
    'flat x_fresh_mind 10; flat x_calm_swell 10',
    "Payable at noon, which has been moved.",
  );
  K(
    'tithehourtie1',
    'Leap Year Knot',
    'tithehour2thread>tithehour3thread',
    'flat x_third_mend 10; flat x_rest_again 10',
    "One day too many. They took it back.",
  );
}
export function populateTithehour(
  D: typeof import('../data/world.ts').D,
  B: typeof import('../data/world.ts').BOSS,
  BOSSES: typeof import('../data/world.ts').BOSSES,
) {
  D(
    'tithehourmob0',
    'Minute Hand',
    'human',
    'melee',
    'fire',
    '#352d42',
    '#ff8c8c',
    '#ff8c8c',
    1,
    0.7,
    0.8,
    3.4,
    1.2,
    1.4,
    [2, 4],
    { note: 'Keeps the Sundial between its shoulders.' },
  );
  D(
    'tithehourmob1',
    'Debt Collector',
    'human',
    'ranged',
    'fire',
    '#352d42',
    '#ff8c8c',
    '#ff8c8c',
    1,
    0.78,
    0.8,
    3.85,
    1.2,
    7,
    [2, 4],
    { note: 'Shoots from the rim of the Sundial.' },
  );
  D(
    'tithehourmob2',
    'Late Arrival',
    'human',
    'leaper',
    'fire',
    '#352d42',
    '#ff8c8c',
    '#ff8c8c',
    1,
    0.86,
    0.8,
    4.3,
    1.2,
    1.4,
    [2, 4],
    { note: 'Jumps first. Counts the Hours later.' },
  );
  B(
    'tithehourmaster',
    'Auditor Pike',
    'Collector of Small Change and Hours',
    'human',
    'fire',
    '#4a2a30',
    '#d9c7a4',
    '#ff9c8c',
    2.1,
    75,
    2.7,
    3.2,
    ['tithehourarc', 'tithehourcut', 'summon', 'tithehourcut', 'tithehourarc'],
    'tithehourmob1',
  );
  Object.assign(BOSSES.tithehourmaster, {
    tier: 30,
    note: 'Watch the gaps in the Sundial and step away from the crossing lines.',
  });
  B(
    'tithehourfinal',
    'The Missing Day',
    'Between Tuesday and Wednesday',
    'float',
    'fire',
    '#2c1822',
    '#b0895a',
    '#ff8c7a',
    2.6,
    270,
    2.7,
    3.2,
    [
      'tithehourarc',
      'tithehourcut',
      'tithehourpress',
      'tithehourcut',
      'tithehourarc',
    ],
    'tithehourmob1',
  );
  Object.assign(BOSSES.tithehourfinal, {
    omen: true,
    note: 'Watch the gaps in the Sundial and step away from the crossing lines.',
  });
}
export function rememberTithehour(E: typeof import('../sim/echoes.ts').E) {
  E(
    'tithehourecho0',
    'Borrowed Noon',
    'any',
    24,
    47,
    'tithehour',
    'damage',
    '5~9',
    '#% more Damage per 50% Critical Damage above 150%, up to four times on skills in odd slots',
    0,
    {
      sheet: (_h, v, s) =>
        s.slot % 2 === 0
          ? 1 + (v * Math.min(4, Math.max(0, Math.floor((s.cm - 1.5) * 2 + 1e-6)))) / 100
          : 1,
    },
  );
  E(
    'tithehourecho1',
    'Leap Year',
    'any',
    24,
    47,
    'tithehour',
    'damage',
    '5~9',
    '#% more Damage per half duration factor, up to two on skills in even slots',
    0,
    {
      sheet: (_h, v, s) =>
        s.slot % 2 === 1
          ? 1 + (v * Math.min(4, Math.max(0, Math.floor(s.dur * 2)))) / 100
          : 1,
    },
  );
}
