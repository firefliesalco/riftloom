import * as T from 'three';
import type { LastSite } from '../sim/last.ts';
import { Centre } from './landmarks.ts';
export class LastLandmark {
  private mesh = new T.InstancedMesh(
    new T.BoxGeometry(0.33, 0.12, 0.82),
    new T.MeshStandardMaterial({
      color: '#eab073',
      roughness: 0.39,
      metalness: 0.43,
      emissive: '#eab073',
      emissiveIntensity: 0.3,
    }),
    64,
  );
  private matrix = new T.Object3D();
  private centre: Centre;
  constructor(scene: T.Scene) {
    this.centre = new Centre(scene, 'last');
    this.mesh.frustumCulled = false;
    this.mesh.castShadow = true;
    this.mesh.count = 0;
    scene.add(this.mesh);
  }
  draw(sites: LastSite[], time: number) {
    this.centre.draw(sites, time);
    const m = this.matrix;
    let count = 0;
    for (const f of sites) {
      if (f.st === 9) continue;
      const active = f.st === 0;
      for (let i = 0; i < 12 && count < 64; i++) {
        const a = (i * Math.PI) / 6 + (active ? time * 0.25 : 0);
        const r = 3.4;
        m.position.set(f.x + Math.cos(a) * r, 0.12, f.y + Math.sin(a) * r);
        m.rotation.set(0.08, -a, 0);
        const k = i === (f.score + f.seed) % 12 ? 0.78 : 0.46;
        m.scale.set(k, k, k);
        m.updateMatrix();
        this.mesh.setMatrixAt(count++, m.matrix);
      }
    }
    this.mesh.count = count;
    if (count) this.mesh.instanceMatrix.needsUpdate = true;
  }
}
