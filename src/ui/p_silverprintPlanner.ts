import { silverprintTrial } from './p_silverprintMap.ts';
import { h, set } from './dom.ts';
import { G } from './ctx.ts';
import { M, modText } from '../core/stats.ts';
import {
  silverprintPieces as catalog,
  silverprintPairs as links,
} from '../data/silverprint.ts';
import {
  applySilverprint,
  inspectSilverprint,
  options,
} from '../game/silverprintPlanner.ts';
import { silverprintState } from '../game/silverprint.ts';
const stats = (mods: string) =>
  M(mods)
    .map((m) => modText(m))
    .join(' · ');

/** Keep the expensive comparison behind a deliberate click. */
export function silverprintPlanner() {
  const s = G.s,
    a = silverprintState(s);
  const proposals = options(s);
  const panel = h('div');
  const summary = h('summary', null, 'Compare arrangements');
  const compare = (n: number) => {
    const pick = proposals[n];
    const before = inspectSilverprint(s, proposals[0]),
      after = inspectSilverprint(s, pick);
    const change = (name: string, from: number, to: number) => {
      const diff = Math.round(to) - Math.round(from);
      return h(
        'div.row',
        null,
        h('span.dim', null, name),
        h('span.sp'),
        h(
          'b',
          null,
          Math.round(from).toLocaleString() +
            ' → ' +
            Math.round(to).toLocaleString(),
        ),
        h(
          'small',
          { cls: diff < 0 ? 'bad' : diff > 0 ? 'good' : 'dim' },
          (diff > 0 ? '+' : '') + diff.toLocaleString(),
        ),
      );
    };
    set(
      panel,
      h(
        'p',
        null,
        pick.ids.map((i) => catalog[i].name).join(' → ') || 'No pieces',
      ),
      h('p.dim', null, pick.explanation),
      change('Sheet DPS', before.dps, after.dps),
      change('Toughness', before.ehp, after.ehp),
      change('Life', before.life, after.life),
      change('Ward', before.ward, after.ward),
      h('p', null, after.result.links.map((r) => r.name).join(' · ')),
      h(
        'p.dim',
        null,
        after.result.mods ? stats(after.result.mods) : 'No bonuses',
      ),
      n ? silverprintTrial(pick) : null,
      h(
        'button',
        {
          disabled: n === 0,
          onclick: () => {
            if (applySilverprint(G.s, pick)) G.touch();
          },
        },
        'Use this arrangement',
      ),
    );
  };
  const preview = h(
    'details.card',
    null,
    summary,
    h(
      'select',
      {
        'aria-label': 'Compare Plate arrangements',
        style: 'width:100%;margin-top:8px',
        onchange: (e: Event) =>
          compare(Number((e.target as HTMLSelectElement).value)),
      },
      proposals.map((p, i) =>
        h('option', { value: i }, p.label + ' · ' + p.explanation),
      ),
    ),
    panel,
  );
  preview.ontoggle = () => {
    if ((preview as HTMLDetailsElement).open) compare(0);
  };
  const pairs = h(
    'details.card',
    null,
    h(
      'summary',
      null,
      'Pair recipes · ' +
        links.filter((q) => a.copies[q.left] && a.copies[q.right]).length +
        ' of ' +
        links.length +
        ' available',
    ),
    h(
      'p.dim',
      null,
      'Fit these next to one another in the order shown. Both the benefit and the drawback apply.',
    ),
    links.map((r, i) => {
      const known = a.copies[r.left] && a.copies[r.right];
      const on = a.chosen.some(
        (v, j) => v === r.left && a.chosen[j + 1] === r.right,
      );
      const ids = [r.left, r.right];
      return h(
        'div',
        { style: 'border-top:1px solid #51455f;padding:9px 0' },
        h(
          'div.row',
          null,
          h('b', { cls: on ? 'gold' : '' }, r.name),
          h('span.sp'),
          h(
            'small.dim',
            null,
            on ? 'Fitted' : known ? 'Available' : 'Missing pieces',
          ),
        ),
        h('div', null, catalog[r.left].name + ' → ' + catalog[r.right].name),
        h('div.good', null, stats(r.mods)),
        h('div.bad', null, stats(r.price)),
        known && !on
          ? h(
              'button.sm',
              {
                onclick: () => {
                  if (
                    applySilverprint(s, {
                      ids,
                      inverted: a.inverted,
                      label: r.name,
                      explanation: '',
                    })
                  )
                    G.touch();
                },
              },
              'Replace loadout with this pair',
            )
          : null,
      );
    }),
  );
  return [preview, pairs];
}
