import { marrowHuntPlan } from './p_marrowHunt.ts';
import { marrowMap } from './p_marrowMap.ts';
import { marrowPlanner } from './p_marrowPlanner.ts';
import { G } from './ctx.ts';
import { h, put, type Kid } from './dom.ts';
import { M, modText } from '../core/stats.ts';
import { marrowState, marrowResult, selectMarrow } from '../game/marrow.ts';
import {
  marrowPieces as pieces,
  marrowRule,
  marrowHunt,
} from '../data/marrow.ts';
import { icon } from './icons.ts';
export function marrowPage(el: HTMLElement) {
  const s = G.s,
    a = marrowState(s),
    r = marrowResult(s);
  const slot = (i: number) => a.chosen.indexOf(i);
  const card = (i: number) => {
    const p = pieces[i],
      n = a.copies[i],
      at = slot(i);
    const blocked =
      at < 0 &&
      (a.chosen.length === 3 || a.chosen.some((j) => j >> 2 === i >> 2));
    const msg =
      at >= 0
        ? 'Remove from ' + (at + 1)
        : !n
          ? 'Find at the Rib cage'
          : blocked
            ? 'Remove a fitted Bone first'
            : 'Fit ' + p.name;
    return h(
      'button.collectionPiece',
      {
        disabled: !n || blocked,
        cls: at >= 0 ? 'selected' : '',
        onclick: () => {
          if (selectMarrow(s, i)) G.touch();
        },
      },
      h('b', null, i + 1 + ' · ' + p.name),
      h('small', null, p.trait),
      h(
        'span',
        null,
        M(n === 3 ? p.refined : p.mods)
          .map((m) => modText(m))
          .join(' · '),
      ),
      h('small', null, n + '/3 · ' + msg),
    );
  };
  put(
    el,
    h(
      'div.collectionPanel',
      { style: '--collection:#c5ef89' },
      h(
        'div.row',
        null,
        h('span', {
          style: 'width:38px;height:38px',
          html: icon('marrow', '#c5ef89', 'ci'),
        }),
        h('h2', null, 'Borrowed Bones'),
      ),
      h('p', null, marrowHunt),
      h(
        'small.dim',
        null,
        'Score 4 in three waves for a bonus copy. Clear by the deadline. At tier 4 and above a high score gives a 40% base chance for a Milk Tooth.',
      ),
      h('p.dim', null, marrowRule),
      h(
        'div.card',
        null,
        h(
          'b',
          null,
          a.chosen.map((i) => pieces[i].name).join(' → ') ||
            'Nothing fitted yet',
        ),
        r.links.map((q) => h('div.gold', null, q.name)),
        h(
          'p',
          null,
          r.mods
            ? M(r.mods)
                .map((m) => modText(m))
                .join(' · ')
            : 'Win a Bone at the Rib cage.',
        ),
        r.seconds ? 'Deadline +' + r.seconds + 's. ' : '',
        r.extra ? 'Extra copies per win +' + r.extra + '. ' : '',

        h(
          'small.dim',
          null,
          a.manual
            ? 'Manual arrangement. Click a fitted piece to remove it.'
            : 'Automatic until you change a slot. Three copies refine a piece.',
        ),
      ),
      marrowHuntPlan(),
      marrowMap(),
      h(
        'div.collectionGrid',
        null,
        pieces.map((_, i) => card(i)),
      ),
      marrowPlanner(),
    ),
  );
}
export function marrowHud(): Kid {
  const f = G.w.marrowSites.find((f) => f.st === 0);
  return f
    ? h(
        'div',
        { style: 'color:#c5ef89' },
        'Rib cage · ' +
          Math.ceil(f.limit - f.t) +
          's · ' +
          f.score +
          '/4 · Wave ' +
          f.wave +
          '/3 · ' +
          pieces[(f.seed + f.score) % 12].name,
      )
    : null;
}
