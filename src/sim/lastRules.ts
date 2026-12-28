import { STAT } from '../core/stats.ts';
import { law, cooldowns } from './laws.ts';
import type { SR } from '../game/build.ts';
/** Scaled on the final skill, so the prediction and combat share one calculation. */
law('u_last0', '#% more Damage while Welt is fitted', 0, {
  sheet: (_h, v, s, save) => {
    const ids: number[] = save.x.last?.chosen || [];
    return ids.includes(0) ? 1 + v / 100 : 1;
  },
});
law('u_last1', '#% more Damage with all three Pattern slots full', 0, {
  sheet: (_h, v, s, save) => {
    const ids: number[] = save.x.last?.chosen || [];
    return ids.length === 3 ? 1 + v / 100 : 1;
  },
});
law('u_last2', '#% more Damage with a Pattern from the last four', 0, {
  sheet: (_h, v, s, save) => {
    const ids: number[] = save.x.last?.chosen || [];
    return ids.some((id: number) => id >= 8) ? 1 + v / 100 : 1;
  },
});
law('u_last3', '#% more Damage with two odd-numbered Patterns', 0, {
  sheet: (_h, v, s, save) => {
    const ids: number[] = save.x.last?.chosen || [];
    return ids.filter((id: number) => id % 2 === 0).length >= 2
      ? 1 + v / 100
      : 1;
  },
});
law(
  'u_last4',
  '#% more Damage per quarter second of use time, up to one second for attacks',
  0,
  {
    sheet: (_h, v, s, save) => {
      return s.tags.has('attack')
        ? 1 + (v * Math.min(4, Math.max(0, Math.floor(s.time * 4)))) / 100
        : 1;
    },
  },
);
law(
  'u_last5',
  '#% more Damage per slot up to and including this skill, up to four for attacks',
  0,
  {
    sheet: (_h, v, s, save) => {
      return s.tags.has('attack')
        ? 1 + (v * Math.min(4, Math.max(0, s.slot + 1))) / 100
        : 1;
    },
  },
);
law(
  'u_last6',
  '#% more Damage per 10% Critical Chance, up to 40% for attacks',
  0,
  {
    sheet: (_h, v, s, save) => {
      return s.tags.has('attack')
        ? 1 + (v * Math.min(4, Math.max(0, Math.floor(s.crit * 10 + 1e-6)))) / 100
        : 1;
    },
  },
);
law(
  'u_last7',
  '#% more Damage per skill with a Cooldown in your slots, up to four, for spells',
  0,
  {
    sheet: (_h, v, s, save) => {
      if (!(s.tags.has('spell'))) return 1;
      const n = cooldowns(save);
      return 1 + (v * Math.min(4, n)) / 100;
    },
  },
);
law(
  'u_last8',
  '#% more Damage per 50% Critical Damage above 150%, up to four times for attacks',
  0,
  {
    sheet: (_h, v, s, save) => {
      return s.tags.has('attack')
        ? 1 + (v * Math.min(4, Math.max(0, Math.floor((s.cm - 1.5) * 2 + 1e-6)))) / 100
        : 1;
    },
  },
);
law(
  'u_last9',
  '#% more Damage per half duration factor, up to two for attacks',
  0,
  {
    sheet: (_h, v, s, save) => {
      return s.tags.has('attack')
        ? 1 + (v * Math.min(4, Math.max(0, Math.floor(s.dur * 2)))) / 100
        : 1;
    },
  },
);
law('u_last10', '#% more Damage per Thread, up to four for attacks', 0, {
  sheet: (_h, v, s, save) => {
    return s.tags.has('attack')
      ? 1 + (v * Math.min(4, Math.max(0, s.sup.length))) / 100
      : 1;
  },
});
law('u_last11', '#% more Damage per skill tag, up to four for attacks', 0, {
  sheet: (_h, v, s, save) => {
    return s.tags.has('attack')
      ? 1 + (v * Math.min(4, Math.max(0, s.def.tags.length))) / 100
      : 1;
  },
});
law(
  'u_last12',
  '#% more Damage per four Mana spent, up to 16 Mana for attacks',
  0,
  {
    sheet: (_h, v, s, save) => {
      return s.tags.has('attack')
        ? 1 + (v * Math.min(4, Math.max(0, Math.floor(s.cost / 4)))) / 100
        : 1;
    },
  },
);
STAT.tw_arc_last0 = {
  n: '',
  txt: '#% more Damage if this skill costs at least 8 Mana',
};
STAT.tw_arc_last1 = {
  n: '',
  txt: '#% more Damage if this skill takes less than .7 seconds',
};
STAT.tw_arc_last2 = {
  n: '',
  txt: '#% more Damage if this skill has three or more supports',
};
STAT.tw_arc_last3 = {
  n: '',
  txt: '#% more Damage if this skill has the Cold tag',
};
law('a_last0', '#% more Damage per Thread, up to four', 0, {
  sheet: (_h, v, s) => 1 + (Math.min(4, Math.max(0, s.sup.length)) * v) / 100,
});
law('a_last1', '#% more Damage per skill tag, up to four', 0, {
  sheet: (_h, v, s) =>
    1 + (Math.min(4, Math.max(0, s.def.tags.length)) * v) / 100,
});
export function lastScale(s: SR) {
  let scale = 1;
  if (s.n.tw_arc_last0 && s.cost >= 8) scale *= 1 + s.n.tw_arc_last0 / 100;
  if (s.n.tw_arc_last1 && s.time < 0.7) scale *= 1 + s.n.tw_arc_last1 / 100;
  if (s.n.tw_arc_last2 && s.sup.length >= 3)
    scale *= 1 + s.n.tw_arc_last2 / 100;
  if (s.n.tw_arc_last3 && s.tags.has('cold'))
    scale *= 1 + s.n.tw_arc_last3 / 100;
  return scale;
}
