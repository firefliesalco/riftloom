import type { LeagueModule } from './types.ts';

export interface BellSlot {
  tone: string;
  trigger: string;
  rank: number;
}

export interface BellState {
  peal: (BellSlot | null)[];
  tones: string[];
  rung: number;
}

const COL = '#e8b86d';

const TONES: Record<
  string,
  { name: string; el: string; col: string; mod: (r: number) => string; desc: (r: number) => string }
> = {
  treble: {
    name: 'Treble Bell',
    el: 'light',
    col: '#ffe57a',
    mod: (r) => `inc speed ${3 + r * 2}; inc damage ${6 + r * 4} light; flat shock ${6 + r * 4}`,
    desc: (r) => `+${3 + r * 2}% Skill Speed, +${6 + r * 4}% Lightning Damage, +${6 + r * 4}% Shock chance`,
  },
  tenor: {
    name: 'Tenor Bell',
    el: 'phys',
    col: '#e8c490',
    mod: (r) => `inc armour ${10 + r * 6}; inc damage ${6 + r * 4} phys; flat stunhit ${10 + r * 6}`,
    desc: (r) => `+${10 + r * 6}% Armour, +${6 + r * 4}% Physical Damage, +${10 + r * 6}% Stun buildup`,
  },
  bourdon: {
    name: 'Bourdon Bell',
    el: 'fire',
    col: '#ff9658',
    mod: (r) => `inc life ${3 + r * 2}; inc damage ${7 + r * 4} fire; inc aoe ${4 + r * 2}`,
    desc: (r) => `+${3 + r * 2}% Life, +${7 + r * 4}% Fire Damage, +${4 + r * 2}% Area of Effect`,
  },
  vesper: {
    name: 'Vesper Bell',
    el: 'cold',
    col: '#88d8ff',
    mod: (r) => `inc ward ${8 + r * 5}; inc damage ${7 + r * 4} cold; flat freeze ${5 + r * 3}`,
    desc: (r) => `+${8 + r * 5}% Ward, +${7 + r * 4}% Cold Damage, +${5 + r * 3}% Freeze chance`,
  },
  knell: {
    name: 'Passing Knell',
    el: 'void',
    col: '#c48aff',
    mod: (r) => `inc damage ${8 + r * 4} void; inc damage ${6 + r * 3} dot; flat cull ${2 + r}`,
    desc: (r) => `+${8 + r * 4}% Void Damage, +${6 + r * 3}% DoT Damage, Cull at ${2 + r}% Life`,
  },
  curfew: {
    name: 'Curfew Bell',
    el: 'phys',
    col: '#f0e2c4',
    mod: (r) => `flat res_all ${2 + r * 2}; inc evasion ${10 + r * 6}; inc movespeed ${2 + r}`,
    desc: (r) => `+${2 + r * 2}% all Resistances, +${10 + r * 6}% Evasion, +${2 + r}% Movement Speed`,
  },
};

const TRIGGERS: Record<string, { name: string; cue: string }> = {
  casts: { name: 'Sixth Stroke', cue: 'Tolls on every 6th skill use' },
  kills: { name: 'Toll of the Dead', cue: 'Tolls after every 4th kill' },
  crit: { name: 'Bright Strike', cue: 'Tolls on Critical Strikes (3s cooldown)' },
  hurt: { name: 'Alarm Bell', cue: 'Tolls when Hit (3.5s cooldown)' },
};

const TONE_KEYS = Object.keys(TONES);
const TRIG_KEYS = Object.keys(TRIGGERS);

function getBellState(save: any): BellState {
  save.x ??= {};
  if (!save.x.bell) {
    save.x.bell = {
      peal: [null, null, null],
      tones: ['treble', 'tenor'],
      rung: 0,
    };
  }
  return save.x.bell as BellState;
}

function addOuterLoomBranch(
  zl: any[],
  S3: Map<string, any>,
  idPrefix: string,
  angleDeg: number,
  nodes: { name: string; icon: string; fx: Record<string, number>; desc: string }[]
) {
  const c = (angleDeg * Math.PI) / 180;
  const dists = [0, 1, 1, 2];
  const spread = [0, -1, 1, 0];
  nodes.forEach((nd, i) => {
    const id = `${idPrefix}_${i}`;
    const r = 910 + dists[i] * 86;
    const ang = c + (spread[i] * 46) / r;
    const req = [[], ['0'], ['0'], ['1', '2']][i].map((g) => `${idPrefix}_${g}`);
    const obj = {
      id,
      name: nd.name,
      desc: nd.desc,
      fx: nd.fx,
      x: Math.cos(ang) * r,
      y: Math.sin(ang) * r,
      req,
      icon: nd.icon,
      big: i === 3,
    };
    zl.push(obj);
    S3.set(id, obj);
  });
}

function countPackAlive(world: any, pack: number): number {
  let n = 0;
  for (const m of world.mons) if (m.pack === pack && !m.dead) n++;
  return n;
}

export const leagueBellfoundry: LeagueModule = {
  meta: {
    id: 'bell',
    ver: '0.23.0',
    name: 'The Bellfoundry',
    icon: 'belfry',
    col: COL,
    line: 'A cracked Bell hangs in a timber frame in every zone. Strike it to wake what listens in the dark, and cast the bronze it leaves behind into a Peal of three Bells whose tolling shapes how you fight.',
  },
  bossId: 'bellfounder',
  forgeTabId: 'bell',
  forgeTabName: 'Belfry',
  guideChapter: [
    3,
    'belfry',
    'The Bellfoundry',
    'Cracked Bells hang in timber belfries across zones and Rifts. Approaching tolls the Bell and wakes three waves of Listeners; silencing them awards Bellmetal and new Tones. In Forge > Belfry, cast up to three Bells into your Peal. Each tolls in combat on its chosen cue, and ringing all three in sequence triggers a Full Peal shockwave and Resonant Harmony. In Rifts, completed Belfries can leave a Cracked Clapper to face The Bellfounder.',
  ],

  getIcons: ({ te, he, ie, ht }) => ({
    belfry:
      te('M32 10C20 10 15 22 14 38L9 47H55L50 38C49 22 44 10 32 10Z') +
      he('M26 10C26 5 38 5 38 10M12 47H52', 3.5) +
      ie(32, 53, 5) +
      ht('M22 20C21 28 20 36 16 43'),
    clapper:
      he('M32 8V38', 5) +
      ie(32, 46, 10) +
      he('M14 26Q8 34 14 42M50 26Q56 34 50 42', 3) +
      ht('M28 42C29 40 31 39 33 39'),
  }),

  registerCurrencies: ({ Ca }) => {
    Ca(
      'bellmetal',
      'Bellmetal',
      0,
      2,
      COL,
      'belfry',
      'Bronze salvaged from silenced Belfries. Casts and tunes Bells in Forge > Belfry.'
    );
    Ca(
      'omen_bellfounder',
      'Cracked Clapper',
      0,
      30,
      '#ffd98a',
      'clapper',
      'Four open the way to The Bellfounder in World > Convergences. Sometimes left behind by a completed Belfry in a Rift.'
    );
  },

  registerModifiers: ({ B, me, ee, _ }) => {
    B(
      'u_bellrope',
      'Every fourth skill use tolls a bronze shockwave around you for #% Damage as Lightning and breaks Enemy Poise',
      0.0022,
      {
        cast(t: any, e: number, n: any) {
          if (!n?.total) return;
          const st = me(t, 'u_bellrope', () => ({ n: 0 }));
          if (++st.n % 4 !== 0) return;
          const p = t.proc(e / 100, 'light', 'u_bellrope');
          if (!p) return;
          t.emit({ t: 'bellwave', x: t.h.x, y: t.h.y, r: 4.6, col: COL });
          for (const m of [...t.near(t.h.x, t.h.y, 4.6)]) {
            if (m.awake && !m.under) {
              t.hit(p, m, 1, { proc: 1 });
              if (m.poise > 0) m.poise = Math.max(0, m.poise - m.poiseMax * 0.25);
            }
          }
        },
      }
    );

    B(
      'u_carillon',
      'Whenever you Shock or Stun an Enemy, nearby Enemies ring out and take #% more Damage from your Hits for 4 seconds',
      0.0018,
      {
        hit(t: any, _e: number, n: any, i: any) {
          if ((i?.hit?.light > 0 || n.stun > 0 || n.shock > 0) && ee(t, 'u_carillon', 0.4)) {
            const st = me(t, 'u_carillon_m', () => new Map<number, number>());
            for (const m of t.near(n.x, n.y, 4.5)) {
              st.set(m.id, t.time + 4);
            }
          }
        },
        pre(t: any, e: number, n: any) {
          const st = t.L.u_carillon_m as Map<number, number> | undefined;
          return st && (st.get(n?.id) || 0) > t.time ? 1 + e / 100 : 1;
        },
      }
    );

    B(
      'u_foundry',
      'Taking a Hit heats your Armour: gain #% more Fire and Lightning Damage for 5 seconds, up to 5 times',
      0.002,
      {
        hurt(t: any) {
          const st = me(t, 'u_foundry', () => ({ stack: [] as number[] }));
          st.stack = st.stack.filter((x) => x > t.time);
          if (st.stack.length < 5) st.stack.push(t.time + 5);
          else st.stack = [...st.stack.slice(1), t.time + 5];
        },
        pre(t: any, e: number, _n: any, i: any) {
          const st = t.L.u_foundry as { stack: number[] } | undefined;
          if (!st) return 1;
          const active = st.stack.filter((x) => x > t.time).length;
          if (!active) return 1;
          return (i?.hit?.fire > 0 || i?.hit?.light > 0) ? 1 + (e * active) / 100 : 1;
        },
      }
    );

    B(
      'u_muted',
      'Critical Strikes with Area skills deal #% more Damage while no Enemy is within 3 metres of you',
      0.0022,
      {
        pre(t: any, e: number, _n: any, i: any) {
          if (!i?.tags?.includes('area')) return 1;
          for (const m of t.near(t.h.x, t.h.y, 3)) {
            if (!m.dead && m.awake) return 1;
          }
          return _.next() < 0.5 || t.L.lastCrit > t.time - 2 ? 1 + e / 100 : 1;
        },
      }
    );
  },

  registerUniques: ({ Z }) => {
    Z(
      'bellfounderrope',
      "The Bellfounder's Rope",
      'belt_str',
      58,
      46,
      'flat u_bellrope 85~125; flat life 60~95; flat res_all 8~12',
      'It still swings when nobody has been up the ladder all week.',
      'bellfounder'
    );
    Z(
      'crackedcarillon',
      'Cracked Carillon',
      'helm_int',
      32,
      54,
      'flat u_carillon 16~24; inc ward 55~85; flat shock 15~25',
      'Sixteen little bells, and only fifteen of them agree on the note.'
    );
    Z(
      'foundersapron',
      "Founder's Apron",
      'body_str',
      38,
      52,
      'flat u_foundry 7~11; inc armour 80~125; flat res_fire 18~28; flat res_light 18~28',
      'Scorched through at the chest; never once washed.'
    );
    Z(
      'mutedtongue',
      'The Muted Tongue',
      'amulet_int',
      62,
      44,
      'flat u_muted 28~42; inc aoe 18~28; flat critmulti 16~24',
      'Wrapped in wool by a parish that had heard quite enough.',
      'bellfounder'
    );
  },

  registerSkills: ({ st, Ph }) => {
    st({
      id: 'vesperbell',
      name: 'Vesper Toll',
      act: 'nova',
      el: 'light',
      tags: ['spell', 'area', 'light'],
      icon: 'belfry',
      lvl: 4,
      desc: 'Rings a ghostly bronze bell overhead, slamming a resonant lightning wave outward that shocks nearby enemies.',
      use: 0.78,
      cd: 0,
      cost: 11,
      dmg: 28,
      crit: 7,
      p: { r: 5.1 },
      base: 'flat shock 24; flat stunhit 25',
      ai: {
        range: 3.6,
        keep: 0,
        pack: 2,
        pick: 'dense',
        note: 'Steps into a pack before ringing the bell.',
      },
    });

    st({
      id: 'clapperstrike',
      name: 'Clapper Strike',
      act: 'slam',
      el: 'phys',
      tags: ['attack', 'melee', 'area', 'phys', 'slam'],
      icon: 'clapper',
      lvl: 6,
      weapon: 'melee',
      desc: 'Brings a heavy cast-iron clapper down through the line, shattering Poise and sending fissures outward.',
      use: 1.18,
      cd: 0,
      cost: 9,
      dmg: 1.28,
      crit: 5,
      p: { r: 2.6, fissures: 3, len: 5.4 },
      base: 'flat stunhit 75',
      ai: {
        range: 2.5,
        keep: 0,
        pick: 'dense',
        note: 'Waits for enemies to gather, then crushes them.',
      },
    });

    Ph.vesperbell = [
      'bronze|Thick Bronze|3|-|inc damage 12; inc aoe 6',
      'peal|Double Peal|1|bronze|flat echo 1; more damage -18; inc speed 12',
      'arc|Copper Arc|2|bronze|flat shock 18; flat shockblast 6',
      'knell|Tolling Knell|1|arc|flat conv_light_void 50; flat cull 6; more damage 14',
      'after|Reverberation|2|peal|flat aftershock 25; inc aoe 10',
      'silent|Quiet Before|1|after|more damage 30 ?still; flat seals 1',
      'path00|Choir Study|2|-|inc speed 4',
      'path01|Choir Practice|2|path00|inc cost -5',
      'path02|Choir Reach|2|path00|inc damage 9',
      'path03|Choir Focus|2|path01|inc crit 12',
      'path04|Choir Weight|2|path01|flat critmulti 6',
      'path05|Choir Edge|2|path02|inc damage 12; inc cost 4',
      'path06|Choir Mastery|1|path02|more damage 14; inc speed -7',
      'path10|Chord Study|2|-|inc crit 14',
      'path11|Chord Practice|2|path10|flat critmulti 5',
      'path12|Chord Reach|2|path10|inc speed 3',
      'path13|Chord Focus|2|path11|inc cost -3',
      'path14|Chord Weight|2|path11|inc damage 8',
      'path15|Chord Edge|2|path12|inc crit 20; inc speed -3',
      'path16|Chord Mastery|1|path12|flat critmulti 22; inc cost 10',
      'path20|Spire Study|2|-|inc aoe 6',
      'path21|Spire Practice|2|path20|inc damage 8',
      'path22|Spire Reach|2|path20|flat shock 12',
      'path23|Spire Focus|2|path21|inc speed 3',
      'path24|Spire Weight|2|path21|inc cost -4',
      'path25|Spire Edge|2|path22|inc damage 12; inc speed -4',
      'path26|Spire Mastery|1|path22|inc aoe 26; more damage -6',
      'path30|Carillon Study|2|-|inc cost -4',
      'path31|Carillon Practice|2|path30|inc damage 7',
      'path32|Carillon Reach|2|path30|inc speed 4',
      'path33|Carillon Focus|2|path31|flat shock 12',
      'path34|Carillon Weight|2|path31|inc crit 10',
      'path35|Carillon Edge|2|path32|flat critmulti 7',
      'path36|Carillon Mastery|1|path32|inc speed 16; inc cost 18',
    ].join('\n');

    Ph.clapperstrike = [
      'iron|Heavy Clapper|3|-|inc damage 12; flat stunhit 20',
      'crack|Cracked Bell|2|iron|flat aftershock 22; inc aoe 8',
      'forge|Hot Pour|1|iron|flat conv_phys_fire 60; flat ignite 30; inc damage 16',
      'thunder|Thunderhead|1|iron|flat conv_phys_light 60; flat shock 30; inc speed 10',
      'echo|Ringing Blow|1|crack|flat echo 1; more damage -20; flat stunhit 40',
      'quell|Quell the Choir|1|forge,thunder|more damage 24; flat expose 6',
      'path00|Hammer Study|2|-|inc speed 4',
      'path01|Hammer Practice|2|path00|inc cost -5',
      'path02|Hammer Reach|2|path00|inc damage 9',
      'path03|Hammer Focus|2|path01|inc crit 12',
      'path04|Hammer Weight|2|path01|flat critmulti 6',
      'path05|Hammer Edge|2|path02|inc damage 12; inc cost 4',
      'path06|Hammer Mastery|1|path02|more damage 14; inc speed -7',
      'path10|Anvil Study|2|-|inc crit 14',
      'path11|Anvil Practice|2|path10|flat critmulti 5',
      'path12|Anvil Reach|2|path10|inc speed 3',
      'path13|Anvil Focus|2|path11|inc cost -3',
      'path14|Anvil Weight|2|path11|inc damage 8',
      'path15|Anvil Edge|2|path12|inc crit 20; inc speed -3',
      'path16|Anvil Mastery|1|path12|flat critmulti 22; inc cost 10',
      'path20|Striker Study|2|-|inc aoe 6',
      'path21|Striker Practice|2|path20|inc damage 8',
      'path22|Striker Reach|2|path20|flat stunhit 18',
      'path23|Striker Focus|2|path21|inc speed 3',
      'path24|Striker Weight|2|path21|inc cost -4',
      'path25|Striker Edge|2|path22|inc damage 12; inc speed -4',
      'path26|Striker Mastery|1|path22|inc aoe 26; more damage -6',
      'path30|Foundry Study|2|-|inc cost -4',
      'path31|Foundry Practice|2|path30|inc damage 7',
      'path32|Foundry Reach|2|path30|inc speed 4',
      'path33|Foundry Focus|2|path31|flat stunhit 18',
      'path34|Foundry Weight|2|path31|inc crit 10',
      'path35|Foundry Edge|2|path32|flat critmulti 7',
      'path36|Foundry Mastery|1|path32|inc speed 16; inc cost 18',
    ].join('\n');
  },

  registerBosses: ({ Ft, Vn, Ke }) => {
    Ft.bellfounder = {
      id: 'bellfounder',
      name: 'The Bellfounder',
      omen: 'Cracked Clapper',
      col: COL,
      icon: 'belfry',
      theme: 'storm',
      desc: 'Cast a bell so large the foundry collapsed around it, and never left the pit. Cracked Clappers are sometimes left behind when all three waves of a Belfry are silenced in a Rift.',
    };
    Vn(
      'bellfounder',
      'The Bellfounder',
      'Who Cast Silence Out of Bronze',
      'golem',
      'light',
      '#4f3d28',
      '#241b12',
      '#ffd98a',
      3.1,
      260,
      2.8,
      2.7,
      ['slam', 'ringwave', 'nova', 'charge', 'slam', 'cross'],
      'stormkin',
      'mace'
    );
    Object.assign(Ke.bellfounder, { omen: true });
  },

  registerLoomNodes: ({ zl, S3 }) => {
    addOuterLoomBranch(zl, S3, 'L19', -90, [
      {
        name: 'Bell Yard',
        icon: 'belfry',
        fx: { bell: 30 },
        desc: '30% more chance for a Belfry in Rifts',
      },
      {
        name: 'Thick Bronze',
        icon: 'clapper',
        fx: { bellpay: 35 },
        desc: 'Belfries yield 35% more Bellmetal',
      },
      {
        name: 'Double Change',
        icon: 'belfry',
        fx: { bell: 30 },
        desc: '30% more chance for a Belfry in Rifts',
      },
      {
        name: 'The Great Ring',
        icon: 'clapper',
        fx: { bellpay: 45, bellomen: 60 },
        desc: 'Belfries yield 45% more Bellmetal, and Cracked Clappers are 60% more likely',
      },
    ]);
  },

  repairSave: (save) => {
    const st = getBellState(save);
    let fixed = 0;
    if (!Array.isArray(st.peal) || st.peal.length !== 3) {
      st.peal = [null, null, null];
      fixed++;
    }
    st.peal = st.peal.map((b) =>
      b && TONES[b.tone] && TRIGGERS[b.trigger]
        ? { tone: b.tone, trigger: b.trigger, rank: Math.max(1, Math.min(5, b.rank | 0 || 1)) }
        : null
    );
    if (!Array.isArray(st.tones) || !st.tones.length) {
      st.tones = ['treble', 'tenor'];
      fixed++;
    } else {
      st.tones = [...new Set(st.tones.filter((k) => !!TONES[k]))];
    }
    st.rung = Number.isFinite(st.rung) ? st.rung : 0;
    return fixed;
  },

  getHeroStaticMods: (save) => {
    const st = getBellState(save);
    const parts: string[] = [];
    for (const b of st.peal) {
      if (b && TONES[b.tone]) parts.push(TONES[b.tone].mod(b.rank));
    }
    const filled = st.peal.filter(Boolean).length;
    if (filled === 3) {
      const distinct = new Set(st.peal.map((b) => b!.tone)).size;
      parts.push(`inc damage ${distinct * 6}; inc speed ${distinct * 2}`);
    }
    return parts.join('; ');
  },

  getWorldDynamicMods: (world) => {
    const rt = world.L?.bellRt;
    if (rt && rt.harmonyUntil > world.time) {
      return `more damage ${10 + rt.pealPower * 2}; inc speed 12; inc aoe 15`;
    }
    return '';
  },

  onZoneSpawn: (world, { isRift, roll, loom, pickPack, ln, _ }) => {
    if (world.s.rift?.pin === 'country' && isRift) return;
    if (world.lvl < 2) return;
    const baseChance = ln('bell', world.s) ? 1 : isRift ? 0.10 : 0;
    const count = roll(baseChance + loom('bell'));
    for (let k = 0; k < count; k++) {
      const p = pickPack() || _.pick(world.map.packs);
      if (!p) continue;
      world.bells.push({
        x: p.x,
        y: p.y,
        st: -1, // -1 sleeping, 0..2 wave active, 9 done
        wave: 0,
        t: 0,
        pack: 9100 + k * 10,
        left: 0,
      });
    }
  },

  onWorldStep: (world, dt, { dist, _ }) => {
    if (world.guest) return;
    const save = world.s;
    const st = getBellState(save);
    const activeBells = st.peal.filter(Boolean) as BellSlot[];

    // Live Peal combat cadence
    if (activeBells.length > 0 && !world.h.dead) {
      const rt = (world.L.bellRt ??= {
        step: 0,
        lastKills: world.killed || 0,
        lastCasts: 0,
        nextToll: 0,
        harmonyUntil: -9,
        pealPower: 1,
      });
      const totalCasts = (world.useN || []).reduce((a: number, b: number) => a + (b || 0), 0);
      const currentBell = activeBells[rt.step % activeBells.length];
      let triggerNow = false;
      if (world.time >= rt.nextToll && world.mons.some((m: any) => !m.dead && m.awake)) {
        if (currentBell.trigger === 'casts' && totalCasts >= rt.lastCasts + 6) {
          rt.lastCasts = totalCasts;
          triggerNow = true;
        } else if (currentBell.trigger === 'kills' && (world.killed || 0) >= rt.lastKills + 4) {
          rt.lastKills = world.killed || 0;
          triggerNow = true;
        } else if (currentBell.trigger === 'crit' && world.time - (world.L.bellCritT || -9) >= 3.2) {
          world.L.bellCritT = world.time;
          triggerNow = true;
        } else if (currentBell.trigger === 'hurt' && world.h.hp < world.hero.life * 0.92 && world.time - (world.L.bellHurtT || -9) >= 3.5) {
          world.L.bellHurtT = world.time;
          triggerNow = true;
        }
      }
      if (triggerNow) {
        rt.nextToll = world.time + 1.1;
        const tone = TONES[currentBell.tone];
        const p = world.proc(0.45 + currentBell.rank * 0.14, tone.el, 'bell_peal');
        if (p) {
          world.emit({ t: 'bellwave', x: world.h.x, y: world.h.y, r: 4.5, col: tone.col });
          for (const m of [...world.near(world.h.x, world.h.y, 4.5)]) {
            if (!m.dead && m.awake && !m.under) world.hit(p, m, 1, { proc: 1 });
          }
        }
        rt.step++;
        if (activeBells.length === 3 && rt.step % 3 === 0) {
          rt.pealPower = activeBells.reduce((a, b) => a + b.rank, 0);
          rt.harmonyUntil = world.time + 6;
          world.dirty = true;
          world.emit({ t: 'bellpeal', x: world.h.x, y: world.h.y, r: 6.5, col: COL });
          const grand = world.proc(0.85 + rt.pealPower * 0.12, 'light', 'bell_fullpeal');
          if (grand) {
            for (const m of [...world.near(world.h.x, world.h.y, 6.5)]) {
              if (!m.dead && m.awake && !m.under) world.hit(grand, m, 1, { proc: 1 });
            }
          }
        }
      }
    }

    // Zone Belfry encounter loop
    for (const b of world.bells || []) {
      if (b.st === 9) continue;
      if (b.st < 0) {
        if (!world.h.dead && dist(b.x, b.y, world.h.x, world.h.y) < 7.5) {
          b.st = 0;
          b.wave = 1;
          b.t = 18;
          spawnBellWave(world, b, _);
          world.emit({ t: 'belltoll', x: b.x, y: b.y, wave: 1 });
          world.say('The Belfry tolls. Something in the dark answers.', COL);
        }
        continue;
      }

      b.t -= dt;
      b.left = countPackAlive(world, b.pack + b.wave);
      if (!world.h.dead && dist(b.x, b.y, world.h.x, world.h.y) < 20) {
        world.held = { x: b.x, y: b.y, r: 6 };
      }

      if (b.left === 0) {
        if (b.wave < 3) {
          b.wave++;
          b.t = 18;
          spawnBellWave(world, b, _);
          world.emit({ t: 'belltoll', x: b.x, y: b.y, wave: b.wave });
          world.say(`The Bell tolls a ${b.wave === 2 ? 'second' : 'third'} time.`, COL);
        } else {
          // Completed all 3 waves!
          b.st = 9;
          world.held = null;
          st.rung++;
          const payMult = 1 + ((world.s.atlas ? 0 : 0) + (world.s.mode === 'rift' ? 0.35 : 0));
          const metal = Math.max(2, Math.round((2 + Math.floor(world.lvl / 14)) * payMult));
          save.cur.bellmetal = (save.cur.bellmetal || 0) + metal;
          const locked = TONE_KEYS.filter((k) => !st.tones.includes(k));
          let unlockedName = '';
          if (locked.length && _.chance(0.65)) {
            const pick = _.pick(locked);
            st.tones.push(pick);
            unlockedName = TONES[pick].name;
          }
          let omenDropped = false;
          if (world.s.mode === 'rift' && _.chance(0.28)) {
            save.cur.omen_bellfounder = (save.cur.omen_bellfounder || 0) + 1;
            omenDropped = true;
          }
          world.emit({ t: 'bellpeal', x: b.x, y: b.y, r: 7, col: COL });
          world.say(
            `The Belfry falls quiet. +${metal} Bellmetal${unlockedName ? `, learned ${unlockedName}` : ''}${omenDropped ? ', found a Cracked Clapper!' : '.'}`,
            COL
          );
          world.dirty = true;
        }
      } else if (b.t <= 0 || (world.h.dead && !world.net)) {
        b.st = 9;
        world.held = null;
        const partial = Math.max(1, b.wave - 1);
        save.cur.bellmetal = (save.cur.bellmetal || 0) + partial;
        world.say(`The Belfry goes silent. Salvaged ${partial} Bellmetal.`, '#b8a890');
      }
    }
  },

  onRender3D: (renderer, _dt, { D, glowQ }) => {
    const bells = renderer.w.bells || [];
    for (const b of bells) {
      if (b.st === 9) continue;
      const pulse = 0.75 + Math.sin(renderer.time * 3.2) * 0.2;
      const col = D(b.st >= 0 ? '#ffd98a' : COL);
      glowQ('rune', b.x, 0.08, b.y, b.st >= 0 ? 5.6 : 4.2, col, pulse);
      glowQ('ring', b.x, 0.14, b.y, 2.2 + (b.wave || 0) * 0.8, col, 0.9);
    }
  },

  onVfxEvent: (renderer, ev, { n, O, D }) => {
    if (ev.t === 'belltoll') {
      const col = D(COL);
      renderer.pillar(ev.x, ev.y, col);
      n.add(O.shock, ev.x, 0.12, ev.y, 8 + (ev.wave || 1) * 2, col, 0.75, { a: 1 });
      return true;
    }
    if (ev.t === 'bellwave') {
      const col = D(ev.col || COL);
      n.add(O.ring, ev.x, 0.15, ev.y, (ev.r || 4.5) * 2, col, 0.45, { a: 0.9 });
      return true;
    }
    if (ev.t === 'bellpeal') {
      const col = D(ev.col || '#ffe8a8');
      renderer.pillar(ev.x, ev.y, col);
      n.add(O.shock, ev.x, 0.15, ev.y, (ev.r || 6.5) * 2, col, 0.85, { a: 1 });
      n.add(O.flash, ev.x, 1.1, ev.y, 4.5, D('#ffffff'), 0.4, { a: 1 });
      return true;
    }
    return false;
  },

  onAudioEvent: (audio, ev) => {
    if (ev.t === 'belltoll') {
      const base = 220 * (1 + ((ev.wave || 1) - 1) * 0.18);
      audio.chord([base, base * 1.5, base * 2.02], 0.08, 0.04, 1.3);
      return true;
    }
    if (ev.t === 'bellwave') {
      audio.tone('triangle', 520, 390, 0.045, 0.25, { a: 0.005 });
      return true;
    }
    if (ev.t === 'bellpeal') {
      audio.chord([293.6, 440, 587.3, 880], 0.09, 0.05, 1.8);
      return true;
    }
    return false;
  },

  getForgeSig: (save) => {
    const st = getBellState(save);
    return JSON.stringify(st) + ':' + (save.cur.bellmetal || 0);
  },

  shouldShowForgeTab: (save) => save.level >= 2 || (save.cur.bellmetal || 0) > 0 || (save.x?.bell?.rung || 0) > 0,

  renderForgeTab: (el, { T, u, X, fn, De }) => {
    const save = T.s;
    const st = getBellState(save);
    const metal = save.cur.bellmetal || 0;
    const slotNames = ['First Bell', 'Second Bell', 'Great Bell'];

    const refresh = () => {
      T.w.dirty = true;
      T.sfx('craft');
      T.draw();
    };

    X(
      el,
      u(
        'div',
        { style: 'max-width:960px' },
        fn(
          'belfry',
          'Cast up to three Bells into your Peal. Each grants permanent foundry stats and tolls in combat on its chosen cue; ringing all three triggers a Full Peal shockwave and Resonant Harmony.'
        ),
        u(
          'div.row',
          { style: 'gap:12px;margin:8px 0 12px;align-items:center' },
          u('span', { style: 'width:24px;height:24px;display:inline-block', html: De('belfry', COL, 'no') }),
          u('b', { style: `color:${COL};font-size:15px` }, `${metal} Bellmetal`),
          u('span.dim', null, `• ${st.tones.length}/${TONE_KEYS.length} Tones known • ${st.rung} Belfries silenced`)
        ),
        u(
          'div',
          { style: 'display:grid;grid-template-columns:repeat(auto-fit,minmax(260px,1fr));gap:10px' },
          st.peal.map((slot, idx) => {
            const castCost = 2;
            const tuneCost = slot ? 2 + slot.rank * 2 : 0;
            return u(
              'div.card',
              { style: `border-color:${slot ? TONES[slot.tone].col + '66' : '#ffffff18'}` },
              u('h4', { style: `color:${slot ? TONES[slot.tone].col : '#cfc4e4'}` }, `${slotNames[idx]}${slot ? ` — Rank ${slot.rank}` : ' (Empty)'}`),
              slot
                ? u(
                    'div',
                    null,
                    u('div', { style: 'font-weight:600;margin:4px 0' }, TONES[slot.tone].name),
                    u('div.dim', { style: 'font-size:12.5px;margin-bottom:6px' }, TONES[slot.tone].desc(slot.rank)),
                    u(
                      'div',
                      { style: 'font-size:12px;color:#e8dcff;margin-bottom:8px' },
                      `Cue: ${TRIGGERS[slot.trigger].name} (${TRIGGERS[slot.trigger].cue})`
                    ),
                    u(
                      'div.row',
                      { style: 'gap:6px;flex-wrap:wrap' },
                      u(
                        'button',
                        {
                          disabled: slot.rank >= 5 || metal < tuneCost,
                          onclick: () => {
                            if (slot.rank < 5 && (save.cur.bellmetal || 0) >= tuneCost) {
                              save.cur.bellmetal -= tuneCost;
                              slot.rank++;
                              refresh();
                            }
                          },
                        },
                        slot.rank >= 5 ? 'Max Rank' : `Tune (${tuneCost})`
                      ),
                      u(
                        'button',
                        {
                          onclick: () => {
                            const nextIdx = (st.tones.indexOf(slot.tone) + 1) % st.tones.length;
                            slot.tone = st.tones[nextIdx];
                            refresh();
                          },
                        },
                        'Switch Tone'
                      ),
                      u(
                        'button',
                        {
                          onclick: () => {
                            const nextTr = (TRIG_KEYS.indexOf(slot.trigger) + 1) % TRIG_KEYS.length;
                            slot.trigger = TRIG_KEYS[nextTr];
                            refresh();
                          },
                        },
                        'Change Cue'
                      )
                    )
                  )
                : u(
                    'div',
                    null,
                    u('p.dim', { style: 'font-size:12.5px;margin:6px 0 10px' }, 'No bell hung in this frame.'),
                    u(
                      'button',
                      {
                        disabled: metal < castCost,
                        onclick: () => {
                          if ((save.cur.bellmetal || 0) >= castCost) {
                            save.cur.bellmetal -= castCost;
                            st.peal[idx] = {
                              tone: st.tones[idx % st.tones.length],
                              trigger: TRIG_KEYS[idx % TRIG_KEYS.length],
                              rank: 1,
                            };
                            refresh();
                          }
                        },
                      },
                      `Cast Bell (${castCost} Bellmetal)`
                    )
                  )
            );
          })
        ),
        st.peal.every(Boolean)
          ? u(
              'div.card',
              { style: `margin-top:10px;border-color:${COL}66` },
              u('b', { style: `color:${COL}` }, 'Full Peal Active'),
              u(
                'div.dim',
                { style: 'margin-top:4px;font-size:13px' },
                'All three Bells are hung. Every third toll in combat rings a Full Peal shockwave and grants Resonant Harmony (+more Damage, +12% Skill Speed, +15% Area for 6s).'
              )
            )
          : null
      )
    );
  },

  addZoneHud: (world, cards, { u }) => {
    const active = (world.bells || []).find((b: any) => b.st >= 0 && b.st < 9);
    if (active) {
      cards.push(
        u(
          'div',
          { style: `margin-top:4px;font:italic 13px var(--serif);color:${COL}` },
          `Belfry tolling — Wave ${active.wave}/3 (${active.left} left, ${Math.max(0, Math.ceil(active.t))}s)`
        )
      );
    }
  },
};

function spawnBellWave(world: any, b: any, _: any) {
  const count = 4 + b.wave * 2;
  const packId = b.pack + b.wave;
  const pool = ['hymnvoice', 'skel', 'crypter'];
  for (let i = 0; i < count; i++) {
    const ang = (i / count) * Math.PI * 2 + _.range(-0.2, 0.2);
    const rad = _.range(2.6, 5.2);
    const pos = world.map.near(b.x + Math.cos(ang) * rad, b.y + Math.sin(ang) * rad);
    const kind = pool[i % pool.length];
    const m = world.mk(kind, pos.x, pos.y, i === 0 && b.wave >= 2 ? 2 : 0, packId);
    m.el = b.wave === 3 ? 'light' : 'phys';
    m.awake = true;
    m.spawnT = 0.18 + i * 0.05;
  }
  b.left = count;
}
