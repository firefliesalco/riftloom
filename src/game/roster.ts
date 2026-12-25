import { ACTIVE, KEY, PRE, idOf, migrate, persist, type Save } from './state.ts';
/** The heroes who are waiting. The one being played lives under KEY, as always; every other one has a place of its own.
 *  Nothing is ever written over a hero without that hero being stored elsewhere first. */
export const MAX_HEROES = 24;
const LS = () => localStorage; const rawId = (t: string | null): string => { try { return t ? JSON.parse(t).x?.hid || '' : ''; } catch { return ''; } };
export function read(id: string): Save | null { try { const t = LS().getItem(PRE + id); return t ? migrate(JSON.parse(t)) : null; } catch (e) { console.warn('hero unreadable', id, e); return null; } }
/** everyone who waits, the last played first. One that cannot be read is left where it is and counted */
export function waiting(): { list: Save[]; bad: number } {
  const ids: string[] = []; for (let i = 0; i < LS().length; i++) { const k = LS().key(i)!; if (k.startsWith(PRE)) ids.push(k.slice(PRE.length)); } const on = LS().getItem(KEY) ? LS().getItem(ACTIVE) : null; const list: Save[] = []; let bad = 0;
  for (const id of ids) { if (id === on) continue; const s = read(id); if (s) { s.x.hid = id; list.push(s); } else bad++; } return { list: list.sort((a, b) => (b.last || 0) - (a.last || 0)), bad };
}
/** puts `from` away and makes `s` the hero that is loaded next. False, with nothing lost, if the browser has no room */
export function enter(s: Save, from: Save | null): boolean {
  if (from) { if (!from.x.hid) { idOf(from); LS().setItem(ACTIVE, from.x.hid); } if (!persist(from)) return false; } const id = idOf(s), was = LS().getItem(KEY), wasId = LS().getItem(ACTIVE);
  try {
    /* another tab may have put someone else under KEY meanwhile: whoever is there gets a place first */
    if (was) { const k = rawId(was) || wasId; if (k && k !== id) LS().setItem(PRE + k, was); }
    s.last = Date.now(); LS().setItem(KEY, JSON.stringify(s)); LS().setItem(ACTIVE, id); LS().removeItem(PRE + id); return true;
  } catch (e) { console.warn('hero could not be stored', e); try { if (was) { LS().setItem(KEY, was); if (wasId) LS().setItem(ACTIVE, wasId); } } catch { /* the old text fitted before */ } return false; }
}
/** gone for good: deleted by the player, or woven into the Loom */
export function drop(s: Save) { const id = s.x.hid, k = LS().getItem(KEY); if (id) LS().removeItem(PRE + id); if (k && (!id || !rawId(k) || rawId(k) === id)) { LS().removeItem(KEY); LS().removeItem(ACTIVE); } }
/** a file from outside is always someone new, so it can never replace a hero that is here */
export function fromText(t: string): Save { const o = JSON.parse(t); if (!o || !o.cls || !Array.isArray(o.slots) || !o.skills) throw new Error('not a save'); const s = migrate(o); s.x = { ...s.x }; delete s.x.hid; idOf(s); return s; }
