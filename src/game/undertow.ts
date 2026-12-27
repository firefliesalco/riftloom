import type { Save } from './state.ts';
import {
  undertowPairs,
  undertowPieces as pieces,
  type UndertowState,
} from '../data/undertow.ts';
const num = (n: unknown, max: number) =>
  Number.isSafeInteger(n) ? Math.max(0, Math.min(max, Number(n))) : 0;
const valid = (i: number) => Number.isInteger(i) && i >= 0 && i < pieces.length;
const fits = (ids: number[]) =>
  ids.length <= 3 && new Set(ids).size === ids.length && true;
export function mendUndertow(s: Save) {
  const prev = s.x.undertow;
  if (!prev) return 0;
  const copies = pieces.map((_, i) => num(prev.copies?.[i], 3));
  const ids: number[] = [];
  if (Array.isArray(prev.chosen))
    for (const i of prev.chosen.slice(0, 12))
      if (valid(i) && copies[i] && fits([...ids, i])) ids.push(i);

  const fixed: UndertowState = {
    copies,
    chosen: ids,
    reserve: num(prev.reserve, 99),
    target: valid(prev.target) ? prev.target : -1,
    manual: prev.manual === true,
    inverted: prev.inverted === true,
    wins: num(prev.wins, 10000000),
  };
  s.x.undertow = fixed;
  return Number(JSON.stringify(prev) !== JSON.stringify(fixed));
}
export function undertowState(s: Save): UndertowState {
  return (s.x.undertow ??= {
    copies: pieces.map(() => 0),
    chosen: [],
    reserve: 0,
    target: -1,
    manual: false,
    inverted: false,
    wins: 0,
  });
}
export function undertowResult(
  s: Save,
  ids: number[] = s.x.undertow?.chosen ?? [],
  inverted = !!s.x.undertow?.inverted,
) {
  let damage = 0,
    speed = 0,
    life = 0,
    extra = 0,
    seconds = 0;
  for (let n = 1; n < ids.length; n++) {
    const change = (ids[n] % 4) - (ids[n - 1] % 4);
    if (change > 0) extra++;
    else if (change < 0) damage += 5;
    else life += 4;
  }
  if (new Set(ids.map((i) => i >> 2)).size === 3) damage += 5;
  const links = undertowPairs.filter((rule) =>
    ids.some((i, k) => i === rule.left && ids[k + 1] === rule.right),
  );
  const mods = ids.map((i) =>
    s.x.undertow?.copies[i] >= 3 ? pieces[i].refined : pieces[i].mods,
  );
  if (damage) mods.push('more damage ' + damage);
  if (speed) mods.push('inc speed ' + speed);
  if (life) mods.push('inc life ' + life);
  for (const link of links) mods.push(link.mods, link.price);
  return { links, mods: mods.join('; '), damage, life, speed, extra, seconds };
}
export function selectUndertow(s: Save, i: number) {
  const a = undertowState(s);
  if (!valid(i) || !a.copies[i]) return false;
  const ids = a.chosen.includes(i)
    ? a.chosen.filter((k) => k !== i)
    : [...a.chosen, i];
  if (!fits(ids)) return false;

  a.chosen = ids;
  a.manual = true;
  return true;
}
export function winUndertow(s: Save, i: number, n = 1) {
  if (!valid(i)) return;
  const a = undertowState(s);
  const count = a.copies[i] + num(n, 6);
  a.reserve = Math.min(99, a.reserve + Math.max(0, count - 3));
  a.copies[i] = Math.min(3, count);
  if (a.manual) return;
  let best = -1;
  const have = pieces.map((_, j) => j).filter((j) => a.copies[j]);
  const walk = (ids: number[]) => {
    if (ids.length > 3) return;
    const r = undertowResult(s, ids);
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
}

export function requestUndertow(s: Save, i: number) {
  const a = undertowState(s);
  if (a.target === i) {
    a.target = -1;
    return true;
  }
  if (!valid(i) || a.copies[i] === 3 || a.reserve < 4) return false;
  a.target = i;
  return true;
}
export function undertowPayout(s: Save, base: number, score: number) {
  const a = undertowState(s);
  if (
    score >= 2 &&
    a.reserve >= 4 &&
    valid(a.target) &&
    a.copies[a.target] < 3
  ) {
    const pick = a.target;
    a.reserve -= 4;
    a.target = -1;
    return pick;
  }
  return base;
}
