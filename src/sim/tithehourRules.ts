import { STAT } from '../core/stats.ts';
import { law, cooldowns } from './laws.ts';
import type { SR } from '../game/build.ts';
/** Scaled on the final skill, so the prediction and combat share one calculation. */
law('u_tithehour0', '#% more Damage while Matins is fitted', 0, {
  sheet: (_h, v, s, save) => {
    const ids: number[] = save.x.tithehour?.chosen || [];
    return ids.includes(0) ? 1 + v / 100 : 1;
  },
});
law('u_tithehour1', '#% more Damage with all three Hour slots full', 0, {
  sheet: (_h, v, s, save) => {
    const ids: number[] = save.x.tithehour?.chosen || [];
    return ids.length === 3 ? 1 + v / 100 : 1;
  },
});
law('u_tithehour2', '#% more Damage with a Hour from the last four', 0, {
  sheet: (_h, v, s, save) => {
    const ids: number[] = save.x.tithehour?.chosen || [];
    return ids.some((id: number) => id >= 8) ? 1 + v / 100 : 1;
  },
});
law('u_tithehour3', '#% more Damage with two odd-numbered Hours', 0, {
  sheet: (_h, v, s, save) => {
    const ids: number[] = save.x.tithehour?.chosen || [];
    return ids.filter((id: number) => id % 2 === 0).length >= 2
      ? 1 + v / 100
      : 1;
  },
});
law(
  'u_tithehour4',
  '#% more Damage per four Mana spent, up to 16 Mana for attacks or minions',
  0,
  {
    sheet: (_h, v, s, save) => {
      return s.tags.has('attack') || s.tags.has('minion')
        ? 1 + (v * Math.min(4, Math.max(0, Math.floor(s.cost / 4)))) / 100
        : 1;
    },
  },
);
law(
  'u_tithehour5',
  '#% more Damage per five skill levels, up to level 20 for attacks or minions',
  0,
  {
    sheet: (_h, v, s, save) => {
      return s.tags.has('attack') || s.tags.has('minion')
        ? 1 + (v * Math.min(4, Math.max(0, Math.floor(s.lvl / 5)))) / 100
        : 1;
    },
  },
);
law(
  'u_tithehour6',
  '#% more Damage per quarter second of use time, up to one second for attacks or minions',
  0,
  {
    sheet: (_h, v, s, save) => {
      return s.tags.has('attack') || s.tags.has('minion')
        ? 1 + (v * Math.min(4, Math.max(0, Math.floor(s.time * 4)))) / 100
        : 1;
    },
  },
);
law(
  'u_tithehour7',
  '#% more Damage per slot up to and including this skill, up to four for attacks or minions',
  0,
  {
    sheet: (_h, v, s, save) => {
      return s.tags.has('attack') || s.tags.has('minion')
        ? 1 + (v * Math.min(4, Math.max(0, s.slot + 1))) / 100
        : 1;
    },
  },
);
law(
  'u_tithehour8',
  '#% more Damage per 10% Critical Chance, up to 40% for attacks or minions',
  0,
  {
    sheet: (_h, v, s, save) => {
      return s.tags.has('attack') || s.tags.has('minion')
        ? 1 + (v * Math.min(4, Math.max(0, Math.floor(s.crit * 10 + 1e-6)))) / 100
        : 1;
    },
  },
);
law(
  'u_tithehour9',
  '#% more Damage per skill with a Cooldown in your slots, up to four, for attacks or minions',
  0,
  {
    sheet: (_h, v, s, save) => {
      if (!(s.tags.has('attack') || s.tags.has('minion'))) return 1;
      const n = cooldowns(save);
      return 1 + (v * Math.min(4, n)) / 100;
    },
  },
);
law(
  'u_tithehour10',
  '#% more Damage per 50% Critical Damage above 150%, up to four times for attacks or minions',
  0,
  {
    sheet: (_h, v, s, save) => {
      return s.tags.has('attack') || s.tags.has('minion')
        ? 1 + (v * Math.min(4, Math.max(0, Math.floor((s.cm - 1.5) * 2 + 1e-6)))) / 100
        : 1;
    },
  },
);
law(
  'u_tithehour11',
  '#% more Damage per half duration factor, up to two for attacks or minions',
  0,
  {
    sheet: (_h, v, s, save) => {
      return s.tags.has('attack') || s.tags.has('minion')
        ? 1 + (v * Math.min(4, Math.max(0, Math.floor(s.dur * 2)))) / 100
        : 1;
    },
  },
);
law(
  'u_tithehour12',
  '#% more Damage per Thread, up to four for attacks or minions',
  0,
  {
    sheet: (_h, v, s, save) => {
      return s.tags.has('attack') || s.tags.has('minion')
        ? 1 + (v * Math.min(4, Math.max(0, s.sup.length))) / 100
        : 1;
    },
  },
);
STAT.tw_arc_tithehour0 = {
  n: '',
  txt: '#% more Damage if this skill takes half a second or less',
};
STAT.tw_arc_tithehour1 = {
  n: '',
  txt: '#% more Damage if this skill occupies the second slot',
};
STAT.tw_arc_tithehour2 = {
  n: '',
  txt: '#% more Damage if this skill occupies the first slot',
};
STAT.tw_arc_tithehour3 = {
  n: '',
  txt: '#% more Damage if this skill is level 15 or higher',
};
law('a_tithehour0', '#% more Damage per 50% Critical Damage above 150%, up to four times', 0, {
  sheet: (_h, v, s) =>
    1 + (Math.min(4, Math.max(0, Math.floor((s.cm - 1.5) * 2 + 1e-6))) * v) / 100,
});
law('a_tithehour1', '#% more Damage per half duration factor, up to two', 0, {
  sheet: (_h, v, s) =>
    1 + (Math.min(4, Math.max(0, Math.floor(s.dur * 2))) * v) / 100,
});
export function tithehourScale(s: SR) {
  let scale = 1;
  if (s.n.tw_arc_tithehour0 && s.time <= 0.5)
    scale *= 1 + s.n.tw_arc_tithehour0 / 100;
  if (s.n.tw_arc_tithehour1 && s.slot === 1)
    scale *= 1 + s.n.tw_arc_tithehour1 / 100;
  if (s.n.tw_arc_tithehour2 && s.slot === 0)
    scale *= 1 + s.n.tw_arc_tithehour2 / 100;
  if (s.n.tw_arc_tithehour3 && s.lvl >= 15)
    scale *= 1 + s.n.tw_arc_tithehour3 / 100;
  return scale;
}
