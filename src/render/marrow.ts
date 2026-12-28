import * as T from 'three';
import type { MarrowSite } from '../sim/marrow.ts';
import { Centre } from './landmarks.ts';
export class MarrowLandmark {
  private mesh = new T.InstancedMesh(
    new T.CapsuleGeometry(0.15, 0.96, 3, 6),
    new T.MeshStandardMaterial({
      color: '#c5ef89',
      roughness: 0.39,
      metalness: 0.43,
      emissive: '#c5ef89',
      emissiveIntensity: 0.3,
    }),
    64,
  );
  private matrix = new T.Object3D();
  private centre: Centre;
  constructor(scene: T.Scene) {
    this.centre = new Centre(scene, 'marrow');
    this.mesh.frustumCulled = false;
    this.mesh.castShadow = true;
    this.mesh.count = 0;
    scene.add(this.mesh);
  }
  draw(sites: MarrowSite[], time: number) {
    this.centre.draw(sites, time);
    const m = this.matrix;
    let count = 0;
    for (const f of sites) {
      if (f.st === 9) continue;
      const active = f.st === 0;
      for (let i = 0; i < 12 && count < 64; i++) {
        const a = (i * Math.PI) / 6 + (active ? time * 0.25 : 0);
        const r = 1.8 + 0.2 * Math.sin(a);
        m.position.set(
          f.x + Math.cos(a) * r,
          1 + Math.cos(a) * 0.5,
          f.y + Math.sin(a) * r,
        );
        m.rotation.set(Math.PI / 3, -a, a);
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
