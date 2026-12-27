import * as T from 'three';
import type { Shape } from '../data/world.ts';
import { GL, M, P, S, box, cone, cyl, eyes, ico, part, shapeParts, tor, type Part, type PartFn, wing } from './models.ts';
/** What makes each Boss itself. A Boss keeps the skeleton of its shape, so every animation still fits, and wears its own geometry over it.
 *  `add` merges into the part with that name, in that part's own coordinates; `own` replaces or adds whole parts. 'orbit' circles slowly on its own */
export interface Dress { base: Shape; add?: Partial<Record<PartFn, T.BufferGeometry[]>>; own?: Part[] }
type G = T.BufferGeometry; const TAU = Math.PI * 2;
export const round = (n: number, f: (a: number, i: number) => G | G[], from = 0): G[] => Array.from({ length: n }, (_, i) => f(from + i / n * TAU, i)).flat();
export const fan = (n: number, spread: number, f: (a: number, k: number) => G | G[]): G[] => Array.from({ length: n }, (_, i) => { const k = n === 1 ? 0 : i / (n - 1) * 2 - 1; return f(k * spread, Math.abs(k)); }).flat();
/** a spike whose foot stands at a point and whose tip leans outward by `t` in direction `a` (0 is +x) */
export const spike = (r: number, h: number, x: number, y: number, z: number, a: number, t: number, ch: number, seg = 4): G => { const g = cone(r, h, [0, h / 2, 0], ch, undefined, seg); g.rotateZ(-t); g.rotateY(-a); g.translate(x, y, z); return g; };
/** a limb from one joint to the next, r1 thick at the first and r2 at the second */
export const rod = (a: number[], b: number[], r1: number, r2: number, ch: number, seg = 5): G => { const A = new T.Vector3(...a), D = new T.Vector3(...b).sub(A), l = D.length(), g = cyl(Math.max(r2, .001), r1, l, [0, l / 2, 0], ch, undefined, seg); g.applyQuaternion(new T.Quaternion().setFromUnitVectors(new T.Vector3(0, 1, 0), D.normalize())); g.translate(A.x, A.y, A.z); return g; };
export const both = (f: (s: 1 | -1) => G | G[]): G[] => [f(1), f(-1)].flat();
/** strips of torn cloth from the shoulders */
export const rags = (w: number, h: number, n: number, ch = S): G[] => Array.from({ length: n }, (_, i) => { const k = n === 1 ? 0 : i / (n - 1) * 2 - 1, l = h * (1 - .16 * Math.abs(k) - (i % 2) * .13); return [box(w / n * 1.12, l * .6, .035, [k * w * .42, -l * .3, -.02 - Math.abs(k) * -.03], ch, [.08, k * -.25, k * .05]), box(w / n * .95, l * .45, .03, [k * w * .47, -l * .76, -.075], ch, [.2, k * -.3, k * .08], .85)]; }).flat();
const candle = (x: number, y: number, z: number, h: number, r = .035): G[] => [cyl(r, r * 1.15, h, [x, y + h / 2, z], P, undefined, 6), cone(r * .75, r * 3.2, [x, y + h + r * 1.9, z], GL, undefined, 5)];

export const DRESS: Record<string, () => Dress> = {
  // the gallows he was hanged on, still on his back, with the lamp that lit it
  warden: () => ({ base: 'brute', add: {
    body: [box(.13, 1.75, .13, [.3, .92, -.4], S, [-.05, 0, -.04]), box(1.15, .11, .11, [-.12, 1.76, -.43], S, [0, 0, .03]), box(.08, .5, .08, [.12, 1.56, -.42], S, [0, 0, .8]), cyl(.018, .018, .34, [-.58, 1.56, -.42], P, undefined, 4), tor(.1, .022, [-.58, 1.3, -.42], P), cyl(.012, .012, .2, [-.2, 1.62, -.42], P, undefined, 4), box(.13, .18, .13, [-.2, 1.44, -.42], S), ico(.085, [-.2, 1.44, -.42], GL, undefined, 0), box(.16, .025, .16, [-.2, 1.55, -.42], S),
      ...[0, 1, 2, 3, 4].map(i => tor(.055, .016, [-.3 + i * .15, .64 - Math.abs(i - 2) * -.03 - i * .1, .37 - Math.abs(i - 2) * .025], S, [0, i % 2 ? 1.2 : 0, .6])), box(.4, .46, .05, [0, -.18, .27], S, [-.08, 0, 0], 1.2), box(.17, .36, .045, [.26, -.12, .22], S, [-.05, .5, .1])],
    head: [cone(.25, .36, [0, .13, -.04], S, [-.28, 0, 0], 7), box(.25, .1, .05, [0, -.03, .2], P), ...[-.08, 0, .08].map(x => box(.02, .1, .02, [x, -.03, .232], S))],
    armR: [tor(.17, .035, [-.07, -.68, .05], S, [1.57, 0, 0]), ...round(6, a => spike(.03, .13, -.07 + Math.cos(a) * .16, -.68, .05 + Math.sin(a) * .16, a, 1.57, S))], armL: [tor(.17, .035, [.07, -.68, .05], S, [1.57, 0, 0]), cyl(.015, .015, .4, [.1, -1.02, .06], S, undefined, 4)] } }),
  // crowned, caped, and carrying his second coffin's lid
  hollowking: () => ({ base: 'human', add: {
    body: [box(.46, .95, .07, [0, .3, -.3], S, [.06, 0, 0]), box(.34, .16, .06, [0, .84, -.27], S, [.06, 0, 0]), box(.05, .6, .03, [0, .34, -.35], GL, [.06, 0, 0]), box(.24, .05, .03, [0, .5, -.34], GL, [.06, 0, 0]), ...[.12, .24, .36].flatMap(y => both(s => box(.17, .028, .05, [s * .11, y, .21], P, [0, s * .4, s * -.22]))), ...fan(5, 1, a => spike(.055, .42, Math.sin(a) * .2, .02, .14 - Math.abs(a) * .08, -1.57 + Math.sin(a), 2.95, S))],
    head: [tor(.185, .03, [0, .23, 0], GL, [1.57, 0, 0], 9), ...round(7, (a, i) => spike(.036, i % 2 ? .2 : .32, Math.cos(a) * .18, .23, Math.sin(a) * .18, a, .16, i % 2 ? S : P)), ico(.05, [0, .3, .19], GL, undefined, 0), box(.16, .09, .06, [0, -.03, .14], P)],
    armL: [ico(.17, [.04, .05, 0], S, [1.15, .8, 1]), spike(.05, .34, .08, .1, 0, 0, .5, P), spike(.04, .24, .15, .04, -.02, 0, 1, P)], armR: [ico(.17, [-.04, .05, 0], S, [1.15, .8, 1]), spike(.05, .34, -.08, .1, 0, Math.PI, .5, P), spike(.04, .24, -.15, .04, -.02, Math.PI, 1, P)] },
    own: [part('cape', 0, 1.24, -.2, ...rags(.86, 1.22, 5))] }),
  // a walking caldera
  pyrelord: () => ({ base: 'golem', add: {
    body: [cone(.36, .5, [0, .88, -.16], P, [-.35, 0, 0], 7), cyl(.17, .14, .1, [0, 1.09, -.25], GL, [-.35, 0, 0], 7), ...both(s => [cyl(.075, .13, .42, [s * .37, 1, -.1], S, [-.1, 0, s * -.25], 6), cyl(.06, .06, .05, [s * .42, 1.22, -.12], GL, [-.1, 0, s * -.25], 6)]), box(.045, .36, .05, [.17, .32, .255], GL, [0, 0, .4]), box(.045, .3, .05, [-.2, .36, .255], GL, [0, 0, -.5]), box(.04, .2, .05, [.02, .14, .25], GL, [0, 0, .2])],
    head: [...both(s => [cone(.075, .36, [s * .2, .16, .02], S, [0, 0, s * -1.05], 5), cone(.05, .34, [s * .37, .36, .05], S, [.2, 0, s * -.1], 5), cone(.024, .1, [s * .385, .53, .085], GL, [.2, 0, s * -.1], 4)]), cone(.09, .22, [0, -.1, .14], S, [2.7, 0, 0], 4), box(.17, .03, .04, [0, -.03, .185], GL)],
    armL: [...round(3, (_a, i) => spike(.06, .22, .14 + i * .05, -.42 - i * .14, -.1, 0, 1.1, S)), box(.34, .08, .36, [.09, -.84, .04], GL, [0, .2, 0])], armR: [...round(3, (_a, i) => spike(.06, .22, -.14 - i * .05, -.42 - i * .14, -.1, Math.PI, 1.1, S)), box(.34, .08, .36, [-.09, -.84, .04], GL, [0, -.2, 0])] },
    own: [part('orbit', 0, 1.2, 0, ...round(6, (a, i) => ico(i % 2 ? .045 : .08, [Math.cos(a) * 1.05, Math.sin(i * 2.4) * .22, Math.sin(a) * 1.05], i % 2 ? GL : S, undefined, 0)))] }),
  // blindfolded, under a fan of ice
  seer: () => ({ base: 'robed', add: {
    body: [...round(9, (a, i) => spike(.075, .3 + (i % 3) * .13, Math.cos(a) * .36, -.06, Math.sin(a) * .36, a, .3, i % 2 ? P : S)), cyl(.31, .3, .06, [0, .4, 0], GL, undefined, 8), box(.12, .62, .05, [0, .36, .34], S, [-.3, 0, 0])],
    head: [...fan(9, 1.25, (a, k) => { const g = cone(.05, .74 - k * .24, [0, .37 - k * .12 + .15, 0], k < .3 ? GL : P, undefined, 4); g.scale(1, 1, .45); g.rotateZ(-a); g.translate(0, .06, -.14); return g; }), box(.29, .07, .1, [0, .1, .115], S), box(.05, .34, .025, [.15, -.05, -.07], S, [.15, 0, .16]), box(.05, .28, .025, [-.15, -.03, -.07], S, [.15, 0, -.16]), ico(.045, [0, .22, .15], GL, [.7, 1.3, .7], 0)],
    armL: [cone(.17, .3, [.1, -.4, .07], S, [-.2, 0, .2], 6)], armR: [cone(.17, .3, [-.1, -.4, .07], S, [-.2, 0, -.2], 6)] },
    own: [part('cape', 0, 1.1, -.14, ...rags(.62, 1.02, 5)), part('orbit', 0, 1.05, 0, ...round(5, (a, i) => { const g = ico(.09, [0, 0, 0], i % 2 ? P : GL, [.55, 2, .55], 0); g.translate(Math.cos(a) * .82, Math.sin(i * 2.4) * .2, Math.sin(a) * .82); return g; }))] }),
  // antlers of dead branch, roots like a skirt, fruit that glows
  rootmother: () => ({ base: 'tree', add: {
    body: [...both(s => [spike(.06, .75, s * .16, 1.3, .05, s > 0 ? 0 : Math.PI, .75, P, 5), spike(.045, .46, s * .46, 1.6, .05, s > 0 ? 0 : Math.PI, .1, P), spike(.04, .4, s * .56, 1.72, .05, s > 0 ? .4 : Math.PI - .4, .85, P), spike(.035, .34, s * .32, 1.46, .1, s > 0 ? -.7 : Math.PI + .7, .5, P)]), ...round(9, (a, i) => { const y = .96 + (i % 3) * .05; return [cyl(.01, .01, .24, [Math.cos(a) * .4, y - .06, Math.sin(a) * .4], P, undefined, 3), ico(.055 + (i % 2) * .02, [Math.cos(a) * .4, y - .2, Math.sin(a) * .4], GL, [1, 1.25, 1], 0)]; }), ...round(10, (a, i) => spike(.09, .62, Math.cos(a) * .2, -.1, Math.sin(a) * .2, a + (i % 2) * .2, 2.15, P, 5)), ...[[.2, .3, .16, 1], [-.22, .52, .1, .8], [.16, .66, .18, .7], [-.12, .16, .24, 1.1]].map(([x, y, z, k]) => cyl(.03 * k, .13 * k, .06, [x, y, z], S, [.25, 0, x * -1.2], 7)), box(.1, .13, .06, [.1, .57, .2], GL, [0, 0, .5]), box(.1, .13, .06, [-.1, .57, .2], GL, [0, 0, -.5]), box(.26, .045, .06, [0, .38, .235], GL, [0, 0, .06])],
    armL: [spike(.04, .3, .12, -.2, 0, 0, 1.2, P), ico(.12, [.02, .04, 0], S), cone(.035, .3, [.3, -.5, .02], P, [2.9, 0, .6], 4)], armR: [spike(.04, .3, -.12, -.2, 0, Math.PI, 1.2, P), ico(.12, [-.02, .04, 0], S), cone(.035, .3, [-.3, -.5, .02], P, [2.9, 0, -.6], 4)] } }),
  // great pinions and a broken halo
  stormherald: () => ({ base: 'float', add: {
    body: [...both(s => fan(6, .78, (a, k) => { const l = .95 - k * .3, g = box(l, .15, .03, [l / 2 + .12, 0, 0], k < .45 ? P : S, [.15, 0, 0]); g.rotateZ(a + .42); if (s < 0) g.scale(-1, 1, 1); g.translate(s * .1, .42, -.2 - k * .04); if (s < 0) flip(g); return g; })), ...both(s => box(.05, .5, .03, [s * .16, -.05, .26], GL, [.3, 0, s * .16])), box(.5, .1, .34, [0, .46, 0], S), ...both(s => spike(.05, .3, s * .3, .48, 0, s > 0 ? 0 : Math.PI, .8, GL))],
    head: [...fan(7, 2.2, a => { const g = box(.12, .045, .03, [0, .36, 0], GL); g.rotateZ(-a); g.translate(0, .1, -.16); return g; }), cone(.07, .36, [0, .4, -.02], S, [-.25, 0, 0], 4), box(.24, .05, .12, [0, .15, .1], S)] },
    own: [part('orbit', 0, .7, 0, ...round(4, a => { const g = ico(.075, [0, 0, 0], GL, [.5, 2.6, .5], 0); g.rotateX(.3); g.translate(Math.cos(a) * .85, Math.sin(a * 2) * .16, Math.sin(a) * .85); return g; }))] }),
  // a weaver grown out of the thing that ate her
  loom: () => ({ base: 'spider', add: {
    body: [...round(8, a => { const g = cyl(.009, .009, .92, [0, 0, 0], GL, undefined, 3); g.rotateZ(-.42); g.rotateY(-a); g.translate(Math.cos(a) * .2, .76, -.38 + Math.sin(a) * .2); return g; }), tor(.42, .03, [0, 1.2, -.38], S, [1.57, 0, 0], 12), tor(.24, .02, [0, 1.36, -.38], GL, [1.57, 0, 0], 10), ...both(s => [spike(.05, .5, s * .2, .25, -.6, s > 0 ? .9 : Math.PI - .9, .7, S), spike(.05, .42, s * .24, .22, -.3, s > 0 ? .1 : Math.PI - .1, .8, S)]), cone(.09, .36, [0, .1, -.84], GL, [-1.9, 0, 0], 5)],
    head: [cyl(.085, .13, .42, [0, .28, -.04], P, [.08, 0, 0], 7), box(.3, .08, .14, [0, .47, -.03], S), ico(.115, [0, .63, .01], P, [.9, 1.2, 1]), ...eyes(.64, .115, .045, .022), ...fan(7, 1.15, (a, k) => { const g = cone(.014, .42 - k * .1, [0, .3, 0], k < .2 ? GL : S, undefined, 3); g.rotateZ(-a); g.translate(0, .6, -.05); return g; }), ...both(s => [rod([s * .1, .47, -.02], [s * .4, .3, .12], .034, .026, P), rod([s * .4, .3, .12], [s * .34, .42, .44], .026, .018, S), rod([s * .345, .41, .4], [s * .3, .53, .82], .02, 0, GL, 3)]), box(.05, .28, .03, [0, .29, .09], GL, [.08, 0, 0])] } }),
  // more candle than man
  tallow: () => ({ base: 'robed', add: {
    body: [ico(.4, [0, .1, 0], P, [1.2, .5, 1.2]), ...round(11, (a, i) => cyl(.05, .025, .26 + (i % 3) * .13, [Math.cos(a) * .32, .22 - (i % 3) * .04, Math.sin(a) * .32], P, [Math.sin(a) * .18, 0, -Math.cos(a) * -.18], 5, 1.15)), ...round(5, (a, i) => candle(Math.cos(a) * .47, .2, Math.sin(a) * .47, .1 + (i % 2) * .09), .5), ...both(s => [...candle(s * .17, 1.1, -.03, .2, .045), ...candle(s * .28, 1.06, .03, .13, .038)])],
    head: [cyl(.13, .2, .2, [0, .24, -.03], P, undefined, 8), ...candle(0, .33, -.03, .26, .06), ...round(5, (a, i) => candle(Math.cos(a) * .15, .26, -.03 + Math.sin(a) * .15, .08 + (i % 2) * .08, .032), .3), ...round(8, (a, i) => cyl(.03, .012, .15 + (i % 3) * .06, [Math.cos(a) * .19, .1 - (i % 3) * .03, -.02 + Math.sin(a) * .18], P, undefined, 5, 1.1))],
    armL: [...candle(.05, .04, 0, .12, .04), cyl(.035, .012, .2, [.12, -.5, .08], P, undefined, 5)], armR: [...candle(-.05, .04, 0, .12, .04), cyl(.035, .012, .2, [-.12, -.5, .08], P, undefined, 5)] },
    own: [part('cape', 0, 1.1, -.14, ...rags(.56, .9, 4, P))] }),
  // a spine with a skull for a mouth
  marrow: () => ({ base: 'worm', add: {
    body: [...[0, 1, 2].flatMap(j => both(s => { const g = tor(.34 - j * .04, .03, [0, 0, 0], P, [1.57, 0, 0], 8, 2.1); g.rotateY(s > 0 ? 1.05 : 1.05 + Math.PI); g.rotateX(s * 0 + .25); g.translate(0, .16 + j * .22, .02 + j * .015); g.scale(1.25, 1, 1.25); return g; })), ...[0, 1, 2, 3].map(j => spike(.055, .3, 0, .06 + j * .19, -.3 + j * .035, -1.57, 1.0, S)), ...round(9, (a, i) => spike(.06, .22 + (i % 2) * .14, Math.cos(a) * .42, -.03, Math.sin(a) * .42, a, .7, S))],
    head: [...round(8, (a, i) => { const g = spike(.045, i % 2 ? .3 : .42, Math.cos(a) * .2, 0, Math.sin(a) * .17, a, i % 2 ? -.12 : .1, P); g.rotateX(.6); g.translate(0, .36, .16); return g; }), ...both(s => [spike(.07, .5, s * .2, .2, -.05, s > 0 ? .3 : Math.PI - .3, 1.05, S, 5), spike(.045, .34, s * .58, .41, .065, s > 0 ? -.2 : Math.PI + .2, .1, S)]), ...both(s => ico(.07, [s * .17, .24, .2], GL, [.8, 1, .8], 0)), box(.3, .07, .1, [0, .33, .17], P, [.5, 0, 0])] } }),
  // brood on her back, and more faces than she needs
  ninefold: () => ({ base: 'spider', add: {
    body: [...[[0, .42, -.36, .16], [.17, .34, -.24, .12], [-.17, .34, -.24, .12], [.18, .3, -.5, .13], [-.18, .3, -.5, .13], [0, .34, -.62, .13], [.06, .5, -.5, .09], [-.09, .5, -.26, .08]].flatMap(([x, y, z, r]) => [ico(r, [x, y, z], S, [1, 1.12, 1], 1, 1.7), ico(r * .45, [x, y + r * .8, z], GL, undefined, 0)]), ...round(10, (a, i) => spike(.022, .3, Math.cos(a) * .26, .16, -.36 + Math.sin(a) * .32, a, .95 + (i % 2) * .3, S, 3))],
    head: [...both(s => [ico(.09, [s * .15, .06, .02], P), ...eyes(.08, .1, .03, .018).map(g => { g.translate(s * .16, .02, 0); return g; }), cone(.03, .3, [s * .1, -.09, .2], S, [2.1, 0, s * .3], 4), cone(.02, .12, [s * .06, -.2, .3], GL, [2.7, 0, 0], 3)]), ico(.085, [0, .16, .0], P), ...eyes(.17, .075, .03, .02), ...fan(5, .9, a => { const g = cone(.02, .3, [0, .22, 0], S, undefined, 3); g.rotateZ(-a); g.translate(0, .1, -.06); return g; })] } }),
  // starved to the ribs, all mouth
  hunger: () => ({ base: 'quad', add: {
    body: [...[0, 1, 2, 3].flatMap(i => both(s => box(.035, .3, .045, [s * (.255 - i * .012), .08, .32 - i * .13], S, [0, 0, s * .28], 1.4))), ...[0, 1, 2, 3, 4].flatMap(i => [spike(.06, .4 - i * .04, 0, .34 - i * .03, .3 - i * .15, -1.57, .7, S), spike(.025, .16, 0, .56 - i * .05, .16 - i * .15, -1.57, .7, GL)]), tor(.21, .035, [0, .2, .42], S, [.5, 0, 0], 9), ...[0, 1, 2].map(i => tor(.045, .014, [.12, .02 - i * .075, .5], S, [0, i % 2 ? 1.5 : 0, 0], 6))],
    head: [box(.24, .09, .3, [0, .03, .22], P), ...both(s => [cone(.045, .34, [s * .15, .24, -.1], S, [-.9, 0, s * -.35], 4), ...[0, 1, 2].map(i => cone(.018, .1, [s * (.09 - i * .012), -.05, .16 + i * .085], GL, [3.14, 0, 0], 3))])],
    jaw: [box(.21, .06, .32, [0, -.09, .15], S, [.25, 0, 0]), ...both(s => [0, 1, 2].map(i => cone(.018, .1, [s * (.08 - i * .012), -.02 - i * .02, .12 + i * .08], GL, [.2, 0, 0], 3))).flat()],
    tail: [spike(.05, .2, 0, .1, -.3, -1.57, .5, S), spike(.045, .18, 0, .14, -.42, -1.57, .6, S), cone(.05, .2, [0, .16, -.55], GL, [-1.6, 0, 0], 4)] } }),
  // the same beast, dried and frozen
  thirst: () => ({ base: 'quad', add: {
    body: [...round(13, (a, i) => { const g = cone(.035, .34 + (i % 3) * .07, [0, .34, 0], i % 3 ? P : GL, undefined, 4); g.rotateZ(-a); g.rotateX(-.85); g.translate(0, .16, .3); return g; }), ...[0, 1, 2, 3].map(i => spike(.055, .34 - i * .04, 0, .26 - i * .02, .02 - i * .12, -1.57, .45, i % 2 ? GL : S)), ...[0, 1, 2].flatMap(i => both(s => box(.03, .26, .04, [s * .24, .06, .2 - i * .14], S, [0, 0, s * .28], 1.3)))],
    head: [...both(s => [spike(.04, .44, s * .09, .16, -.02, s > 0 ? .5 : Math.PI - .5, .65, P), spike(.025, .24, s * .235, .37, .06, s > 0 ? -.5 : Math.PI + .5, .1, GL), spike(.025, .22, s * .18, .29, .03, s > 0 ? 1.2 : Math.PI - 1.2, .7, P)]), ...[0, 1, 2, 3].map(i => cone(.018, .14 + (i % 2) * .08, [-.06 + i * .04, -.12, .3], GL, [3.14, 0, 0], 3))],
    tail: round(4, (a, i) => spike(.03, .22, Math.cos(a) * .02, .12, -.28 - i * .06, a, .9, i % 2 ? GL : P)) } }),
  // a pair of scales that learned to walk
  assayer: () => ({ base: 'golem', add: {
    body: [box(.16, .5, .08, [0, .42, .27], GL, [0, 0, .785]), tor(.33, .035, [0, .45, .26], S, [0, 0, 0], 16), ...both(s => [box(.3, .2, .3, [s * .48, .97, 0], S, [0, 0, s * -.18]), spike(.05, .28, s * .55, 1.06, 0, s > 0 ? 0 : Math.PI, .7, P)]), cyl(.05, .05, 1.1, [0, 1.35, -.28], P, undefined, 6), box(2.1, .07, .07, [0, 1.86, -.28], P), ...both(s => [...[-1, 1].map(k => rod([s * 1.0, 1.84, -.28], [s * 1.0 + k * .24, 1.28, -.28], .012, .012, S)), cyl(.3, .16, .1, [s * 1.0, 1.24, -.28], P, undefined, 10), ico(s > 0 ? .15 : .1, [s * 1.0, 1.36, -.28], GL, undefined, 0)])],
    head: [cyl(.2, .24, .13, [0, .22, 0], S, undefined, 8), ...round(8, a => spike(.03, .17, Math.cos(a) * .2, .26, Math.sin(a) * .2, a, 1.25, P)), box(.26, .04, .06, [0, .06, .19], GL), ico(.06, [0, .42, 0], GL, undefined, 0)],
    armL: [box(.3, .1, .34, [.09, -.8, .04], P), box(.2, .3, .2, [.1, -1.02, .04], S)], armR: [box(.3, .1, .34, [-.09, -.8, .04], P), box(.2, .3, .2, [-.1, -1.02, .04], S)] },
    own: [part('orbit', 0, 1.1, 0, ...round(8, (a, i) => cyl(.09, .11, .13, [Math.cos(a) * 1.25, Math.sin(i * 2.1) * .25, Math.sin(a) * 1.25], i % 2 ? P : GL, undefined, 6)))] }),
  // many who share one shroud
  host: () => ({ base: 'human', add: {
    body: [...round(7, (a, i) => { const x = Math.cos(a) * .36, z = Math.sin(a) * .3 - .04, y = .26 + (i % 3) * .19; return [ico(.115, [x, y, z], P, [.9, 1.15, .95], 1), ico(.03, [x * 1.24 - .035, y + .02, z * 1.24 + .03], GL, undefined, 0), ico(.03, [x * 1.24 + .035, y + .02, z * 1.24 + .03], GL, undefined, 0)]; }).flat(), ...fan(7, 1.5, (a, k) => { const g = rod([0, .3, 0], [0, .92 - k * .2, .05], .035, .018, P); g.rotateZ(-a); g.translate(0, .42, -.22); return g; }), ...round(9, (a, i) => spike(.03, .22 + (i % 2) * .12, Math.cos(a) * .3, .02, Math.sin(a) * .28, a, -.4, S))],
    head: [...both(s => [ico(.12, [s * .23, -.02, -.03], P, [.9, 1.15, .95], 1), ...eyes(0, .035, .1, .016).map(g => { g.translate(s * .23, -.01, 0); return g; })]), tor(.24, .022, [0, .27, -.02], GL, [1.45, 0, 0], 12), ...round(6, a => spike(.02, .2, Math.cos(a) * .24, .27, Math.sin(a) * .24, a, 1.1, S))],
    armL: [spike(.035, .3, .06, -.2, -.05, .2, .8, P), spike(.03, .24, .07, -.4, -.05, .2, .5, P)], armR: [spike(.035, .3, -.06, -.2, -.05, Math.PI - .2, .8, P), spike(.03, .24, -.07, -.4, -.05, Math.PI - .2, .5, P)] },
    own: [part('cape', 0, 1.24, -.18, ...rags(.8, 1.25, 6)), part('orbit', 0, 1.15, 0, ...round(5, (a, i) => [ico(.1, [Math.cos(a) * 1.05, Math.sin(i * 2.2) * .3, Math.sin(a) * 1.05], GL, [.85, 1.15, .9], 0), cone(.06, .3, [Math.cos(a) * 1.05, Math.sin(i * 2.2) * .3 - .2, Math.sin(a) * 1.05], S, [3.14, 0, 0], 5)]))] }),
  // a hero cut from looking-glass
  // a gown of one unbroken bubble, and a window for a crown
  vitrine: () => ({ base: 'robed', add: {
    body: [cyl(.3, .62, .55, [0, -.12, 0], P, undefined, 9), tor(.6, .035, [0, -.38, 0], GL, [1.57, 0, 0], 14), tor(.44, .03, [0, .06, 0], GL, [1.57, 0, 0], 12), tor(.31, .026, [0, .42, 0], GL, [1.57, 0, 0], 10), ico(.09, [0, .72, .24], GL, undefined, 1), ...both(s => ico(.17, [s * .29, 1.02, 0], P, [1, .8, 1], 1))],
    head: [tor(.34, .03, [0, .28, -.12], S, undefined, 14), ...fan(7, 1.9, (a, k) => { const g = box(.1, .42 - k * .1, .025, [0, .4, 0], k < .3 ? GL : P); g.rotateZ(-a); g.translate(0, .26, -.13); return g; }), ico(.06, [0, .3, .12], GL, [.7, 1.3, .7], 0)],
    armL: [cone(.16, .34, [.1, -.4, .07], P, [-.2, 0, .2], 8), tor(.12, .02, [.12, -.52, .1], GL, [1.4, 0, 0])], armR: [cone(.16, .34, [-.1, -.4, .07], P, [-.2, 0, -.2], 8), tor(.12, .02, [-.12, -.52, .1], GL, [1.4, 0, 0])] },
    own: [part('orbit', 0, 1.1, 0, ...round(5, (a, i) => { const g = box(.26, .42, .02, [0, 0, 0], i % 2 ? P : GL, [.15, -a + 1.57, .2]); g.translate(Math.cos(a) * 1, Math.sin(i * 2.4) * .22, Math.sin(a) * 1); return g; }))] }),
  // a widow under a veil, with a ring of black sun behind her head
  ilhane: () => ({ base: 'robed', add: {
    body: [cyl(.26, .6, .6, [0, -.14, 0], P, undefined, 10), ...round(8, (a, i) => box(.09, .7 + i % 3 * .12, .02, [Math.cos(a) * .42, -.2, Math.sin(a) * .42], S, [0, -a + 1.57, 0])), ico(.08, [0, .5, .24], GL, [.7, 1.4, .6], 0)],
    head: [cyl(.2, .3, .5, [0, -.02, 0], P, undefined, 10), box(.3, .42, .02, [0, 0, .2], S), tor(.42, .03, [0, .26, -.18], GL, undefined, 22), ico(.26, [0, .26, -.2], S, [1, 1, .2], 1), ...round(14, (a, i) => cone(.018, .16 + i % 2 * .14, [Math.cos(a) * .52, .26 + Math.sin(a) * .52, -.18], GL, [0, 0, a - 1.57], 3))],
    armL: [cone(.15, .4, [.1, -.42, .07], P, [-.2, 0, .2], 8)], armR: [cone(.15, .4, [-.1, -.42, .07], P, [-.2, 0, -.2], 8)] },
    own: [part('cape', 0, 1.3, -.2, ...rags(.8, 1.3, 9))] }),
  // a surveyor with her tripod on her back, a wide hat, and a chain that measures everything
  marl: () => ({ base: 'robed', add: {
    head: [cyl(.44, .46, .05, [0, .18, 0], S, undefined, 12), cyl(.2, .25, .28, [0, .32, 0], S, undefined, 9), cyl(.255, .26, .05, [0, .23, 0], GL, undefined, 9), cyl(.05, .07, .2, [.09, .05, .24], S, [1.57, 0, 0], 8), cyl(.045, .045, .03, [.09, .05, .35], GL, [1.57, 0, 0], 8)],
    body: [...round(3, a => cyl(.03, .04, 1.7, [Math.cos(a) * .12 - .1, .3, -.32 + Math.sin(a) * .08], S, [Math.sin(a) * .12, 0, .5 - Math.cos(a) * .12], 5)), box(.24, .16, .16, [-.5, 1.02, -.32], GL, [0, 0, .5]), ...round(9, a => cyl(.06, .06, .03, [Math.cos(a) * .4, -.05 + Math.sin(a) * .07, Math.sin(a) * .34], S, [1.57, 0, a], 6)), box(.34, .44, .05, [.18, -.12, .34], P, [0, 0, .12]), box(.24, .02, .02, [.18, -.04, .375], GL, [0, 0, .12])],
    armR: [cyl(.03, .03, 2.1, [0, -.3, .15], S, [.2, 0, 0], 6), ...[0, 1, 2, 3].map(i => box(.07, .12, .07, [0, -1.1 + i * .5, .02 + i * .1], GL, [.2, 0, 0]))] } }),
  // a broad woman with a door on her back, and the keys to all the others
  grange: () => ({ base: 'human', add: {
    head: [box(.34, .09, .36, [0, .2, 0], S), box(.44, .03, .5, [0, .14, .04], S), ico(.05, [0, .22, .19], GL, undefined, 1)],
    body: [cone(.44, .8, [0, -.26, 0], P, undefined, 9), box(.82, 1.15, .1, [0, .1, -.32], S, [0, 0, .06]), ...[0, 1, 2].map(i => box(.84, .06, .03, [0, -.28 + i * .38, -.38], P, [0, 0, .06])), tor(.07, .02, [.25, .1, -.39], GL, undefined, 9), ...both(s => box(.24, .1, .32, [s * .33, .32, 0], S, [0, 0, s * -.25])), tor(.2, .03, [.34, -.28, .2], GL, undefined, 12), ...[0, 1, 2, 3, 4].map(i => box(.035, .24, .025, [.2 + i * .07, -.52 - (i % 2) * .05, .2], GL, [0, 0, (i - 2) * .18]))],
    armR: [cyl(.03, .03, .9, [0, -.5, .3], S, [1.2, 0, 0], 6), cyl(.13, .13, .26, [0, -.62, .7], P, [0, 0, 1.57], 9), ico(.06, [0, -.62, .85], GL, undefined, 1)], armL: [...[0, 1, 2, 3, 4].map(i => tor(.07, .022, [0, -.5 - i * .1, .1 + i * .05], S, [i % 2 * 1.57, 0, 0], 8))] } }),
  // nobody has seen a face. There are hands, and a pair of scales where a chest would be
  creditor: () => ({ base: 'robed', add: {
    head: [cone(.27, .6, [0, .22, -.05], S, [-.18, 0, 0], 9), tor(.2, .03, [0, .02, .06], P, [1.3, 0, 0], 14), ...both(s => ico(.028, [s * .06, .03, .15], GL, undefined, 1))],
    body: [cone(.5, .84, [0, -.24, 0], S, undefined, 10), cyl(.03, .03, .8, [0, .42, .26], P, undefined, 6), box(1.5, .05, .05, [0, .78, .26], P, [0, 0, .1]), ...both(s => box(.015, .42, .015, [s * .7, .6 + s * .07, .26], GL)), ...both(s => cyl(.24, .07, .1, [s * .7, .36 + s * .07, .26], P, undefined, 11)), ...[0, 1, 2, 3, 4].map(i => cyl(.06, .06, .025, [-.7 + (i % 3 - 1) * .1, .34 + (i / 3 | 0) * .04, .26 + (i % 2) * .08], GL, undefined, 8)), ...[0, 1, 2, 3, 4, 5].map(i => { const q = i / 6 * 6.28; return box(.09, .5, .09, [Math.cos(q) * .55, .15 + (i % 2) * .16, Math.sin(q) * .42 - .12], P, [Math.sin(q) * -.6, 0, Math.cos(q) * .6]); })],
    ...Object.fromEntries((['armL', 'armR'] as const).map(k => [k, [cone(.17, .5, [0, -.22, 0], S, undefined, 8), ...[0, 1, 2, 3].map(i => box(.03, .2, .03, [-.06 + i * .04, -.62, .05], P, [.3, 0, (i - 1.5) * .15])), tor(.05, .015, [0, -.56, .05], GL, [1.57, 0, 0], 8)]])) } }),
  // a tall man with a long baton, a stiff collar, and a stave with seven lines behind him
  thole: () => ({ base: 'robed', add: {
    head: [box(.3, .1, .3, [0, .2, 0], S), box(.36, .03, .36, [0, .26, 0], S, [0, .78, 0]), ...both(s => box(.05, .3, .22, [s * .15, .02, -.05], P, [0, 0, s * .2])), ...both(s => ico(.03, [s * .06, .04, .15], GL, undefined, 1))],
    body: [cone(.5, .84, [0, -.24, 0], S, undefined, 9), cyl(.26, .36, .2, [0, .34, 0], P, undefined, 10), ...[0, 1, 2, 3, 4, 5, 6].map(i => box(1.15, .018, .02, [0, .05 + i * .11, -.34], i === 3 ? GL : P, [0, 0, .12])), box(.1, .7, .03, [0, -.1, .3], P)],
    armR: [cyl(.012, .025, 1.3, [0, -.5, .4], P, [1.1, 0, 0], 6), ico(.05, [0, -.8, .98], GL, undefined, 1)], armL: [box(.34, .42, .05, [0, -.38, .16], P, [.5, 0, 0]), box(.28, .02, .02, [0, -.34, .2], GL, [.5, 0, 0])] } }),
  // the editor: a severe coat, a stack of pages on the arm, and a red pencil as long as a lance
  editor: () => ({ base: 'human', add: {
    body: [box(.48, .62, .3, [0, -.02, 0], P), cone(.52, .8, [0, -.42, 0], P, undefined, 10), box(.2, .5, .03, [0, .04, .17], S), ...both(s => box(.24, .1, .06, [s * .13, .3, .17], S, [0, 0, s * -.5])), ...[0, 1, 2].map(i => ico(.03, [0, .14 - i * .14, .2], GL, undefined, 0)), ...both(s => box(.32, .14, .32, [s * .34, .32, 0], P, [0, 0, s * -.15]))],
    head: [ico(.2, [0, .24, -.08], S, [1, .9, 1], 1), ico(.13, [0, .44, -.14], S, undefined, 1), cyl(.015, .015, .5, [.05, .46, -.14], GL, [0, 0, 1.1], 5), ...both(s => tor(.085, .016, [s * .1, .05, .2], GL, undefined, 10)), box(.06, .015, .02, [0, .05, .21], GL)],
    armL: [...[0, 1, 2, 3, 4].map(i => box(.46, .03, .6, [.02 * (i % 2), -.62 + i * .045, .24], S, [.1, i * .13 - .2, 0])), ...[0, 1].map(i => box(.4, .5, .012, [i * .1 - .05, -.95, .4 + i * .05], S, [.4, 0, i * .3 - .1]))],
    armR: [cyl(.055, .055, 1.9, [0, -.75, .1], GL, undefined, 6), cone(.055, .2, [0, -1.8, .1], S, [3.14, 0, 0], 6), cyl(.06, .06, .12, [0, .24, .1], S, undefined, 6), cyl(.055, .055, .1, [0, .35, .1], P, undefined, 6)] } }),
  // a perfectly round, perfectly dark thing, with the rest of the sentence still falling into it
  fullstop: () => ({ base: 'golem', add: {
    body: [ico(.72, [0, .2, 0], P, undefined, 3), tor(.92, .022, [0, .2, 0], GL, [1.35, .2, 0], 40), tor(1.12, .014, [0, .2, 0], GL, [1.75, -.3, 0], 40), ...round(9, (a, i) => box(.09, .2 + (i % 3) * .08, .05, [Math.cos(a) * 1.02, .2 + Math.sin(a * 2) * .2, Math.sin(a) * 1.02], S, [a, a * 1.7, .4])), ...round(5, a => box(.05, .3, .05, [Math.cos(a + .5) * .85, .7 + Math.sin(a * 3) * .16, Math.sin(a + .5) * .85], GL, [a, 0, .7]))],
    head: [...both(s => ico(.06, [s * .12, .02, .3], GL, [1.6, .5, 1], 0))] } }),
  // the dealer: a high collar, a wide hat, a fan of cards in each hand
  lastmaster:()=>({base:'human',add:{
   body:[cyl(.38,.59,.85,[0,-.32,0],P,undefined,6),box(.22,.63,.12,[0,.12,.23],S)],
   head:[...Array.from({length:4},(_,j)=>{const a=j*6.283/4;return cone(.11,0.4,[.32*Math.cos(a),.4,.32*Math.sin(a)],GL,[.35*Math.sin(a),0,-.35*Math.cos(a)])})],
   armR:[cyl(.075,.09,1.76,[0,-.55,0],S),ico(.27,[0,.33,0],GL,undefined,0)]}}),
  lastfinal:()=>({base:'human',add:{
   body:[cyl(.38,.59,.85,[0,-.32,0],P,undefined,6),box(.22,.63,.12,[0,.12,.23],S)],
   head:[...Array.from({length:5},(_,j)=>{const a=j*6.283/5;return cone(.11,0.8200000000000001,[.32*Math.cos(a),.4,.32*Math.sin(a)],GL,[.35*Math.sin(a),0,-.35*Math.cos(a)])})],
   armR:[cyl(.075,.09,1.76,[0,-.55,0],S),ico(.27,[0,.33,0],GL,undefined,0)]}}),
  undertowmaster:()=>({base:'human',add:{
   body:[cyl(.38,.59,.85,[0,-.32,0],P,undefined,7),box(.22,.63,.12,[0,.12,.23],S)],
   head:[...Array.from({length:5},(_,j)=>{const a=j*6.283/5;return cone(.11,0.4,[.32*Math.cos(a),.4,.32*Math.sin(a)],GL,[.35*Math.sin(a),0,-.35*Math.cos(a)])})],
   armR:[cyl(.075,.09,1.76,[0,-.55,0],S),ico(.27,[0,.33,0],GL,undefined,0)]}}),
  undertowfinal:()=>({base:'human',add:{
   body:[cyl(.38,.59,.85,[0,-.32,0],P,undefined,7),box(.22,.63,.12,[0,.12,.23],S)],
   head:[...Array.from({length:6},(_,j)=>{const a=j*6.283/6;return cone(.11,0.8200000000000001,[.32*Math.cos(a),.4,.32*Math.sin(a)],GL,[.35*Math.sin(a),0,-.35*Math.cos(a)])})],
   armR:[cyl(.075,.09,1.76,[0,-.55,0],S),ico(.27,[0,.33,0],GL,undefined,0)]}}),
  marrowmaster:()=>({base:'human',add:{
   body:[cyl(.38,.59,.85,[0,-.32,0],P,undefined,8),box(.22,.63,.12,[0,.12,.23],S)],
   head:[...Array.from({length:6},(_,j)=>{const a=j*6.283/6;return cone(.11,0.4,[.32*Math.cos(a),.4,.32*Math.sin(a)],GL,[.35*Math.sin(a),0,-.35*Math.cos(a)])})],
   armR:[cyl(.075,.09,1.76,[0,-.55,0],S),ico(.27,[0,.33,0],GL,undefined,0)]}}),
  marrowfinal:()=>({base:'human',add:{
   body:[cyl(.38,.59,.85,[0,-.32,0],P,undefined,8),box(.22,.63,.12,[0,.12,.23],S)],
   head:[...Array.from({length:7},(_,j)=>{const a=j*6.283/7;return cone(.11,0.8200000000000001,[.32*Math.cos(a),.4,.32*Math.sin(a)],GL,[.35*Math.sin(a),0,-.35*Math.cos(a)])})],
   armR:[cyl(.075,.09,1.76,[0,-.55,0],S),ico(.27,[0,.33,0],GL,undefined,0)]}}),
  silverprintmaster:()=>({base:'human',add:{
   body:[cyl(.38,.59,.85,[0,-.32,0],P,undefined,9),box(.22,.63,.12,[0,.12,.23],S)],
   head:[...Array.from({length:7},(_,j)=>{const a=j*6.283/7;return cone(.11,0.4,[.32*Math.cos(a),.4,.32*Math.sin(a)],GL,[.35*Math.sin(a),0,-.35*Math.cos(a)])})],
   armR:[cyl(.075,.09,1.76,[0,-.55,0],S),ico(.27,[0,.33,0],GL,undefined,0)]}}),
  silverprintfinal:()=>({base:'human',add:{
   body:[cyl(.38,.59,.85,[0,-.32,0],P,undefined,9),box(.22,.63,.12,[0,.12,.23],S)],
   head:[...Array.from({length:8},(_,j)=>{const a=j*6.283/8;return cone(.11,0.8200000000000001,[.32*Math.cos(a),.4,.32*Math.sin(a)],GL,[.35*Math.sin(a),0,-.35*Math.cos(a)])})],
   armR:[cyl(.075,.09,1.76,[0,-.55,0],S),ico(.27,[0,.33,0],GL,undefined,0)]}}),
  tithehourmaster:()=>({base:'human',add:{
   body:[cyl(.38,.59,.85,[0,-.32,0],P,undefined,10),box(.22,.63,.12,[0,.12,.23],S)],
   head:[...Array.from({length:8},(_,j)=>{const a=j*6.283/8;return cone(.11,0.4,[.32*Math.cos(a),.4,.32*Math.sin(a)],GL,[.35*Math.sin(a),0,-.35*Math.cos(a)])})],
   armR:[cyl(.075,.09,1.76,[0,-.55,0],S),ico(.27,[0,.33,0],GL,undefined,0)]}}),
  tithehourfinal:()=>({base:'human',add:{
   body:[cyl(.38,.59,.85,[0,-.32,0],P,undefined,10),box(.22,.63,.12,[0,.12,.23],S)],
   head:[...Array.from({length:9},(_,j)=>{const a=j*6.283/9;return cone(.11,0.8200000000000001,[.32*Math.cos(a),.4,.32*Math.sin(a)],GL,[.35*Math.sin(a),0,-.35*Math.cos(a)])})],
   armR:[cyl(.075,.09,1.76,[0,-.55,0],S),ico(.27,[0,.33,0],GL,undefined,0)]}}),
  dealer: () => ({ base: 'human', add: {
    body: [box(.46, .6, .3, [0, -.02, 0], P), cone(.56, .8, [0, -.42, 0], P, undefined, 11), box(.18, .5, .03, [0, .02, .17], S), ...both(s => box(.3, .44, .04, [s * .3, .42, -.08], P, [0, s * .5, s * -.3])), ...both(s => box(.26, .38, .02, [s * .3, .42, -.05], GL, [0, s * .5, s * -.3])), ...round(8, a => box(.2, .3, .015, [Math.cos(a) * .48, -.58, Math.sin(a) * .48], S, [0, -a + 1.57, 0]))],
    head: [cyl(.62, .62, .035, [0, .2, 0], P, [.08, 0, .1], 18), cyl(.25, .3, .36, [0, .4, 0], P, [.08, 0, .1], 14), cyl(.305, .305, .08, [0, .26, 0], GL, [.08, 0, .1], 14), box(.16, .24, .015, [.26, .44, .08], S, [0, 0, -.35]), ...both(s => ico(.035, [s * .08, .05, .2], GL, [1.5, .6, 1], 0))],
    armL: [...[-2, -1, 0, 1, 2].map(i => box(.2, .32, .012, [i * .1, -.92 + Math.abs(i) * .03, .1 + i * .012], S, [0, 0, i * -.28]))],
    armR: [...[-2, -1, 0, 1, 2].map(i => box(.2, .32, .012, [i * .1, -.92 + Math.abs(i) * .03, .1 + i * .012], S, [0, 0, i * -.28])), ico(.06, [0, -.76, .12], GL, undefined, 0)] } }),
  // a card that should not be there: one enormous Ace, and four suits going round it
  fifthace: () => ({ base: 'robed', add: {
    body: [box(1.2, 1.6, .07, [0, .36, .16], P), box(1.26, .05, .1, [0, 1.16, .16], GL), box(1.26, .05, .1, [0, -.44, .16], GL), ...both(s => box(.05, 1.6, .1, [s * .62, .36, .16], GL)), ico(.3, [0, .36, .22], S, [1, 1.35, .25], 0), cone(.16, .3, [0, -.06, .21], S, undefined, 4), ...both(s => ico(.09, [s * .42, s * -.5 + .36, .21], S, [1, 1.35, .3], 0)), box(.02, 1.4, .02, [.24, .36, .21], GL, [0, 0, .2]), box(.02, .7, .02, [.1, .7, .21], GL, [0, 0, -.5]), ...round(4, a => ico(.13, [Math.cos(a + .785) * .95, Math.sin(a + .785) * .7 + .5, .1], GL, [1, 1.3, .4], 0)), ...round(4, a => box(.3, .44, .02, [Math.cos(a) * 1.05, Math.sin(a) * .75 + .5, -.05], P, [0, 0, a]))],
    head: [...[-2, -1, 0, 1, 2].map(i => cone(.06, .36, [i * .11, .36, 0], GL, [0, 0, i * -.18], 4)), ...both(s => ico(.05, [s * .08, .04, .2], GL, undefined, 0))],
    armR: [box(.22, .5, .02, [0, -.45, .08], P, [0, 0, .06]), box(.03, .5, .03, [.1, -.45, .08], GL, [0, 0, .06])] } }),
  // the conductor: a long coat, a tall cap, a lamp in one hand and a punch in the other
  crull: () => ({ base: 'human', add: {
    body: [box(.56, 1.02, .36, [0, -.26, 0], P, [.04, 0, 0]), ...both(s => box(.24, .62, .06, [s * .2, -.72, .14], P, [.2, 0, s * .16])), cyl(.3, .4, .18, [0, .38, 0], P, undefined, 10), ...[0, 1, 2, 3, 4].flatMap(i => both(s => ico(.03, [s * .13, .26 - i * .15, .2], GL, undefined, 0))), ...both(s => box(.26, .06, .3, [s * .32, .34, 0], S)), ...[-2, -1, 0, 1, 2].flatMap(i => both(s => cyl(.014, .014, .17, [s * .42, .25, i * .05], S, undefined, 4))), tor(.12, .018, [.16, -.12, .22], S, undefined, 12), box(.36, .28, .18, [-.36, -.42, .08], S)],
    head: [cyl(.29, .22, .2, [0, .27, 0], P, [-.06, 0, 0], 14), cyl(.23, .23, .05, [0, .17, 0], S, [-.06, 0, 0], 14), box(.3, .025, .2, [0, .14, .2], S, [.15, 0, 0]), ico(.07, [0, .28, .25], GL, [1, 1, .5], 1), ...both(s => tor(.055, .012, [s * .075, .03, .19], GL, undefined, 9))],
    armL: [cyl(.12, .14, .28, [0, -.92, .06], S, undefined, 8), ico(.12, [0, -.92, .06], GL, undefined, 1), tor(.12, .015, [0, -.74, .06], S, undefined, 9)],
    armR: [box(.12, .5, .08, [-.07, -.86, .06], S, [0, 0, .16]), box(.12, .5, .08, [.09, -.86, .06], S, [0, 0, -.16]), cyl(.07, .07, .16, [0, -1.12, .06], GL, [1.57, 0, 0], 8)] } }),
  // the engine itself: a boiler for a body, a chimney for a head, and wheels where it has no use for them
  numbernine: () => ({ base: 'golem', add: {
    body: [cyl(.52, .52, 1.5, [0, .06, .22], P, [1.57, 0, 0], 16), ...[-.3, .2, .7].map(z => cyl(.55, .55, .07, [0, .06, z], S, [1.57, 0, 0], 16)), cyl(.44, .44, .06, [0, .06, .99], S, [1.57, 0, 0], 16), cyl(.3, .3, .04, [0, .06, 1.03], GL, [1.57, 0, 0], 14), ...round(8, a => ico(.035, [Math.cos(a) * .39, .06 + Math.sin(a) * .39, 1.02], S, undefined, 0)), cyl(.2, .2, .22, [0, .6, .1], S, undefined, 12), box(.9, .8, .4, [0, .2, -.6], P), box(1.04, .08, .56, [0, .64, -.6], S), box(.24, .26, .03, [.24, .3, -.38], GL), box(.24, .26, .03, [-.24, .3, -.38], GL), ...both(s => cyl(.36, .36, .12, [s * .62, -.36, .5], S, [0, 0, 1.57], 14)), ...both(s => cyl(.36, .36, .12, [s * .62, -.36, -.3], S, [0, 0, 1.57], 14)), ...both(s => box(.06, .08, 1, [s * .7, -.36, .1], GL)), ...[-2, -1, 0, 1, 2].map(i => box(.09, .5, .1, [i * .15, -.5, .98], S, [-.5, 0, i * -.1]))],
    head: [cyl(.17, .12, .6, [0, .3, .3], P, undefined, 12), cyl(.27, .18, .14, [0, .62, .3], S, undefined, 12), ico(.14, [0, .68, .3], GL, [1, .5, 1], 1), ico(.13, [0, 0, .52], GL, undefined, 1), tor(.15, .03, [0, 0, .5], S, undefined, 12)] } }),
  // the landlord: a coat full of keys, a ledger on a chain, and a tall hat
  landlord: () => ({ base: 'brute', add: {
    body: [box(.86, 1.05, .56, [0, -.1, 0], P, [.03, 0, 0]), ...both(s => box(.12, 1, .05, [s * .2, -.08, .3], S, [0, 0, s * .06])), tor(.3, .035, [0, -.28, .34], S, undefined, 16), ...round(9, (a, i) => box(.035, .2 + (i % 3) * .06, .02, [Math.cos(a) * .3, -.4 + Math.sin(a) * .3, .37], GL)), box(.4, .52, .12, [-.5, -.2, .22], S, [0, .4, .1]), box(.36, .47, .125, [-.51, -.2, .225], GL, [0, .4, .1]), ...both(s => box(.34, .1, .4, [s * .5, .5, 0], S, [0, 0, s * -.2]))],
    head: [cyl(.21, .23, .56, [0, .46, 0], P, [-.06, 0, 0], 12), cyl(.36, .36, .035, [0, .19, 0], P, [-.06, 0, 0], 14), cyl(.235, .235, .07, [0, .25, 0], GL, [-.06, 0, 0], 12), ...both(s => cone(.05, .24, [s * .09, -.05, .2], S, [1.9, 0, s * .8], 5)), tor(.055, .013, [.08, .08, .19], GL, undefined, 10)] } }),
  // the house: it walks on its cellar stairs, and every window has somebody at it
  hungryhouse: () => ({ base: 'golem', add: {
    body: [box(1.05, 1.15, .85, [0, .12, 0], P), ...[-1, 0, 1].flatMap(x => [0, 1].map(y => box(.19, .24, .05, [x * .3, .32 - y * .42, .43], GL))), ...[-1, 0, 1].flatMap(x => [0, 1].map(y => box(.25, .035, .08, [x * .3, .18 - y * .42, .44], S))), box(.34, .4, .1, [0, -.36, .43], S), ...[-1, -.33, .33, 1].map(x => cone(.045, .15, [x * .12, -.22, .5], GL, [3.14, 0, 0], 4)), ...both(s => box(.1, 1.16, .12, [s * .52, .12, .42], S)), box(.3, .3, .3, [.62, .3, .05], P), box(.12, .16, .04, [.62, .3, .22], GL)],
    head: [cone(.86, .72, [0, .3, 0], S, [0, .785, 0], 4), box(.17, .56, .17, [.36, .5, -.1], P), box(.22, .06, .22, [.36, .78, -.1], S), ico(.1, [0, .28, .43], GL, [1, 1, .4], 1), tor(.12, .025, [0, .28, .43], P, undefined, 12), ...both(s => cone(.05, .3, [s * .5, .2, .4], S, undefined, 4))] } }),
  // the last astronomer: a telescope on her back, three rings about her, and a gown she has written on
  ursel: () => ({ base: 'robed', add: {
    body: [cyl(.13, .17, .95, [.12, .62, -.36], S, [.5, 0, -.35], 10), cyl(.19, .16, .16, [.33, 1.12, -.12], GL, [.5, 0, -.35], 10), cyl(.09, .1, .22, [-.06, .12, -.6], S, [.5, 0, -.35], 9), tor(.62, .018, [0, .2, 0], GL, [1.35, .2, 0], 26), tor(.78, .014, [0, .2, 0], S, [1.75, -.2, 0], 28), ico(.085, [.6, .28, .1], GL, undefined, 1), ico(.12, [-.7, .06, .3], S, undefined, 1), box(.3, 1, .03, [0, .02, .33], S, [-.2, 0, 0]), ...[0, 1, 2, 3].map(i => box(.2 - (i % 2) * .06, .02, .01, [0, .36 - i * .16, .29 + i * .035], GL, [-.2, 0, 0])), tor(.26, .05, [0, .55, 0], S, [1.5, 0, 0], 12)],
    head: [cone(.24, .62, [0, .42, -.08], P, [-.16, 0, 0], 9), tor(.24, .03, [0, .17, -.03], S, [1.45, 0, 0], 12), ico(.05, [.06, .4, .1], GL, undefined, 0), ico(.035, [-.06, .54, .05], GL, undefined, 0), tor(.055, .014, [.07, .09, .17], GL, undefined, 10), tor(.055, .014, [-.07, .09, .17], S, undefined, 10), ico(.17, [0, .1, -.11], S, [1.1, 1.2, .8], 1)] } }),
  // what was there before the stars: a cloak of nothing with a few lights caught in it, and a ring around where a face would be
  firstdark: () => ({ base: 'float', add: {
    body: [...rags(.62, 1.4, 9, P), ...rags(.42, 1.05, 7, S), ...round(12, (a, i) => ico(.035 + (i % 3) * .014, [Math.cos(a) * (.36 + (i % 2) * .2), -.6 + (i * 5 % 12) * .1, Math.sin(a) * (.36 + (i % 2) * .2)], GL, undefined, 0)), ...both(s => fan(5, 1.3, (a, k) => { const g = cone(.07, .95 - k * .14, [0, .5, 0], P, undefined, 4); g.rotateZ(s * (-1.1 - a * .55)); g.translate(s * .18, .3, -.2); return g; })).flat(), ico(.16, [0, .06, .24], GL, [1, 1, .4], 1), tor(.24, .022, [0, .06, .25], S, undefined, 18)],
    head: [tor(.36, .03, [0, .12, 0], GL, undefined, 26), tor(.44, .012, [0, .12, -.02], S, undefined, 28), ...round(8, (a, i) => { const g = cone(.035, i % 2 ? .2 : .36, [0, .47, 0], i % 2 ? S : GL, undefined, 4); g.rotateZ(a); g.translate(0, .12, 0); return g; }), ico(.24, [0, .12, 0], P, [1, 1.1, .7], 2)] } }),
  // he has tasted all of it: a belly full of bad wine, a spoon round his neck, and knives in his belt
  taster: () => ({ base: 'human', add: {
    body: [ico(.38, [0, -.05, .06], P, [1.05, 1, 1], 1), tor(.36, .045, [0, -.12, .05], S, [1.57, 0, 0], 12), ...round(9, a => cone(.03, .28, [Math.cos(a) * .4, -.26, Math.sin(a) * .38 + .04], S, [3.14, 0, 0], 4)), tor(.19, .02, [0, .36, .08], GL, [1.1, 0, 0], 10), cyl(.03, .03, .2, [0, .16, .4], GL, undefined, 5), ico(.07, [0, .05, .42], GL, [1, 1.3, .5], 1), ...both(s => cyl(.09, .13, .2, [s * .32, .36, 0], S, [0, 0, s * .4], 7))],
    head: [ico(.19, [0, .08, 0], P, [1.1, 1, 1], 1), box(.18, .07, .06, [0, .0, .17], S), ico(.05, [0, .08, .2], GL, undefined, 1), ...both(s => cone(.05, .3, [s * .22, .24, -.05], S, [0, 0, s * -1.2], 5)), cone(.2, .24, [0, .28, -.03], S, [-.15, 0, 0], 8)], armR: [cyl(.17, .07, .22, [-.06, -.62, .14], GL, undefined, 9), cyl(.02, .02, .16, [-.06, -.8, .14], GL, undefined, 5)] } }),
  // a red tailcoat, a chain of office, and a chair that has grown onto his back
  toastmaster: () => ({ base: 'human', add: {
    body: [box(.62, 1.1, .09, [0, .28, -.34], S, [.06, 0, 0]), ...both(s => cyl(.045, .045, 1.5, [s * .33, .32, -.34], GL, [.06, 0, 0], 7)), ...both(s => ico(.075, [s * .33, 1.1, -.3], GL, undefined, 1)), cone(.16, .3, [0, .98, -.31], GL, undefined, 5), ...both(s => box(.2, .72, .04, [s * .14, -.42, -.2], P, [.2, 0, s * .12])), tor(.24, .028, [0, .28, .08], GL, [1.05, 0, 0], 14), ico(.09, [0, .06, .24], GL, undefined, 1), box(.16, .34, .04, [0, .28, .17], S), ...both(s => box(.2, .07, .24, [s * .3, .46, 0], GL))],
    head: [...both(s => tor(.06, .02, [s * .07, .03, .17], S, [0, 0, s * .5], 8)), box(.24, .05, .22, [0, .23, -.02], S), ico(.16, [0, .2, -.06], S, [1, .7, 1], 1), tor(.045, .012, [-.065, .11, .165], GL, undefined, 8)],
    armR: [cyl(.13, .05, .2, [-.05, -.5, .22], GL, undefined, 10), cyl(.018, .018, .18, [-.05, -.68, .22], GL, undefined, 5), cyl(.09, .09, .02, [-.05, -.78, .22], GL, undefined, 9)], armL: [cyl(.05, .08, .16, [.04, -.46, 0], S, undefined, 8)] } }),
  // she wears an apron full of tools, two lenses, and carries half a vase
  restorer: () => ({ base: 'robed', add: {
    body: [box(.44, .62, .04, [0, .02, .25], S, [-.08, 0, 0]), ...[0, 1, 2, 3].map(i => rod([-.15 + i * .1, .1, .29], [-.16 + i * .105, .34 + (i % 2) * .08, .31], .014, .01, i % 2 ? GL : P)), ...round(7, a => box(.13, .17, .03, [Math.cos(a) * .4, -.36, Math.sin(a) * .4], S, [.25, -a + 1.57, .15])), ...round(7, a => rod([Math.cos(a + .45) * .4, -.44, Math.sin(a + .45) * .4], [Math.cos(a + .45) * .37, -.26, Math.sin(a + .45) * .37], .016, .016, GL)), tor(.2, .05, [0, .5, .02], S, [1.4, 0, 0], 10), rod([.3, .34, .1], [.44, .06, .42], .03, .022, P), cyl(.17, .1, .26, [.44, .06, .5], S, [.3, 0, .2], 9), tor(.17, .018, [.47, .18, .54], GL, [1.87, 0, .2], 9)],
    head: [ico(.17, [0, .1, -.05], P, [1.1, 1.1, 1.1], 1), ico(.1, [0, .3, -.12], P, undefined, 1), rod([-.2, .36, -.1], [.2, .28, -.14], .012, .012, GL), rod([-.12, .2, -.14], [.18, .4, -.1], .012, .012, S), ...both(s => tor(.062, .014, [s * .07, .08, .15], GL, undefined, 9)), ...both(s => cyl(.05, .05, .015, [s * .07, .08, .15], S, [1.57, 0, 0], 9))] } }),
  // white from head to foot, and no seam anywhere. A ring of pieces of all the others floats around it
  faultless: () => ({ base: 'human', add: {
    body: [cone(.42, .75, [0, -.2, 0], P, undefined, 14), cyl(.25, .3, .4, [0, .32, 0], P, undefined, 14), tor(.34, .025, [0, .5, 0], S, [1.57, 0, 0], 16), ico(.09, [0, .34, .24], GL, [1, 1.5, .6], 1), ...round(10, (a, i) => box(.13, .2, .03, [Math.cos(a) * .78, .2 + Math.sin(i * 2.1) * .22, Math.sin(a) * .78], i % 3 ? S : GL, [.3 * i, -a, .5 * i]))],
    head: [ico(.19, [0, .13, 0], P, [1, 1.2, 1], 2), tor(.3, .022, [0, .2, -.08], GL, [.2, 0, 0], 18), ...round(9, a => cone(.022, .16, [Math.cos(a) * .3, .2 + Math.sin(a) * .3, -.08], GL, [0, 0, a - 1.57], 4)), ...both(s => box(.05, .012, .02, [s * .065, .14, .185], S))],
    armL: [cyl(.12, .09, .2, [.03, -.04, 0], P, undefined, 10), tor(.09, .016, [.05, -.36, .02], GL, [1.57, 0, 0], 10)], armR: [cyl(.12, .09, .2, [-.03, -.04, 0], P, undefined, 10), tor(.09, .016, [-.05, -.36, .02], GL, [1.57, 0, 0], 10)] } }),
  // a moth as tall as a house, with four eyes on her wings and a lantern in her hands
  lepida: () => ({ base: 'float', add: {
    body: [...both(s => [wing(s, 1.9, 1.35, [s * .12, .28, -.14], P, [.55, s * .3, s * .5]), wing(s, 1.2, 1.05, [s * .12, .02, -.2], S, [.5, s * -.3, s * -.3], true), ...[.21, .1].map((r, i) => cyl(r, r, .05 + i * .02, [s * 1.3, .92, -.3], i ? S : GL, [.55, s * .3, s * .5], 11)), ...[.15, .07].map((r, i) => cyl(r, r, .05 + i * .02, [s * .8, -.17, -.26], i ? P : GL, [.5, 0, s * -.3], 10)), rod([s * .14, .3, -.05], [s * 1.75, 1.16, .16], .035, .015, S)]).flat(), ...[0, 1, 2].map(i => tor(.24 - i * .03, .07, [0, .22 - i * .14, 0], S, [1.57, 0, 0], 9)), cone(.2, 1, [0, -.5, -.05], P, [3.35, 0, 0], 8), cyl(.09, .11, .22, [0, -.12, .36], GL, undefined, 7), cone(.13, .12, [0, .05, .36], S, undefined, 7)],
    head: [ico(.16, [0, .06, 0], S, [1.1, .9, 1], 1), ...both(s => ico(.07, [s * .1, .06, .12], GL, [1, 1.3, .8], 1)), ...both(s => rod([s * .06, .16, .04], [s * .34, .62, .12], .02, .02, P)), ...both(s => [0, 1, 2, 3].map(i => rod([s * (.12 + i * .06), .27 + i * .1, .07 + i * .013], [s * (.24 + i * .06), .24 + i * .1, .12], .011, .011, P))).flat(), cone(.03, .3, [0, -.1, .2], S, [2.6, 0, 0], 5)] } }),
  // plates of old skin, too many legs, and wings that have not quite come out yet
  instar: () => ({ base: 'worm', add: {
    body: [...[0, 1, 2, 3].map(i => tor(.42 - i * .045, .09, [0, .02 + i * .2, -.02 + i * .012], i % 2 ? S : P, [1.5, 0, 0], 10)), ...round(8, (a, i) => cone(.05, .42, [Math.cos(a) * .46, .04 + (i % 2) * .16, Math.sin(a) * .4], S, [Math.sin(a) * 1.9, 0, -Math.cos(a) * 1.9], 5)), ...both(s => [wing(s, 1.25, .8, [s * .22, .62, -.2], P, [.7, s * .4, s * .8]), wing(s, .75, .6, [s * .24, .42, -.24], S, [.6, s * -.1, s * .15], true), cyl(.12, .12, .055, [s * .82, 1.24, -.32], GL, [.7, s * .4, s * .8], 9)]).flat(), ...[0, 1, 2].map(i => ico(.06, [0, .1 + i * .22, .4 - i * .03], GL, [1.6, .7, .6], 1))],
    head: [cone(.26, .4, [0, .24, -.06], P, [-.4, 0, 0], 8), ...both(s => cone(.05, .42, [s * .16, .02, .3], S, [1.35, 0, s * -.55], 5)), ...both(s => [0, 1, 2].map(i => ico(.038 - i * .006, [s * (.09 + i * .06), .14 + i * .05, .2 - i * .04], GL, undefined, 1))).flat(), ...both(s => rod([s * .08, .34, 0], [s * .3, .78, .1], .018, .018, S))] } }),
  // an organ that has got up. Its pipes are its shoulders and its crown
  organ: () => ({ base: 'golem', add: {
    body: [box(1.15, .5, .5, [0, -.02, 0], S), box(1.25, .08, .56, [0, .26, 0], P), ...[0, 1, 2, 3, 4, 5, 6, 7, 8].map(i => { const d = Math.abs(4 - i), H = 1.5 - d * .22; return cyl(.062, .062, H, [-.56 + i * .14, .3 + H / 2, -.14], P, undefined, 9); }), ...[0, 1, 2, 3, 4, 5, 6, 7, 8].map(i => box(.07, .06, .02, [-.56 + i * .14, .44, -.07], GL)), ...[0, 1, 2, 3, 4, 5, 6, 7].map(i => cyl(.035, .035, .55 + (i % 3) * .14, [-.42 + i * .12, .55, .06], P, undefined, 7)), box(.9, .05, .2, [0, .06, .34], P), ...[0, 1, 2, 3, 4, 5, 6].map(i => box(.09, .025, .16, [-.36 + i * .12, .1, .36], i % 2 ? S : GL)), ...both(s => box(.16, 1.1, .16, [s * .66, .5, -.05], S)), ...both(s => cone(.13, .3, [s * .66, 1.2, -.05], P, undefined, 6))],
    head: [cyl(.16, .2, .3, [0, .05, .05], S, undefined, 8), box(.2, .06, .03, [0, .05, .22], GL)],
    ...Object.fromEntries((['armL', 'armR'] as const).map(k => [k, [cyl(.13, .17, .62, [0, -.35, .05], P, undefined, 9), tor(.17, .03, [0, -.6, .05], GL, [1.57, 0, 0], 12)]])) } }),
  // the King's physician: a long beak, a wide flat hat, and a coat hung with little flasks
  vail: () => ({ base: 'robed', add: {
    head: [cyl(.38, .4, .04, [0, .17, 0], S, undefined, 12), cyl(.19, .21, .26, [0, .3, 0], S, undefined, 10), cone(.1, .52, [0, -.04, .34], P, [1.85, 0, 0], 7), ...both(s => cyl(.06, .06, .03, [s * .08, .05, .15], GL, [1.57, 0, s * .3], 9))],
    body: [cone(.5, .75, [0, -.2, 0], S, undefined, 9), box(.62, .16, .3, [0, .32, 0], P), ...round(7, a => cyl(.045, .06, .13, [Math.cos(a) * .37, -.1 + .05 * Math.sin(a * 3), Math.sin(a) * .34], GL, undefined, 7)), cyl(.36, .37, .05, [0, -.02, 0], P, undefined, 10), box(.3, .22, .18, [-.44, -.2, .1], P, [0, 0, .1]), box(.1, .03, .02, [-.44, -.17, .2], GL)],
    armR: [cyl(.025, .025, 1.8, [0, -.3, .15], P, [.2, 0, 0], 6), ico(.11, [0, .62, .34], GL, undefined, 1), ...both(s => box(.02, .3, .16, [s * .06, .55, .32], P, [.2, 0, s * .3]))] } }),
  // a four-poster bed that has learnt to walk, and what is still lying in it
  palefever: () => ({ base: 'quad', add: {
    body: [box(1.5, .2, 2.0, [0, .28, 0], P), box(1.4, .24, 1.85, [0, .48, 0], S), box(1.5, 1.0, .12, [0, .85, -.98], P), box(1.5, .5, .1, [0, .5, .98], P), ...round(4, a => cyl(.06, .08, 1.9, [Math.sign(Math.cos(a + .78)) * .72, 1.25, Math.sign(Math.sin(a + .78)) * .96], P, undefined, 7)), ...round(4, a => ico(.08, [Math.sign(Math.cos(a + .78)) * .72, 2.28, Math.sign(Math.sin(a + .78)) * .96], GL, undefined, 1)),
      box(1.6, .08, .16, [0, 2.16, -.98], P), box(1.6, .08, .16, [0, 2.16, .98], P), ...both(s => box(.12, .08, 2.0, [s * .74, 2.16, 0], P)), ...both(s => box(.03, 1.5, .42, [s * .76, 1.38, -.72], S, [0, 0, s * .05])), ...both(s => box(.3, 1.45, .03, [s * .56, 1.4, -.9], S)),
      ico(.36, [0, .72, .1], S, [1.2, .55, 1.6], 1), ico(.2, [0, .82, -.62], GL, [1, .9, 1], 1), box(.62, .16, .36, [0, .64, -.7], S), ...[0, 1, 2, 3, 4].map(i => ico(.1 + (i % 2) * .04, [Math.sin(i * 2.4) * .42, .78, -.1 + i * .2], GL, undefined, 1)), ...both(s => cyl(.06, .05, .7, [s * .5, .66, .1], S, [1.2, 0, s * .6], 6))] } }),
  // a hand, and nothing behind it, holding the pen that made the ground you stand on
  blankhand: () => ({ base: 'float', add: {
    body: [box(.86, .26, .82, [0, .5, -.12], P, [.22, 0, 0]), box(.7, .2, .5, [0, .6, -.2], P, [.1, 0, 0]), cyl(.24, .33, .7, [0, .78, -.78], P, [-1.0, 0, 0], 10), cyl(.36, .42, .34, [0, 1.0, -1.1], S, [-1.0, 0, 0], 10), cyl(.43, .43, .03, [0, .9, -.95], GL, [-1.0, 0, 0], 10),
      ...[-1.5, -.5, .5, 1.5].map(i => { const L = i === .5 ? .52 : i === -1.5 ? .38 : .47, x = i * .215, d = i > 0 ? .25 : .45; return [ico(.13, [x, .47, .3], P, undefined, 1), cyl(.085, .105, L, [x * 1.05, .42 - Math.sin(d) * L * .4, .34 + L * .45], P, [1.571 + d, 0, 0], 8), ico(.092, [x * 1.08, .4 - Math.sin(d) * L, .36 + L * .9], P, undefined, 1), cyl(.055, .08, L * .8, [x * 1.08 - i * .015, .3 - Math.sin(d) * L - .1, .42 + L * 1.05], P, [2.55, 0, 0], 8), box(.08, .025, .1, [x * 1.08 - i * .015, .3 - Math.sin(d) * L - .14, .53 + L * 1.05], S, [.95, 0, 0])]; }).flat(),
      ico(.15, [.46, .42, -.08], P, undefined, 1), cyl(.1, .13, .46, [.58, .3, .16], P, [1.9, 0, -.25], 8), ico(.105, [.62, .2, .38], P, undefined, 1), cyl(.065, .095, .4, [.5, .08, .55], P, [2.1, 0, .55], 8),
      cyl(.03, .045, 2.5, [.42, .62, .42], S, [-.5, 0, -.3], 6), cone(.075, .34, [.09, -.52, 1.02], GL, [-.5 + Math.PI, 0, -.3], 6), ...[0, 1, 2, 3, 4, 5].flatMap(i => both(k => box(.3 - i * .035, .19, .02, [.6 + i * .055 + k * (.14 - i * .015), 1.1 + i * .16, .15 - i * .09], S, [-.5, 0, -.3 + k * .5])))] } }),
  // a smith with an anvil on her shoulder and nine fingers left to lift it with
  berthe: () => ({ base: 'brute', add: {
    head: [box(.3, .32, .07, [0, .06, .2], S), box(.2, .04, .03, [0, .1, .25], GL), ...round(7, a => cone(.05, .3, [Math.cos(a) * .13, .26, Math.sin(a) * .13 - .04], S, [Math.sin(a) * .5 - .4, 0, -Math.cos(a) * .5], 4)), box(.1, .5, .08, [0, .02, -.22], S, [.3, 0, 0])],
    body: [box(.74, .86, .06, [0, -.16, .38], P), box(.5, .05, .03, [0, .1, .42], GL), ...both(s => box(.09, .6, .06, [s * .28, .4, .34], S)), box(.86, .24, .4, [-.34, .78, -.06], S), cone(.17, .5, [-1.0, .78, -.06], S, [0, 0, 1.57], 6), box(.36, .2, .28, [-.3, .58, -.06], S), ...both(s => cyl(.05, .05, .5, [s * .4, -.3, .1], S, [0, 0, .2], 5))],
    armR: [cyl(.05, .06, 1.7, [0, -.5, .3], S, [1.2, 0, 0], 6), box(.62, .46, .46, [0, -.2, 1.06], P, [1.2, 0, 0]), box(.66, .1, .5, [0, -.06, 1.02], GL, [1.2, 0, 0])] } }),
  // poured before anybody had decided what it was for: seams, sprues, and one arm that never came out right
  firstcast: () => ({ base: 'golem', add: {
    head: [ico(.24, [0, .14, 0], P, [1, .8, 1], 0), box(.26, .05, .05, [0, .14, .2], GL), ...round(5, a => cyl(.03, .05, .5, [Math.cos(a) * .15, .42, Math.sin(a) * .15], S, [Math.sin(a) * .4, 0, -Math.cos(a) * .4], 5))],
    body: [box(.05, 1.1, .9, [0, .15, 0], GL), ...both(s => [box(.46, .3, .6, [s * .46, .62, 0], P, [0, 0, s * .2]), cyl(.09, .12, .7, [s * .34, .98, -.2], S, [-.3, 0, s * -.3], 6), box(.06, .5, .07, [s * .28, .14, .42], GL, [0, 0, s * .4])]).flat(), box(.56, .12, .12, [0, -.2, .42], S), ico(.2, [0, .22, .4], GL, [1, 1.3, .6], 1)],
    armL: [box(.5, .56, .5, [0, -.62, 0], P), ...round(4, a => cone(.09, .36, [Math.cos(a) * .16, -1.0, Math.sin(a) * .16], GL, [Math.PI, 0, 0], 4))], armR: [cyl(.14, .3, .8, [0, -.5, 0], S, undefined, 7), ico(.36, [0, -.9, 0], GL, [1, .7, 1], 1)] } }),
  // a clockmaker with the works on his back and a hand of the great clock for a cane
  verge: () => ({ base: 'human', add: {
    head: [cyl(.17, .19, .34, [0, .42, 0], S, undefined, 12), cyl(.3, .3, .035, [0, .26, 0], S, undefined, 14), tor(.075, .018, [.08, .06, .19], GL, undefined, 12), cyl(.06, .06, .02, [.08, .06, .19], GL, [1.57, 0, 0], 10)],
    body: [cyl(.62, .62, .06, [0, .36, -.34], P, [1.57, 0, 0], 24), tor(.62, .05, [0, .36, -.36], S, undefined, 24), ...round(12, (a, i) => box(i % 3 ? .03 : .06, i % 3 ? .1 : .17, .04, [Math.cos(a) * .5, .36 + Math.sin(a) * .5, -.4], GL, [0, 0, a - 1.57])), box(.05, .46, .03, [.1, .5, -.42], S, [0, 0, -.4]), box(.05, .3, .03, [-.1, .4, -.42], S, [0, 0, 1.1]), box(.5, .62, .05, [0, -.2, -.14], S)],
    armR: [box(.05, 1.7, .05, [-.03, -.5, .3], P, [.25, 0, 0]), cone(.12, .34, [-.03, .42, .53], GL, [.25, 0, 0], 4)] },
    own: [part('cape', 0, 1.2, -.12, ...rags(.6, 1.1, 5))] }),
  // a dial with nobody behind it. The thirteenth number is an eye
  thirteenth: () => ({ base: 'float', add: { body: [box(1.25, .05, .1, [.5, -.3, 0], P), cone(.13, .36, [1.2, -.3, 0], GL, [0, 0, -1.57], 4), box(.1, .05, .8, [0, -.25, .3], S), cone(.13, .3, [0, -.25, .8], S, [1.57, 0, 0], 4), ico(.27, [0, .3, 0], P, [1, 1.25, 1], 1), ico(.17, [0, .3, .2], GL, [1, 1.2, .5], 1), ...round(9, (a, i) => cone(.07, .5 + i % 3 * .16, [Math.cos(a) * .4, -.32, Math.sin(a) * .4], S, [Math.PI, 0, 0], 4))] }, own: [part('orbit', 0, 1.1, 0, tor(1.35, .07, [0, 0, 0], P, [1.57, 0, 0], 40), tor(1.0, .04, [0, .12, 0], S, [1.57, 0, 0], 32), ...round(13, (a, i) => i ? box(.07, .1, i % 3 ? .2 : .34, [Math.cos(a) * 1.18, .06, Math.sin(a) * 1.18], i % 3 ? S : P, [0, -a + 1.57, 0]) : ico(.24, [Math.cos(a) * 1.35, .12, Math.sin(a) * 1.35], GL, [1, 1.3, 1], 1)))] }),
  // a captain with half his ship still on him
  vane: () => ({ base: 'human', add: {
    head: [cyl(.2, .24, .12, [0, .28, 0], S, undefined, 9), ...both(s => box(.42, .2, .04, [s * .12, .34, s * .08], S, [0, s * .5, s * .2])), box(.1, .1, .03, [0, .34, .24], GL), ...round(7, (a, i) => cone(.025, .24, [Math.cos(a * .5) * .13, -.06 - i % 2 * .05, .13], GL, [3.0, 0, 0], 4))],
    body: [...both(s => box(.26, .06, .3, [s * .33, .52, 0], GL)), box(.56, .7, .05, [0, -.16, -.2], P), ...[-.6, 0, .6].map(k => box(.09, 1.25, .06, [k * .7, .55, -.34], S, [-.25, 0, k * -.7])), ...round(8, (a, i) => ico(.06 + i % 3 * .025, [Math.cos(a) * .3, -.1 + i % 4 * .15, Math.sin(a) * .22], i % 2 ? GL : P, undefined, 0))],
    armL: [cyl(.05, .05, .2, [.05, -.62, .04], S, undefined, 6), tor(.11, .03, [.05, -.78, .1], GL, [0, 1.57, 0], 10)] },
    own: [part('cape', 0, 1.28, -.18, ...rags(.8, 1.25, 8))] }),
  // a queen whose skirt is the sea floor, with arms that were never hers
  keelqueen: () => ({ base: 'robed', add: {
    body: [cyl(.28, .82, .7, [0, -.2, 0], P, undefined, 14), ...round(12, (a, i) => cone(.11 - i % 2 * .03, .6 + i % 3 * .12, [Math.cos(a) * .72, -.4, Math.sin(a) * .72], i % 2 ? P : S, [Math.sin(a) * 1.45, 0, -Math.cos(a) * 1.45], 5)), ...round(16, (a, i) => ico(.05, [Math.cos(a) * (.42 + i % 3 * .1), -.12 - i % 3 * .16, Math.sin(a) * (.42 + i % 3 * .1)], GL, undefined, 0)), box(.08, 1.2, .1, [0, .35, -.26], S)],
    head: [ico(.2, [0, .16, .02], P, [.85, 1.2, .8], 1), ...fan(9, 2.5, (a, k) => { const g = cone(.05, .7 - k * .2, [0, .5, 0], k < .2 ? GL : P, undefined, 5); g.rotateZ(-a); g.translate(0, .16, -.08); return g; }), tor(.24, .035, [0, .3, 0], S, [1.57, 0, 0], 16)],
    armL: [cone(.2, .5, [.1, -.46, .06], P, [-.2, 0, .2], 9)], armR: [cone(.2, .5, [-.1, -.46, .06], P, [-.2, 0, -.2], 9)] },
    own: [part('orbit', 0, 1.2, 0, ...round(7, (a, i) => { const g = i % 2 ? tor(.16, .05, [0, 0, 0], S, undefined, 10) : ico(.13, [0, 0, 0], P, [1, 1.3, .8], 0); g.rotateY(-a); g.translate(Math.cos(a) * 1.25, Math.sin(i * 2.1) * .4, Math.sin(a) * 1.25); return g; })), part('cape', 0, 1.3, -.2, ...rags(.95, 1.45, 11))] }),
  // every costume at once, and a crown of masks that take turns looking at you
  orsolya: () => ({ base: 'robed', add: {
    body: [cyl(.3, .78, .7, [0, -.18, 0], P, undefined, 12), tor(.72, .05, [0, -.5, 0], GL, [1.57, 0, 0], 20), tor(.5, .035, [0, -.02, 0], GL, [1.57, 0, 0], 16), ...round(12, (a, i) => cone(.08, .24, [Math.cos(a) * .25, .62, Math.sin(a) * .25], i % 2 ? GL : S, [Math.sin(a) * 1.4, 0, -Math.cos(a) * 1.4], 4))],
    head: [box(.25, .26, .04, [0, .14, .15], GL), ...fan(7, 2.4, (a, k) => { const g = ico(.13, [0, .52, 0], k < .5 ? GL : P, [.8, 1.1, .35], 1); g.rotateZ(-a); g.translate(0, .16, -.1); return g; })],
    armL: [cone(.2, .5, [.1, -.46, .06], P, [-.2, 0, .2], 9)], armR: [cone(.2, .5, [-.1, -.46, .06], P, [-.2, 0, -.2], 9)] },
    own: [part('orbit', 0, 1.35, 0, ...round(6, (a, i) => { const g = ico(.17, [0, 0, 0], i % 2 ? GL : P, [.8, 1.15, .3], 1); g.rotateY(-a + 1.57); g.translate(Math.cos(a) * 1.1, Math.sin(i * 2.2) * .22, Math.sin(a) * 1.1); return g; })), part('cape', 0, 1.26, -.18, ...rags(.9, 1.4, 10))] }),
  // rows upon rows of faces, wrapped in the curtain they watched
  fullhouse: () => ({ base: 'float', add: {
    body: [ico(.55, [0, .2, 0], S, [1.2, 1, 1], 1), ...[0, 1, 2].flatMap(r => round(7 - r, (a, i) => { const g = ico(.15 - r * .015, [0, 0, 0], (i + r) % 4 ? (i % 2 ? P : S) : GL, [.85, 1.15, .45], 1); g.rotateY(-a + 1.57); g.translate(Math.cos(a) * (.68 - r * .13), .02 + r * .32, Math.sin(a) * (.68 - r * .13)); return g; })), ...round(14, (a, i) => box(.2, 1.1, .05, [Math.cos(a) * .74, -.62, Math.sin(a) * .74], i % 2 ? P : S, [0, -a + 1.57, 0]))],
    head: [ico(.26, [0, .34, .04], P, [.85, 1.2, .5], 2), ...both(s => ico(.05, [s * .1, .4, .15], GL, [1.3, .8, .5], 0)), tor(.5, .04, [0, .34, -.12], GL, undefined, 24)] },
    own: [part('orbit', 0, 1.5, 0, ...round(10, (a, i) => { const g = ico(.13, [0, 0, 0], i % 5 ? P : GL, [.85, 1.15, .35], 1); g.rotateY(-a + 1.57); g.translate(Math.cos(a) * 1.5, Math.sin(i * 1.7) * .5, Math.sin(a) * 1.5); return g; }))] }),
  // a commander with four broken standards on his back and nobody to hand them to
  corvane: () => ({ base: 'human', add: {
    body: [...both(s => ico(.23, [s * .33, .5, 0], S, [1.25, .8, 1.25], 0)), box(.5, .36, .06, [0, .26, .17], S), ico(.1, [0, .28, .22], GL, [1, 1.3, .5], 0), ...[-1.5, -.5, .5, 1.5].flatMap(k => [rod([k * .1, .1, -.22], [k * .42, 1.5 - Math.abs(k) * .14, -.42], .028, .02, S, 5), box(.28, k === .5 ? .2 : .44, .025, [k * .42 + .13, 1.3 - Math.abs(k) * .14, -.42], k === .5 ? S : GL)])],
    head: [cyl(.17, .21, .22, [0, .18, 0], S, undefined, 8), box(.2, .03, .03, [0, .16, .19], GL), box(.04, .26, .42, [0, .38, -.06], GL)],
    armL: [box(.07, .95, .56, [.13, -.5, .1], P, [0, .2, 0]), ...[-.28, 0, .28].map(y => ico(.05, [.18, -.5 + y, .12], GL, undefined, 0))], armR: [ico(.13, [-.05, -.5, .05], S, undefined, 0)] },
    own: [part('cape', 0, 1.28, -.18, ...rags(.8, 1.2, 8))] }),
  // a siege engine that both sides built, still pointed both ways
  armistice: () => ({ base: 'golem', add: {
    body: [...both(s => [cyl(.13, .17, .9, [s * .3, .92, .1], S, [1.25, 0, s * .12], 9), tor(.15, .035, [s * .33, 1.02, .5], GL, [0, 0, 0], 12)]), ...both(s => cyl(.11, .14, .7, [s * .2, .84, -.4], S, [-1.15, 0, 0], 8)), ...round(8, a => cone(.05, .3, [Math.cos(a) * .42, .16, Math.sin(a) * .34], P, [Math.sin(a) * 1.4, 0, -Math.cos(a) * 1.4], 4)), box(.5, .62, .04, [0, .36, .29], P, [.06, 0, 0]), box(.36, .02, .02, [0, .5, .32], GL), box(.36, .02, .02, [0, .4, .32], GL), box(.36, .02, .02, [0, .3, .32], GL)],
    head: [box(.34, .1, .32, [0, .2, .02], P), rod([0, .24, 0], [0, .95, 0], .025, .02, S, 5), box(.42, .3, .025, [.21, .78, 0], GL)] },
    own: [part('orbit', 0, 1.3, 0, ...round(6, (a, i) => ico(.11, [Math.cos(a) * 1.25, Math.sin(i * 2.4) * .3, Math.sin(a) * 1.25], i % 2 ? GL : S, undefined, 0)))] }),
  // nothing at all, wearing a crown of what it covers
  unlit: () => ({ base: 'robed', add: {
    body: [ico(.44, [0, .3, 0], P, [1, 1.25, .8], 1), ...both(s => [cone(.16, .8, [s * .5, .62, -.05], P, [0, 0, s * -1.05], 5), cone(.1, .6, [s * .42, .3, -.08], S, [0, 0, s * -1.35], 4)]), tor(.5, .022, [0, .3, 0], GL, [1.3, .2, 0], 24)],
    head: [ico(.3, [0, .16, 0], P, undefined, 2), tor(.62, .035, [0, .2, -.14], GL, undefined, 30), ...round(20, (a, i) => cone(.024, i % 5 ? .22 : .62, [Math.cos(a) * (i % 5 ? .76 : .94), .2 + Math.sin(a) * (i % 5 ? .76 : .94), -.14], GL, [0, 0, a - 1.57], 3))],
    armL: [...[-.07, 0, .07].map(x => cone(.03, .5, [x, -.8, .1], GL, [Math.PI, 0, x * 3], 3))], armR: [...[-.07, 0, .07].map(x => cone(.03, .5, [x, -.8, .1], GL, [Math.PI, 0, x * 3], 3))] },
    own: [part('cape', 0, 1.24, -.18, ...rags(1, 1.5, 11)), part('orbit', 0, 1.2, 0, ...round(6, (a, i) => ico(i % 2 ? .06 : .13, [Math.cos(a) * 1.3, Math.sin(i * 2.4) * .35, Math.sin(a) * 1.3], i % 2 ? GL : P, undefined, 1)))] }),
  // a hunter in a wolf's skin, horn at his hip, and three leads that end in nothing
  orrin: () => ({ base: 'human', add: {
    body: [...both(s => ico(.17, [s * .27, .48, -.02], S, [1.2, .8, 1.2], 0)), ...round(7, a => cone(.07, .3, [Math.cos(a) * .24, .5, Math.sin(a) * .2], P, [Math.sin(a) * .9, 0, -Math.cos(a) * .9], 4)), box(.5, .07, .32, [0, .02, 0], S), tor(.12, .04, [.26, -.02, .1], GL, [0, .4, 0], 9), cone(.07, .26, [.32, .1, .16], GL, [.4, 0, -.8], 6)],
    head: [box(.32, .12, .34, [0, .28, .02], P, [.15, 0, 0]), box(.16, .09, .2, [0, .25, .24], P, [.15, 0, 0]), ...both(s => cone(.06, .16, [s * .12, .4, -.04], P, [-.2, 0, s * -.2], 4)), ...both(s => ico(.03, [s * .06, .31, .28], GL, undefined, 0))],
    armL: [...[-.05, 0, .05].map(x => rod([x, -.62, .06], [x * 5, -1.25, .75], .012, .006, GL, 3))] },
    own: [part('cape', 0, 1.24, -.16, ...rags(.7, 1.05, 7))] }),
  // all antler, and the light caught between the tines
  whitehart: () => ({ base: 'quad', add: {
    body: [...round(11, (a, i) => cone(.06, .3 + i % 3 * .06, [Math.cos(a) * .2, .2 + Math.sin(a) * .18, .3], P, [-.6, 0, -Math.cos(a)], 4)), ico(.16, [0, .32, .36], P, [.8, 1.7, .9], 0), ...[0, 1, 2].map(i => ico(.045, [0, .42 - i * .03, .1 - i * .17], GL, undefined, 0))],
    head: [...both(s => [rod([s * .07, .14, -.02], [s * .42, .55, -.22], .06, .045, S, 5), rod([s * .42, .55, -.22], [s * .5, 1.05, -.05], .045, .03, S, 5), rod([s * .5, 1.05, -.05], [s * .32, 1.45, .12], .03, .008, S, 4), ...[[.2, .28, .34, .62, .12], [.34, .45, .66, .62, .02], [.44, .7, .8, .95, 0], [.49, .95, .72, 1.3, .05], [.42, 1.2, .5, 1.6, .02]].map(q => rod([s * q[0], q[1], -.15], [s * q[2], q[3], q[4]], .034, .008, S, 4)), ...[[.66, .62, .02], [.8, .95, 0], [.72, 1.3, .05], [.5, 1.6, .02], [.32, 1.45, .12]].map(q => ico(.035, [s * q[0], q[1], q[2]], GL, undefined, 0))]), box(.11, .09, .2, [0, .02, .28], S)],
    tail: [ico(.11, [0, .1, -.16], P, [.8, 1, 1.6], 0)] },
    own: [part('orbit', 0, 1.7, .2, ...round(7, (a, i) => ico(.045, [Math.cos(a) * .75, Math.sin(i * 2.4) * .3, Math.sin(a) * .75], GL, undefined, 0)))] }),
  // a walking furnace: a door in his belly, a chimney on his back, and a blowpipe that is still hot
  glazier: () => ({ base: 'golem', add: {
    body: [cyl(.46, .56, .7, [0, .42, .02], S, undefined, 9), tor(.26, .06, [0, .42, .5], P, undefined, 12), cyl(.23, .23, .06, [0, .42, .51], GL, [1.57, 0, 0], 12), ...[-.12, 0, .12].map(x => box(.03, .44, .04, [x, .42, .56], S)), cyl(.12, .17, .75, [.2, 1.1, -.32], P, [-.15, 0, -.12], 7), cyl(.14, .14, .07, [.25, 1.5, -.38], GL, [-.15, 0, -.12], 7), ...round(8, a => ico(.05, [Math.cos(a) * .5, .74, Math.sin(a) * .5], P, undefined, 0)), ...both(s => ico(.21, [s * .46, .86, 0], P, [1, .8, 1.1], 0))],
    head: [box(.34, .16, .1, [0, .1, .15], S), ...both(s => cyl(.07, .07, .06, [s * .09, .1, .21], GL, [1.57, 0, 0], 9)), cone(.26, .22, [0, .3, 0], P, undefined, 8), ...both(s => box(.08, .3, .06, [s * .13, -.14, .12], P, [.1, 0, s * .2]))],
    armR: [rod([-.1, -.5, -.5], [-.1, -.95, 1.35], .045, .035, P, 6), ico(.21, [-.1, -1, 1.5], GL, [1, 1, 1.2], 1)], armL: [box(.36, .1, .36, [.09, -.7, .04], GL, [0, .2, 0]), box(.4, .16, .4, [.09, -.9, .04], S, [0, .2, 0])] },
    own: [part('orbit', 0, 1.35, 0, ...round(6, (a, i) => ico(i % 2 ? .07 : .12, [Math.cos(a) * 1.15, Math.sin(i * 2.4) * .25, Math.sin(a) * 1.15], i % 2 ? P : GL, undefined, 1)))] }),
  mirror: () => ({ base: 'human', add: {
    body: [...fan(9, 1.9, (a, k) => { const g = box(.12, .55 - k * .16, .025, [0, .62 - k * .08, 0], k < .35 ? P : S, [0, .3, 0]); g.rotateZ(-a); g.translate(0, .42, -.26); return g; }), tor(.34, .02, [0, .42, -.25], GL, [0, 0, 0], 14), box(.2, .3, .05, [0, .26, .22], P, [0, 0, .785])],
    head: [box(.24, .3, .05, [0, .14, .17], P, [0, 0, 0]), box(.018, .3, .055, [.03, .14, .175], GL, [0, 0, .25]), ...fan(5, .8, (a, k) => { const g = cone(.035, .34 - k * .1, [0, .33, 0], k < .2 ? GL : P, undefined, 4); g.rotateZ(-a); return g; })] },
    own: [part('cape', 0, 1.24, -.18, ...rags(.66, 1.1, 5)), part('orbit', 0, 1.05, 0, ...round(7, (a, i) => { const g = box(.15, .26, .015, [0, 0, 0], i % 3 ? P : GL, [.2, .6 + i, .4]); g.translate(Math.cos(a) * .85, Math.sin(i * 2.4) * .3, Math.sin(a) * .85); return g; }))] }),
  // all five at once: a face of glass, a seam down the middle, three tempers, a pair of scales, and the dead around its feet
  whole: () => ({ base: 'golem', add: {
    body: [box(.03, .96, .3, [.02, .48, .085], GL, [0, 0, .1]), ...[-.02, .2, .42, .64, .86].map((y, i) => box(.34, .035, .36, [.02, y, .07], S, [0, 0, i % 2 ? .22 : -.22])), ...fan(9, 1.7, (a, k) => { const g = box(.11, .62 - k * .18, .03, [0, .72 - k * .08, 0], k < .3 ? S : P, [0, .3, 0]); g.rotateZ(-a); g.rotateX(-.2); g.translate(0, .52, -.3); return g; }), ...both(s => [box(.3, .16, .3, [s * .52, 1.02, 0], P, [0, 0, s * -.25]), spike(.06, .4, s * .58, 1.08, 0, s > 0 ? 0 : Math.PI, .6, S)]), tor(.36, .025, [0, .5, .04], S, [1.57, 0, 0], 16)],
    head: [box(.3, .34, .05, [0, .14, .2], P), box(.02, .34, .06, [.02, .14, .205], GL, [0, 0, .12]), ...fan(5, 1, (a, k) => { const g = cone(.045, .44 - k * .14, [0, .4, 0], P, undefined, 4); g.rotateZ(-a); return g; })],
    armL: [cyl(.02, .02, .4, [.1, -1, .04], GL, undefined, 5), cyl(.17, .1, .05, [.1, -1.2, .04], P, undefined, 9)], armR: [ico(.13, [-.1, -.92, .04], P, undefined, 0), ...round(4, a => { const g = cone(.03, .2, [0, .2, 0], S, undefined, 4); g.rotateX(a); g.translate(-.1, -.92, .04); return g; })] },
    own: [part('orbit', 0, 1.25, 0, ...round(5, (a, i) => { const x = Math.cos(a) * 1.25, z = Math.sin(a) * 1.25; return i === 0 ? [box(.2, .34, .03, [x, 0, z], P, [.2, a, .3])] : i === 1 ? [tor(.17, .03, [x, .05, z], S, [.4, a, 0], 12)] : i === 2 ? [ico(.1, [x, 0, z], GL, [.8, 1.4, .8], 0)] : i === 3 ? [cone(.14, .26, [x, 0, z], S, [Math.PI, 0, 0], 4), cone(.14, .26, [x, .24, z], P, undefined, 4)] : [ico(.15, [x, .04, z], P, [1, 1.1, 1], 1), box(.05, .05, .05, [x * 1.1, .05, z * 1.1], GL)]; }))] }),
  // a wound with stitches in it
  seam: () => ({ base: 'float', add: {
    body: [box(.1, 1.9, .03, [0, .36, -.3], GL, [0, 0, .07]), box(.2, 1.3, .02, [0, .36, -.31], GL, [0, 0, .07], 1), ...[-.42, -.18, .06, .3, .54, .78, 1.02].map((y, i) => box(.5 - Math.abs(i - 3) * .06, .035, .045, [.02, y, -.28], S, [0, 0, i % 2 ? .3 : -.3])), ...both(s => rags(.3, .9, 2).map(g => { g.rotateZ(s * .35); g.translate(s * .3, .42, -.12); return g; }))],
    head: [...fan(5, 1.3, a => { const g = cone(.03, .36, [0, .32, 0], S, undefined, 3); g.rotateZ(-a); g.translate(0, .08, -.06); return g; }), box(.02, .3, .04, [0, .1, .17], GL)] },
    own: [part('orbit', 0, .95, 0, (() => { const g = tor(.92, .022, [0, 0, 0], GL, [1.57, 0, 0], 26); g.rotateX(.4); return g; })(), (() => { const g = tor(.72, .018, [0, 0, 0], S, [1.57, 0, 0], 22); g.rotateZ(.55); return g; })(), ...round(6, a => cone(.03, .24, [Math.cos(a) * .92, -Math.sin(a) * .36, Math.sin(a) * .86], P, [0, 0, 1], 4)))] }),
  // three storms, three heads
  spectrum: () => ({ base: 'golem', add: {
    body: [...both(s => [box(.24, .22, .22, [s * .5, .98, .06], S, [.1, s * .3, s * -.2]), box(.16, .04, .05, [s * .53, 1, .18], GL, [.1, s * .3, 0]), spike(.05, .34, s * .54, 1.06, 0, s > 0 ? 0 : Math.PI, .5, P)]), ...fan(5, .9, (a, k) => { const g = cone(.08, .7 - k * .25, [0, .42, 0], k < .3 ? GL : P, undefined, 5); g.rotateZ(-a); g.rotateX(-.35); g.translate(0, .74, -.24); return g; })],
    head: [...fan(3, .7, a => { const g = cone(.05, .34, [0, .3, 0], P, undefined, 4); g.rotateZ(-a); return g; })],
    armL: [ico(.13, [.1, -.9, .04], GL, undefined, 0)], armR: [ico(.13, [-.1, -.9, .04], GL, undefined, 0)] },
    own: [part('orbit', 0, 1.35, 0, ...round(3, a => [ico(.15, [Math.cos(a) * 1.05, 0, Math.sin(a) * 1.05], GL, [.8, 1.5, .8], 0), (() => { const g = tor(.21, .02, [0, 0, 0], S, [0, 0, 0], 9); g.rotateY(-a); g.translate(Math.cos(a) * 1.05, 0, Math.sin(a) * 1.05); return g; })()]))] }),
};
/** a mirrored copy has its faces inside out: turn them back */
function flip(g: G) { const p = g.attributes.position.array as Float32Array; for (let i = 0; i < p.length; i += 9) for (let k = 0; k < 3; k++) { const q = p[i + 3 + k]; p[i + 3 + k] = p[i + 6 + k]; p[i + 6 + k] = q; } g.computeVertexNormals(); }
const BASE: Record<string, Shape> = {}; export const baseOf = (key: string): Shape => BASE[key] || (key as Shape);
/** the drawing key for a Boss: its own body if it has one */
export const bossKey = (id: string, shape: Shape): string => DRESS[id] ? 'boss:' + id : shape;
export function bossParts(key: string): Part[] {
  const d = DRESS[key.slice(5)](); BASE[key] = d.base; const own = new Set(d.own?.map(p => p.fn));
  return [...shapeParts(d.base).filter(p => !own.has(p.fn)).map(p => d.add?.[p.fn] ? { ...p, geo: M(p.geo, ...d.add[p.fn]!) } : p), ...(d.own || [])];
}
