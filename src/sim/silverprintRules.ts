import { STAT } from '../core/stats.ts';
import { law } from './laws.ts';
import type { SR } from '../game/build.ts';
/** Scaled on the final skill, so the prediction and combat share one calculation. */
law('u_silverprint0', '#% more Damage while Amber is fitted', 0, {
  sheet: (_h, v, s, save) => {
    const ids: number[] = save.x.silverprint?.chosen || [];
    return ids.includes(0) ? 1 + v / 100 : 1;
  },
});
law('u_silverprint1', '#% more Damage with all three Plate slots full', 0, {
  sheet: (_h, v, s, save) => {
    const ids: number[] = save.x.silverprint?.chosen || [];
    return ids.length === 3 ? 1 + v / 100 : 1;
  },
});
law('u_silverprint2', '#% more Damage with a Plate from the last four', 0, {
  sheet: (_h, v, s, save) => {
    const ids: number[] = save.x.silverprint?.chosen || [];
    return ids.some((id: number) => id >= 8) ? 1 + v / 100 : 1;
  },
});
law('u_silverprint3', '#% more Damage with two odd-numbered Plates', 0, {
  sheet: (_h, v, s, save) => {
    const ids: number[] = save.x.silverprint?.chosen || [];
    return ids.filter((id: number) => id % 2 === 0).length >= 2
      ? 1 + v / 100
      : 1;
  },
});
law(
  'u_silverprint4',
  '#% more Damage per Thread, up to four for area skills',
  0,
  {
    sheet: (_h, v, s, save) => {
      return s.tags.has('area')
        ? 1 + (v * Math.min(4, Math.max(0, s.sup.length))) / 100
        : 1;
    },
  },
);
law(
  'u_silverprint5',
  '#% more Damage per skill tag, up to four for area skills',
  0,
  {
    sheet: (_h, v, s, save) => {
      return s.tags.has('area')
        ? 1 + (v * Math.min(4, Math.max(0, s.def.tags.length))) / 100
        : 1;
    },
  },
);
law(
  'u_silverprint6',
  '#% more Damage per four Mana spent, up to 16 Mana for area skills',
  0,
  {
    sheet: (_h, v, s, save) => {
      return s.tags.has('area')
        ? 1 + (v * Math.min(4, Math.max(0, Math.floor(s.cost / 4)))) / 100
        : 1;
    },
  },
);
law(
  'u_silverprint7',
  '#% more Damage per five skill levels, up to level 20 for area skills',
  0,
  {
    sheet: (_h, v, s, save) => {
      return s.tags.has('area')
        ? 1 + (v * Math.min(4, Math.max(0, Math.floor(s.lvl / 5)))) / 100
        : 1;
    },
  },
);
law(
  'u_silverprint8',
  '#% more Damage per quarter second of use time, up to one second for area skills',
  0,
  {
    sheet: (_h, v, s, save) => {
      return s.tags.has('area')
        ? 1 + (v * Math.min(4, Math.max(0, Math.floor(s.time * 4)))) / 100
        : 1;
    },
  },
);
law(
  'u_silverprint9',
  '#% more Damage per slot up to and including this skill, up to four for area skills',
  0,
  {
    sheet: (_h, v, s, save) => {
      return s.tags.has('area')
        ? 1 + (v * Math.min(4, Math.max(0, s.slot + 1))) / 100
        : 1;
    },
  },
);
law(
  'u_silverprint10',
  '#% more Damage per 10% Critical Chance, up to 40% for area skills',
  0,
  {
    sheet: (_h, v, s, save) => {
      return s.tags.has('area')
        ? 1 + (v * Math.min(4, Math.max(0, Math.floor(s.crit * 10 + 1e-6)))) / 100
        : 1;
    },
  },
);
law(
  'u_silverprint11',
  '#% more Damage per second of Cooldown rounded up, up to four for area skills',
  0,
  {
    sheet: (_h, v, s, save) => {
      return s.tags.has('area')
        ? 1 + (v * Math.min(4, Math.max(0, Math.ceil(s.cd)))) / 100
        : 1;
    },
  },
);
law(
  'u_silverprint12',
  '#% more Damage per 50% Critical Damage above 150%, up to four times for area skills',
  0,
  {
    sheet: (_h, v, s, save) => {
      return s.tags.has('area')
        ? 1 + (v * Math.min(4, Math.max(0, Math.floor((s.cm - 1.5) * 2 + 1e-6)))) / 100
        : 1;
    },
  },
);
STAT.tw_arc_silverprint0 = {
  n: '',
  txt: '#% more Damage if this skill costs more than 12 Mana',
};
STAT.tw_arc_silverprint1 = {
  n: '',
  txt: '#% more Damage if this skill has no cooldown',
};
STAT.tw_arc_silverprint2 = {
  n: '',
  txt: '#% more Damage if this skill hits an area',
};
STAT.tw_arc_silverprint3 = {
  n: '',
  txt: '#% more Damage if this skill has an odd support count',
};
law('a_silverprint0', '#% more Damage per 10% Critical Chance, up to 40%', 0, {
  sheet: (_h, v, s) =>
    1 + (Math.min(4, Math.max(0, Math.floor(s.crit * 10 + 1e-6))) * v) / 100,
});
law(
  'a_silverprint1',
  '#% more Damage per second of Cooldown rounded up, up to four',
  0,
  {
    sheet: (_h, v, s) =>
      1 + (Math.min(4, Math.max(0, Math.ceil(s.cd))) * v) / 100,
  },
);
export function silverprintScale(s: SR) {
  let scale = 1;
  if (s.n.tw_arc_silverprint0 && s.cost > 12)
    scale *= 1 + s.n.tw_arc_silverprint0 / 100;
  if (s.n.tw_arc_silverprint1 && s.cd === 0)
    scale *= 1 + s.n.tw_arc_silverprint1 / 100;
  if (s.n.tw_arc_silverprint2 && s.tags.has('area'))
    scale *= 1 + s.n.tw_arc_silverprint2 / 100;
  if (s.n.tw_arc_silverprint3 && s.sup.length % 2 === 1)
    scale *= 1 + s.n.tw_arc_silverprint3 / 100;
  return scale;
}
