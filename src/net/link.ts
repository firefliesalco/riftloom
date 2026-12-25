/** Lines between browsers. A public meeting point (the free PeerJS broker) introduces two players who know the same party code; after
 *  that they talk directly, or through its relay when a router allows nothing else. Nothing is contacted until a party is opened or joined,
 *  and the meeting point only ever learns a random code. */
import { Peer as Node, type DataConnection } from 'peerjs'; import type { Link } from './party.ts';
const PRE = 'riftloom-party-', ABC = 'ABCDEFGHJKMNPQRSTUVWXYZ23456789', PART = 12000; export const CODE = 7;
const dice = (n: number) => [...crypto.getRandomValues(new Uint32Array(n))].map(v => ABC[v % ABC.length]).join('');
export const clean = (c: string) => c.toUpperCase().replace(/[^A-Z0-9]/g, '').slice(0, CODE);
/** squeezed, a line is about a third as long */
async function squeeze(t: string): Promise<Uint8Array> { return new Uint8Array(await new Response(new Blob([t]).stream().pipeThrough(new CompressionStream('deflate-raw'))).arrayBuffer()); }
/** and nobody gets to send a small line that unfolds into a mountain */
async function unfold(b: Uint8Array, most = 1.2e7): Promise<string> { const r = new Blob([b as any]).stream().pipeThrough(new DecompressionStream('deflate-raw')).getReader(), d = new TextDecoder(); let t = '', n = 0; for (; ;) { const q = await r.read(); if (q.done) return t + d.decode(); n += q.value.length; if (n > most) { void r.cancel(); throw new Error('too long'); } t += d.decode(q.value, { stream: true }); } }
/** Lines go out and come in strictly in order. Each is squeezed and cut into pieces a browser will carry; the first byte of a piece is 1 when more follow */
function line(c: DataConnection): Link {
  let open = true, out: Promise<void> = Promise.resolve(), inn: Promise<void> = Promise.resolve(), parts: Uint8Array[] = [], held = 0, wait = 0;
  const shut = () => { if (!open) return; open = false; try { c.close(); } catch { /* gone already */ } l.onclose(); };
  const l: Link = { onmsg() { }, onclose() { }, send(t) { if (!open) return; /* a line this far behind is not coming back */ if (wait > 400 || (c.dataChannel?.bufferedAmount || 0) > 8e6) { shut(); return; } wait++; out = out.then(async () => { const b = await squeeze(t); wait--; if (!c.open) return; for (let i = 0; i < b.length; i += PART) { const e = Math.min(b.length, i + PART), q = new Uint8Array(e - i + 1); q[0] = e < b.length ? 1 : 0; q.set(b.subarray(i, e), 1); (window as any).__wire = ((window as any).__wire || 0) + q.length; void c.send(q.buffer); } }).catch(e => { console.warn('party line', e); }); }, close() { open = false; try { c.close(); } catch { /* gone already */ } } };
  c.on('data', d => { if (!open) return; const b = d instanceof ArrayBuffer ? new Uint8Array(d) : ArrayBuffer.isView(d) ? new Uint8Array(d.buffer, d.byteOffset, d.byteLength) : null; if (!b || !b.length) return; parts.push(b.slice(1)); held += b.length; if (held > 4e6) { shut(); return; } if (b[0]) return; const all = new Uint8Array(held - parts.length); let at = 0; for (const q of parts) { all.set(q, at); at += q.length; } parts = []; held = 0; inn = inn.then(async () => { const t = await unfold(all); if (open) l.onmsg(t); }).catch(e => { console.warn('party line', e); shut(); }); });
  c.on('close', shut); c.on('error', shut); c.on('iceStateChanged', st => { if (st === 'failed' || st === 'closed') shut(); }); return l;
}
const why = (e: any): string => ({ 'peer-unavailable': 'No party answers to that code.', 'browser-incompatible': 'This browser cannot connect to other players.', network: 'The meeting point cannot be reached. Check the internet connection.', 'server-error': 'The meeting point is not answering. Try again in a minute.', 'socket-error': 'The meeting point cannot be reached. Check the internet connection.', 'socket-closed': 'The meeting point hung up. Try again.', webrtc: 'The two computers could not reach each other.' } as Record<string, string>)[e?.type] || 'The connection failed.';
export interface Door { close(): void }
const opts = () => ({ debug: 0, ...((window as any).__broker || {}) });
/** opens a party: `ready` gets the code, `guest` every player who comes */
export function host(ready: (code: string) => void, guest: (l: Link) => void, fail: (why: string) => void): Door {
  let node: Node, shut = false, up = false, tries = 0; const go = () => { const code = dice(CODE); node = new Node(PRE + code, opts()); node.on('open', () => { tries = 0; if (!up) { up = true; ready(code); } }); node.on('connection', c => c.on('open', () => guest(line(c)))); node.on('disconnected', () => { /* friends already here stay; the door has to be opened again for new ones */ if (!shut && up) setTimeout(() => { if (!shut && !node.destroyed && node.disconnected) node.reconnect(); }, Math.min(30000, 1500 * 2 ** tries++)); }); node.on('error', (e: any) => { if (shut) return; if (e.type === 'unavailable-id' && !up) { node.destroy(); go(); return; } if (!up) { shut = true; node.destroy(); fail(why(e)); } }); }; go();
  return { close() { shut = true; node.destroy(); } };
}
export function join(code: string, ok: (l: Link) => void, fail: (why: string) => void): Door {
  let done = false; const node = new Node(PRE + 'g-' + dice(16), opts()); const no = (m: string) => { if (done) return; done = true; clearTimeout(t); node.destroy(); fail(m); }; const t = setTimeout(() => no('No answer. The two computers may not be able to reach each other through their routers.'), 25000);
  node.on('open', () => { if (done) return; const c = node.connect(PRE + clean(code), { reliable: true, serialization: 'raw' }); c.on('open', () => { if (done) return; done = true; clearTimeout(t); ok(line(c)); }); c.on('error', e => no(why(e))); }); node.on('error', e => no(why(e))); return { close() { done = true; clearTimeout(t); node.destroy(); } };
}
