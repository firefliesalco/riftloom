/** opens every tooltip the game can show; run in a page by tips.mjs */
import { skillTip, supTip, itemTip, itemCard } from '../src/ui/tips.ts'; import { SKILLS } from '../src/data/skills.ts'; import { SUPPORTS } from '../src/data/supports.ts'; import { UNIQUES, ECHOES } from '../src/data/uniques.ts'; import { BASES } from '../src/data/items.ts'; import { makeItem, makeUnique } from '../src/game/item.ts'; import { computeHero } from '../src/game/build.ts';
(window as any).tips = (s: any) => {
  const bad: string[] = [], show: Record<string, string> = {}; let n = 0; const go = (name: string, f: () => HTMLElement) => { n++; try { const t = f().textContent || ''; if (t.length < 12) bad.push(name + ' is nearly empty: ' + t); if (/undefined|NaN|Infinity|\[object|[#@]%|null/.test(t)) bad.push(name + ' has broken text: ' + t.match(/.{0,40}(undefined|NaN|Infinity|\[object|[#@]%|null).{0,30}/)![0]); if (SKILLS[name]?.hex) show[name] = t; } catch (e: any) { bad.push(name + ' fails: ' + e.message); } };
  const src = Object.values(s.skills)[0] as any;
  for (const id in SKILLS) for (const lvl of [1, 20]) { s.skills[id] = { ...structuredClone(src), lvl, spec: {} }; go(id, () => skillTip(s, id, null)); if (SKILLS[id].act !== 'aura') { const was = s.slots[0].skill; s.slots[0].skill = id; go(id, () => skillTip(s, id, (computeHero as any)(s, {}).skills[0])); s.slots[0].skill = was; } }
  for (const id in SUPPORTS) go(id, () => supTip(s, id));
  for (const u of Object.values(UNIQUES)) { go('unique ' + u.id, () => itemTip(s, makeUnique(u, 80))); go('card ' + u.id, () => itemCard(s, makeUnique(u, 80))); }
  for (const b of Object.values(BASES)) for (const r of [0, 2] as const) go('base ' + b.id, () => itemTip(s, makeItem(80, r, undefined, { base: b })));
  for (const e in ECHOES) go('echo ' + e, () => itemTip(s, makeItem(80, 2, undefined, { echo: e })));
  return { n, bad: [...new Set(bad)], show };
};
