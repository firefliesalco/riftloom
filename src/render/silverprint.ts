import * as T from 'three';
import type { SilverprintSite } from '../sim/silverprint.ts';
import { Centre } from './landmarks.ts';
export class SilverprintLandmark {
  private mesh = new T.InstancedMesh(
    new T.OctahedronGeometry(0.61),
    new T.MeshStandardMaterial({
      color: '#d899ff',
      roughness: 0.39,
      metalness: 0.43,
      emissive: '#d899ff',
      emissiveIntensity: 0.3,
    }),
    64,
  );
  private matrix = new T.Object3D();
  private centre: Centre;
  constructor(scene: T.Scene) {
    this.centre = new Centre(scene, 'silverprint');
    this.mesh.frustumCulled = false;
    this.mesh.castShadow = true;
    this.mesh.count = 0;
    scene.add(this.mesh);
  }
  draw(sites: SilverprintSite[], time: number) {
    this.centre.draw(sites, time);
    const m = this.matrix;
    let count = 0;
    for (const f of sites) {
      if (f.st === 9) continue;
      const active = f.st === 0;
      for (let i = 0; i < 12 && count < 64; i++) {
        const a = (i * Math.PI) / 6 + (active ? time * 0.25 : 0);
        const r = i % 2 ? 0.65 : 1.4;
        m.position.set(
          f.x + Math.cos(a) * r,
          1.35 + 0.5 * Math.cos(2 * a + time),
          f.y + Math.sin(a) * r,
        );
        m.rotation.set(time, -a, 0.65);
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
