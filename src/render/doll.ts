import * as T from 'three'; import type { Save } from '../game/state.ts'; import { Creatures } from './creatures.ts'; import { dyes, lookOf, weapOf } from './gear.ts'; import { BASES } from '../data/items.ts';
/** the hero on the character screen, wearing what is worn. One canvas, reused whenever the panel is drawn. Drag to turn */
export class Doll {
  cv = document.createElement('canvas'); r: T.WebGLRenderer; sc = new T.Scene(); cam = new T.PerspectiveCamera(22, .7, .1, 40); cr: Creatures; yaw = 1.15; hold = false; t = 0; last = 0; s!: Save; g = new T.Color('#b45cff'); disc: T.Mesh; look = ''; pop = 0; col: [T.Color, T.Color] = [new T.Color(), new T.Color()];
  constructor() {
    this.cv.className = 'dollcv'; this.r = new T.WebGLRenderer({ canvas: this.cv, antialias: true, alpha: true }); this.r.setPixelRatio(Math.min(2, Math.max(1.5, devicePixelRatio || 1))); this.r.debug.checkShaderErrors = false; this.r.toneMapping = T.ACESFilmicToneMapping; this.r.toneMappingExposure = 1.9; this.cr = new Creatures(this.sc);
    const a = new T.DirectionalLight('#fff0dc', 2.7), b = new T.DirectionalLight('#8a5aff', 3.2), c = new T.DirectionalLight('#4aa0ff', 1.1); a.position.set(2, 5, 6); b.position.set(-5, 3, -4); c.position.set(5, 1, -3); this.sc.add(a, b, c, new T.HemisphereLight('#c8b8ff', '#201820', 1)); this.cam.position.set(0, 1.62, 6.45); this.cam.lookAt(0, 1.08, 0);
    this.disc = new T.Mesh(new T.RingGeometry(.62, .68, 48), new T.MeshBasicMaterial({ color: '#b45cff', transparent: true, opacity: .55 })); this.disc.rotation.x = -Math.PI / 2; this.disc.position.y = .01; this.sc.add(this.disc);
    this.cv.addEventListener('pointerdown', e => { this.hold = true; try { this.cv.setPointerCapture(e.pointerId); } catch { /* the pointer is already gone */ } }); this.cv.addEventListener('pointermove', e => { if (this.hold) this.yaw += e.movementX * .012; }); for (const k of ['pointerup', 'pointercancel']) this.cv.addEventListener(k, () => { this.hold = false; });
  }
  /** draw nothing yet, but let the graphics card prepare, so that opening the panel does not stall the fight */
  warm(s: Save) { this.s = s; this.col = dyes(s); this.pose(); void this.r.compileAsync(this.sc, this.cam).catch(() => { /* it will be compiled when shown */ }); }
  show(s: Save, glow: string): HTMLCanvasElement { this.s = s; this.g.set(glow); (this.disc.material as T.MeshBasicMaterial).color.set(glow); const k = lookOf(s) + weapOf(s.eq.weapon) + weapOf(s.eq.offhand); if (k !== this.look) { if (this.look) this.pop = 1; this.look = k; this.cr.tidy('hero:' + lookOf(s)); this.col = dyes(s); } if (!this.last) { this.last = performance.now(); requestAnimationFrame(this.step); } return this.cv; }
  /** a still picture of any hero, for the list of heroes */
  still(s: Save, glow: string, w = 200, h = 270): string { const o = [this.s, this.col, this.yaw, this.pop, this.t] as const, g = this.g.clone(), m = (this.disc.material as T.MeshBasicMaterial).color, dc = m.clone(); this.s = s; this.col = dyes(s); this.g.set(glow); m.set(glow); this.yaw = 1.15; this.pop = 0; this.t = .6; this.r.setSize(w, h, false); this.cam.aspect = w / h; this.cam.updateProjectionMatrix(); this.pose(); this.r.render(this.sc, this.cam); const u = this.cv.toDataURL('image/png'); [this.s, this.col, this.yaw, this.pop, this.t] = o; this.g.copy(g); m.copy(dc); this.cv.dataset.s = ''; return u; }
  step = (now: number) => {
    if (!this.cv.isConnected) { if (now - this.last > 400) { this.last = 0; return; } requestAnimationFrame(this.step); return; } requestAnimationFrame(this.step); const dt = Math.min(.05, (now - this.last) / 1000); this.last = now; const w = this.cv.clientWidth, h = this.cv.clientHeight; if (!w || !h) return; const z = w + 'x' + h; if (this.cv.dataset.s !== z) { this.cv.dataset.s = z; this.r.setSize(w, h, false); this.cam.aspect = w / h; this.cam.updateProjectionMatrix(); }
    this.t += dt; this.pop = Math.max(0, this.pop - dt * 2.2); if (!this.hold) this.yaw += dt * .35; this.pose(); this.r.render(this.sc, this.cam);
  };
  pose() {
    const of = this.s.eq.offhand ? BASES[this.s.eq.offhand.base].cls : ''; this.cr.begin(); this.cr.draw('hero:' + lookOf(this.s), { x: 0, h: 0, z: 0, yaw: this.yaw, s: 1.02 + this.pop * .06, ph: 0, mv: 0, atk: 0, ak: 'hit', t: this.t, fall: 0, rise: 1, a: this.col[0], b: this.col[1], g: this.g, flash: this.pop * .8, ice: 0, rar: 0, ghost: 0, weap: weapOf(this.s.eq.weapon) || undefined, off: of && of !== 'quiver' ? weapOf(this.s.eq.offhand) : undefined }); this.cr.end();
  };
}
