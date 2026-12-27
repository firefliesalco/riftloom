import * as T from 'three';
import type { UndertowSite } from '../sim/undertow.ts';
export class UndertowLandmark {
  private mesh = new T.InstancedMesh(
    new T.ConeGeometry(0.32, 1.4, 5),
    new T.MeshStandardMaterial({
      color: '#45dfda',
      roughness: 0.39,
      metalness: 0.43,
      emissive: '#45dfda',
      emissiveIntensity: 0.48,
    }),
    64,
  );
  private matrix = new T.Object3D();
  constructor(scene: T.Scene) {
    this.mesh.frustumCulled = false;
    this.mesh.castShadow = true;
    this.mesh.count = 0;
    scene.add(this.mesh);
  }
  draw(sites: UndertowSite[], time: number) {
    const m = this.matrix;
    let count = 0;
    for (const f of sites) {
      if (f.st === 9) continue;
      const active = f.st === 0;
      for (let i = 0; i < 12 && count < 64; i++) {
        const a = (i * Math.PI) / 6 + (active ? time * 0.25 : 0);
        const r = 1 + 0.22 * (i % 3);
        m.position.set(
          f.x + Math.cos(a) * r,
          0.9 + 0.28 * Math.sin(3 * a + time),
          f.y + Math.sin(a) * r,
        );
        m.rotation.set(0.35, -a, Math.sin(a));
        const k = i === (f.score + f.seed) % 12 ? 1.35 : 1;
        m.scale.set(k, k, k);
        m.updateMatrix();
        this.mesh.setMatrixAt(count++, m.matrix);
      }
    }
    this.mesh.count = count;
    if (count) this.mesh.instanceMatrix.needsUpdate = true;
  }
}
