import * as T from 'three';
import type { UndertowSite } from '../sim/undertow.ts';
import { Centre } from './landmarks.ts';
export class UndertowLandmark {
  private mesh = new T.InstancedMesh(
    new T.ConeGeometry(0.32, 1.4, 5),
    new T.MeshStandardMaterial({
      color: '#45dfda',
      roughness: 0.39,
      metalness: 0.43,
      emissive: '#45dfda',
      emissiveIntensity: 0.3,
    }),
    64,
  );
  private matrix = new T.Object3D();
  private centre: Centre;
  // A friendly rescue marker, never added to the simulation's target list.
  private diver = new T.Group();
  private outfit() {
    const brass = new T.MeshStandardMaterial({
      color: 0xe7a044,
      metalness: 0.48,
      roughness: 0.38,
      emissive: 0x412007,
    });
    const glass = new T.MeshStandardMaterial({
      color: 0x074454,
      emissive: 0x14a8ac,
    });
    const suit = new T.MeshStandardMaterial({
      color: 0x133444,
      emissive: 0x0c2432,
    });
    const ball = new T.SphereGeometry(1, 16, 12);
    const part = (
      material: T.Material,
      x: number,
      y: number,
      z: number,
      a: number,
      b: number,
      c: number,
    ) => {
      const m = new T.Mesh(ball, material);
      m.position.set(x, y, z);
      m.scale.set(a, b, c);
      this.diver.add(m);
      return m;
    };
    part(suit, 0, 0.68, 0, 0.38, 0.56, 0.26);
    part(brass, 0, 1.34, 0, 0.46, 0.46, 0.46);
    part(glass, 0, 1.36, 0.31, 0.32, 0.31, 0.21);
    for (const side of [-1, 1]) {
      part(brass, 0.43 * side, 1.34, 0, 0.09, 0.16, 0.16);
      part(suit, 0.47 * side, 1.01, 0, 0.125, 0.42, 0.14).rotation.z =
        -side * 0.52;
      part(brass, 0.65 * side, 1.38, 0, 0.14, 0.14, 0.14);
      part(suit, 0.19 * side, 0.24, 0, 0.16, 0.29, 0.18);
      part(brass, 0.19 * side, 0.1, 0.08, 0.17, 0.105, 0.24);
    }
    this.diver.visible = false;
  }
  constructor(scene: T.Scene) {
    this.centre = new Centre(scene, 'undertow');
    this.outfit();
    scene.add(this.diver);
    this.mesh.frustumCulled = false;
    this.mesh.castShadow = true;
    this.mesh.count = 0;
    scene.add(this.mesh);
  }
  draw(sites: UndertowSite[], time: number) {
    this.centre.draw(sites, time);
    const m = this.matrix;
    let count = 0;
    const rescue = sites.find(
      (f) =>
        f.st === 0 &&
        f.wave > 0 &&
        f.t - 9 * (f.wave - 1) <= 12 &&
        (f.groups[f.wave - 1] ?? 0) < 6,
    );
    this.diver.visible = !!rescue;
    if (rescue) {
      this.diver.position.set(
        rescue.x,
        0.32 + 0.12 * Math.sin(3 * time),
        rescue.y,
      );
      this.diver.rotation.y = 0.68 + 0.27 * Math.sin(1.8 * time);
    }
    for (const f of sites) {
      if (f.st === 9) continue;
      const active = f.st === 0;
      for (let i = 0; i < 12 && count < 64; i++) {
        const a = (i * Math.PI) / 6 + (active ? time * 0.25 : 0);
        const r = 1.7 + 0.12 * (i % 3);
        m.position.set(
          f.x + Math.cos(a) * r,
          0.9 + 0.28 * Math.sin(3 * a + time),
          f.y + Math.sin(a) * r,
        );
        m.rotation.set(0.35, -a, Math.sin(a));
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
