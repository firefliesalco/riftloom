import { lastHuntPlan } from './p_lastHunt.ts';
import { lastMap } from './p_lastMap.ts';
import { lastPlanner } from './p_lastPlanner.ts';
import { G } from './ctx.ts';
import { h, put, type Kid } from './dom.ts';
import { M, modText } from '../core/stats.ts';
import { lastState, lastResult, selectLast } from '../game/last.ts';
import { lastPieces as pieces, lastRule, lastHunt } from '../data/last.ts';
import { icon } from './icons.ts';
export function lastPage(el: HTMLElement) {
  const s = G.s,
    a = lastState(s),
    r = lastResult(s);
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
          ? 'Find at the Last'
          : blocked
            ? 'Remove a fitted Pattern first'
            : 'Fit ' + p.name;
    return h(
      'button.collectionPiece',
      {
        disabled: !n || blocked,
        cls: at >= 0 ? 'selected' : '',
        onclick: () => {
          if (selectLast(s, i)) G.touch();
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
      { style: '--collection:#eab073' },
      h(
        'div.row',
        null,
        h('span', {
          style: 'width:38px;height:38px',
          html: icon('last', '#eab073', 'ci'),
        }),
        h('h2', null, 'Chalk & Last'),
      ),
      h('p', null, lastHunt),
      h(
        'small.dim',
        null,
        'Score 9 in three waves for a bonus copy. Clear by the deadline. At tier 4 and above a high score gives a 40% base chance for a Copper Thimble.',
      ),
      h('p.dim', null, lastRule),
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
            : 'Win a Pattern at the Last.',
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
      lastHuntPlan(),
      lastMap(),
      h(
        'div.collectionGrid',
        null,
        pieces.map((_, i) => card(i)),
      ),
      lastPlanner(),
    ),
  );
}
export function lastHud(): Kid {
  const f = G.w.lastSites.find((f) => f.st === 0);
  return f
    ? h(
        'div',
        { style: 'color:#eab073' },
        'Last · ' +
          Math.ceil(f.limit - f.t) +
          's · ' +
          f.score +
          '/9 · Wave ' +
          f.wave +
          '/3 · ' +
          pieces[(f.seed + f.score) % 12].name,
      )
    : null;
}
