import { STAT } from '../core/stats.ts';
import { law } from './laws.ts';
import type { SR } from '../game/build.ts';
/** Scaled on the final skill, so the prediction and combat share one calculation. */
law('u_undertow0', '#% more Damage while Jetty is fitted', 0, {
  sheet: (_h, v, s, save) => {
    const ids: number[] = save.x.undertow?.chosen || [];
    return ids.includes(0) ? 1 + v / 100 : 1;
  },
});
law('u_undertow1', '#% more Damage with all three Manifest slots full', 0, {
  sheet: (_h, v, s, save) => {
    const ids: number[] = save.x.undertow?.chosen || [];
    return ids.length === 3 ? 1 + v / 100 : 1;
  },
});
law('u_undertow2', '#% more Damage with a Manifest from the last four', 0, {
  sheet: (_h, v, s, save) => {
    const ids: number[] = save.x.undertow?.chosen || [];
    return ids.some((id: number) => id >= 8) ? 1 + v / 100 : 1;
  },
});
law('u_undertow3', '#% more Damage with two odd-numbered Manifests', 0, {
  sheet: (_h, v, s, save) => {
    const ids: number[] = save.x.undertow?.chosen || [];
    return ids.filter((id: number) => id % 2 === 0).length >= 2
      ? 1 + v / 100
      : 1;
  },
});
law(
  'u_undertow4',
  '#% more Damage per 10% Critical Chance, up to 40% for spells',
  0,
  {
    sheet: (_h, v, s, save) => {
      return s.tags.has('spell')
        ? 1 + (v * Math.min(4, Math.max(0, Math.floor(s.crit * 10 + 1e-6)))) / 100
        : 1;
    },
  },
);
law(
  'u_undertow5',
  '#% more Damage per second of Cooldown rounded up, up to four for spells',
  0,
  {
    sheet: (_h, v, s, save) => {
      return s.tags.has('spell')
        ? 1 + (v * Math.min(4, Math.max(0, Math.ceil(s.cd)))) / 100
        : 1;
    },
  },
);
law(
  'u_undertow6',
  '#% more Damage per 50% Critical Damage above 150%, up to four times for spells',
  0,
  {
    sheet: (_h, v, s, save) => {
      return s.tags.has('spell')
        ? 1 + (v * Math.min(4, Math.max(0, Math.floor((s.cm - 1.5) * 2 + 1e-6)))) / 100
        : 1;
    },
  },
);
law(
  'u_undertow7',
  '#% more Damage per half duration factor, up to two for spells',
  0,
  {
    sheet: (_h, v, s, save) => {
      return s.tags.has('spell')
        ? 1 + (v * Math.min(4, Math.max(0, Math.floor(s.dur * 2)))) / 100
        : 1;
    },
  },
);
law('u_undertow8', '#% more Damage per Thread, up to four for spells', 0, {
  sheet: (_h, v, s, save) => {
    return s.tags.has('spell')
      ? 1 + (v * Math.min(4, Math.max(0, s.sup.length))) / 100
      : 1;
  },
});
law('u_undertow9', '#% more Damage per skill tag, up to four for spells', 0, {
  sheet: (_h, v, s, save) => {
    return s.tags.has('spell')
      ? 1 + (v * Math.min(4, Math.max(0, s.def.tags.length))) / 100
      : 1;
  },
});
law(
  'u_undertow10',
  '#% more Damage per four Mana spent, up to 16 Mana for spells',
  0,
  {
    sheet: (_h, v, s, save) => {
      return s.tags.has('spell')
        ? 1 + (v * Math.min(4, Math.max(0, Math.floor(s.cost / 4)))) / 100
        : 1;
    },
  },
);
law(
  'u_undertow11',
  '#% more Damage per five skill levels, up to level 20 for spells',
  0,
  {
    sheet: (_h, v, s, save) => {
      return s.tags.has('spell')
        ? 1 + (v * Math.min(4, Math.max(0, Math.floor(s.lvl / 5)))) / 100
        : 1;
    },
  },
);
law(
  'u_undertow12',
  '#% more Damage per quarter second of use time, up to one second for spells',
  0,
  {
    sheet: (_h, v, s, save) => {
      return s.tags.has('spell')
        ? 1 + (v * Math.min(4, Math.max(0, Math.floor(s.time * 4)))) / 100
        : 1;
    },
  },
);
STAT.tw_arc_undertow0 = {
  n: '',
  txt: '#% more Damage if this skill has increased duration',
};
STAT.tw_arc_undertow1 = {
  n: '',
  txt: '#% more Damage if this skill costs at most 7 Mana',
};
STAT.tw_arc_undertow2 = {
  n: '',
  txt: '#% more Damage if this skill has increased area',
};
STAT.tw_arc_undertow3 = {
  n: '',
  txt: '#% more Damage if this skill is a spell',
};
law('a_undertow0', '#% more Damage per four Mana spent, up to 16 Mana', 0, {
  sheet: (_h, v, s) =>
    1 + (Math.min(4, Math.max(0, Math.floor(s.cost / 4))) * v) / 100,
});
law('a_undertow1', '#% more Damage per five skill levels, up to level 20', 0, {
  sheet: (_h, v, s) =>
    1 + (Math.min(4, Math.max(0, Math.floor(s.lvl / 5))) * v) / 100,
});
export function undertowScale(s: SR) {
  let scale = 1;
  if (s.n.tw_arc_undertow0 && s.dur > 1)
    scale *= 1 + s.n.tw_arc_undertow0 / 100;
  if (s.n.tw_arc_undertow1 && s.cost <= 7)
    scale *= 1 + s.n.tw_arc_undertow1 / 100;
  if (s.n.tw_arc_undertow2 && s.aoe > 1)
    scale *= 1 + s.n.tw_arc_undertow2 / 100;
  if (s.n.tw_arc_undertow3 && s.tags.has('spell'))
    scale *= 1 + s.n.tw_arc_undertow3 / 100;
  return scale;
}
