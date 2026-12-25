/** keeps time flowing: animation frames when visible, a worker timer when the tab is hidden */
export class Loop {
  last = performance.now(); hidden = false; worker: Worker | null = null; cb: (dt: number, visible: boolean) => void; cap = 0; paused = false;
  constructor(cb: (dt: number, visible: boolean) => void) { this.cb = cb; try { const u = URL.createObjectURL(new Blob(['setInterval(()=>postMessage(0),200)'], { type: 'text/javascript' })); this.worker = new Worker(u); this.worker.onmessage = () => { if (document.hidden) this.step(false); }; } catch { setInterval(() => { if (document.hidden) this.step(false); }, 1000); } const f = () => { requestAnimationFrame(f); if (document.hidden) return; if (this.cap && performance.now() - this.last < 1000 / this.cap - 1) return; this.step(true); }; requestAnimationFrame(f); }
  step(vis: boolean) { const n = performance.now(); let dt = (n - this.last) / 1000; this.last = n; if (this.paused) return; dt = Math.min(dt, vis ? .25 : 5); try { this.cb(dt, vis); } catch (e) { const k = String(e); if ((window as any).__err !== k) { (window as any).__err = k; console.error(e); } } }
}
