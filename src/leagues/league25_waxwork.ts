import type { LeagueModule } from './types.ts';

export interface WaxSeal {
  mould: string;
  temper: 'soft' | 'hard' | 'gilded';
  rank: number;
}

export interface WaxState {
  charter: (WaxSeal | null)[]; // Crown, Heart, Edge
  moulds: string[];
  melted: number;
}

const COL = '#ff9e64';

const MOULDS: Record<
  string,
  { name: string; el: string; col: string; mod: (r: number, t: WaxSeal['temper']) => string; desc: (r: number, t: WaxSeal['temper']) => string }
> = {
  flame: {
    name: 'Flame-Cast',
    el: 'fire',
    col: '#ff8a4a',
    mod: (r, t) =>
      `inc damage ${8 + r * 5 + (t === 'hard' ? 6 : 0)} fire; flat ignite ${10 + r * 5}; ${t === 'soft' ? 'inc speed 5' : t === 'gilded' ? 'inc crit 16' : 'inc life 4'}`,
    desc: (r, t) =>
      `+${8 + r * 5 + (t === 'hard' ? 6 : 0)}% Fire Damage, +${10 + r * 5}% Ignite, ${t === 'soft' ? '+5% Speed' : t === 'gilded' ? '+16% Crit' : '+4% Life'}`,
  },
  frost: {
    name: 'Frost-Cast',
    el: 'cold',
    col: '#88dcff',
    mod: (r, t) =>
      `inc damage ${8 + r * 5 + (t === 'hard' ? 6 : 0)} cold; inc ward ${8 + r * 4}; ${t === 'soft' ? 'inc speed 5' : t === 'gilded' ? 'inc crit 16' : 'flat freeze 10'}`,
    desc: (r, t) =>
      `+${8 + r * 5 + (t === 'hard' ? 6 : 0)}% Cold Damage, +${8 + r * 4}% Ward, ${t === 'soft' ? '+5% Speed' : t === 'gilded' ? '+16% Crit' : '+10% Freeze'}`,
  },
  storm: {
    name: 'Storm-Cast',
    el: 'light',
    col: '#ffe46a',
    mod: (r, t) =>
      `inc damage ${8 + r * 5 + (t === 'hard' ? 6 : 0)} light; flat shock ${10 + r * 5}; ${t === 'soft' ? 'inc speed 6' : t === 'gilded' ? 'flat critmulti 14' : 'inc evasion 14'}`,
    desc: (r, t) =>
      `+${8 + r * 5 + (t === 'hard' ? 6 : 0)}% Lightning Damage, +${10 + r * 5}% Shock, ${t === 'soft' ? '+6% Speed' : t === 'gilded' ? '+14% Crit Multi' : '+14% Evasion'}`,
  },
  void: {
    name: 'Void-Cast',
    el: 'void',
    col: '#ca8eff',
    mod: (r, t) =>
      `inc damage ${8 + r * 5 + (t === 'hard' ? 6 : 0)} void; inc damage ${6 + r * 4} dot; ${t === 'soft' ? 'inc movespeed 5' : t === 'gilded' ? 'inc rarity 18' : 'flat res_void 14'}`,
    desc: (r, t) =>
      `+${8 + r * 5 + (t === 'hard' ? 6 : 0)}% Void Damage, +${6 + r * 4}% DoT Damage, ${t === 'soft' ? '+5% Move Speed' : t === 'gilded' ? '+18% Rarity' : '+14% Void Res'}`,
  },
  iron: {
    name: 'Iron-Cast',
    el: 'phys',
    col: '#e0d4be',
    mod: (r, t) =>
      `inc damage ${8 + r * 5 + (t === 'hard' ? 6 : 0)} phys; inc armour ${12 + r * 6}; ${t === 'soft' ? 'inc speed 5' : t === 'gilded' ? 'flat critmulti 14' : 'flat res_all 5'}`,
    desc: (r, t) =>
      `+${8 + r * 5 + (t === 'hard' ? 6 : 0)}% Phys Damage, +${12 + r * 6}% Armour, ${t === 'soft' ? '+5% Speed' : t === 'gilded' ? '+14% Crit Multi' : '+5% All Res'}`,
  },
  swarm: {
    name: 'Swarm-Cast',
    el: 'fire',
    col: '#ffb878',
    mod: (r, t) =>
      `inc damage ${9 + r * 5 + (t === 'hard' ? 6 : 0)} minion; inc minionlife ${10 + r * 6}; ${t === 'soft' ? 'inc minionspeed 8' : t === 'gilded' ? 'inc rarity 16' : 'inc aoe 10'}`,
    desc: (r, t) =>
      `+${9 + r * 5 + (t === 'hard' ? 6 : 0)}% Minion Damage, +${10 + r * 6}% Minion Life, ${t === 'soft' ? '+8% Minion Speed' : t === 'gilded' ? '+16% Rarity' : '+10% AoE'}`,
  },
};

const MOULD_KEYS = Object.keys(MOULDS);
const TEMPERS: WaxSeal['temper'][] = ['soft', 'hard', 'gilded'];
const TEMPER_LABELS: Record<WaxSeal['temper'], string> = {
  soft: 'Soft Wax',
  hard: 'Hard Wax',
  gilded: 'Gilded Wax',
};

function getWaxState(save: any): WaxState {
  save.x ??= {};
  if (!save.x.wax) {
    save.x.wax = {
      charter: [null, null, null],
      moulds: ['flame', 'iron'],
      melted: 0,
    };
  }
  return save.x.wax as WaxState;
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

export const leagueWaxworkArchive: LeagueModule = {
  meta: {
    id: 'wax',
    ver: '0.25.0',
    name: 'The Waxwork Archive',
    icon: 'sealwax',
    col: COL,
    line: 'A Wax Brazier melts in every zone, waiting for an impression. Slay the Wax-Cast guardians while the wax is warm, and press three Living Seals onto your hero whose Tempers set the law of the Charter.',
  },
  bossId: 'waxarchivist',
  forgeTabId: 'wax',
  forgeTabName: 'Seals',
  guideChapter: [
    1,
    'sealwax',
    'The Waxwork Archive',
    'A Wax Brazier softens in every zone of The Waxwork Archive (and in Rifts). Approaching lights the Brazier and raises Wax-Cast Effigies from the warm tallow. Slay them before the wax cools to claim Sealing Wax and unlock new Moulds. In Forge > Seals, press up to three Living Seals onto your Charter (Crown, Heart, and Edge). When all three Seals are pressed, the majority Temper gives a lasting bonus, or use three different Tempers to balance the Charter. In Rifts, completed Braziers can leave a Royal Signet to face The Wax Archivist.',
  ],

  getIcons: ({ te, he, ie, ht }) => ({
    sealwax:
      ie(32, 30, 19) +
      te('M22 46L17 59L27 54L32 59L37 54L47 59L42 46Z') +
      ie(32, 30, 10, 's', 3) +
      ht('M23 21C25 18 29 16 34 16'),
    brazier:
      te('M12 28H52L46 44H18Z') +
      he('M20 44L14 58M44 44L50 58M22 52H42', 4) +
      te('M32 6Q44 18 37 28H27Q20 18 32 6Z') +
      ht('M18 33H46'),
  }),

  registerCurrencies: ({ Ca }) => {
    Ca(
      'sealwax',
      'Sealing Wax',
      0,
      1,
      COL,
      'sealwax',
      'Warm crimson wax poured from Wax Braziers. Presses and deepens Living Seals in Forge > Seals.'
    );
    Ca(
      'omen_waxarchivist',
      'Royal Signet',
      0,
      34,
      '#ffc28a',
      'brazier',
      'Four open the way to The Wax Archivist in World > Convergences. Sometimes left behind by a Wax Brazier in a Rift.'
    );
  },

  registerModifiers: ({ B, me }) => {
    B(
      'u_signet',
      'Every third skill use releases a molten wax flare for #% Fire Damage and grants 10% more Damage for 4 seconds',
      0.0024,
      {
        cast(t: any, e: number, n: any) {
          if (!n?.total) return;
          const st = me(t, 'u_signet', () => ({ n: 0, till: -9 }));
          if (++st.n % 3 !== 0) return;
          st.till = t.time + 4;
          const p = t.proc(e / 100, 'fire', 'u_signet');
          if (!p) return;
          t.emit({ t: 'waxburst', x: t.h.x, y: t.h.y, r: 4.2, col: COL });
          for (const m of [...t.near(t.h.x, t.h.y, 4.2)]) {
            if (!m.dead && m.awake && !m.under) t.hit(p, m, 1, { proc: 1 });
          }
        },
        pre(t: any) {
          const st = t.L.u_signet;
          return st && st.till > t.time ? 1.1 : 1;
        },
      }
    );

    B(
      'u_tallow',
      'Whenever you Ignite an Enemy, restore #% of your Maximum Ward and deal 14% more Damage over Time for 4 seconds',
      0.002,
      {
        hit(t: any, e: number, n: any, i: any) {
          if ((i?.hit?.fire > 0 || n?.burn > 0) && t.time > (t.L.u_tallow_cd || -9)) {
            t.L.u_tallow_cd = t.time + 0.6;
            t.L.u_tallow_till = t.time + 4;
            if (t.hero.ward > 0) {
              t.h.ward = Math.min(t.hero.ward, (t.h.ward || 0) + (t.hero.ward * e) / 100);
            }
          }
        },
        dot(t: any) {
          return (t.L.u_tallow_till || -9) > t.time ? 1.14 : 1;
        },
      }
    );

    B(
      'u_waxstamp',
      'Melee and Area Hits stamp Enemies with hot wax; stamped Enemies explode on death for #% of their Life as Fire Damage',
      0.0022,
      {
        hit(t: any, _e: number, n: any, i: any) {
          if (n && (i?.tags?.includes('melee') || i?.tags?.includes('area'))) {
            const marks = me(t, 'u_waxmarks', () => new Set<number>());
            marks.add(n.id);
          }
        },
        kill(t: any, e: number, n: any) {
          const marks = t.L.u_waxmarks as Set<number> | undefined;
          if (!marks || !n || !marks.has(n.id)) return;
          marks.delete(n.id);
          const dmg = Math.max(1, (n.max || 10) * (e / 100));
          t.emit({ t: 'waxburst', x: n.x, y: n.y, r: 3.4, col: '#ff7a3a' });
          for (const m of [...t.near(n.x, n.y, 3.4)]) {
            if (!m.dead && m.id !== n.id && !m.under) {
              m.hp -= dmg;
              if (m.hp <= 0) t.kill(m);
            }
          }
        },
      }
    );

    B(
      'u_wick',
      'While above half Life you burn brightly, dealing #% more Damage',
      0.0024,
      {
        pre(t: any, e: number) {
          return t.hero.life > 0 && t.h.hp >= t.hero.life * 0.5 ? 1 + e / 100 : 1;
        },
      }
    );

    B(
      'u_charter',
      'You take #% less Damage while at least one Wax Seal is pressed on your Charter',
      0.002,
      {
        ehp: 0.015,
        taken(t: any, e: number) {
          const hasSeal = (t.s?.x?.wax?.charter || []).some(Boolean);
          return hasSeal ? Math.max(0.5, 1 - e / 100) : 1;
        },
      }
    );
  },

  registerUniques: ({ Z }) => {
    Z(
      'archivistsignet',
      "The Archivist's Signet",
      'ring_int',
      62,
      46,
      'flat u_signet 85~125; inc damage 22~34 fire; inc speed 6~10',
      'Still warm from the last decree.',
      'waxarchivist'
    );
    Z(
      'tallowmantle',
      'Tallow Mantle',
      'body_int',
      36,
      54,
      'flat u_tallow 4~7; inc ward 70~105; flat ignite 18~28; flat res_fire 18~28',
      'Wear it out of the sun.'
    );
    Z(
      'softwaxstamp',
      'The Soft Stamp',
      'gloves_str',
      44,
      50,
      'flat u_waxstamp 14~22; inc aoe 12~18; flat life 45~70',
      'It leaves a face on whatever it touches.'
    );
    Z(
      'candlewickcowl',
      'Candlewick Cowl',
      'helm_dex',
      40,
      52,
      'flat u_wick 16~24; more cost -18~-12; inc movespeed 8~12',
      'Lit at both ends, and still half an inch to spare.'
    );
    Z(
      'unbrokencharter',
      'The Unbroken Charter',
      'amulet_str',
      65,
      44,
      'flat u_charter 10~15; flat life 60~90; flat res_all 9~13',
      'Nobody remembers who signed it. Everybody obeys it anyway.',
      'waxarchivist'
    );
  },

  registerSkills: ({ st, Ph }) => {
    st({
      id: 'moltenseal',
      name: 'Molten Seal',
      act: 'meteor',
      el: 'fire',
      tags: ['spell', 'area', 'fire', 'duration'],
      icon: 'sealwax',
      lvl: 3,
      desc: 'Drops a blazing wax signet from above that crushes enemies and pours burning wax across the ground.',
      use: 0.9,
      cd: 0,
      cost: 14,
      dmg: 9.8,
      crit: 6,
      p: { delay: 0.72, r: 3.2, count: 1 },
      base: 'flat ground 3.5; flat ignite 40',
      ai: {
        range: 10,
        keep: 6,
        pack: 2,
        pick: 'dense',
        note: 'Stamps the thickest pack it sees.',
      },
    });

    st({
      id: 'waxeffigy',
      name: 'Raise Effigy',
      act: 'minion',
      el: 'fire',
      tags: ['spell', 'minion', 'fire', 'area'],
      icon: 'brazier',
      lvl: 5,
      desc: 'Moulds a living candle-warrior from molten wax that marches into battle and bursts when slain.',
      use: 0.62,
      cd: 0,
      cost: 12,
      dmg: 28,
      crit: 5,
      p: { max: 4, life: 68, rate: 1.0, speed: 5.8, range: 1.5 },
      base: 'flat ignite 25; flat minionexplode 28',
      ai: {
        range: 9,
        keep: 6,
        pick: 'near',
        note: 'Keeps its wax host moulded and marches behind them.',
      },
    });

    Ph.moltenseal = [
      'pour|Heavy Pour|3|-|inc damage 13; inc aoe 8',
      'double|Double Stamp|1|pour|flat echo 1; more damage -18; flat ground 1.5',
      'cinder|Hot Tallow|2|pour|flat ignite 22; flat igniteblast 8',
      'blackwax|Black Sealing Wax|1|cinder|flat conv_fire_void 60; flat poison 30; inc damage 14',
      'brand|Deep Impression|2|double|flat expose 6; inc duration 18',
      'royal|Royal Decree|1|brand,blackwax|more damage 28; flat cull 6',
      'path00|Stamp Study|2|-|inc speed 4',
      'path01|Stamp Practice|2|path00|inc cost -5',
      'path02|Stamp Reach|2|path00|inc damage 9',
      'path03|Stamp Focus|2|path01|inc crit 12',
      'path04|Stamp Weight|2|path01|flat critmulti 6',
      'path05|Stamp Edge|2|path02|inc damage 12; inc cost 4',
      'path06|Stamp Mastery|1|path02|more damage 14; inc speed -7',
      'path10|Cinder Study|2|-|inc crit 14',
      'path11|Cinder Practice|2|path10|flat critmulti 5',
      'path12|Cinder Reach|2|path10|inc speed 3',
      'path13|Cinder Focus|2|path11|inc cost -3',
      'path14|Cinder Weight|2|path11|inc damage 8',
      'path15|Cinder Edge|2|path12|inc crit 20; inc speed -3',
      'path16|Cinder Mastery|1|path12|flat critmulti 22; inc cost 10',
      'path20|Crown Study|2|-|inc aoe 6',
      'path21|Crown Practice|2|path20|inc damage 8',
      'path22|Crown Reach|2|path20|flat ignite 15',
      'path23|Crown Focus|2|path21|inc speed 3',
      'path24|Crown Weight|2|path21|inc cost -4',
      'path25|Crown Edge|2|path22|inc damage 12; inc speed -4',
      'path26|Crown Mastery|1|path22|inc aoe 26; more damage -6',
      'path30|Signet Study|2|-|inc cost -4',
      'path31|Signet Practice|2|path30|inc damage 7',
      'path32|Signet Reach|2|path30|inc speed 4',
      'path33|Signet Focus|2|path31|flat ignite 15',
      'path34|Signet Weight|2|path31|inc crit 10',
      'path35|Signet Edge|2|path32|flat critmulti 7',
      'path36|Signet Mastery|1|path32|inc speed 16; inc cost 18',
    ].join('\n');

    Ph.waxeffigy = [
      'wick|Long Wick|3|-|inc damage 12 minion; inc minionlife 14',
      'host|Wax Host|1|wick|flat minions 2; more damage -8 minion; inc minionspeed 10',
      'melt|Melting Point|2|wick|flat minionexplode 22; inc aoe 12',
      'tallow|Bright Tallow|1|melt|flat ignite 35; flat prolif 2; inc damage 14 minion',
      'gild|Gilded Mould|1|host|flat critmulti 22; inc damage 16 minion',
      'grand|Living Archive|1|tallow,gild|more damage 24 minion; flat echosummon 1',
      'path00|Wick Study|2|-|inc minionspeed 4',
      'path01|Wick Practice|2|path00|inc cost -5',
      'path02|Wick Reach|2|path00|inc damage 9 minion',
      'path03|Wick Focus|2|path01|inc minionlife 12',
      'path04|Wick Weight|2|path01|inc minionlife 6',
      'path05|Wick Edge|2|path02|inc damage 12 minion; inc cost 4',
      'path06|Wick Mastery|1|path02|more damage 14 minion; inc minionspeed -7',
      'path10|Puppet Study|2|-|inc minionlife 14',
      'path11|Puppet Practice|2|path10|inc minionlife 5',
      'path12|Puppet Reach|2|path10|inc minionspeed 3',
      'path13|Puppet Focus|2|path11|inc cost -3',
      'path14|Puppet Weight|2|path11|inc damage 8 minion',
      'path15|Puppet Edge|2|path12|inc minionlife 20; inc minionspeed -3',
      'path16|Puppet Mastery|1|path12|inc minionlife 22; inc cost 10',
      'path20|Candle Study|2|-|inc aoe 6',
      'path21|Candle Practice|2|path20|inc damage 8 minion',
      'path22|Candle Reach|2|path20|inc minionlife 12',
      'path23|Candle Focus|2|path21|inc minionspeed 3',
      'path24|Candle Weight|2|path21|inc cost -4',
      'path25|Candle Edge|2|path22|inc damage 12 minion; inc minionspeed -4',
      'path26|Candle Mastery|1|path22|inc aoe 26; more damage -6 minion',
      'path30|Mould Study|2|-|inc cost -4',
      'path31|Mould Practice|2|path30|inc damage 7 minion',
      'path32|Mould Reach|2|path30|inc minionspeed 4',
      'path33|Mould Focus|2|path31|inc minionlife 12',
      'path34|Mould Weight|2|path31|inc minionlife 10',
      'path35|Mould Edge|2|path32|inc minionlife 7',
      'path36|Mould Mastery|1|path32|inc minionspeed 16; inc cost 18',
    ].join('\n');
  },

  registerBosses: ({ Ft, Vn, Ke }) => {
    Ft.waxarchivist = {
      id: 'waxarchivist',
      name: 'The Wax Archivist',
      omen: 'Royal Signet',
      col: COL,
      icon: 'brazier',
      theme: 'ember',
      desc: 'Took the likeness of every hero who walked past the Archive, and kept them in rows by the fire. Royal Signets are sometimes left behind when a Wax Brazier is completed in a Rift.',
    };
    Vn(
      'waxarchivist',
      'The Wax Archivist',
      'Who Kept Everyone’s Face',
      'robed',
      'fire',
      '#5c2918',
      '#26100a',
      '#ff9e64',
      3.0,
      275,
      2.9,
      2.9,
      ['rain', 'slam', 'summon', 'ringwave', 'nova', 'cross'],
      'husk',
      'staff'
    );
    Object.assign(Ke.waxarchivist, { omen: true });
  },

  registerLoomNodes: ({ zl, S3 }) => {
    addOuterLoomBranch(zl, S3, 'L21', 150, [
      {
        name: 'Warm Tallow',
        icon: 'sealwax',
        fx: { wax: 30 },
        desc: '30% more chance for a Wax Brazier in Rifts',
      },
      {
        name: 'Second Pour',
        icon: 'brazier',
        fx: { waxpay: 35 },
        desc: 'Wax Braziers yield 35% more Sealing Wax',
      },
      {
        name: 'Deep Impression',
        icon: 'sealwax',
        fx: { wax: 30 },
        desc: '30% more chance for a Wax Brazier in Rifts',
      },
      {
        name: 'The Royal Vault',
        icon: 'brazier',
        fx: { waxpay: 45, waxomen: 60 },
        desc: 'Wax Braziers yield 45% more Sealing Wax, and Royal Signets are 60% more likely',
      },
    ]);
  },

  repairSave: (save) => {
    const st = getWaxState(save);
    let fixed = 0;
    if (!Array.isArray(st.charter) || st.charter.length !== 3) {
      st.charter = [null, null, null];
      fixed++;
    }
    st.charter = st.charter.map((s) =>
      s && MOULDS[s.mould] && TEMPERS.includes(s.temper)
        ? { mould: s.mould, temper: s.temper, rank: Math.max(1, Math.min(5, s.rank | 0 || 1)) }
        : null
    );
    if (!Array.isArray(st.moulds) || !st.moulds.length) {
      st.moulds = ['flame', 'iron'];
      fixed++;
    } else {
      st.moulds = [...new Set(st.moulds.filter((k) => !!MOULDS[k]))];
    }
    st.melted = Number.isFinite(st.melted) ? st.melted : 0;
    return fixed;
  },

  getHeroStaticMods: (save) => {
    const st = getWaxState(save);
    const hasCharter = Object.values(save.eq || {}).some((i: any) => i?.uniq === 'unbrokencharter');
    const parts: string[] = [];
    for (const s of st.charter) {
      if (s && MOULDS[s.mould]) {
        const r = Math.min(6, s.rank + (hasCharter ? 1 : 0));
        parts.push(MOULDS[s.mould].mod(r, s.temper));
      }
    }
    if (st.charter.every(Boolean)) {
      parts.push('inc damage 14; flat res_all 4');
      const styles = new Set(st.charter.map(s => s!.temper));
      if (styles.size === 3) parts.push('more damage 7; inc life 5');
      else {
        const majority = st.charter.find(a => st.charter.filter(b => b!.temper === a!.temper).length >= 2)!.temper;
        parts.push(majority === 'soft' ? 'inc speed 10; inc movespeed 8' :
          majority === 'hard' ? 'more damage 10; inc armour 15' : 'flat critmulti 22; inc rarity 18');
      }
    }
    return parts.join('; ');
  },

  getWorldDynamicMods: () => '',

  onZoneSpawn: (world, { isRift, roll, loom, pickPack, ln, _ }) => {
    if (world.s.rift?.pin === 'country' && isRift) return;
    if (world.lvl < 1) return;
    // Active league 0.25.0 spawns in EVERY zone for Waxwork Archive heroes!
    const baseChance = ln('wax', world.s) ? 1 : isRift ? 0.10 : 0;
    const count = roll(baseChance + loom('wax'));
    for (let k = 0; k < count; k++) {
      const p = pickPack() || _.pick(world.map.packs);
      if (!p) continue;
      world.braziers.push({
        x: p.x,
        y: p.y,
        st: -1,
        heat: 100,
        t: 22,
        pack: 9300 + k * 10,
        left: 0,
      });
    }
  },

  onWorldStep: (world, dt, { dist, _ }) => {
    if (world.guest) return;
    const save = world.s;
    const st = getWaxState(save);

    // Zone Wax Brazier encounter loop
    for (const br of world.braziers || []) {
      if (br.st === 9) continue;
      if (br.st < 0) {
        if (!world.h.dead && dist(br.x, br.y, world.h.x, world.h.y) < 7.5) {
          br.st = 0;
          br.t = 24;
          br.heat = 100;
          spawnWaxEffigies(world, br, _);
          world.emit({ t: 'waxmelt', x: br.x, y: br.y });
          world.say('The Wax Brazier flares. Wax-Cast Effigies rise from the tallow!', COL);
        }
        continue;
      }

      br.t -= dt;
      br.heat = Math.max(0, Math.round((br.t / 24) * 100));
      br.left = countPackAlive(world, br.pack);
      if (!world.h.dead && dist(br.x, br.y, world.h.x, world.h.y) < 20) {
        world.held = { x: br.x, y: br.y, r: 5.5 };
      }

      if (br.left === 0) {
        br.st = 9;
        world.held = null;
        st.melted++;
        const waxGain = Math.max(2, Math.round((3 + Math.floor(world.lvl / 12)) * (world.s.mode === 'rift' ? 1.35 : 1)));
        save.cur.sealwax = (save.cur.sealwax || 0) + waxGain;
        const locked = MOULD_KEYS.filter((k) => !st.moulds.includes(k));
        let learned = '';
        if (locked.length && _.chance(0.75)) {
          const pick = _.pick(locked);
          st.moulds.push(pick);
          learned = MOULDS[pick].name;
        }
        let omenDropped = false;
        if (world.s.mode === 'rift' && _.chance(0.3)) {
          save.cur.omen_waxarchivist = (save.cur.omen_waxarchivist || 0) + 1;
          omenDropped = true;
        }
        world.emit({ t: 'waxburst', x: br.x, y: br.y, r: 6.8, col: COL });
        world.say(
          `The impression sets! +${waxGain} Sealing Wax${learned ? `, uncovered ${learned} Mould` : ''}${omenDropped ? ', found a Royal Signet!' : '.'}`,
          COL
        );
        world.dirty = true;
      } else if (br.t <= 0 || (world.h.dead && !world.net)) {
        br.st = 9;
        world.held = null;
        save.cur.sealwax = (save.cur.sealwax || 0) + 1;
        world.say('The wax cooled too soon. Scraped 1 Sealing Wax.', '#b89480');
      }
    }
  },

  onRender3D: (renderer, _dt, { D, glowQ }) => {
    for (const br of renderer.w.braziers || []) {
      if (br.st === 9) continue;
      const flicker = 0.78 + Math.sin(renderer.time * 6.5) * 0.18;
      const col = D(br.st >= 0 ? '#ffb878' : COL);
      glowQ('rune', br.x, 0.08, br.y, br.st >= 0 ? 5.8 : 4.2, col, flicker);
      glowQ('ring', br.x, 0.14, br.y, br.st >= 0 ? 3.8 : 2.2, D('#ff6e38'), 0.9);
    }
  },

  onVfxEvent: (renderer, ev, { n, O, D }) => {
    if (ev.t === 'waxmelt') {
      const col = D(COL);
      renderer.pillar(ev.x, ev.y, col);
      n.add(O.rune, ev.x, 0.1, ev.y, 7.5, col, 1.1, { a: 0.95 });
      return true;
    }
    if (ev.t === 'waxeffigy') {
      n.add(O.flash, ev.x, 0.9, ev.y, 2.6, D('#ffbe78'), 0.35, { a: 0.9 });
      return true;
    }
    if (ev.t === 'waxburst') {
      const col = D(ev.col || COL);
      n.add(O.shock, ev.x, 0.14, ev.y, (ev.r || 5.5) * 2, col, 0.7, { a: 1 });
      n.add(O.flash, ev.x, 1.0, ev.y, 3.8, D('#ffe8c8'), 0.35, { a: 0.95 });
      return true;
    }
    return false;
  },

  onAudioEvent: (audio, ev) => {
    if (ev.t === 'waxmelt') {
      audio.chord([261.6, 329.6, 392, 523.2], 0.07, 0.05, 1.1);
      return true;
    }
    if (ev.t === 'waxeffigy') {
      audio.tone('sawtooth', 420, 260, 0.035, 0.16, { lp: 1800 });
      return true;
    }
    if (ev.t === 'waxburst') {
      audio.chord([329.6, 440, 659.2], 0.07, 0.04, 0.9);
      return true;
    }
    return false;
  },

  getForgeSig: (save) => {
    const st = getWaxState(save);
    return JSON.stringify(st) + ':' + (save.cur.sealwax || 0);
  },

  shouldShowForgeTab: (save) => save.level >= 1 || (save.cur.sealwax || 0) > 0 || (save.x?.wax?.melted || 0) > 0,

  renderForgeTab: (el, { T, u, X, fn, De }) => {
    const save = T.s;
    const st = getWaxState(save);
    const wax = save.cur.sealwax || 0;
    const slotNames = ['Crown Seal', 'Heart Seal', 'Edge Seal'];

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
          'sealwax',
          'Press up to three Living Seals onto your Charter. Each Seal carries a Mould and a Wax Temper (Soft for speed, Hard for raw power, Gilded for crit & rarity). With all three pressed, the majority decides the Charter. Two Soft give 10% increased Speed and 8% increased Movement Speed. Two Hard give 10% more Damage and 15% increased Armour. Two Gilded give +22% Critical Damage and 18% increased Rarity. Three different Tempers give 7% more Damage and 5% increased Life.'
        ),
        u(
          'div.row',
          { style: 'gap:12px;margin:8px 0 12px;align-items:center' },
          u('span', { style: 'width:24px;height:24px;display:inline-block', html: De('sealwax', COL, 'no') }),
          u('b', { style: `color:${COL};font-size:15px` }, `${wax} Sealing Wax`),
          u('span.dim', null, `• ${st.moulds.length}/${MOULD_KEYS.length} Moulds known • ${st.melted} Braziers cast`)
        ),
        u(
          'div',
          { style: 'display:grid;grid-template-columns:repeat(auto-fit,minmax(260px,1fr));gap:10px' },
          st.charter.map((seal, idx) => {
            const pressCost = 2;
            const deepCost = seal ? 2 + seal.rank * 2 : 0;
            return u(
              'div.card',
              { style: `border-color:${seal ? MOULDS[seal.mould].col + '66' : '#ffffff18'}` },
              u(
                'h4',
                { style: `color:${seal ? MOULDS[seal.mould].col : '#cfc4e4'}` },
                `${slotNames[idx]}${seal ? ` — Rank ${seal.rank}` : ' (Unpressed)'}`
              ),
              seal
                ? u(
                    'div',
                    null,
                    u('div', { style: 'font-weight:600;margin:4px 0' }, `${MOULDS[seal.mould].name} (${TEMPER_LABELS[seal.temper]})`),
                    u('div.dim', { style: 'font-size:12.5px;margin-bottom:8px' }, MOULDS[seal.mould].desc(seal.rank, seal.temper)),
                    u(
                      'div.row',
                      { style: 'gap:6px;flex-wrap:wrap' },
                      u(
                        'button',
                        {
                          disabled: seal.rank >= 5 || wax < deepCost,
                          onclick: () => {
                            if (seal.rank < 5 && (save.cur.sealwax || 0) >= deepCost) {
                              save.cur.sealwax -= deepCost;
                              seal.rank++;
                              refresh();
                            }
                          },
                        },
                        seal.rank >= 5 ? 'Max Rank' : `Deepen (${deepCost})`
                      ),
                      u(
                        'button',
                        {
                          onclick: () => {
                            const nextM = (st.moulds.indexOf(seal.mould) + 1) % st.moulds.length;
                            seal.mould = st.moulds[nextM];
                            refresh();
                          },
                        },
                        'Switch Mould'
                      ),
                      u(
                        'button',
                        {
                          onclick: () => {
                            const nextT = (TEMPERS.indexOf(seal.temper) + 1) % TEMPERS.length;
                            seal.temper = TEMPERS[nextT];
                            refresh();
                          },
                        },
                        'Remelt Temper'
                      )
                    )
                  )
                : u(
                    'div',
                    null,
                    u('p.dim', { style: 'font-size:12.5px;margin:6px 0 10px' }, 'Blank parchment awaiting warm wax.'),
                    u(
                      'button',
                      {
                        disabled: wax < pressCost,
                        onclick: () => {
                          if ((save.cur.sealwax || 0) >= pressCost) {
                            save.cur.sealwax -= pressCost;
                            st.charter[idx] = {
                              mould: st.moulds[idx % st.moulds.length],
                              temper: TEMPERS[idx % TEMPERS.length],
                              rank: 1,
                            };
                            refresh();
                          }
                        },
                      },
                      `Press Seal (${pressCost} Sealing Wax)`
                    )
                  )
            );
          })
        ),
        st.charter.every(Boolean)
          ? u(
              'div.card',
              { style: `margin-top:10px;border-color:${COL}66` },
              u('b', { style: `color:${COL}` }, 'Grand Impression Sealed'),
              u(
                'div.dim',
                { style: 'margin-top:4px;font-size:13px' },
                'All three Seals are pressed onto your Charter (+14% Damage, +4% all Resistances). Your Temper bonus applies continuously while all three slots are filled.'
              )
            )
          : null
      )
    );
  },

  addZoneHud: (world, cards, { u }) => {
    const active = (world.braziers || []).find((b: any) => b.st >= 0 && b.st < 9);
    if (active) {
      cards.push(
        u(
          'div',
          { style: `margin-top:4px;font:italic 13px var(--serif);color:${COL}` },
          `Wax Brazier burning — ${active.left} Effigies left (${active.heat}% heat)`
        )
      );
    }
  },
};

function spawnWaxEffigies(world: any, br: any, _: any) {
  const count = 6 + Math.min(4, Math.floor(world.lvl / 15));
  const pool = ['casting', 'slagman', 'skel'];
  for (let i = 0; i < count; i++) {
    const ang = (i / count) * Math.PI * 2 + _.range(-0.15, 0.15);
    const rad = _.range(2.4, 5.0);
    const pos = world.map.near(br.x + Math.cos(ang) * rad, br.y + Math.sin(ang) * rad);
    const m = world.mk(pool[i % pool.length], pos.x, pos.y, i === 0 ? 2 : 0, br.pack);
    m.el = 'fire';
    m.awake = true;
    m.spawnT = 0.16 + i * 0.05;
  }
  br.left = count;
}
