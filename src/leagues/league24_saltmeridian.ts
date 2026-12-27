import type { LeagueModule } from './types.ts';

export interface SaltState {
  bearings: Record<string, number>; // bearingId -> rank (1..5)
  plotted: string[]; // up to 3 active bearings
  charted: number;
}

const COL = '#7ef0d8';

const BEARINGS: Record<
  string,
  { name: string; el: string; col: string; mod: (r: number) => string; desc: (r: number) => string }
> = {
  north: {
    name: 'North Bearing',
    el: 'cold',
    col: '#8ee6ff',
    mod: (r) => `inc damage ${7 + r * 4} cold; inc ward ${8 + r * 5}; flat chilleff ${10 + r * 5}`,
    desc: (r) => `+${7 + r * 4}% Cold Damage, +${8 + r * 5}% Ward, +${10 + r * 5}% Chill effect`,
  },
  east: {
    name: 'East Bearing',
    el: 'light',
    col: '#fff08a',
    mod: (r) => `inc crit ${12 + r * 8}; inc speed ${3 + r * 2}; inc damage ${6 + r * 4} light`,
    desc: (r) => `+${12 + r * 8}% Crit Chance, +${3 + r * 2}% Skill Speed, +${6 + r * 4}% Lightning Damage`,
  },
  south: {
    name: 'South Bearing',
    el: 'fire',
    col: '#ff9a68',
    mod: (r) => `inc damage ${7 + r * 4} fire; inc life ${4 + r * 2}; flat ignite ${8 + r * 5}`,
    desc: (r) => `+${7 + r * 4}% Fire Damage, +${4 + r * 2}% Life, +${8 + r * 5}% Ignite chance`,
  },
  west: {
    name: 'West Bearing',
    el: 'void',
    col: '#c89eff',
    mod: (r) => `inc damage ${7 + r * 4} void; inc evasion ${10 + r * 6}; inc damage ${6 + r * 4} dot`,
    desc: (r) => `+${7 + r * 4}% Void Damage, +${10 + r * 6}% Evasion, +${6 + r * 4}% DoT Damage`,
  },
  zenith: {
    name: 'Zenith Bearing',
    el: 'cold',
    col: '#b8fff0',
    mod: (r) => `inc aoe ${6 + r * 3}; inc damage ${7 + r * 4} minion; flat pen ${2 + r}`,
    desc: (r) => `+${6 + r * 3}% Area of Effect, +${7 + r * 4}% Minion Damage, +${2 + r}% Penetration`,
  },
  nadir: {
    name: 'Nadir Bearing',
    el: 'phys',
    col: '#d8e0cc',
    mod: (r) => `inc damage ${7 + r * 4} phys; inc armour ${10 + r * 6}; flat leech ${(0.4 + r * 0.25).toFixed(2)}`,
    desc: (r) => `+${7 + r * 4}% Physical Damage, +${10 + r * 6}% Armour, +${(0.4 + r * 0.25).toFixed(2)}% Leech`,
  },
};

const BEARING_KEYS = Object.keys(BEARINGS);

function getSaltState(save: any): SaltState {
  save.x ??= {};
  if (!save.x.salt) {
    save.x.salt = {
      bearings: { north: 1, east: 1 },
      plotted: [],
      charted: 0,
    };
  }
  return save.x.salt as SaltState;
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

export const leagueSaltMeridian: LeagueModule = {
  meta: {
    id: 'salt',
    ver: '0.24.0',
    name: 'The Salt Meridian',
    icon: 'compass',
    col: COL,
    line: 'A Survey Stone stands at a crossroads in every zone, pointing down a line of white salt. Walk the Bearing before the tide washes it out, and chart Meridians across your own map that bend every Rift you enter.',
  },
  bossId: 'saltwarden',
  forgeTabId: 'salt',
  forgeTabName: 'Meridian',
  guideChapter: [
    4,
    'compass',
    'The Salt Meridian',
    'Survey Stones lay lines of three Salt Cairns across zones and Rifts. Approaching begins a Survey: clear the Tidebound pack at each cairn before the sea washes the line away to claim Sea Salt and unlock directional Bearings. In Forge > Meridian, plot up to three Bearings onto your Salt Chart. Plotting three distinct Bearings forms a True Triangle, granting a lasting bonus based on opposite points. In Rifts, completed Surveys can yield a Drowned Sextant to face The Meridian Keeper.',
  ],

  getIcons: ({ te, he, ie, ht }) => ({
    compass:
      ie(32, 32, 23, 's', 4.5) +
      te('M32 10L39 32L32 54L25 32Z') +
      he('M9 32H18M46 32H55', 3.5) +
      ie(32, 32, 4) +
      ht('M32 14L36 30'),
    sextant:
      he('M14 48A30 30 0 0 0 50 48', 5) +
      he('M32 12L16 46M32 12L48 46M32 12L32 49', 3.5) +
      ie(32, 14, 5) +
      ht('M21 44A22 22 0 0 0 43 44'),
  }),

  registerCurrencies: ({ Ca }) => {
    Ca(
      'seasalt',
      'Sea Salt',
      0,
      3,
      COL,
      'compass',
      'Crystallised salt swept from completed Surveys. Plots and sharpens Bearings in Forge > Meridian.'
    );
    Ca(
      'omen_saltwarden',
      'Drowned Sextant',
      0,
      32,
      '#9ef8e8',
      'sextant',
      'Four open the way to The Meridian Keeper in World > Convergences. Sometimes left behind by a completed Survey in a Rift.'
    );
  },

  registerModifiers: ({ B, me }) => {
    B(
      'u_astrolabe',
      'Every 6 seconds your compass turns through Fire, Cold, and Lightning: deal #% more Damage with the favoured element',
      0.0024,
      {
        pre(t: any, e: number, _n: any, i: any) {
          const cycle = ['fire', 'cold', 'light'];
          const favoured = cycle[Math.floor(t.time / 6) % 3];
          return (i?.hit?.[favoured] || 0) > 0 ? 1 + e / 100 : 1;
        },
      }
    );

    B(
      'u_saltboots',
      'Killing a Chilled or Frozen Enemy grants #% increased Movement Speed and Skill Speed for 3 seconds',
      0.0018,
      {
        kill(t: any, _e: number, n: any) {
          if (n?.chill > 0 || n?.freeze > 0) {
            const st = me(t, 'u_saltboots', () => ({ till: -9 }));
            st.till = t.time + 3;
          }
        },
        pre(t: any, e: number) {
          const st = t.L.u_saltboots;
          return st && st.till > t.time ? 1 + e / 200 : 1;
        },
      }
    );

    B(
      'u_leadline',
      'Projectiles that strike an Enemy more than 6 metres away deal #% more Damage',
      0.002,
      {
        pre(t: any, e: number, n: any, i: any) {
          if (!n || !i?.tags?.includes('projectile')) return 1;
          const d = Math.hypot(n.x - t.h.x, n.y - t.h.y);
          return d >= 6 ? 1 + e / 100 : 1;
        },
      }
    );

    B(
      'u_sounding',
      'Against Rares and Bosses, every fifth Hit sounds the depth for #% bonus Cold and Void Damage',
      0.0022,
      {
        hit(t: any, e: number, n: any, _i: any, _a: any, _r: any, o: any) {
          if (o?.proc || !n || n.rar < 2) return;
          const st = me(t, 'u_sounding', () => ({ n: 0 }));
          if (++st.n % 5 !== 0) return;
          const p = t.proc(e / 100, 'cold', 'u_sounding');
          if (p) {
            t.hit(p, n, 1, { proc: 1 });
            t.emit({ t: 'saltcairn', x: n.x, y: n.y, col: COL });
          }
        },
      }
    );

    B(
      'u_coastchart',
      'Deal #% more Spell Damage for each Bearing plotted on your Salt Chart',
      0.003,
      {
        pre(t: any, e: number, _n: any, i: any) {
          if (!i?.tags?.includes('spell')) return 1;
          const plotted = t.s?.x?.salt?.plotted?.length || 0;
          return plotted ? 1 + (e * plotted) / 100 : 1;
        },
      }
    );
  },

  registerUniques: ({ Z }) => {
    Z(
      'brassastrolabe',
      'The Brass Astrolabe',
      'focus_int',
      60,
      46,
      'flat u_astrolabe 22~34; inc ward 65~100; flat res_all 8~12',
      'The needle does not point north. It points to whatever is coming next.',
      'saltwarden'
    );
    Z(
      'saltcrustgreaves',
      'Salt-Crust Greaves',
      'boots_dex',
      34,
      54,
      'flat u_saltboots 14~22; inc movespeed 14~20; inc evasion 55~85; flat res_cold 18~28',
      'They leave white footprints on dry stone.'
    );
    Z(
      'leadline',
      'The Lead Line',
      'wand_int',
      42,
      50,
      'flat u_leadline 22~32; inc damage 55~85 spell; flat projspeed 20~35',
      'Sixteen fathoms, and the knot still wet.'
    );
    Z(
      'drysounding',
      'The Dry Sounding',
      'ring_dex',
      46,
      50,
      'flat u_sounding 90~135; flat crit 18~28; flat res_void 16~24',
      'Tossed overboard in a drought; came up heavy.'
    );
    Z(
      'lostcoasts',
      'Chart of Lost Coasts',
      'body_int',
      64,
      44,
      'flat u_coastchart 8~12; inc ward 105~145; inc aoe 12~18',
      'Every harbour marked in red has been underwater for two hundred years.',
      'saltwarden'
    );
  },

  registerSkills: ({ st, Ph }) => {
    st({
      id: 'tideline',
      name: 'Tideline',
      act: 'wave',
      el: 'cold',
      tags: ['spell', 'area', 'cold'],
      icon: 'compass',
      lvl: 5,
      desc: 'Sends a foaming shelf of brine surging forward, chilling and breaking the line of enemies ahead.',
      use: 0.72,
      cd: 0,
      cost: 10,
      dmg: 28,
      crit: 7,
      p: { steps: 7, r: 1.35, gap: 1.35, delay: 0.065 },
      base: 'flat freeze 18; flat chilleff 25',
      ai: {
        range: 7.5,
        keep: 4.5,
        pick: 'dense',
        note: 'Sweeps through the longest line of foes.',
      },
    });

    st({
      id: 'meridianarc',
      name: 'Meridian Arc',
      act: 'proj',
      el: 'void',
      tags: ['spell', 'projectile', 'void'],
      icon: 'sextant',
      lvl: 7,
      desc: 'Fires swift compass-bolts of void light that pierce through formations and seek distant targets.',
      use: 0.68,
      cd: 0,
      cost: 8,
      dmg: 19.5,
      crit: 8,
      p: { count: 3, spread: 0.36, speed: 14.5, r: 0.34, life: 2.6 },
      base: 'flat pierce 2; flat farshot 18',
      ai: {
        range: 11,
        keep: 7.5,
        pick: 'spread',
        note: 'Keeps its distance to maximise long-range bolts.',
      },
    });

    Ph.tideline = [
      'brine|Salt Brine|3|-|inc damage 12; inc aoe 7',
      'surge|King Tide|1|brine|flat echo 1; more damage -16; inc aoe 14',
      'frost|Hoar Shelf|2|brine|flat freeze 16; flat shatter 15',
      'abyss|Deep Water|1|frost|flat conv_cold_void 60; flat poison 28; inc damage 14',
      'undertow|Undertow|2|surge|flat pull 2.5; flat expose 6',
      'calm|Slack Water|1|undertow|more damage 26 ?moving; inc speed 12',
      'path00|Breaker Study|2|-|inc speed 4',
      'path01|Breaker Practice|2|path00|inc cost -5',
      'path02|Breaker Reach|2|path00|inc damage 9',
      'path03|Breaker Focus|2|path01|inc crit 12',
      'path04|Breaker Weight|2|path01|flat critmulti 6',
      'path05|Breaker Edge|2|path02|inc damage 12; inc cost 4',
      'path06|Breaker Mastery|1|path02|more damage 14; inc speed -7',
      'path10|Saltwater Study|2|-|inc crit 14',
      'path11|Saltwater Practice|2|path10|flat critmulti 5',
      'path12|Saltwater Reach|2|path10|inc speed 3',
      'path13|Saltwater Focus|2|path11|inc cost -3',
      'path14|Saltwater Weight|2|path11|inc damage 8',
      'path15|Saltwater Edge|2|path12|inc crit 20; inc speed -3',
      'path16|Saltwater Mastery|1|path12|flat critmulti 22; inc cost 10',
      'path20|Rime Study|2|-|inc aoe 6',
      'path21|Rime Practice|2|path20|inc damage 8',
      'path22|Rime Reach|2|path20|flat freeze 12',
      'path23|Rime Focus|2|path21|inc speed 3',
      'path24|Rime Weight|2|path21|inc cost -4',
      'path25|Rime Edge|2|path22|inc damage 12; inc speed -4',
      'path26|Rime Mastery|1|path22|inc aoe 26; more damage -6',
      'path30|Foam Study|2|-|inc cost -4',
      'path31|Foam Practice|2|path30|inc damage 7',
      'path32|Foam Reach|2|path30|inc speed 4',
      'path33|Foam Focus|2|path31|flat freeze 12',
      'path34|Foam Weight|2|path31|inc crit 10',
      'path35|Foam Edge|2|path32|flat critmulti 7',
      'path36|Foam Mastery|1|path32|inc speed 16; inc cost 18',
    ].join('\n');

    Ph.meridianarc = [
      'brass|True Bearing|3|-|inc damage 11; flat projspeed 12',
      'twin|Twin Needles|1|brass|flat proj 2; more damage -10; flat pierce 1',
      'sight|Long Sight|2|brass|flat farshot 18; inc crit 16',
      'star|Star Fix|1|sight|flat conv_void_cold 55; flat homing 1; inc damage 12',
      'forked|Crossed Lines|1|twin|flat fork 1; flat ret 1; more damage -8',
      'fix|Triangulate|1|star,forked|flat critmulti 24; flat cull 6',
      'path00|Needle Study|2|-|inc speed 4',
      'path01|Needle Practice|2|path00|inc cost -5',
      'path02|Needle Reach|2|path00|inc damage 9',
      'path03|Needle Focus|2|path01|inc crit 12',
      'path04|Needle Weight|2|path01|flat critmulti 6',
      'path05|Needle Edge|2|path02|inc damage 12; inc cost 4',
      'path06|Needle Mastery|1|path02|more damage 14; inc speed -7',
      'path10|Compass Study|2|-|inc crit 14',
      'path11|Compass Practice|2|path10|flat critmulti 5',
      'path12|Compass Reach|2|path10|inc speed 3',
      'path13|Compass Focus|2|path11|inc cost -3',
      'path14|Compass Weight|2|path11|inc damage 8',
      'path15|Compass Edge|2|path12|inc crit 20; inc speed -3',
      'path16|Compass Mastery|1|path12|flat critmulti 22; inc cost 10',
      'path20|Horizon Study|2|-|flat projspeed 6',
      'path21|Horizon Practice|2|path20|inc damage 8',
      'path22|Horizon Reach|2|path20|flat projspeed 15',
      'path23|Horizon Focus|2|path21|inc speed 3',
      'path24|Horizon Weight|2|path21|inc cost -4',
      'path25|Horizon Edge|2|path22|inc damage 12; inc speed -4',
      'path26|Horizon Mastery|1|path22|flat projspeed 26; more damage -6',
      'path30|Sextant Study|2|-|inc cost -4',
      'path31|Sextant Practice|2|path30|inc damage 7',
      'path32|Sextant Reach|2|path30|inc speed 4',
      'path33|Sextant Focus|2|path31|flat projspeed 15',
      'path34|Sextant Weight|2|path31|inc crit 10',
      'path35|Sextant Edge|2|path32|flat critmulti 7',
      'path36|Sextant Mastery|1|path32|inc speed 16; inc cost 18',
    ].join('\n');
  },

  registerBosses: ({ Ft, Vn, Ke }) => {
    Ft.saltwarden = {
      id: 'saltwarden',
      name: 'The Meridian Keeper',
      omen: 'Drowned Sextant',
      col: COL,
      icon: 'sextant',
      theme: 'crypt',
      desc: 'Walked out onto the flats at low tide to finish a bearing and kept walking after the water returned. Drowned Sextants are sometimes left behind when all three Cairns of a Survey are cleared in a Rift.',
    };
    Vn(
      'saltwarden',
      'The Meridian Keeper',
      'Who Measured the Floor of the Sea',
      'robed',
      'cold',
      '#24484c',
      '#102428',
      '#7ef0d8',
      2.8,
      265,
      2.8,
      3.1,
      ['waves', 'cross', 'ringwave', 'spiral', 'summon', 'nova'],
      'deckhand',
      'staff'
    );
    Object.assign(Ke.saltwarden, { omen: true });
  },

  registerLoomNodes: ({ zl, S3 }) => {
    addOuterLoomBranch(zl, S3, 'L20', 30, [
      {
        name: 'White Line',
        icon: 'compass',
        fx: { survey: 30 },
        desc: '30% more chance for a Survey Stone in Rifts',
      },
      {
        name: 'Low Water',
        icon: 'sextant',
        fx: { saltpay: 35 },
        desc: 'Surveys yield 35% more Sea Salt',
      },
      {
        name: 'Deep Sounding',
        icon: 'compass',
        fx: { survey: 30 },
        desc: '30% more chance for a Survey Stone in Rifts',
      },
      {
        name: 'The True Meridian',
        icon: 'sextant',
        fx: { saltpay: 45, saltomen: 60 },
        desc: 'Surveys yield 45% more Sea Salt, and Drowned Sextants are 60% more likely',
      },
    ]);
  },

  repairSave: (save) => {
    const st = getSaltState(save);
    let fixed = 0;
    if (!st.bearings || typeof st.bearings !== 'object') {
      st.bearings = { north: 1, east: 1 };
      fixed++;
    }
    for (const k of Object.keys(st.bearings)) {
      if (!BEARINGS[k]) {
        delete st.bearings[k];
        fixed++;
      } else {
        st.bearings[k] = Math.max(1, Math.min(5, st.bearings[k] | 0 || 1));
      }
    }
    if (!Object.keys(st.bearings).length) st.bearings = { north: 1, east: 1 };
    st.plotted = [...new Set((Array.isArray(st.plotted) ? st.plotted : []).filter((k) => !!st.bearings[k]))].slice(0, 3);
    st.charted = Number.isFinite(st.charted) ? st.charted : 0;
    return fixed;
  },

  getHeroStaticMods: (save) => {
    const st = getSaltState(save);
    const parts: string[] = [];
    for (const k of st.plotted) {
      if (BEARINGS[k] && st.bearings[k]) parts.push(BEARINGS[k].mod(st.bearings[k]));
    }
    if (st.plotted.length === 3) {
      parts.push('inc crit 20; flat cull 5; inc movespeed 6');
      const has = (a:string,b:string) => st.plotted.includes(a) && st.plotted.includes(b);
      if (has('north','south')) parts.push('more damage 7; inc ward 18');
      else if (has('east','west')) parts.push('flat critmulti 25; inc speed 5');
      else if (has('zenith','nadir')) parts.push('inc minionspeed 12; more damage 6');
      else parts.push('inc life 7; flat res_all 6');
    }
    return parts.join('; ');
  },

  getWorldDynamicMods: () => '',

  onZoneSpawn: (world, { isRift, roll, loom, pickPack, ln, _ }) => {
    if (world.s.rift?.pin === 'country' && isRift) return;
    if (world.lvl < 3) return;
    const baseChance = ln('salt', world.s) ? 1 : isRift ? 0.10 : 0;
    const count = roll(baseChance + loom('survey'));
    for (let k = 0; k < count; k++) {
      const p = pickPack() || _.pick(world.map.packs);
      if (!p) continue;
      const ang = _.range(0, Math.PI * 2);
      const cairns = [0, 1, 2].map((idx) => {
        const pos = world.map.near(p.x + Math.cos(ang) * idx * 6.5, p.y + Math.sin(ang) * idx * 6.5);
        return { x: pos.x, y: pos.y, st: 0, pack: 9200 + k * 10 + idx, left: 0 };
      });
      world.surveys.push({
        x: cairns[0].x,
        y: cairns[0].y,
        st: -1,
        at: 0,
        t: 26,
        cairns,
      });
    }
  },

  onWorldStep: (world, dt, { dist, _ }) => {
    if (world.guest) return;
    const save = world.s;
    const st = getSaltState(save);

    // Zone Survey Stone encounter loop
    for (const s of world.surveys || []) {
      if (s.st === 9) continue;
      const cur = s.cairns[Math.min(2, s.at)];
      if (s.st < 0) {
        if (!world.h.dead && dist(cur.x, cur.y, world.h.x, world.h.y) < 7.5) {
          s.st = 0;
          s.at = 0;
          s.t = 24;
          spawnSaltCairn(world, cur, 0, _);
          world.emit({ t: 'saltsurvey', x: cur.x, y: cur.y });
          world.say('A line of white salt shines ahead. Walk the Bearing before the tide rises.', COL);
        }
        continue;
      }

      s.t -= dt;
      s.x = cur.x;
      s.y = cur.y;
      cur.left = countPackAlive(world, cur.pack);
      if (!world.h.dead && dist(cur.x, cur.y, world.h.x, world.h.y) < 22) {
        world.held = { x: cur.x, y: cur.y, r: 5.5 };
      }

      if (cur.left === 0) {
        cur.st = 2;
        if (s.at < 2) {
          s.at++;
          s.t = 22;
          const next = s.cairns[s.at];
          spawnSaltCairn(world, next, s.at, _);
          world.emit({ t: 'saltcairn', x: next.x, y: next.y, col: COL });
          world.say(`Cairn ${s.at} charted. Follow the salt to the next stone.`, COL);
        } else {
          s.st = 9;
          world.held = null;
          st.charted++;
          const saltGain = Math.max(2, Math.round((2 + Math.floor(world.lvl / 14)) * (world.s.mode === 'rift' ? 1.35 : 1)));
          save.cur.seasalt = (save.cur.seasalt || 0) + saltGain;
          const locked = BEARING_KEYS.filter((k) => !st.bearings[k]);
          let learned = '';
          if (locked.length && _.chance(0.7)) {
            const pick = _.pick(locked);
            st.bearings[pick] = 1;
            learned = BEARINGS[pick].name;
          }
          let omenDropped = false;
          if (world.s.mode === 'rift' && _.chance(0.28)) {
            save.cur.omen_saltwarden = (save.cur.omen_saltwarden || 0) + 1;
            omenDropped = true;
          }
          world.emit({ t: 'saltchart', x: cur.x, y: cur.y });
          world.say(
            `Bearing charted! +${saltGain} Sea Salt${learned ? `, unlocked ${learned}` : ''}${omenDropped ? ', found a Drowned Sextant!' : '.'}`,
            COL
          );
          world.dirty = true;
        }
      } else if (s.t <= 0 || (world.h.dead && !world.net)) {
        s.st = 9;
        world.held = null;
        const partial = Math.max(1, s.at);
        save.cur.seasalt = (save.cur.seasalt || 0) + partial;
        world.say(`The tide erased the salt line. Gathered ${partial} Sea Salt.`, '#90b8b0');
      }
    }
  },

  onRender3D: (renderer, _dt, { D, glowQ }) => {
    for (const s of renderer.w.surveys || []) {
      if (s.st === 9) continue;
      for (let i = 0; i < s.cairns.length; i++) {
        const c = s.cairns[i];
        const active = s.st >= 0 && i === s.at;
        const done = c.st === 2;
        const col = D(done ? '#b8fff0' : active ? '#ffffff' : COL);
        glowQ('rune', c.x, 0.08, c.y, active ? 5.2 : 3.2, col, done ? 0.35 : 0.85);
        if (active) glowQ('ring', c.x, 0.14, c.y, 3.6, D(COL), 0.9);
      }
    }
  },

  onVfxEvent: (renderer, ev, { n, O, D }) => {
    if (ev.t === 'saltsurvey') {
      const col = D(COL);
      renderer.pillar(ev.x, ev.y, col);
      n.add(O.rune, ev.x, 0.1, ev.y, 7, col, 1.0, { a: 0.9 });
      return true;
    }
    if (ev.t === 'saltcairn') {
      const col = D(ev.col || COL);
      n.add(O.ring, ev.x, 0.15, ev.y, 5.5, col, 0.55, { a: 0.95 });
      n.add(O.flash, ev.x, 0.9, ev.y, 2.5, D('#ffffff'), 0.3, { a: 0.9 });
      return true;
    }
    if (ev.t === 'saltchart') {
      const col = D('#b8fff0');
      renderer.pillar(ev.x, ev.y, col);
      n.add(O.shock, ev.x, 0.12, ev.y, 13, col, 0.85, { a: 1 });
      return true;
    }
    return false;
  },

  onAudioEvent: (audio, ev) => {
    if (ev.t === 'saltsurvey') {
      audio.chord([392, 523.25, 659.25], 0.06, 0.06, 0.9);
      return true;
    }
    if (ev.t === 'saltcairn') {
      audio.tone('sine', 740, 988, 0.04, 0.22, { a: 0.01 });
      return true;
    }
    if (ev.t === 'saltchart') {
      audio.chord([392, 493.9, 587.3, 784], 0.07, 0.07, 1.3);
      return true;
    }
    return false;
  },

  getForgeSig: (save) => {
    const st = getSaltState(save);
    return JSON.stringify(st) + ':' + (save.cur.seasalt || 0);
  },

  shouldShowForgeTab: (save) => save.level >= 3 || (save.cur.seasalt || 0) > 0 || (save.x?.salt?.charted || 0) > 0,

  renderForgeTab: (el, { T, u, X, fn, De }) => {
    const save = T.s;
    const st = getSaltState(save);
    const salt = save.cur.seasalt || 0;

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
          'compass',
          'Plot up to three directional Bearings onto your Salt Chart. Plotting three Bearings completes a True Triangle, granting +20% Crit Chance, 5% Cull, +6% Movement Speed, plus one fixed alignment. North + South gives 7% more Damage and 18% increased Ward. East + West gives +25% Critical Damage and 5% increased Speed. Zenith + Nadir gives 12% increased Minion Speed and 6% more Damage. No opposites gives 7% increased Life and +6% to all Resistances.'
        ),
        u(
          'div.row',
          { style: 'gap:12px;margin:8px 0 12px;align-items:center' },
          u('span', { style: 'width:24px;height:24px;display:inline-block', html: De('compass', COL, 'no') }),
          u('b', { style: `color:${COL};font-size:15px` }, `${salt} Sea Salt`),
          u('span.dim', null, `• ${st.plotted.length}/3 Plotted • ${Object.keys(st.bearings).length}/${BEARING_KEYS.length} Bearings known • ${st.charted} Surveys charted`)
        ),
        u(
          'div',
          { style: 'display:grid;grid-template-columns:repeat(auto-fit,minmax(250px,1fr));gap:10px' },
          BEARING_KEYS.map((k) => {
            const b = BEARINGS[k];
            const rank = st.bearings[k] || 0;
            const isPlotted = st.plotted.includes(k);
            const upCost = 2 + rank * 2;
            return u(
              'div.card',
              {
                style: `border-color:${isPlotted ? b.col : '#ffffff18'};opacity:${rank ? 1 : 0.55}`,
              },
              u(
                'div.row',
                { style: 'justify-content:space-between' },
                u('h4', { style: `color:${b.col};margin:0` }, b.name),
                rank ? u('span.dim', { style: 'font-size:12px' }, `Rank ${rank}${isPlotted ? ' • Plotted' : ''}`) : u('span.dim', { style: 'font-size:12px' }, 'Uncharted')
              ),
              u('div.dim', { style: 'font-size:12.5px;margin:6px 0 8px' }, b.desc(Math.max(1, rank))),
              rank
                ? u(
                    'div.row',
                    { style: 'gap:6px' },
                    u(
                      'button',
                      {
                        disabled: !isPlotted && st.plotted.length >= 3,
                        onclick: () => {
                          if (isPlotted) {
                            st.plotted = st.plotted.filter((x) => x !== k);
                          } else if (st.plotted.length < 3) {
                            st.plotted.push(k);
                          }
                          refresh();
                        },
                      },
                      isPlotted ? 'Remove' : 'Plot Bearing'
                    ),
                    u(
                      'button',
                      {
                        disabled: rank >= 5 || salt < upCost,
                        onclick: () => {
                          if (rank < 5 && (save.cur.seasalt || 0) >= upCost) {
                            save.cur.seasalt -= upCost;
                            st.bearings[k] = rank + 1;
                            refresh();
                          }
                        },
                      },
                      rank >= 5 ? 'Max Rank' : `Sharpen (${upCost})`
                    )
                  )
                : u('div.dim', { style: 'font-size:12px' }, 'Complete Survey Stones in zones to unlock.')
            );
          })
        ),
        st.plotted.length === 3
          ? u(
              'div.card',
              { style: `margin-top:10px;border-color:${COL}66` },
              u('b', { style: `color:${COL}` }, 'True Triangle Plotted'),
              u(
                'div.dim',
                { style: 'margin-top:4px;font-size:13px' },
                'All three points of your Meridian Chart are fixed (+20% Crit Chance, 5% Cull, +6% Move Speed, and a permanent alignment while plotted).'
              )
            )
          : null
      )
    );
  },

  addZoneHud: (world, cards, { u }) => {
    const active = (world.surveys || []).find((s: any) => s.st >= 0 && s.st < 9);
    if (active) {
      const cur = active.cairns[Math.min(2, active.at)];
      cards.push(
        u(
          'div',
          { style: `margin-top:4px;font:italic 13px var(--serif);color:${COL}` },
          `Salt Bearing — Cairn ${active.at + 1}/3 (${cur.left} left, ${Math.max(0, Math.ceil(active.t))}s)`
        )
      );
    }
  },
};

function spawnSaltCairn(world: any, cairn: any, idx: number, _: any) {
  const count = 4 + idx * 2;
  const pool = ['deckhand', 'skel', 'mourner'];
  for (let i = 0; i < count; i++) {
    const ang = (i / count) * Math.PI * 2;
    const rad = _.range(2.2, 4.4);
    const pos = world.map.near(cairn.x + Math.cos(ang) * rad, cairn.y + Math.sin(ang) * rad);
    const m = world.mk(pool[i % pool.length], pos.x, pos.y, i === 0 && idx >= 1 ? 2 : 0, cairn.pack);
    m.el = idx === 2 ? 'cold' : 'void';
    m.awake = true;
    m.spawnT = 0.15 + i * 0.05;
  }
  cairn.st = 1;
  cairn.left = count;
}
