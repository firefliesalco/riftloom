import type { Save } from './state.ts';
import {
  marrowPairs,
  marrowPieces as pieces,
  type MarrowState,
} from '../data/marrow.ts';
const num = (n: unknown, max: number) =>
  Number.isSafeInteger(n) ? Math.max(0, Math.min(max, Number(n))) : 0;
const valid = (i: number) => Number.isInteger(i) && i >= 0 && i < pieces.length;
const fits = (ids: number[]) =>
  ids.length <= 3 &&
  new Set(ids).size === ids.length &&
  new Set(ids.map((i) => i >> 2)).size === ids.length;
export function mendMarrow(s: Save) {
  const prev = s.x.marrow;
  if (!prev) return 0;
  const copies = pieces.map((_, i) => num(prev.copies?.[i], 3));
  const ids: number[] = [];
  if (Array.isArray(prev.chosen))
    for (const i of prev.chosen.slice(0, 12))
      if (valid(i) && copies[i] && fits([...ids, i])) ids.push(i);
  ids.sort((a, b) => a - b);
  const fixed: MarrowState = {
    copies,
    chosen: ids,
    reserve: num(prev.reserve, 99),
    target: valid(prev.target) ? prev.target : -1,
    manual: prev.manual === true,
    inverted: prev.inverted === true,
    wins: num(prev.wins, 10000000),
  };
  s.x.marrow = fixed;
  return Number(JSON.stringify(prev) !== JSON.stringify(fixed));
}
export function marrowState(s: Save): MarrowState {
  return (s.x.marrow ??= {
    copies: pieces.map(() => 0),
    chosen: [],
    reserve: 0,
    target: -1,
    manual: false,
    inverted: false,
    wins: 0,
  });
}
export function marrowResult(
  s: Save,
  ids: number[] = s.x.marrow?.chosen ?? [],
  inverted = !!s.x.marrow?.inverted,
) {
  let damage = 0,
    speed = 0,
    life = 0,
    extra = 0,
    seconds = 0;
  for (let n = 1; n < ids.length; n++) {
    if (ids[n] % 4 === ids[n - 1] % 4) damage += 6;
    else speed += 5;
  }
  if (new Set(ids.map((i) => i % 4)).size === 3) {
    life += 10;
    damage += 6;
  }
  const links = marrowPairs.filter((rule) =>
    ids.some((i, k) => i === rule.left && ids[k + 1] === rule.right),
  );
  const mods = ids.map((i) =>
    s.x.marrow?.copies[i] >= 3 ? pieces[i].refined : pieces[i].mods,
  );
  if (damage) mods.push('more damage ' + damage);
  if (speed) mods.push('inc speed ' + speed);
  if (life) mods.push('inc life ' + life);
  for (const link of links) mods.push(link.mods, link.price);
  return { links, mods: mods.join('; '), damage, life, speed, extra, seconds };
}
export function selectMarrow(s: Save, i: number) {
  const a = marrowState(s);
  if (!valid(i) || !a.copies[i]) return false;
  const ids = a.chosen.includes(i)
    ? a.chosen.filter((k) => k !== i)
    : [...a.chosen, i];
  if (!fits(ids)) return false;
  ids.sort((a, b) => a - b);
  a.chosen = ids;
  a.manual = true;
  return true;
}
export function winMarrow(s: Save, i: number, n = 1) {
  if (!valid(i)) return;
  const a = marrowState(s);
  const count = a.copies[i] + num(n, 6);
  a.reserve = Math.min(99, a.reserve + Math.max(0, count - 3));
  a.copies[i] = Math.min(3, count);
  if (a.manual) return;
  let best = -1;
  const have = pieces.map((_, j) => j).filter((j) => a.copies[j]);
  const walk = (ids: number[]) => {
    if (ids.some((i, n) => n > 0 && i < ids[n - 1])) return;
    const r = marrowResult(s, ids);
    let score =
      r.links.length * 3 +
      ids.length * 50 +
      r.damage +
      r.life * 0.6 +
      r.speed +
      r.extra * 3 +
      r.seconds * 0.35;
    const pref =
      s.cls === 'reaver'
        ? /minion/
        : s.cls === 'arcanist'
          ? /spell|ward|cdr/
          : /attack|speed|crit/;
    for (const j of ids)
      score +=
        (pref.test(pieces[j].mods) ? 7 : 0) + (a.copies[j] === 3 ? 3 : 0);
    if (score > best) {
      best = score;
      a.chosen = ids;
    }
    if (ids.length < 3)
      for (const k of have) if (fits([...ids, k])) walk([...ids, k]);
  };
  walk([]);
  const ids = a.chosen;
  ids.sort((a, b) => a - b);
}

export function requestMarrow(s: Save, i: number) {
  const a = marrowState(s);
  if (a.target === i) {
    a.target = -1;
    return true;
  }
  if (!valid(i) || a.copies[i] === 3 || a.reserve < 3) return false;
  a.target = i;
  return true;
}
export function marrowPayout(s: Save, base: number, score: number) {
  const a = marrowState(s);
  if (
    score >= 4 &&
    a.reserve >= 3 &&
    valid(a.target) &&
    a.copies[a.target] < 3
  ) {
    const pick = a.target;
    a.reserve -= 3;
    a.target = -1;
    return pick;
  }
  return base;
}
