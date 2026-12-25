/** How strong a Convergence is when it is opened. Beating the hardest one open to the hero opens the next, and all below stay open, so a foe can be hunted at whatever Strength suits */
import { PINS, depth, pinTier } from '../data/pinnacle.ts'; import { MAXT } from '../data/atlas.ts'; import { comfort } from './rift.ts'; import type { RiftMap, Save } from './state.ts';
/** counted from 0; the player sees one more */ export const PIN_MAX = Math.ceil((MAXT - 8) / 3);
/** the hardest one open: every one below it has been beaten */ export const pinTop = (s: Save, id: string) => Math.min(PIN_MAX, depth(s, id));
/** what the player picked, or null while the hero chooses */ export const pinPick = (s: Save, id: string): number | null => { const v = s.x.pinAt?.[id]; return Number.isFinite(v) ? Math.max(0, Math.min(pinTop(s, id), v | 0)) : null; };
/** the hardest the hero is up to: no Tier beyond what goes well in Rifts, and nothing that has just won against them until they have grown */
export function pinFit(s: Save, id: string): number { const w = s.x.pinWall?.[id], c = comfort(s); let k = pinTop(s, id); while (k > 0 && pinTier(k) > c) k--; if (w && c < w.c + 2 && k >= w.at) k = Math.max(0, w.at - 1); return k; }
export const pinAt = (s: Save, id: string) => pinPick(s, id) ?? pinFit(s, id);
export function setPin(s: Save, id: string, v: number | null) { const o = s.x.pinAt ||= {}; if (v === null) delete o[id]; else o[id] = Math.max(0, Math.min(pinTop(s, id), v)); }
/** the Strength of an opened one, read from its Tier */ export const pinOf = (r: RiftMap) => Math.max(0, Math.min(PIN_MAX, Math.round((r.tier - 8) / 3)));
/** the Strength of the foe that stands before the hero */ export const facing = (s: Save, id: string) => s.mode === 'rift' && s.rift?.pin === id && PINS[id] ? pinOf(s.rift) : pinTop(s, id);
/** never beaten at this Strength before */ export const pinNew = (s: Save, id: string, at: number) => at >= depth(s, id);
/** the fight is over. Returns the Strength that has just been opened, or 0 */
export function pinEnd(s: Save, r: RiftMap, win: boolean): number { const id = r.pin!, at = pinOf(r); if (!win) { (s.x.pinWall ||= {})[id] = { at, c: comfort(s) }; return 0; } const w = s.x.pinWall?.[id]; if (w && at >= w.at) delete s.x.pinWall[id]; if (!pinNew(s, id, at)) return 0; (s.x.pin ||= {})[id] = at + 1; return at < PIN_MAX ? at + 2 : 0; }
