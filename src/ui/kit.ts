/** shared page parts that keep panels quiet: a heading whose explanation steps back once it has been read, and sections that fold away behind a one-line summary */
import { h, type Kid } from './dom.ts'; import { G } from './ctx.ts';
/** an explanation stays on the page for this many seconds of play after it was first shown, then waits behind the question mark */
const READ = 600;
const fresh = (id: string) => { const s = G.s, I = s.x.intro ||= {}; I[id] ??= Math.floor(s.time); return s.time - I[id] < READ; };
export const ask = (text: Kid) => h('span.ask', { tip: () => h('div', { style: 'max-width:300px' }, text) }, '?');
/** title, question mark, whatever belongs on the right, and the explanation while it is new */
export function head(id: string, title: Kid, text: Kid, ...right: Kid[]): Kid { const f = fresh(id); return [h('div.row.head', null, h('h2', null, title), f ? null : ask(text), h('span.sp'), right), f ? h('p.dim', null, text) : null]; }
/** the same for a page under a shared title: the question mark goes beside that title */
export const lead = (id: string, text: Kid): Kid => { if (fresh(id)) return h('p.dim', { style: 'margin:8px 0' }, text); queueMicrotask(() => { const t = document.querySelector('#panel h2'); if (t && !t.nextElementSibling?.classList.contains('ask')) t.after(ask(text)); }); return null; };
const folds = (): Record<string, boolean> => G.s.x.folds ||= {};
export const openFold = (id: string) => { folds()[id] = true; };
/** a section that remembers whether it was left open. What is inside is only built while it is */
export function fold(id: string, title: Kid, sum: Kid, body: () => Kid, o: { open?: boolean; hot?: string; tip?: Kid } = {}): HTMLElement {
  const F = folds(), on = F[id] ?? !!o.open; return h('div.fold', { cls: on ? 'on' : '', style: o.hot ? `border-color:${o.hot}` : '', 'data-fold': id }, h('button.fh', { 'aria-expanded': String(on), onclick: () => { F[id] = !on; G.draw(); } }, h('i'), h('b', null, title), o.tip ? ask(o.tip) : null, h('span.fs', { style: o.hot ? `color:${o.hot}` : '' }, sum)), on ? h('div.fb', null, body()) : null);
}
