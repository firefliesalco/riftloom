import { STAT } from '../core/stats.ts';
import { law } from './laws.ts';
import type { SR } from '../game/build.ts';
/** Scaled on the final skill, so the prediction and combat share one calculation. */
law('u_marrow0', '#% more Damage while Beak is fitted', 0, {
  sheet: (_h, v, s, save) => {
    const ids: number[] = save.x.marrow?.chosen || [];
    return ids.includes(0) ? 1 + v / 100 : 1;
  },
});
law('u_marrow1', '#% more Damage with all three Bone slots full', 0, {
  sheet: (_h, v, s, save) => {
    const ids: number[] = save.x.marrow?.chosen || [];
    return ids.length === 3 ? 1 + v / 100 : 1;
  },
});
law('u_marrow2', '#% more Damage with a Bone from the last four', 0, {
  sheet: (_h, v, s, save) => {
    const ids: number[] = save.x.marrow?.chosen || [];
    return ids.some((id: number) => id >= 8) ? 1 + v / 100 : 1;
  },
});
law('u_marrow3', '#% more Damage with two odd-numbered Bones', 0, {
  sheet: (_h, v, s, save) => {
    const ids: number[] = save.x.marrow?.chosen || [];
    return ids.filter((id: number) => id % 2 === 0).length >= 2
      ? 1 + v / 100
      : 1;
  },
});
law(
  'u_marrow4',
  '#% more Damage per 50% Critical Damage above 150%, up to four times for all skills',
  0,
  {
    sheet: (_h, v, s, save) => {
      return true
        ? 1 + (v * Math.min(4, Math.max(0, Math.floor((s.cm - 1.5) * 2 + 1e-6)))) / 100
        : 1;
    },
  },
);
law(
  'u_marrow5',
  '#% more Damage per half duration factor, up to two for all skills',
  0,
  {
    sheet: (_h, v, s, save) => {
      return true
        ? 1 + (v * Math.min(4, Math.max(0, Math.floor(s.dur * 2)))) / 100
        : 1;
    },
  },
);
law('u_marrow6', '#% more Damage per Thread, up to four for all skills', 0, {
  sheet: (_h, v, s, save) => {
    return true ? 1 + (v * Math.min(4, Math.max(0, s.sup.length))) / 100 : 1;
  },
});
law('u_marrow7', '#% more Damage per skill tag, up to four for all skills', 0, {
  sheet: (_h, v, s, save) => {
    return true
      ? 1 + (v * Math.min(4, Math.max(0, s.def.tags.length))) / 100
      : 1;
  },
});
law(
  'u_marrow8',
  '#% more Damage per four Mana spent, up to 16 Mana for all skills',
  0,
  {
    sheet: (_h, v, s, save) => {
      return true
        ? 1 + (v * Math.min(4, Math.max(0, Math.floor(s.cost / 4)))) / 100
        : 1;
    },
  },
);
law(
  'u_marrow9',
  '#% more Damage per five skill levels, up to level 20 for all skills',
  0,
  {
    sheet: (_h, v, s, save) => {
      return true
        ? 1 + (v * Math.min(4, Math.max(0, Math.floor(s.lvl / 5)))) / 100
        : 1;
    },
  },
);
law(
  'u_marrow10',
  '#% more Damage per quarter second of use time, up to one second for all skills',
  0,
  {
    sheet: (_h, v, s, save) => {
      return true
        ? 1 + (v * Math.min(4, Math.max(0, Math.floor(s.time * 4)))) / 100
        : 1;
    },
  },
);
law(
  'u_marrow11',
  '#% more Damage per slot up to and including this skill, up to four for all skills',
  0,
  {
    sheet: (_h, v, s, save) => {
      return true ? 1 + (v * Math.min(4, Math.max(0, s.slot + 1))) / 100 : 1;
    },
  },
);
law(
  'u_marrow12',
  '#% more Damage per 10% Critical Chance, up to 40% for all skills',
  0,
  {
    sheet: (_h, v, s, save) => {
      return true
        ? 1 + (v * Math.min(4, Math.max(0, Math.floor(s.crit * 10 + 1e-6)))) / 100
        : 1;
    },
  },
);
STAT.tw_arc_marrow0 = {
  n: '',
  txt: '#% more Damage if this skill has at most two Threads',
};
STAT.tw_arc_marrow1 = { n: '', txt: '#% more Damage if this skill can chain' };
STAT.tw_arc_marrow2 = {
  n: '',
  txt: '#% more Damage if this skill has at least 15% critical chance',
};
STAT.tw_arc_marrow3 = {
  n: '',
  txt: '#% more Damage if this skill takes .8 seconds or longer',
};
law(
  'a_marrow0',
  '#% more Damage per quarter second of use time, up to one second',
  0,
  {
    sheet: (_h, v, s) =>
      1 + (Math.min(4, Math.max(0, Math.floor(s.time * 4))) * v) / 100,
  },
);
law(
  'a_marrow1',
  '#% more Damage per slot up to and including this skill, up to four',
  0,
  { sheet: (_h, v, s) => 1 + (Math.min(4, Math.max(0, s.slot + 1)) * v) / 100 },
);
export function marrowScale(s: SR) {
  let scale = 1;
  if (s.n.tw_arc_marrow0 && s.sup.length <= 2)
    scale *= 1 + s.n.tw_arc_marrow0 / 100;
  if (s.n.tw_arc_marrow1 && s.tags.has('chaining'))
    scale *= 1 + s.n.tw_arc_marrow1 / 100;
  if (s.n.tw_arc_marrow2 && s.crit >= 0.15) scale *= 1 + s.n.tw_arc_marrow2 / 100;
  if (s.n.tw_arc_marrow3 && s.time >= 0.8)
    scale *= 1 + s.n.tw_arc_marrow3 / 100;
  return scale;
}
