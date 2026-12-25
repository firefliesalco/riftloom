/** The back curtain of a Stage: real cloth, in two halves that draw aside while the play is on */
import * as T from 'three';
const N = 40, H = 3.9, R0 = 7.35, HALF = 1.38;
export class Curtains {
  pool: { g: T.Group; m: T.Mesh[]; rail: T.Mesh; open: number }[] = []; mat = new T.MeshStandardMaterial({ color: 0x8a1030, roughness: .82, side: T.DoubleSide, emissive: 0x3a0412, emissiveIntensity: .7, flatShading: true }); gold = new T.MeshStandardMaterial({ color: 0xc89a48, roughness: .4, metalness: .5, emissive: 0x4a3208 });
  constructor(public scene: T.Object3D) {}
  private make() { const g = new T.Group(), m: T.Mesh[] = []; for (let s = 0; s < 2; s++) { const b = new T.BufferGeometry(); b.setAttribute('position', new T.BufferAttribute(new Float32Array((N + 1) * 6), 3)); const ix: number[] = []; for (let i = 0; i < N; i++) ix.push(i * 2, i * 2 + 1, i * 2 + 2, i * 2 + 2, i * 2 + 1, i * 2 + 3); b.setIndex(ix); const q = new T.Mesh(b, this.mat); q.frustumCulled = false; g.add(q); m.push(q); } const rail = new T.Mesh(new T.TorusGeometry(R0, .1, 5, 40, HALF * 2), this.gold); rail.rotation.x = Math.PI / 2; rail.rotation.z = -Math.PI / 2 - HALF; rail.position.y = H; g.add(rail); for (const a of [-HALF, HALF]) { const p = new T.Mesh(new T.CylinderGeometry(.11, .15, H + .5, 7), this.gold); p.position.set(Math.sin(a) * R0, (H + .5) / 2, -Math.cos(a) * R0); g.add(p); } this.scene.add(g); return { g, m, rail, open: 0 }; }
  draw(L: { x: number; y: number; act: number }[], dt: number, t: number) {
    let n = 0; for (const f of L) { if (f.act >= 3 || n > 3) continue; const c = this.pool[n] ||= this.make(); n++; c.g.visible = true; c.g.position.set(f.x, 0, f.y); c.open += ((f.act >= 0 ? 1 : 0) - c.open) * Math.min(1, dt * 2.2); const w = HALF * (1 - c.open * .62);
      c.m.forEach((q, s) => { const p = q.geometry.getAttribute('position') as T.BufferAttribute, d = s ? 1 : -1; for (let i = 0; i <= N; i++) { const u = i / N, a = d * (HALF - u * w), fold = Math.sin(i * 1.57 + .4) * (.16 + c.open * .16) + Math.sin(t * 1.4 + i * .5) * .04, r0 = R0 + fold * .6, r1 = R0 + fold * 1.3; p.setXYZ(i * 2, Math.sin(a) * r0, H, -Math.cos(a) * r0); p.setXYZ(i * 2 + 1, Math.sin(a) * r1, .02, -Math.cos(a) * r1); } p.needsUpdate = true; q.geometry.computeVertexNormals(); }); }
    for (let i = n; i < this.pool.length; i++) { this.pool[i].g.visible = false; this.pool[i].open = 0; }
  }
}
