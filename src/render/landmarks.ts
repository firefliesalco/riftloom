import * as T from 'three';
import { GL, M, P, S, box, cone, cyl, ico, tor } from './models.ts';
import { rod, round, spike } from './bosses.ts';
/** What stands in the middle of a league's place, so that each can be told from the others across the field: cloth-cutter's last, diving bell, rib cage, camera, sundial */
type G = T.BufferGeometry; type Look = { col: [string, string, string]; geo: () => G[]; turn?: number };
const both = (f: (s: 1 | -1) => G | G[]): G[] => [f(1), f(-1)].flat();
export const CENTRES: Record<string, Look> = {
  last: { col: ['#5a3a26', '#c79a66', '#ffcf8a'], geo: () => [
    cyl(.62, .74, .16, [0, .08, 0], P, undefined, 12), cyl(.09, .13, .95, [0, .6, 0], P, undefined, 8), box(.4, .2, .5, [0, 1.2, -.38], S), ico(.34, [0, 1.24, .02], S, [.72, .62, 1], 2), ico(.36, [0, 1.17, .5], S, [.8, .42, 1.15], 2), cyl(.17, .2, .42, [0, 1.48, -.34], S, [.12, 0, 0], 10), tor(.18, .025, [0, 1.62, -.32], GL, [1.6, 0, 0], 16), ...[0, 1, 2, 3].map(i => box(.2, .02, .03, [0, 1.44 - i * .035, -.06 + i * .13], GL)),
    ...both(s => rod([s * .16, .16, .78], [s * -.2, 1.5, .95], .03, .008, S, 4)), ...both(s => tor(.1, .025, [s * .2, .13, .74], P, [.2, 0, 0], 12)), ...round(5, (a, i) => cyl(.09, .09, .17, [Math.cos(a) * .52, .24, Math.sin(a) * .46], i % 2 ? S : GL, undefined, 9))] },
  undertow: { col: ['#7a5228', '#143c48', '#58f0de'], geo: () => [
    cyl(.52, .86, .95, [0, 1.12, 0], P, undefined, 18), ico(.54, [0, 1.6, 0], P, [1, .72, 1], 2), tor(.87, .07, [0, .66, 0], P, [1.57, 0, 0], 22), tor(.62, .035, [0, 1.42, 0], S, [1.57, 0, 0], 20), ...round(4, a => [cyl(.2, .2, .1, [Math.cos(a) * .69, 1.12, Math.sin(a) * .69], S, [1.57, 0, 0], 12), ico(.16, [Math.cos(a) * .73, 1.12, Math.sin(a) * .73], GL, undefined, 1)]), ...round(14, a => ico(.035, [Math.cos(a) * .84, .74, Math.sin(a) * .84], S, undefined, 0)), tor(.13, .04, [0, 2.06, 0], S, undefined, 12), ...round(3, a => [rod([Math.cos(a) * .74, .68, Math.sin(a) * .74], [Math.cos(a) * .92, 0, Math.sin(a) * .92], .05, .07, S)]), ...[0, 1, 2, 3].map(i => tor(.085, .022, [0, 2.2 + i * .13, 0], S, [0, i % 2 ? 1.57 : 0, 0], 8))] },
  marrow: { col: ['#4a4632', '#ddd4b2', '#cff59a'], geo: () => [
    ...[0, 1, 2, 3, 4].flatMap(i => both(s => { const g = tor(.62 - Math.abs(i - 2) * .06, .055, [0, 0, 0], S, undefined, 16, 2.7); g.rotateZ(-.1); g.rotateX(1.35); if (s < 0) g.scale(-1, 1, 1); g.translate(s * .06, .45 + i * .3, 0); return g; })), ...[0, 1, 2, 3, 4, 5, 6].map(i => ico(.11, [0, .28 + i * .25, -.6 + Math.abs(i - 3) * .04], S, [1.1, .75, 1], 0)), box(.13, 1.2, .07, [0, 1.05, .6], S), ico(.2, [0, 1.05, 0], GL, [1, 1.3, .9], 1), ...round(9, (a, i) => spike(.07, .3 + (i % 3) * .1, Math.cos(a) * .85, 0, Math.sin(a) * .85, a, .5, S)), ico(.18, [.7, .15, .5], S, [1, .9, 1.1], 1), ...both(s => ico(.045, [.7 + s * .07, .18, .66], P, undefined, 0))] },
  silverprint: { col: ['#2a2030', '#8d6a48', '#e2b8ff'], geo: () => [
    ...round(3, a => rod([Math.cos(a) * .1, 1.12, Math.sin(a) * .1], [Math.cos(a) * .72, 0, Math.sin(a) * .72], .045, .03, S)), box(.72, .62, .4, [0, 1.48, -.22], S), box(.78, .06, .46, [0, 1.82, -.22], P), ...[0, 1, 2, 3].map(i => box(.6 - i * .05, .52 - i * .05, .08, [0, 1.46, .04 + i * .11], P)), box(.46, .44, .06, [0, 1.46, .47], S), cyl(.17, .19, .2, [0, 1.46, .58], S, [1.57, 0, 0], 16), ico(.145, [0, 1.46, .67], GL, [1, 1, .4], 2), tor(.17, .025, [0, 1.46, .68], P, undefined, 18), box(.8, .5, .05, [0, 1.6, -.46], P, [-.35, 0, 0]), box(.84, .7, .04, [0, 1.25, -.52], P, [.12, 0, 0]), cyl(.025, .025, .5, [.52, 1.75, -.1], S, undefined, 5), box(.36, .05, .16, [.52, 2, -.1], S), ico(.13, [.52, 2.08, -.1], GL, [1.3, .6, .6], 1)] },
  strung: { col: ['#4a2c1e', '#c08a58', '#ffdca8'], turn: 0, geo: () => [
    cyl(1.5, 1.6, .12, [0, .06, 0], P, undefined, 22), ...round(11, (a, i) => box(.02, .02, 2.7, [Math.cos(a) * .02, .13, 0], S, [0, a, 0])).slice(0, 6), ...round(5, (a, i) => { const x = Math.cos(a) * 1.05, z = Math.sin(a) * 1.05; return i % 2 ? [rod([x, .16, z], [x * 1.25, .2, z * 1.05], .06, .05, S, 6), ico(.08, [x * 1.27, .21, z * 1.05], P, undefined, 1)] : [ico(.13, [x, .24, z], S, [1, 1.1, 1], 1), ico(.03, [x + .05, .27, z + .11], GL, undefined, 0)]; }), ...round(7, a => tor(.12, .012, [Math.cos(a) * .7, .14, Math.sin(a) * .62], GL, [1.57, 0, a], 12, 4))] },
  tithehour: { col: ['#5a4650', '#c39a5e', '#ff9d8a'], turn: 0, geo: () => [
    cyl(.95, 1.1, .16, [0, .08, 0], P, undefined, 20), cyl(.2, .34, .66, [0, .48, 0], P, undefined, 8), cyl(.78, .66, .12, [0, .86, 0], P, undefined, 24), tor(.72, .03, [0, .93, 0], S, [1.57, 0, 0], 28), ...round(12, (a, i) => { const g = box(i % 3 ? .03 : .055, .025, i % 3 ? .12 : .2, [0, 0, .58], i % 3 ? S : GL); g.rotateY(a); g.translate(0, .935, 0); return g; }), (() => { const g = cone(.42, .72, [0, .36, 0], S, undefined, 3); g.scale(.09, 1, 1); g.translate(0, .92, 0); return g; })(), ico(.05, [0, 1.67, 0], GL, undefined, 1), ...round(6, (a, i) => cyl(.09, .09, .04 + (i % 3) * .05, [Math.cos(a) * .88, .2, Math.sin(a) * .88], S, undefined, 10))] },
};
export class Centre {
  private pool: T.Mesh[] = []; private geo: G; private mat = new T.MeshStandardMaterial({ vertexColors: true, roughness: .55, metalness: .25 }); private turn: number;
  constructor(private scene: T.Scene, id: string) {
    const q = CENTRES[id]; this.geo = M(...q.geo()); this.turn = q.turn ?? .25; const [p, s, g] = q.col.map(c => new T.Color(c)), a = this.geo.attributes.color as T.BufferAttribute;
    for (let i = 0; i < a.count; i++) { const x = a.getX(i), y = a.getY(i), z = a.getZ(i) * 2.2; a.setXYZ(i, p.r * x + s.r * y + g.r * z, p.g * x + s.g * y + g.g * z, p.b * x + s.b * y + g.b * z); }
  }
  draw(sites: { x: number; y: number; st: number; seed: number }[], time: number) {
    let n = 0; for (const f of sites || []) { if (f.st === 9) continue; const m = this.pool[n] ??= (() => { const q = new T.Mesh(this.geo, this.mat); q.castShadow = q.receiveShadow = true; this.scene.add(q); return q; })(); n++; m.visible = true; m.position.set(f.x, 0, f.y); m.rotation.y = f.seed * .52 + (f.st === 0 ? Math.sin(time * .8) * this.turn : 0); m.scale.setScalar(1.15); }
    for (let i = n; i < this.pool.length; i++) this.pool[i].visible = false;
  }
}
