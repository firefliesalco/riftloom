import { Rng, clamp } from '../core/rng.ts';
import type { Theme } from '../data/world.ts';
export const G = 112;
export interface PackSpot { x: number; y: number; d: number; side: boolean }
export class GameMap {
  cell = new Uint8Array(G * G); start = { x: 0, y: 0 }; end = { x: 0, y: 0 }; packs: PackSpot[] = []; dist = new Int32Array(G * G); indoor: boolean; seed: number; theme: Theme; arena = 0; seen = new Uint8Array(G * G);
  constructor(theme: Theme, seed: number, size: number, boss: boolean) {
    this.theme = theme; this.seed = seed; const r = new Rng(seed); this.indoor = theme === 'crypt' || theme === 'rift' && r.chance(.4);
    const pts: { x: number; y: number }[] = []; const n = size < 0 ? 0 : Math.round(4 + size * 4); let a = r.range(0, Math.PI * 2); let x = G / 2 - Math.cos(a) * 34, y = G / 2 - Math.sin(a) * 34; x = clamp(x, 14, G - 14); y = clamp(y, 14, G - 14); pts.push({ x, y }); a = Math.atan2(G / 2 - y, G / 2 - x) + r.range(-.6, .6);
    for (let i = 0; i < n; i++) { let best: { x: number; y: number; a: number } | null = null, bs = -1e9; for (let k = 0; k < 14; k++) { const na = a + r.range(-1.25, 1.25), l = r.range(13, 19); const nx = x + Math.cos(na) * l, ny = y + Math.sin(na) * l; if (nx < 13 || ny < 13 || nx > G - 13 || ny > G - 13) continue; let md = 99; for (let q = 0; q < pts.length - 1; q++) md = Math.min(md, Math.hypot(pts[q].x - nx, pts[q].y - ny)); const sc = Math.min(md, 22) + r.range(0, 4); if (sc > bs) { bs = sc; best = { x: nx, y: ny, a: na }; } } if (!best) { a += 1.7; continue; } x = best.x; y = best.y; a = best.a; pts.push({ x, y }); }
    if (size < 0) { pts.length = 0; pts.push({ x: 45, y: 56 }, { x: 58, y: 56 }); }
    const disc = (cx: number, cy: number, rad: number, rough = 1) => { for (let j = Math.floor(cy - rad - 1); j <= cy + rad + 1; j++) for (let i = Math.floor(cx - rad - 1); i <= cx + rad + 1; i++) if (i > 3 && j > 3 && i < G - 4 && j < G - 4 && Math.hypot(i + .5 - cx, j + .5 - cy) < rad + (rough ? Math.sin(i * 1.3 + j * .7 + seed) * .6 * rough : 0)) this.cell[j * G + i] = 1; };
    const rect = (cx: number, cy: number, w: number, h: number) => { for (let j = Math.floor(cy - h); j < cy + h; j++) for (let i = Math.floor(cx - w); i < cx + w; i++) if (i > 3 && j > 3 && i < G - 4 && j < G - 4) this.cell[j * G + i] = 1; };
    const line = (p: any, q: any, rad: number) => { const l = Math.hypot(q.x - p.x, q.y - p.y); const nx = -(q.y - p.y) / l, ny = (q.x - p.x) / l; const bend = this.indoor ? 0 : r.range(-3, 3); for (let t = 0; t <= l; t += .8) { const k = Math.sin(t / l * Math.PI) * bend; const X = p.x + (q.x - p.x) * t / l + nx * k, Y = p.y + (q.y - p.y) * t / l + ny * k; if (this.indoor) rect(X, Y, rad, rad); else disc(X, Y, rad + Math.sin(t * .4 + seed) * .7); } };
    for (let i = 0; i < pts.length; i++) { if (this.indoor) rect(pts[i].x, pts[i].y, r.range(4.5, 7.5), r.range(4.5, 7.5)); else disc(pts[i].x, pts[i].y, r.range(5, 7.5)); if (i) line(pts[i - 1], pts[i], this.indoor ? 2.2 : 3.6); }
    const sides: { x: number; y: number }[] = []; for (let i = 1; i < pts.length - 1; i++) if (r.chance(.55)) { const sa = r.range(0, 6.28), l = r.range(10, 13); const s = { x: clamp(pts[i].x + Math.cos(sa) * l, 11, G - 11), y: clamp(pts[i].y + Math.sin(sa) * l, 11, G - 11) }; line(pts[i], s, this.indoor ? 1.8 : 2.8); this.indoor ? rect(s.x, s.y, r.range(3.5, 5), r.range(3.5, 5)) : disc(s.x, s.y, r.range(4, 5.5)); sides.push(s); }
    this.start = { ...pts[0] }; this.end = { ...pts[pts.length - 1] }; if (boss) { this.arena = 11; if (size < 0) { this.indoor = false; disc(this.end.x, this.end.y, 14.5, .3); } else if (this.indoor) rect(this.end.x, this.end.y, 10, 10); else disc(this.end.x, this.end.y, 11); }
    // pillars inside large rooms break up sight lines
    for (let i = 1; i < pts.length - 1; i++) if (this.indoor || r.chance(.4)) for (let k = 0; k < (this.indoor ? 4 : 2); k++) { const px = Math.floor(pts[i].x + (this.indoor ? (k % 2 ? 3 : -3) : r.range(-4, 4))), py = Math.floor(pts[i].y + (this.indoor ? (k < 2 ? 3 : -3) : r.range(-4, 4))); if (Math.hypot(px - pts[i].x, py - pts[i].y) > 1.8) this.cell[py * G + px] = 2; }
    this.dist = this.bfs(this.start.x, this.start.y); const spots: PackSpot[] = [];
    for (let i = 1; i < pts.length; i++) { const a0 = pts[i - 1], b = pts[i]; if (!(boss && i === pts.length - 1)) spots.push({ x: b.x, y: b.y, d: 0, side: false }); if (i > 1) spots.push({ x: (a0.x + b.x) / 2, y: (a0.y + b.y) / 2, d: 0, side: false }); } for (const s of sides) spots.push({ ...s, d: 0, side: true });
    for (const s of spots) { const f = this.near(s.x, s.y); s.x = f.x; s.y = f.y; s.d = this.dist[(f.y | 0) * G + (f.x | 0)]; if (s.d > 9) this.packs.push(s); } this.packs.sort((p, q) => p.d - q.d);
  }
  ok(x: number, y: number) { return x >= 0 && y >= 0 && x < G && y < G && this.cell[(y | 0) * G + (x | 0)] === 1; }
  /** steps to walk from one place to another, or infinity */
  reach(ax: number, ay: number, bx: number, by: number): number { const d = this.bfs(ax, ay)[(by | 0) * G + (bx | 0)]; return d < 0 ? Infinity : d; }
  near(x: number, y: number) { if (this.ok(x, y)) return { x, y }; for (let r = 1; r < 14; r++) for (let k = 0; k < r * 8; k++) { const a = k / (r * 8) * 6.283; const X = x + Math.cos(a) * r, Y = y + Math.sin(a) * r; if (this.ok(X, Y)) return { x: X, y: Y }; } return { x: this.start.x, y: this.start.y }; }
  bfs(x: number, y: number, out = new Int32Array(G * G), lim = 1e9): Int32Array<ArrayBuffer> {
    out.fill(-1); const q = Q; let h = 0, t = 0; const s = (y | 0) * G + (x | 0); out[s] = 0; q[t++] = s; const c = this.cell;
    while (h < t) { const i = q[h++]; const d = out[i] + 1; if (d > lim) break; const l = i - 1, r = i + 1, u = i - G, b = i + G; if (c[l] === 1 && out[l] < 0) { out[l] = d; q[t++] = l; } if (c[r] === 1 && out[r] < 0) { out[r] = d; q[t++] = r; } if (c[u] === 1 && out[u] < 0) { out[u] = d; q[t++] = u; } if (c[b] === 1 && out[b] < 0) { out[b] = d; q[t++] = b; } } return out;
  }
  los(ax: number, ay: number, bx: number, by: number, pad = 0): boolean { const d = Math.hypot(bx - ax, by - ay); const n = Math.ceil(d / .45); const px = pad ? -(by - ay) / (d || 1) * pad : 0, py = pad ? (bx - ax) / (d || 1) * pad : 0; for (let i = 1; i < n; i++) { const t = i / n; const x = ax + (bx - ax) * t, y = ay + (by - ay) * t; if (!this.ok(x, y)) return false; if (pad && (!this.ok(x + px, y + py) || !this.ok(x - px, y - py))) return false; } return true; }
  /** step along a distance field, looking ahead so paths curve instead of zig-zagging */
  steer(f: Int32Array, x: number, y: number, look = 9): { x: number; y: number } | null {
    let i = (y | 0) * G + (x | 0); if (f[i] < 0) { const n = this.near(x, y); i = (n.y | 0) * G + (n.x | 0); if (f[i] < 0) return null; } let bx = (i % G) + .5, by = (i / G | 0) + .5, cur = i;
    for (let k = 0; k < look; k++) { let b = cur, bd = f[cur]; for (let q = 0; q < 8; q++) { const j = cur + NB[q]; if (f[j] >= 0 && f[j] < bd && (q < 4 || this.cell[cur + DX[q]] === 1 && this.cell[cur + DY[q]] === 1)) { bd = f[j]; b = j; } } if (b === cur) break; cur = b; const cx = (cur % G) + .5, cy = (cur / G | 0) + .5; if (k < 1 || this.los(x, y, cx, cy, .35)) { bx = cx; by = cy; } else break; } return { x: bx, y: by };
  }
}
const Q = new Int32Array(G * G); const NB = [-1, 1, -G, G, -G - 1, -G + 1, G - 1, G + 1];
/** the two straight cells a diagonal step squeezes past. Both must be open, or the body catches on the corner */
const DX = [0, 0, 0, 0, -1, 1, -1, 1], DY = [0, 0, 0, 0, -G, -G, G, G];
