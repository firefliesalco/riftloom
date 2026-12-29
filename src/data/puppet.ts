/** THE OTHER END: a puppet whose strings are tied to the hero's own skills. Five Joints in a row, each with a Limb and a string; each string runs to a skill slot and is pulled by one thing that skill does.
 *  Everything here is data and plain sums. What the Limbs do in a fight is in sim/puppet.ts, winning and stringing in game/puppet.ts */
import type { Save } from '../game/state.ts';
export const PUP_COL = '#e0a878', PUP_LVL = 24, GUT = 'catgut', END = 'omen_strungfinal', GUT_COST = 4, GRADES = [1, 3, 7];
export type Kind = 'head' | 'hand' | 'foot';
/** from left to right, as they hang */
export const JOINTS: { name: string; kind: Kind }[] = [{ name: 'Left foot', kind: 'foot' }, { name: 'Left hand', kind: 'hand' }, { name: 'Head', kind: 'head' }, { name: 'Right hand', kind: 'hand' }, { name: 'Right foot', kind: 'foot' }];
export interface Limb { id: string; name: string; kind: Kind; /** # is the value at its Grade */ txt: string; v: [number, number, number]; rest: number; /** worth of one move as a share of what the hero deals in a second, for the arranger and the sheet */ worth: (v: number) => number; /** a count grows with nothing but the Grade */ whole?: boolean; /** Damage it deals, so that the sheet can count it */ hits?: boolean; say: string }
export const LIMBS: Limb[] = []; const L = (id: string, name: string, kind: Kind, txt: string, v: [number, number, number], rest: number, worth: Limb['worth'], say: string, o: Partial<Limb> = {}) => { LIMBS.push({ id, name, kind, txt, v, rest, worth, say, ...o }); };
L('listen', 'Listening Head', 'head', 'The next other Limb to move moves twice, the second time at #% of its strength', [60, 80, 100], 5, v => v * .0018, 'It has heard this one before.');
L('nod', 'Nodding Head', 'head', 'Takes # seconds off the rest of all other Limbs', [.8, 1, 1.2], 4, v => v * .1, 'Yes. Yes. Yes. Yes.');
L('turn', 'Turning Head', 'head', 'Enemies within 5 metres of the one it looks at take #% more Damage for 3 seconds', [8, 10, 12], 8, v => v * .03, 'All the way round. It does not mind.');
L('talk', 'Talking Head', 'head', 'Your Afterglows last # seconds longer, and you gain 3% of your Ward', [1.5, 2, 2.5], 6, v => v * .06, 'The lips do not move. That is the clever part.');
L('open', 'Open Hand', 'hand', "Slaps the Enemy for #% of a second's Damage", [45, 55, 65], 3, v => v * .01, 'Not the face. Well. Mostly the face.', { hits: true });
L('pinch', 'Pinching Hand', 'hand', "Breaks # Fragments of its skill's Element off the Enemy", [2, 3, 4], 4, v => v * .04, 'It only wants a small piece.', { whole: true });
L('darn', 'Darning Hand', 'hand', 'Ties up to 4 Enemies together, and they share #% of the Damage from Hits', [20, 26, 32], 4, v => v * .006, 'Over, under, and through somebody.');
L('pin', 'Pinning Hand', 'hand', 'Embeds # shards in the Enemy, for 12% Damage each', [2, 3, 4], 4, v => v * .1, 'Hold still. This is couture.', { whole: true });
L('beckon', 'Beckoning Hand', 'hand', "Draws in Enemies within 5 metres and strikes them for #% of a second's Damage", [14, 18, 22], 6, v => v * .014, 'One finger, very slowly.', { hits: true });
L('sweep', 'Sweeping Hand', 'hand', 'Bursts all Fragments within 6 metres of the Enemy, each for #% Damage', [9, 12, 15], 4, v => v * .025, 'Somebody has to tidy up in here.');
L('point', 'Pointing Hand', 'hand', 'Your Minions turn on the Enemy and deal #% more Damage to it for 3 seconds', [20, 26, 32], 5, v => v * .012, 'That one. The one who is pretending not to look.');
L('stamp', 'Stamping Foot', 'foot', "Shakes the ground within 3 metres for #% of a second's Damage", [28, 35, 42], 4, v => v * .015, 'The neighbours have written twice.', { hits: true });
L('kick', 'Kicking Foot', 'foot', 'Everything Embedded in the Enemy goes off at once and deals #% more Damage. If there is nothing, it kicks for 25%', [30, 40, 50], 5, v => .25 + v * .004, 'It has been meaning to do that all evening.');
L('shuffle', 'Shuffling Foot', 'foot', "Leaves ground of its skill's Element for 3 seconds, dealing #% Damage a second", [10, 13, 16], 5, v => v * .02, 'It has never once been picked up.');
L('tiptoe', 'Tiptoe', 'foot', 'You take #% less Damage for 2 seconds', [12, 15, 18], 6, v => v * .015, 'Past the bedroom, past the dog, past you.');
L('jig', 'Dancing Foot', 'foot', "Passes the Enemy's Ailments on to # others within 5 metres", [2, 3, 4], 5, v => v * .05, 'Everybody caught it in the end.', { whole: true });
L('heel', 'Wooden Heel', 'foot', "Lowers the Enemy's Resistances by #% for 4 seconds", [8, 10, 12], 6, v => v * .012, 'You hear it on the stairs, and there are no stairs.');
L('trip', 'Tripping Foot', 'foot', 'Stuns the Enemy for # seconds', [.5, .6, .7], 8, v => v * .5, 'So sorry. So very sorry.');
export const LIMB: Record<string, Limb> = Object.fromEntries(LIMBS.map(l => [l.id, l]));
/** these help the hero stand, and add nothing to the Damage on the sheet */ export const GUARD = new Set(['tiptoe', 'trip', 'talk']);
/** what can pull a string. Most are the cues of sim/knacks.ts, by the same names */
export const PULLS: Record<string, { name: string; txt: string; /** how a doll has to fall so that its Limb learns it */ fell: string; icon: string }> = {
  third: { name: 'Every third use', txt: 'with every third use of', fell: 'Every Limb knows it', icon: 'trigger' },
  crit: { name: 'Critical Strikes', txt: 'by Critical Strikes with', fell: 'a Critical Strike within its last second', icon: 'crit' },
  kill: { name: 'Kills', txt: 'by Kills with', fell: 'another Enemy fell within its last 2 seconds', icon: 'knell' },
  rare: { name: 'Hits on Rare Enemies and Bosses', txt: 'by Hits on Rare Enemies and Bosses with', fell: 'it stood for longer than 6 seconds', icon: 'crown' },
  sick: { name: 'Two Ailments', txt: 'by Hits on Enemies with two different Ailments with', fell: 'it had two different Ailments', icon: 'vial' },
  frg: { name: 'Fragments', txt: 'by Hits within 2 metres of a Fragment with', fell: 'a Fragment lay within 2 metres', icon: 'splinter' },
  emb: { name: 'Embedded', txt: 'by Hits on Enemies with something Embedded in them with', fell: 'something was Embedded in it', icon: 'pierce' },
  tied: { name: 'Tied', txt: 'by Hits on Tied Enemies with', fell: 'it was Tied', icon: 'tether' },
  glw: { name: 'Afterglow', txt: 'by uses during the Afterglow of another skill of', fell: 'an Afterglow was on you', icon: 'halo' },
  held: { name: 'Held uses let go', txt: 'when Held uses are let go of', fell: 'Held uses were let go within its last 2 seconds', icon: 'volley2' } };
export const PULL_IDS = Object.keys(PULLS);
export interface Strung { /** Limbs won: how many copies, and the Pulls each knows */ own: Record<string, { n: number; p: string[] }>; on: (string | null)[]; /** the skill slot of each string, or -1 */ to: number[]; by: string[]; /** the player has strung it by hand */ mine: boolean; /** the Limb asked for */ want: string; wins: number }
export const strung = (s: Save): Strung => s.x.strung ??= { own: {}, on: [null, null, null, null, null], to: [-1, -1, -1, -1, -1], by: ['third', 'third', 'third', 'third', 'third'], mine: false, want: '', wins: 0 };
export const grade = (n: number) => GRADES.filter(g => n >= g).length; export const gradeOf = (f: Strung, id: string) => grade(f.own[id]?.n || 0);
export const limbTxt = (l: Limb, g: number) => l.txt.replace('#', String(l.v[Math.max(0, g - 1)]));
/** one string as it hangs now */
export interface Cord { j: number; id: string; g: number; /** the slot whose skill pulls it */ slot: number; pull: string; /** Joints whose strings cross it */ x: number[]; /** how many strings to the left of it hang on the same skill */ shared: number; /** it is tied to an Attendant */ att: boolean }
export const STRAIGHT = 25, CROSS = 60, XREST = 25, SHARE = 30, ATTEND = 40;
/** the strings, given which slots hold a skill and whom each attends (-1: nobody) */
export function cords(f: Strung, slots: { skill: boolean; att: number }[]): Cord[] {
  const o: Cord[] = []; for (let j = 0; j < 5; j++) { const id = f.on[j], t = f.to[j], q = slots[t]; if (!id || !LIMB[id] || !f.own[id] || !q?.skill) continue; o.push({ j, id, g: Math.max(1, gradeOf(f, id)), slot: q.att >= 0 ? q.att : t, pull: f.by[j], x: [], shared: 0, att: q.att >= 0 }); }
  for (const a of o) for (const b of o) if (a.j < b.j) { if (f.to[a.j] > f.to[b.j]) { a.x.push(b.j); b.x.push(a.j); } if (a.slot === b.slot) b.shared++; } return o;
}
/** what the strings make of a Limb's strength. `n`: the hero's own stats, for the Uniques that bend these rules */
export const strength = (c: Cord, n: Record<string, number> = {}) => (c.x.length && !n.u_thumb ? 1 : 1 + STRAIGHT / 100) * (n.u_tenfingers ? 1 : Math.pow(1 - SHARE / 100, c.shared)) * (c.att ? 1 + ATTEND / 100 : 1);
export const restOf = (c: Cord, n: Record<string, number> = {}) => LIMB[c.id].rest * (c.x.length && !n.u_thumb ? 1 + XREST / 100 : 1) * (1 - Math.min(60, n.u_tenfingers || 0) / 100);
/** the value a Limb works with. Counts and seconds do not grow with the string */
export const valueOf = (c: Cord, n: Record<string, number> = {}) => { const l = LIMB[c.id], v = l.v[c.g - 1]; return l.whole ? v : Math.round(v * strength(c, n) * 100) / 100; };
