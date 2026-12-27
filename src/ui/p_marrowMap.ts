import { G } from './ctx.ts';
import { h, set } from './dom.ts';
import { Proving, mean } from '../game/proving.ts';
import { marrowState } from '../game/marrow.ts';
import { marrowPieces as catalog } from '../data/marrow.ts';
import type { Proposal } from '../game/marrowPlanner.ts';

/** Draw only trusted catalogue positions. Save strings never become markup. */
export function marrowMap() {
  const s = G.s,
    a = marrowState(s);
  const lines: string[] = [],
    markers: string[] = [];
  const path = (d: string, active = false) =>
    lines.push(
      '<path d="' +
        d +
        '" fill="none" stroke="' +
        (active ? '#c5ef89' : '#66547a') +
        '" stroke-width="' +
        (active ? 2.5 : 1) +
        '"/>',
    );
  const point = (i: number, x: number, y: number) => {
    const on = a.chosen.includes(i);
    const stroke = on ? '#c5ef89' : a.copies[i] ? '#c8bedf' : '#584f69';
    markers.push(
      '<g transform="translate(' +
        x +
        ' ' +
        y +
        ')"><title>' +
        catalog[i].name +
        '</title><circle r="12" fill="' +
        (on ? '#c5ef89' : '#191425') +
        '" stroke="' +
        stroke +
        '"/><text fill="' +
        (on ? '#181122' : stroke) +
        '" text-anchor="middle" y="4" font-size="12">' +
        (i + 1) +
        '</text></g>',
    );
  };
  for (let i = 0; i < 12; i++) {
    const left = 37 + 73 * (i % 4),
      top = 22 + Math.floor(i / 4) * 43;
    if (i < 8)
      path(
        'M' + left + ' ' + top + 'v43',
        a.chosen.includes(i) && a.chosen.includes(i + 4),
      );
    point(i, left, top);
  }
  return h(
    'div',
    { style: 'text-align:center' },
    h('div', {
      html:
        '<svg style="max-width:365px;width:100%" viewBox="0 0 300 140" role="img" aria-label="Rows run from skull to tail. Gold vertical lines show matching joints.">' +
        lines.join('') +
        markers.join('') +
        '</svg>',
    }),
    h(
      'small.dim',
      null,
      'Rows run from skull to tail. Gold vertical lines show matching joints.',
    ),
  );
}

/** Isolated trials. Proving snapshots both heroes and restores the game RNG on every slice. */
export function marrowTrial(p: Proposal) {
  const result = h('div');
  const button = h(
    'button.sm',
    null,
    'Test against a boss and a pack',
  ) as HTMLButtonElement;
  let trial: Proving | null = null;
  let frame = 0;
  const stop = () => {
    if (frame) cancelAnimationFrame(frame);
    trial = null;
    frame = 0;
    button.textContent = 'Test against a boss and a pack';
  };
  const draw = () => {
    if (!button.isConnected || !trial) {
      stop();
      return;
    }
    if (!trial.run(5)) {
      set(
        result,
        h('progress', { max: 1, value: trial.part, style: 'width:100%' }),
      );
      frame = requestAnimationFrame(draw);
      return;
    }
    const [before, after] = trial.trials;
    const line = (label: string, base: number[], candidate: number[]) => {
      const x = mean(base),
        y = mean(candidate);
      const delta = x ? Math.round((y / x - 1) * 100) : null;
      return h(
        'div.row',
        null,
        h('b', null, label),
        h('span.sp'),
        Math.round(x).toLocaleString() + ' → ' + Math.round(y).toLocaleString(),
        delta === null
          ? null
          : h(
              'b',
              { cls: delta < 0 ? 'bad' : 'good' },
              (delta > 0 ? '+' : '') + delta + '%',
            ),
      );
    };
    set(
      result,
      line('Boss DPS', before.one, after.one),
      line('Pack DPS', before.pack, after.pack),
      h(
        'small.dim',
        null,
        'Three paired trials in the Proving Ground. Short fights can vary.',
      ),
    );
    stop();
  };
  button.onclick = () => {
    if (trial) {
      stop();
      set(result);
      return;
    }
    const before = structuredClone(G.s),
      after = structuredClone(before);
    const a = marrowState(after);
    a.chosen = p.ids.slice();
    a.inverted = p.inverted;
    trial = new Proving(
      [
        { key: 'before', save: before },
        { key: 'after', save: after },
      ],
      3,
    );
    button.textContent = 'Stop test';
    frame = requestAnimationFrame(draw);
  };
  return h('div', { style: 'margin-top:8px' }, button, result);
}
