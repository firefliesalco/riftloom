import { silverprintHuntPlan } from './p_silverprintHunt.ts';
import { silverprintMap } from './p_silverprintMap.ts';
import { silverprintPlanner } from './p_silverprintPlanner.ts';
import { G } from './ctx.ts';
import { h, put, type Kid } from './dom.ts';
import { M, modText } from '../core/stats.ts';
import {
  silverprintState,
  silverprintResult,
  selectSilverprint,
} from '../game/silverprint.ts';
import {
  silverprintPieces as pieces,
  silverprintRule,
  silverprintHunt,
} from '../data/silverprint.ts';
import { icon } from './icons.ts';
export function silverprintPage(el: HTMLElement) {
  const s = G.s,
    a = silverprintState(s),
    r = silverprintResult(s);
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
          ? 'Find at the Lens'
          : blocked
            ? 'Remove a fitted Plate first'
            : 'Fit ' + p.name;
    return h(
      'button.collectionPiece',
      {
        disabled: !n || blocked,
        cls: at >= 0 ? 'selected' : '',
        onclick: () => {
          if (selectSilverprint(s, i)) G.touch();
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
      { style: '--collection:#d899ff' },
      h(
        'div.row',
        null,
        h('span', {
          style: 'width:38px;height:38px',
          html: icon('silverprint', '#d899ff', 'ci'),
        }),
        h('h2', null, 'The Negative'),
      ),
      h('p', null, silverprintHunt),
      h(
        'small.dim',
        null,
        'Score 3 in three waves for a bonus copy. Clear by the deadline. At tier 4 and above a high score gives a 40% base chance for a Glass Eye.',
      ),
      h('p.dim', null, silverprintRule),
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
            : 'Win a Plate at the Lens.',
        ),
        r.seconds ? 'Deadline +' + r.seconds + 's. ' : '',
        r.extra ? 'Extra copies per win +' + r.extra + '. ' : '',
        h(
          'button',
          {
            onclick: () => {
              a.manual = true;
              a.inverted = !a.inverted;
              G.touch();
            },
          },
          a.inverted ? 'Restore exposure' : 'Invert exposure',
        ),
        h(
          'small.dim',
          null,
          a.manual
            ? 'Manual arrangement. Click a fitted piece to remove it.'
            : 'Automatic until you change a slot. Three copies refine a piece.',
        ),
      ),
      silverprintHuntPlan(),
      silverprintMap(),
      h(
        'div.collectionGrid',
        null,
        pieces.map((_, i) => card(i)),
      ),
      silverprintPlanner(),
    ),
  );
}
export function silverprintHud(): Kid {
  const f = G.w.silverprintSites.find((f) => f.st === 0);
  return f
    ? h(
        'div',
        { style: 'color:#d899ff' },
        'Lens · ' +
          Math.ceil(f.limit - f.t) +
          's · ' +
          f.score +
          '/3 · Wave ' +
          f.wave +
          '/3 · ' +
          pieces[(f.seed + f.score) % 12].name,
      )
    : null;
}
