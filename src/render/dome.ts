import * as T from 'three';
/** the shell a Pallbearer or Skyguard carries: bright at the rim, a faint lattice across it, and a ripple where blows land */
export class Domes {
  pool: { m: T.Mesh; u: any; id: number; k: number; r?: number; hits: T.Vector4[] }[] = []; g = new T.SphereGeometry(1, 40, 20, 0, Math.PI * 2, 0, Math.PI / 2); scene: T.Scene;
  constructor(scene: T.Scene) { this.scene = scene; }
  make() {
    const hits = [0, 1, 2, 3].map(() => new T.Vector4(0, 0, 0, 9)); const u = { uT: { value: 0 }, uC: { value: new T.Color() }, uK: { value: 0 }, uH: { value: hits } };
    const mat = new T.ShaderMaterial({ uniforms: u, transparent: true, depthWrite: false, side: T.DoubleSide, blending: T.AdditiveBlending,
      vertexShader: 'varying vec3 vN; varying vec3 vV; void main(){ vN=position; vec4 w=modelMatrix*vec4(position,1.); vV=normalize(cameraPosition-w.xyz); gl_Position=projectionMatrix*viewMatrix*w; }',
      fragmentShader: `varying vec3 vN; varying vec3 vV; uniform float uT,uK; uniform vec3 uC; uniform vec4 uH[4];
      float hex(vec2 p){ p*=vec2(1.,1.1547); p.x+=mod(floor(p.y),2.)*.5; vec2 f=abs(fract(p)-.5); return max(f.x*1.5+f.y*.5,f.y); }
      void main(){ vec3 n=normalize(vN); float rim=pow(clamp(1.-abs(dot(n,normalize(vV))),0.,1.),2.6); float a=atan(n.z,n.x); float cell=smoothstep(.40,.5,hex(vec2(a*5.1,n.y*7.))); float sweep=smoothstep(.12,0.,abs(fract(n.y*.8-uT*.22)-.5)); float base=smoothstep(.1,0.,n.y);
        float h=0.; for(int i=0;i<4;i++){ float d=distance(n,uH[i].xyz); float t=uH[i].w; h+=smoothstep(.22,0.,abs(d-t*1.6))*max(0.,1.-t*1.7)+smoothstep(.5,0.,d)*max(0.,1.-t*4.)*.8; }
        h=1.-exp(-h*.9); float v=rim*.26+cell*(.035+.13*sweep+h*.62)+base*.3+h*.2; gl_FragColor=vec4(uC*v*uK*1.15,v*uK); }` });
    const m = new T.Mesh(this.g, mat); m.frustumCulled = false; m.renderOrder = 5; m.visible = false; this.scene.add(m); const o: Domes['pool'][0] = { m, u, id: -1, k: 0, hits }; this.pool.push(o); return o;
  }
  hit(id: number, x: number, z: number) { const o = this.pool.find(q => q.id === id); if (!o) return; let b = o.hits[0]; for (const q of o.hits) if (q.w > b.w) b = q; const d = new T.Vector3(x - o.m.position.x, .9 + Math.random() * .8, z - o.m.position.z).normalize(); b.set(d.x, d.y, d.z, 0); }
  update(dt: number, t: number, live: { id: number; x: number; y: number; c: T.Color; r?: number }[], r: number) {
    for (const o of this.pool) { const l = live.find(q => q.id === o.id); if (l) o.m.position.set(l.x, 0, l.y); else if (o.k <= 0) { o.id = -1; o.m.visible = false; } o.k += ((l ? 1 : -.1) - o.k) * Math.min(1, dt * (l ? 5 : 9)); if (!l && o.k < .02) o.k = 0; o.u.uK.value = o.k; o.u.uT.value = t; const s = ((l || o).r || r) * (l ? .7 + .3 * o.k : 1 + (1 - o.k) * .35); o.m.scale.set(s, s * .82, s); for (const h of o.hits) h.w += dt; }
    for (const l of live) if (!this.pool.some(o => o.id === l.id)) { const o = this.pool.find(q => q.id === -1) || (this.pool.length < 6 ? this.make() : null); if (!o) continue; o.id = l.id; o.r = l.r; o.k = .01; o.m.visible = true; o.m.position.set(l.x, 0, l.y); o.u.uC.value.copy(l.c); for (const h of o.hits) h.w = 9; }
  }
}
