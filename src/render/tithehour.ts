import * as T from 'three';
import type { TithehourSite } from '../sim/tithehour.ts';
import { Centre } from './landmarks.ts';
export class TithehourLandmark {
  private mesh = new T.InstancedMesh(
    new T.CylinderGeometry(0.12, 0.33, 1.18, 6),
    new T.MeshStandardMaterial({
      color: '#ff8c8c',
      roughness: 0.39,
      metalness: 0.43,
      emissive: '#ff8c8c',
      emissiveIntensity: 0.3,
    }),
    64,
  );
  private matrix = new T.Object3D();
  private centre: Centre;
  constructor(scene: T.Scene) {
    this.centre = new Centre(scene, 'tithehour');
    this.mesh.frustumCulled = false;
    this.mesh.castShadow = true;
    this.mesh.count = 0;
    scene.add(this.mesh);
  }
  draw(sites: TithehourSite[], time: number) {
    this.centre.draw(sites, time);
    const m = this.matrix;
    let count = 0;
    for (const f of sites) {
      if (f.st === 9) continue;
      const active = f.st === 0;
      for (let i = 0; i < 12 && count < 64; i++) {
        const a = (i * Math.PI) / 6 + (active ? time * 0.25 : 0);
        const r = 1.75;
        m.position.set(
          f.x + Math.cos(a) * r,
          0.7 + 0.42 * Math.cos(a + time),
          f.y + Math.sin(a) * r,
        );
        m.rotation.set(0, -a, Math.PI / 2);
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
