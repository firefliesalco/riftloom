import * as T from 'three'; import type { View } from './view.ts'; import { spot, STEP } from '../sim/road.ts';
/** the dark that follows the wagon on the Long Road: a bank of night over everything it has passed, with violet threads feeling ahead of it */
const N = 26, rnd = (a: number, b: number) => a + Math.random() * (b - a);
export class Dusk {
  mesh: T.InstancedMesh; o = new T.Object3D(); seen = 0;
  constructor(scene: T.Scene) {
    const c = document.createElement('canvas'); c.width = c.height = 128; const x = c.getContext('2d')!, g = x.createRadialGradient(64, 64, 6, 64, 64, 64); g.addColorStop(0, 'rgba(6,2,14,1)'); g.addColorStop(.55, 'rgba(8,3,20,.78)'); g.addColorStop(1, 'rgba(14,4,34,0)'); x.fillStyle = g; x.fillRect(0, 0, 128, 128); const t = new T.CanvasTexture(c); t.colorSpace = T.SRGBColorSpace;
    const geo = new T.PlaneGeometry(2, 2); geo.rotateX(-Math.PI / 2); this.mesh = new T.InstancedMesh(geo, new T.MeshBasicMaterial({ map: t, transparent: true, depthWrite: false, depthTest: false, fog: false, opacity: .8 }), N); this.mesh.frustumCulled = false; this.mesh.renderOrder = 6; this.mesh.visible = false; scene.add(this.mesh);
  }
  frame(v: View, dt: number) {
    const w = v.w, r = w.road; this.mesh.visible = !!r; if (!r) { this.seen = 0; return; } const t = v.time, all = r.phase === 'over'; let at = all ? r.s + 6 : r.dusk; this.seen += (at - this.seen) * Math.min(1, dt * (Math.abs(at - this.seen) > 20 ? 50 : 3)); at = this.seen; let n = 0;
    for (let i = 0; i < N; i++) { const s = at - 5.5 - i * 2.4; if (s < -26) break; const p = spot(r, s), q = r.path[0], d = r.path[Math.min(6, r.path.length - 1)]; let x = p.x, y = p.y; if (s < 0) { const l = Math.hypot(d.x - q.x, d.y - q.y) || 1; x = q.x + (d.x - q.x) / l * s; y = q.y + (d.y - q.y) / l * s; } this.o.position.set(x + Math.sin(t * .7 + i) * .5, 1.7, y + Math.cos(t * .6 + i * 2) * .5); this.o.rotation.set(0, i * 1.7 + t * .12, 0); this.o.scale.setScalar(7 + Math.sin(t * .9 + i * 1.3) * .5); this.o.updateMatrix(); this.mesh.setMatrixAt(n++, this.o.matrix); }
    this.mesh.count = n; this.mesh.instanceMatrix.needsUpdate = true; const f = spot(r, at), a = spot(r, at + 2), dx = a.x - f.x, dy = a.y - f.y, l = Math.hypot(dx, dy) || 1, ux = dx / l, uy = dy / l; if (at < 0 || Math.abs(f.x - v.cx) + Math.abs(f.y - v.cy) > 34) return;
    for (let i = Math.random() < 90 * dt ? 2 : 1; i > 0; i--) { const k = rnd(-4.5, 4.5), x = f.x - uy * k - ux * rnd(0, 2), y = f.y + ux * k - uy * rnd(0, 2); v.add.add(x, rnd(.1, 1.8), y, ux * rnd(1, 4), rnd(.3, 2), uy * rnd(1, 4), .72, .3, 1, .9, rnd(.4, .9), .22, .03, 0, .6); }
    for (let i = 0; i < 5; i++) { const k = (i - 2) * 1.7 + Math.sin(t * 1.3 + i * 2) * .5, L = 1.4 + Math.sin(t * 2.1 + i * 1.9) * .9; let x = f.x - uy * k - ux * 1.5, y = f.y + ux * k - uy * 1.5; for (let j = 0; j < 4; j++) { const h = Math.sin(t * 5 + i + j * 1.4) * .35, X = x + ux * L * .6 - uy * h, Y = y + uy * L * .6 + ux * h; v.rb.seg(x, .3 + j * .1, y, X, .4 + j * .1, Y, .2 - j * .04, .16 - j * .04, .6, .22, 1, .7 - j * .15, .55 - j * .15); x = X; y = Y; } }
    v.lampAt(f.x, f.y, new T.Color('#8a3aff'), 14, 9, .05, 1.6); void STEP;
  }
}
