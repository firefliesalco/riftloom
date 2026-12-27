import { tithehourHuntPlan } from './p_tithehourHunt.ts';
import { tithehourMap } from './p_tithehourMap.ts';
import { tithehourPlanner } from './p_tithehourPlanner.ts';
import { G } from './ctx.ts';
import { h, put, type Kid } from './dom.ts';
import { M, modText } from '../core/stats.ts';
import {
  tithehourState,
  tithehourResult,
  selectTithehour,
} from '../game/tithehour.ts';
import {
  tithehourPieces as pieces,
  tithehourRule,
  tithehourHunt,
} from '../data/tithehour.ts';
import { icon } from './icons.ts';
export function tithehourPage(el: HTMLElement) {
  const s = G.s,
    a = tithehourState(s),
    r = tithehourResult(s);
  const slot = (i: number) => a.chosen.indexOf(i);
  const card = (i: number) => {
    const p = pieces[i],
      n = a.copies[i],
      at = slot(i);
    const blocked = at < 0 && (a.chosen.length === 3 || false);
    const msg =
      at >= 0
        ? 'Remove from ' + (at + 1)
        : !n
          ? 'Find at the Sundial'
          : blocked
            ? 'Remove a fitted Hour first'
            : 'Fit ' + p.name;
    return h(
      'button.collectionPiece',
      {
        disabled: !n || blocked,
        cls: at >= 0 ? 'selected' : '',
        onclick: () => {
          if (selectTithehour(s, i)) G.touch();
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
      { style: '--collection:#ff8c8c' },
      h(
        'div.row',
        null,
        h('span', {
          style: 'width:38px;height:38px',
          html: icon('tithehour', '#ff8c8c', 'ci'),
        }),
        h('h2', null, 'The Tithe of Hours'),
      ),
      h('p', null, tithehourHunt),
      h(
        'small.dim',
        null,
        'Score 14 in three waves for a bonus copy. Clear by the deadline. At tier 4 and above a high score gives a 40% base chance for a Overdue Minute.',
      ),
      h('p.dim', null, tithehourRule),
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
            : 'Win a Hour at the Sundial.',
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
      tithehourHuntPlan(),
      tithehourMap(),
      h(
        'div.collectionGrid',
        null,
        pieces.map((_, i) => card(i)),
      ),
      tithehourPlanner(),
    ),
  );
}
export function tithehourHud(): Kid {
  const f = G.w.tithehourSites.find((f) => f.st === 0);
  return f
    ? h(
        'div',
        { style: 'color:#ff8c8c' },
        'Sundial · ' +
          Math.ceil(f.limit - f.t) +
          's · ' +
          f.score +
          '/14 · Wave ' +
          f.wave +
          '/3 · ' +
          pieces[(f.seed + f.score) % 12].name,
      )
    : null;
}
