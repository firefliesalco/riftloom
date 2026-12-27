import { h } from './dom.ts';
import { G } from './ctx.ts';
import { M, modText } from '../core/stats.ts';
import {
  silverprintPieces as pieces,
  silverprintPairs as pairs,
} from '../data/silverprint.ts';
import { silverprintState, requestSilverprint } from '../game/silverprint.ts';
import { atlasFx } from '../data/atlas.ts';

/** Requests are personal, including in a party. There is no cost until delivery. */
export function silverprintHuntPlan() {
  const s = G.s;
  const a = silverprintState(s);
  const selected = pieces[a.target];
  const missing = pieces.filter((_, i) => a.copies[i] === 0).length;
  const complete = pieces.filter((_, i) => a.copies[i] === 3).length;
  const spare = Math.max(0, 4 - a.reserve);
  const chance = Math.min(100, 40 * (1 + atlasFx(s, 'silverprintomen') / 100));
  const row = (i: number) => {
    const p = pieces[i],
      n = a.copies[i];
    if (n === 3) return null;
    const links = pairs.filter((rule) => rule.left === i || rule.right === i);
    const partners = links.map((rule) =>
      rule.left === i ? rule.right : rule.left,
    );
    const wanted = a.target === i;
    const price = wanted
      ? 'Cancel request'
      : spare
        ? 'Need ' + spare + ' more'
        : selected
          ? 'Change request'
          : 'Request';
    const stats = (t: string) =>
      M(t)
        .map((m) => modText(m))
        .join(' · ');
    return h(
      'div',
      { style: 'border-top:1px solid #604667;padding:10px 0' },
      h(
        'div.row',
        null,
        h('b', { cls: wanted ? 'gold' : '' }, p.name),
        h('small.dim', null, n + ' of 3'),
        h('span.sp'),
        h(
          'button.sm',
          {
            disabled: !wanted && spare > 0,
            onclick: () => {
              if (requestSilverprint(s, i)) G.touch();
            },
          },
          price,
        ),
      ),
      h(
        'small',
        null,
        n
          ? 'At refinement · ' + stats(p.refined)
          : 'First copy · ' + stats(p.mods),
      ),
      h(
        'div.dim',
        null,
        partners.map((other) =>
          h(
            'small',
            { cls: a.copies[other] ? 'good' : 'dim' },
            (a.copies[other] ? '✓ ' : '○ ') + pieces[other].name + ' ',
          ),
        ),
      ),
    );
  };
  return h(
    'details.card',
    null,
    h(
      'summary',
      null,
      'Target a Plate · ' + (selected ? selected.name : a.reserve + ' spares'),
    ),
    h(
      'p',
      null,
      'Every copy beyond three goes to the reserve, up to 99. Spend 4 spares to choose your next high-score reward. A miss costs nothing.',
    ),
    h(
      'p.dim',
      null,
      'Each party member has a separate request. Changing a request does not change your arrangement.',
    ),
    h(
      'div.row',
      null,
      h('span', null, 'Discovered ' + (12 - missing) + '/12'),
      h('span.sp'),
      h('span', null, 'Refined ' + complete + '/12'),
    ),
    h('progress', {
      max: 36,
      value: a.copies.reduce((total, v) => total + v, 0),
      style: 'width:100%',
    }),
    h(
      'p',
      null,
      'Rift tier 4+ · ' +
        Math.round(chance) +
        '% chance at a Glass Eye when you score 3 or more.',
    ),
    h(
      'p.dim',
      null,
      'Four Omens open the Convergence. Your next clear can be at a lower Strength.',
    ),
    complete === 12
      ? h('div.good', null, 'All twelve pieces are refined.')
      : pieces.map((_, i) => row(i)),
  );
}
