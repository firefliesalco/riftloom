/** interface size: 1 is the size the panels were drawn for. Panels and the HUD scale through CSS (--ui), canvas labels through UI.z */
export const UI = { cups: 0, /** pixels of the picture hidden behind the overlay window */ cover: 0, z: 1, /** the HUD's own size: never too wide for the game's pane */ hud: 1 };
export function fitHud(w: number, /** draughts beside the auras need room as well */ cups = UI.cups) { UI.cups = cups; UI.hud = Math.min(UI.z, Math.max(.55, w / (650 + (cups ? 24 + cups * 24 : 0)))); document.documentElement.style.setProperty('--hud', String(UI.hud)); }
/** what suits the window: unchanged up to 1600 x 900, then growing at three quarters of the window's pace */
export const autoSize = (w: number, h: number) => Math.round(Math.max(1, Math.min(2.4, 1 + (Math.min(w / 1600, h / 900) - 1) * .75)) * 20) / 20;
export function applySize(set: number) { UI.z = set || autoSize(innerWidth, innerHeight); document.documentElement.style.setProperty('--ui', String(UI.z)); }
if (typeof window !== "undefined" && typeof document !== "undefined") { applySize(0); addEventListener("resize", () => { if (document.querySelector("#create")) applySize(0); }); }
