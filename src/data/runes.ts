import { M } from '../core/stats.ts'; import { WORD_DEFS } from '../sim/words.ts';
/** socketed runes, and runewords spelled by an exact sequence filling every socket */
export interface Rune { id: string; name: string; mods: string; lvl: number; w: number; col: string; glyph: string }
export const RUNES: Record<string, Rune> = {};
const r = (id: string, name: string, lvl: number, w: number, col: string, glyph: string, mods: string) => { M(mods); RUNES[id] = { id, name, lvl, w, col, glyph, mods }; };
r('ash', 'Ash', 15, 100, '#ff7a2a', 'M8 26V6l12 8-12 6', 'inc damage 12 fire; flat ignite 5');
r('rim', 'Rim', 15, 100, '#5fd4ff', 'M16 4v24M8 9l16 14M24 9L8 23', 'inc damage 12 cold; flat freeze 3');
r('vol', 'Vol', 15, 100, '#ffe95c', 'M20 4l-9 12h9L11 28', 'inc damage 12 light; flat shock 5');
r('nul', 'Nul', 20, 90, '#b45cff', 'M16 5l10 11-10 11L6 16z', 'inc damage 12 void; flat poison 5');
r('orr', 'Orr', 15, 100, '#d8c8b0', 'M9 5v22M9 8l13 6M9 16l13 6', 'inc damage 12 phys; flat bleed 5');
r('eth', 'Eth', 22, 80, '#aaffcc', 'M10 27V5h12M10 14h9', 'inc speed 4');
r('zan', 'Zan', 28, 70, '#ff5a7a', 'M7 6h18L7 26h18', 'inc crit 14; flat critmulti 5');
r('kol', 'Kol', 28, 70, '#ffb86a', 'M8 5v22M24 5L8 16l16 11', 'inc aoe 6');
r('syl', 'Syl', 34, 55, '#8dff4a', 'M22 6C6 6 24 26 8 26', 'inc damage 14 dot; inc duration 5');
r('mor', 'Mor', 34, 55, '#c8c0ff', 'M7 27V6l9 10 9-10v21', 'inc damage 14 minion; inc minionlife 8');
r('hal', 'Hal', 40, 40, '#8ab4ff', 'M8 5v22M24 5v22M8 16h16', 'flat life 25; flat ward 15');
r('tyr', 'Tyr', 50, 26, '#ffd76a', 'M16 28V5M8 13l8-8 8 8', 'more damage 4');
r('uun', 'Uun', 60, 14, '#ff5ad0', 'M7 5v14c0 10 18 10 18 0V5', 'inc cdr 8; flat spirit 8');
r('xis', 'Xis', 70, 7, '#ffffff', 'M7 6l18 20M25 6L7 26M4 16h24', 'flat level 1');
r('bel', 'Bel', 15, 90, '#9affd8', 'M8 26L16 6l8 20M11 19h10', 'inc movespeed 3');
r('dor', 'Dor', 18, 90, '#c0a888', 'M7 6h18v20H7zM7 16h18', 'inc armour 14; flat armour 40');
r('fen', 'Fen', 18, 85, '#b8f0a0', 'M8 27C8 12 14 6 25 5M12 17c6 0 9 2 11 6', 'inc evasion 14; flat evasion 40');
r('lun', 'Lun', 22, 80, '#a8b8ff', 'M21 5a12 12 0 1 0 0 22a14 14 0 0 1 0-22', 'inc ward 8; flat ward 12');
r('ith', 'Ith', 24, 75, '#5a9aff', 'M16 5v22M9 9l7 6 7-6M9 27h14', 'inc mana 7; inc manaregen 8');
r('gal', 'Gal', 26, 72, '#ff5068', 'M6 6l20 20M26 6L6 26M16 3v5', 'flat leech .2; flat lifekill 4');
r('wen', 'Wen', 28, 70, '#8affb0', 'M5 8l5 16 6-12 6 12 5-16', 'inc damage 14 projectile; inc projspeed 6');
r('thu', 'Thu', 30, 62, '#e0a060', 'M10 27V5h7a6 6 0 0 1 0 12h-7', 'inc damage 16 totem; inc damage 16 trap; inc damage 16 trigger');
r('sar', 'Sar', 34, 52, '#d07aff', 'M23 7H9l14 9H9l14 10H9', 'inc hexeff 6; inc damage 8');
r('jor', 'Jor', 44, 34, '#f0f0a0', 'M22 5v16a7 7 0 0 1-13 3M14 5h13', 'flat pen 3');
export interface Runeword { id: string; name: string; seq: string[]; slots: string[]; mods: string; desc: string }
export const RUNEWORDS: Runeword[] = WORD_DEFS.map(d => { M(d.mods); return { ...d, seq: d.seq.split(' '), slots: d.slots.split(' ') }; });
for (const w of RUNEWORDS) { for (const q of w.seq) if (!RUNES[q]) throw new Error('no such Rune: ' + q); if (RUNEWORDS.some(o => o !== w && o.seq.join() === w.seq.join())) throw new Error('two Runewords share a spelling: ' + w.name); }
export const runewordOf = (runes: string[], slot: string, sockets: number) => runes.length === sockets ? RUNEWORDS.find(x => x.seq.length === sockets && x.slots.includes(slot) && x.seq.every((q, i) => runes[i] === q)) : undefined;
