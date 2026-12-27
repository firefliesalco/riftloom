import type { Save } from './state.ts';
import { computeHero } from './build.ts';
import { silverprintPieces, silverprintPairs } from '../data/silverprint.ts';
import { silverprintState, silverprintResult } from './silverprint.ts';

export interface Proposal {
  ids: number[];
  inverted: boolean;
  label: string;
  explanation: string;
}
export function options(s: Save) {
  const a = silverprintState(s);
  const out: Proposal[] = [];
  const used = new Set<string>();
  const offer = (
    ids: number[],
    label: string,
    explanation: string,
    inverted = a.inverted,
  ) => {
    const sig = ids.join(',') + String(inverted);
    if (used.has(sig) || ids.length > 3 || new Set(ids).size !== ids.length)
      return;
    if (ids.some((i) => !a.copies[i])) return;

    used.add(sig);
    out.push({ ids, label, explanation, inverted });
  };
  offer([...a.chosen], 'Current', 'No changes');
  for (const [n, i] of a.chosen.entries()) {
    const ids = [...a.chosen];
    ids.splice(n, 1);
    offer(
      ids,
      'Without ' + silverprintPieces[i].name,
      'Leave slot ' + (n + 1) + ' empty',
    );
    if (n > 0) {
      const order = [...a.chosen];
      [order[n - 1], order[n]] = [order[n], order[n - 1]];
      offer(
        order,
        'Shift ' + silverprintPieces[i].name,
        'Move it one place to the left',
      );
    }
  }
  for (let i = 0; i < silverprintPieces.length; i++) {
    if (!a.copies[i] || a.chosen.includes(i)) continue;
    const item = silverprintPieces[i];
    if (a.chosen.length < 3)
      offer([...a.chosen, i], 'Add ' + item.name, item.trait);
    for (const [n, j] of a.chosen.entries()) {
      const ids = [...a.chosen];
      ids[n] = i;
      offer(ids, 'Fit ' + item.name, 'Replace ' + silverprintPieces[j].name);
    }
  }
  for (const link of silverprintPairs) {
    if (!a.copies[link.left] || !a.copies[link.right]) continue;
    const rest = a.chosen.filter((i) => i !== link.left && i !== link.right);
    offer([link.left, link.right], link.name, 'Use just this pair');
    for (const i of rest) {
      offer(
        [link.left, link.right, i],
        link.name,
        'Finish with ' + silverprintPieces[i].name,
      );
      offer(
        [i, link.left, link.right],
        link.name,
        'Begin with ' + silverprintPieces[i].name,
      );
    }
  }
  offer(
    [...a.chosen],
    'Reverse exposure',
    'Read the same plates against the opposite threshold',
    !a.inverted,
  );
  return out;
}
export function inspectSilverprint(s: Save, proposal: Proposal) {
  const copy = {
    ...s,
    x: {
      ...s.x,
      silverprint: {
        ...silverprintState(s),
        chosen: proposal.ids,
        inverted: proposal.inverted,
      },
    },
  };
  const hero = computeHero(copy);
  const result = silverprintResult(copy);
  return {
    proposal,
    result,
    dps: hero.dps,
    life: hero.life,
    ward: hero.ward,
    ehp: hero.ehp,
  };
}
export function applySilverprint(s: Save, proposal: Proposal) {
  const a = silverprintState(s);
  const found = options(s).find(
    (p) =>
      p.ids.join() === proposal.ids.join() && p.inverted === proposal.inverted,
  );
  if (!found) return false;
  a.chosen = found.ids.slice();
  a.inverted = found.inverted;
  a.manual = true;
  return true;
}
