import type { LeagueModule, WorldStepCtx } from './types';

const stories = [
  {
    id: 'rootwake',
    name: 'The Rootwake',
    site: 'Thorn Nursery',
    col: '#9ee884',
    path: 'M32 57V32Q9 34 8 10Q28 11 32 28Q36 9 56 7Q56 32 36 33V45L50 55H42L33 50L22 58H13L29 44Z',
    line: 'Cut down the brood before it takes root. Every five seconds the surviving sprouts call in thornlings.',
    coin: 'Heartwood',
    omen: 'Petrified Seed',
    boss: 'The Orchard Widow',
    title: 'Who Planted the Fallen',
    theme: 'mire',
    el: 'phys',
    shape: 'brute',
    mob: 'gnaw',
    attacks: ['slam', 'summon', 'noose', 'charge'],
    item: 'Widow’s Trellis',
    mods: 'inc life 8~12; flat life 55~85; inc armour 45~65',
    lore: 'Each ring marks a winter she survived.',
    perks: [
      ['Sap', 'inc life', 2, 'Life'],
      ['Thorns', 'inc damage', 5, 'Damage'],
    ],
  },
  {
    id: 'rimeglass',
    name: 'Rimeglass',
    site: 'Twin Sepulchre',
    col: '#96e4ff',
    path: 'M16 6L28 24L16 58L4 24ZM48 6L60 24L48 58L36 24Z',
    line: 'Break the two icebound twins within six seconds of each other or the fallen twin returns.',
    coin: 'Blue Shard',
    omen: 'Split Halo',
    boss: 'The Last Twin',
    title: 'Alone Beneath the Ice',
    theme: 'frost',
    el: 'cold',
    shape: 'robed',
    mob: 'icewolf',
    attacks: ['spiral', 'choir', 'rain', 'nova'],
    item: 'One Half of Winter',
    mods: 'inc ward 45~65; flat freeze 12~18; inc damage 30~50 cold',
    lore: 'Only one reflection came back.',
    perks: [
      ['Rime', 'inc ward', 6, 'Ward'],
      ['Fracture', 'flat critmulti', 3, 'Critical Strike Multiplier'],
    ],
  },
  {
    id: 'redrelay',
    name: 'The Red Relay',
    site: 'Cinder Post',
    col: '#ff9761',
    path: 'M36 3L10 36H27L21 61L55 23H36L46 3Z',
    line: 'Hunt three couriers in succession. Each kill buys six seconds to catch the next one.',
    coin: 'Firebrand',
    omen: 'Scorched Dispatch',
    boss: 'The Last Rider',
    title: 'Faster Than the Fire',
    theme: 'ember',
    el: 'fire',
    shape: 'human',
    mob: 'magmahound',
    attacks: ['charge', 'magma', 'volley', 'sweep'],
    item: 'Express Delivery',
    mods: 'inc movespeed 10~15; inc speed 8~12; flat ignite 15~25',
    lore: 'The letter arrived before the smoke.',
    perks: [
      ['Stride', 'inc movespeed', 2, 'Movement Speed'],
      ['Haste', 'inc speed', 2, 'Skill Speed'],
    ],
  },
  {
    id: 'nighttithe',
    name: 'The Night Tithe',
    site: 'Black Counting House',
    col: '#cc9bff',
    path: 'M29 5H35V16H54V21H35V48H46V55H18V48H29V21H10V16H29ZM12 22L22 40H2ZM52 22L62 40H42Z',
    line: 'Slay the Collector before it spends your tribute. Every four seconds it buys two guards with one coin.',
    coin: 'Black Obol',
    omen: 'Cancelled Debt',
    boss: 'The Auditor',
    title: 'Creditor of the Dead',
    theme: 'crypt',
    el: 'void',
    shape: 'robed',
    mob: 'hexer',
    attacks: ['summon', 'ringwave', 'nova', 'cross'],
    item: 'Final Notice',
    mods: 'inc rarity 25~40; flat cull 5~8; inc damage 25~40 void',
    lore: 'Even death has a due date.',
    perks: [
      ['Interest', 'inc rarity', 4, 'Item Rarity'],
      ['Insurance', 'flat res_all', 1, 'All Resistances'],
    ],
  },
  {
    id: 'starwatch',
    name: 'The Starwatch',
    site: 'Fallen Beacon',
    col: '#ffe28a',
    path: 'M32 3L39 23L59 32L39 40L32 61L25 40L5 32L25 23ZM10 6L13 13L20 16L13 19L10 26L7 19L0 16L7 13Z',
    line: 'Relight a fallen beacon in every zone. Kill eight dusk bats before its light fades. Each kill restores one second.',
    coin: 'Stardust',
    omen: 'Hollow Star',
    boss: 'The Nightkeeper',
    title: 'Who Extinguished the North',
    theme: 'storm',
    el: 'light',
    shape: 'golem',
    mob: 'bat',
    attacks: ['rain', 'ringwave', 'slam', 'spiral', 'nova'],
    item: 'Northbound',
    mods: 'inc aoe 15~25; flat shock 18~28; inc crit 30~45',
    lore: 'When the sky went dark, the needle pointed home.',
    perks: [
      ['Orbit', 'inc aoe', 3, 'Area of Effect'],
      ['Flare', 'inc crit', 6, 'Critical Strike Chance'],
    ],
  },
] as const;

type Story = (typeof stories)[number];
type Trial = {
  id: string;
  x: number;
  y: number;
  st: number;
  time: number;
  pack: number;
  units: any[];
  count: number;
  clock: number;
  bonus: number;
  pay: number;
  odds: number;
};
function spawn(w: any, t: Trial, mob: string, rar = 0) {
  const angle = t.units.length * 2.4;
  const m = w.mk(
    mob,
    t.x + Math.cos(angle) * 3,
    t.y + Math.sin(angle) * 3,
    rar,
    t.pack,
  );
  m.awake = true;
  t.units.push(m);
  return m;
}
function advance(w: any, t: Trial, d: Story, dt: number) {
  const alive = t.units.filter((m) => !m.dead);
  t.clock -= dt;
  switch (d.id) {
    case 'rootwake':
      if (!alive.length) return true;
      if (t.clock <= 0) {
        t.clock = 5;
        for (let i = 0; i < Math.min(3, alive.length); i++)
          spawn(w, t, 'thornling');
      }
      return false;
    case 'rimeglass':
      if (!alive.length) return true;
      if (alive.length === 2) t.clock = 6;
      else if (t.clock <= 0) {
        spawn(w, t, d.mob, 1);
        t.clock = 6;
        w.say('The ice reforms around a new twin.', d.col);
      }
      return false;
    case 'redrelay':
      if (alive.length) return false;
      if (++t.count === 3) return true;
      t.time += 6;
      spawn(w, t, d.mob, t.count === 2 ? 2 : 1);
      return false;
    case 'nighttithe':
      if (t.units[0].dead) return true;
      if (t.clock <= 0 && t.bonus > 0) {
        t.clock = 4;
        t.bonus--;
        spawn(w, t, 'skel');
        spawn(w, t, 'skel');
      }
      return false;
    case 'starwatch': {
      const kills = t.units.length - alive.length;
      t.time += kills - t.count;
      t.count = kills;
      if (kills >= 8) return true;
      if (t.clock <= 0 && t.units.length < 8) {
        spawn(w, t, d.mob);
        t.clock = 1.3;
      }
      return false;
    }
  }
}
function progress(t: Trial) {
  const n = t.units.filter((m) => !m.dead).length;
  switch (t.id) {
    case 'rimeglass':
      return n === 1
        ? 'Revival in ' + Math.ceil(t.clock) + 's'
        : 'Twins standing';
    case 'redrelay':
      return 'Courier ' + (t.count + 1) + '/3';
    case 'nighttithe':
      return '+' + t.bonus + ' obols at stake';
    case 'starwatch':
      return t.count + '/8 lights';
    default:
      return n + ' roots left';
  }
}
function step(
  w: any,
  dt: number,
  { dist, _ }: WorldStepCtx,
  d: Story,
  t: Trial,
) {
  if (t.st === 9) return;
  if (t.st < 0) {
    if (w.h.dead || dist(t.x, t.y, w.h.x, w.h.y) > 7) return;
    t.st = 0;
    const count = {
      rootwake: 5,
      rimeglass: 2,
      redrelay: 1,
      nighttithe: 1,
      starwatch: 3,
    }[d.id];
    for (let i = 0; i < count; i++)
      spawn(w, t, d.mob, d.id === 'nighttithe' ? 2 : count <= 2 ? 1 : 0);
    w.say(d.site + ' • ' + d.line, d.col);
    w.emit({ t: 'waxburst', x: t.x, y: t.y, r: 4, col: d.col });
    return;
  }
  t.time -= dt;
  const failed = t.time <= 0 || (w.h.dead && !w.net);
  if (!failed && !advance(w, t, d, dt)) return;
  t.st = 9;
  if (failed) {
    w.say(d.site + ' lost.', d.col);
    return;
  }
  const s = w.s,
    cur = s.cur;
  const amount = Math.round(
    (3 + Math.floor(w.lvl / 15) + t.bonus) * (1 + t.pay),
  );
  cur[d.id] = (cur[d.id] || 0) + amount;
  const omen = 'omen_' + d.id + 'lord';
  const drop = s.mode === 'rift' && _.chance(t.odds);
  if (drop) cur[omen] = (cur[omen] || 0) + 1;
  w.say('+' + amount + ' ' + d.coin + (drop ? ' • ' + d.omen : ''), d.col);
  w.emit({ t: 'waxburst', x: t.x, y: t.y, r: 7, col: d.col });
  w.dirty = true;
}
function makeLeague(d: Story, index: number): LeagueModule {
  const { id, name, col, coin, omen, line, site } = d;
  const bossId = id + 'lord',
    ver = '0.' + (26 + index) + '.0';
  const state = (s: any): { rank: number; choice: number } =>
    s.x?.[id] || { rank: 0, choice: 0 };
  const guide =
    line +
    ' Spend ' +
    coin +
    ' at Forge > ' +
    site +
    ' to improve one of two blessings. Switch freely at the same rank. Four ' +
    omen +
    ' Omens from Rifts open the Convergence to ' +
    d.boss +
    '.';
  return {
    meta: { id, name, col, icon: id, line, ver },
    bossId,
    forgeTabId: id,
    forgeTabName: site,
    guideChapter: [1, id, name, guide],
    getIcons: ({ te }) => ({ [id]: te(d.path) }),
    registerCurrencies: ({ Ca }) => {
      Ca(
        id,
        coin,
        0,
        1,
        col,
        id,
        'Upgrade a blessing at Forge > ' + site + '.',
      );
      Ca(
        'omen_' + bossId,
        omen,
        0,
        34,
        col,
        id,
        'Collect four from ' +
          site +
          ' encounters in Rifts to challenge ' +
          d.boss +
          '.',
      );
    },
    registerModifiers() {},
    registerSkills() {},
    registerUniques: ({ Z }) =>
      Z(id + 'relic', d.item, 'amulet_str', 55, 45, d.mods, d.lore, bossId),
    registerBosses: ({ Ft, Vn, Ke }) => {
      Ft[bossId] = {
        id: bossId,
        name: d.boss,
        omen,
        col,
        icon: id,
        theme: d.theme,
        desc: d.title + '. Find ' + omen + ' at the ' + site + ' in Rifts.',
      };
      Vn(
        bossId,
        d.boss,
        d.title,
        d.shape,
        d.el,
        '#42394d',
        '#221d32',
        col,
        2.7,
        235 + index * 10,
        2.7,
        3.2,
        [...d.attacks],
        d.mob,
        d.shape === 'robed' ? 'staff' : 'mace',
      );
      Ke[bossId].omen = true;
    },
    registerLoomNodes: ({ zl, S3 }) => {
      const angle = ([-50, -10, 70, 110, 190][index] * Math.PI) / 180;
      const nodes = [
        [
          'Trail of ' + coin,
          id,
          50,
          '50% more chance to find a ' + site + ' in Rifts',
        ],
        ['Rich ' + site, id + 'pay', 40, '40% more ' + coin + ' from Rifts'],
        ['Sign of the ' + omen, id + 'omen', 60, '60% more chance for ' + omen],
      ] as const;
      nodes.forEach(([label, key, value, desc], i) => {
        const radius = 910 + i * 86;
        const node = {
          id: id + '_' + i,
          name: label,
          icon: id,
          fx: { [key]: value },
          desc,
          x: radius * Math.cos(angle),
          y: radius * Math.sin(angle),
          req: i ? [id + '_' + (i - 1)] : [],
          big: i === 2,
        };
        zl.push(node);
        S3.set(node.id, node);
      });
    },
    repairSave(s) {
      const p = s.x?.[id];
      if (p === undefined) return 0;
      if (
        Number.isInteger(p?.rank) &&
        p.rank >= 0 &&
        p.rank <= 5 &&
        (p.choice === 0 || p.choice === 1)
      )
        return 0;
      delete s.x[id];
      return 1;
    },
    getHeroStaticMods(s) {
      const p = state(s),
        perk = d.perks[p.choice];
      return p.rank && perk ? perk[1] + ' ' + perk[2] * p.rank : '';
    },
    getWorldDynamicMods: () => '',
    onZoneSpawn(w, { isRift, ln, loom, pickPack, roll, _ }) {
      if (isRift && w.s.rift?.pin) return;
      if (!ln(id, w.s) && (!isRift || !roll(0.12 * (1 + loom(id))))) return;
      const pos = pickPack() || _.pick(w.map.packs);
      if (!pos) return;
      w.trials.push({
        id,
        x: pos.x,
        y: pos.y,
        st: -1,
        pack: 9600 + index,
        units: [],
        time: id === 'starwatch' ? 14 : id === 'redrelay' ? 12 : 24,
        clock: id === 'starwatch' ? 1 : id === 'nighttithe' ? 4 : 5,
        count: 0,
        bonus: id === 'nighttithe' ? 5 : 0,
        pay: loom(id + 'pay'),
        odds: 0.3 * (1 + loom(id + 'omen')),
      });
    },
    onWorldStep(w, dt, ctx) {
      if (!w.guest)
        for (const t of w.trials || []) if (t.id === id) step(w, dt, ctx, d, t);
    },
    onRender3D(r, dt, { glowQ, D }) {
      for (const t of r.w.trials || [])
        if (t.id === id && t.st !== 9) {
          glowQ('rune', t.x, 0.09, t.y, 5, D(col), 0.8);
          const n = t.st < 0 ? 3 : Math.min(8, Math.ceil(t.time / 3));
          for (let k = 0; k < n; k++) {
            const a = (k * 2 * Math.PI) / n + r.time * 0.7;
            glowQ(
              'ring',
              t.x + 2 * Math.cos(a),
              0.16,
              t.y + 2 * Math.sin(a),
              0.85,
              D(col),
              0.95,
            );
          }
        }
    },
    onVfxEvent: () => false,
    onAudioEvent: () => false,
    addZoneHud(w, cards, { u }) {
      const t = w.trials?.find((v: Trial) => v.id === id && v.st === 0);
      if (t)
        cards.push(
          u(
            'div',
            { style: 'color:' + col },
            site + ' • ' + progress(t) + ' • ' + Math.ceil(t.time) + 's',
          ),
        );
    },
    shouldShowForgeTab: (s) => s.x?.lg === id || !!s.cur[id] || !!state(s).rank,
    getForgeSig: (s) => JSON.stringify([state(s), s.cur[id]]),
    renderForgeTab(el, { T, u, X, De }) {
      const s = T.s,
        p = state(s),
        balance = s.cur[id] || 0,
        cost = 3 + p.rank * 3;
      function update(choice: number, upgrade: boolean) {
        if (T.s !== s || state(s).rank !== p.rank) return;
        if (upgrade) {
          if (p.rank >= 5 || !(s.cur[id] >= cost)) return;
          s.cur[id] -= cost;
        }
        s.x[id] = { rank: p.rank + Number(upgrade), choice };
        T.w.dirty = true;
        T.sfx('craft');
        T.draw();
      }
      X(
        el,
        u(
          'div.card',
          { style: 'margin-top:12px;border-color:' + col + '88' },
          u('span', {
            style: 'display:inline-block;width:42px',
            html: De(id, col, 'ci'),
          }),
          u(
            'h3',
            { style: 'color:' + col },
            name + ' • ' + balance + ' ' + coin,
          ),
          u('p', null, guide),
          u('b', null, 'Blessing rank ' + p.rank + ' / 5'),
          u(
            'div.row',
            { style: 'margin:12px 0;gap:8px' },
            d.perks.map(([label, , amount, stat], i) =>
              u(
                'button',
                {
                  cls: p.choice === i ? 'on' : '',
                  onclick: () => update(i, false),
                },
                label +
                  ' • +' +
                  amount * Math.max(1, p.rank) +
                  '% ' +
                  stat +
                  (p.rank ? '' : ' at rank 1'),
              ),
            ),
          ),
          u(
            'button.pri',
            {
              disabled: balance < cost || p.rank >= 5,
              onclick: () => update(p.choice, true),
            },
            p.rank === 5
              ? 'Maximum rank'
              : 'Upgrade ' + d.perks[p.choice][0] + ' • ' + cost + ' ' + coin,
          ),
        ),
      );
    },
  };
}
export const expeditions = stories.map(makeLeague);
export const notes = expeditions.map(({ meta }, i) => {
  const d = stories[i];
  return {
    ...meta,
    title: 'Riftloom ' + meta.ver + ' — ' + meta.name,
    summary: meta.line,
    sections: [
      {
        heading: d.site,
        items: [
          'Earn ' +
            d.coin +
            ' to rank up ' +
            d.perks[0][0] +
            ' or ' +
            d.perks[1][0] +
            ' in the Forge.',
          'Three Loom nodes increase encounter frequency, currency and Omen drops.',
        ],
      },
      {
        heading: d.boss,
        items: [
          'Bring four ' + d.omen + ' Omens to World > Convergences.',
          'Exclusive amulet • ' + d.item + ' — ' + d.lore,
        ],
      },
    ],
  };
});
