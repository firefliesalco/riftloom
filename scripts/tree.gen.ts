// Lays out the passive tree. Run `node scripts/t.mjs scripts/tree.gen.ts` to write src/data/tree.ts.
// The game reads that file and never generates the tree itself: trigonometry rounds differently between browsers, which moved nodes and broke saves.
// Saves store node numbers, so running this again after a change re-numbers nodes for everyone. Add new nodes at the end of tree.ts instead.
import { iconFor, type PNode } from '../src/data/passives.ts'; import { writeFileSync } from 'node:fs';
import { M } from '../src/core/stats.ts';
import { Rng } from '../src/core/rng.ts';
import { CLASSES } from '../src/data/classes.ts';
interface CDef { sec: string; name: string; small: string; not: [string, string][] }
const defs: CDef[] = [];
const raw = `
I|Pyromancy|inc damage 10 fire|Heart of Cinders:inc damage 25 fire; flat ignite 10|Burning Script:inc damage 20 ignite; flat prolif 1
I|Cryomancy|inc damage 10 cold|Winter Scholar:inc damage 25 cold; flat freeze 6|Frozen Moment:inc chilleff 25; more damage 6 ?vchilled
I|Electromancy|inc damage 10 light|Storm Scholar:inc damage 25 light; flat shock 10|Live Current:flat zap 8; inc shockeff 15
I|Spellcraft|inc damage 9 spell|Deep Reading:inc damage 24 spell; inc mana 8|Loud Thoughts:inc aoe 12; inc damage 12 spell
I|Swift Incantation|inc speed 3 spell|Fluent:inc speed 9 spell|Tongues:inc speed 6 spell; inc manaregen 20
I|Reservoir|inc mana 6; inc manaregen 5|Deep Well:inc mana 15; inc manaregen 25|Overflowing Mind:inc damage 5 ?permana
I|Shell of Light|inc ward 8|Lucent Shell:inc ward 22; inc wardregen 15|Reactive Light:flat wardkill 6; inc ward 10
I|Expansive Magic|inc aoe 4; inc damage 5 area|Unbounded:inc aoe 14; inc damage 10 area|Echoing Ground:flat aftershock 12 area; inc aoe 6
I|Spell Precision|inc crit 14 spell|Lucid Strike:inc crit 35 spell; flat critmulti 10|Insightful:flat insightcrit 8; inc damage 3 ?perinsight
I|Insight|inc damage 2 ?perinsight; inc damage 4 spell|Third Thought:flat maxinsight 1|Read the Room:flat insightcrit 12; inc crit 4 ?perinsight
I|Elemental Study|inc damage 9 ele|Prism Theory:inc damage 24 ele; flat pen 4|Unified Theory:flat gain_fire_cold 8; flat gain_cold_light 8; flat gain_light_fire 8
I|Orb Lore|inc duration 6; inc damage 6 orb|Long Storm:inc duration 16; inc damage 12 light|Held Thunder:inc damage 24 orb; inc aoe 8
I|Chain Theory|inc damage 9 chaining|Linked Minds:flat chain 1 chaining|Resonant Links:flat tw_grow 6 chaining; inc damage 12 chaining
I|Meditation|inc manaregen 9; inc cost -2|Clear Water:inc manaregen 30; inc cost -8|Stillness:inc damage 22 ?still; inc manaregen 15
ID|Void Studies|inc damage 10 void|Abyssal Reading:inc damage 25 void; flat poison 10|Hungry Dark:flat gain_phys_void 8; flat gain_cold_void 8; flat gain_fire_void 8
ID|Decay|inc damage 9 dot|Slow Ruin:inc damage 22 dot; inc duration 8|Entropy:inc ailspeed 8; inc damage 14 dot
ID|Toxins|inc damage 10 poison; flat poison 4|Lethal Dose:inc damage 28 poison; flat poison 12|Septic:more damage 0.5 ?vperpoison; flat poison 8
ID|Bonecraft|inc damage 10 minion|Marrow Lore:inc damage 24 minion; flat minions 1|Thick Bones:inc minionlife 30; inc damage 10 minion
ID|Grave Service|inc minionlife 10; inc minionspeed 3|Unresting:inc minionspeed 10; inc minionlife 15|Last Service:flat minionexplode 15; inc damage 14 minion
ID|Horde Tactics|inc damage 6 minion; inc minionspeed 3|Strength in Numbers:more damage 1 minion ?perminion|Rally:inc minionspeed 9; inc damage 12 minion
ID|Hexes|inc hexeff 5; inc damage 6 void|Malediction:inc hexeff 15; flat hexhit 6|Doubled Curse:flat hexmax 1
ID|Contagion|inc damage 9 dot|Carrier:flat spread 1; inc damage 14 dot|Vector:inc aoe 10; inc damage 16 dot
ID|Assassination|inc crit 14|Between the Ribs:inc crit 32; flat critmulti 10|Silent End:flat cull 5; more damage 6 ?vlow
ID|Lethal Art|flat critmulti 6|Anatomist:flat critmulti 20|Double Edge:flat twicecrit 5; flat critmulti 8
ID|Tempo|inc cdr 5|Always Ready:inc cdr 16|Reflex Casting:inc damage 26 trigger; inc cdr 8
ID|Buried Things|inc damage 9 trap|Field of Teeth:inc damage 28 trap; inc aoe 10|Hidden Hands:inc speed 8 trap; inc damage 12 trap
ID|Phasing|flat dodge 1; inc evasion 6|Half Here:flat dodge 5|Slip Between:flat dodge 3; inc movespeed 5
ID|Soul Tether|inc damage 5 minion; inc damage 5 dot|Shared Agony:flat minionyou 25|Shade Pact:flat echosummon 8; inc damage 12 minion
D|Archery|inc damage 10 bow|Bowyer:inc damage 24 bow; inc speed 5 bow|Fletcher:flat pierce 1 bow; inc damage 14 bow
D|Projectiles|inc damage 9 projectile|Flight Lore:inc damage 22 projectile; inc projspeed 12|Splitting Flight:flat fork 1 projectile
D|Ballistics|inc projspeed 6; inc damage 5 projectile|True Flight:flat farshot 15; inc projspeed 12|Penetrating Shots:flat pierce 1 projectile; inc damage 10 projectile
D|Quick Hands|inc speed 3 attack|Rapid Draw:inc speed 9 attack|Unbroken Rhythm:inc speed 5; inc damage 2 ?perfury
D|Fury|inc damage 2 ?perfury; inc speed 1|Bloodrush:flat maxfury 1|Frenzied Hunt:flat furykill 10; inc speed 1 ?perfury
D|Evasion|inc evasion 10|Wind Dancer:inc evasion 28; flat dodge 2|Untouched:inc damage 4 ?perevasion; inc evasion 10
D|Fleet Foot|inc movespeed 3; inc evasion 4|Runner:inc movespeed 9|Hit and Run:inc damage 24 ?moving; inc movespeed 4
D|Venomcraft|flat poison 6; inc damage 6 poison|Coated Tips:flat poison 18; inc damage 12 poison|Toxic Bloom:flat poisoncloud 1; inc damage 14 poison
D|Sharp Eyes|inc crit 13|Hawkeye:inc crit 32; flat pierce 1 projectile|Weak Points:flat critmulti 14; inc crit 14
D|Hunting|inc damage 9 ?vfull; inc damage 5|Ambush:more damage 14 ?vfull|Big Game:more damage 9 ?vboss
D|Ricochet|inc damage 8 projectile|Angles:flat chain 1 projectile|Trick Shot:flat split 1 projectile; inc damage 10 projectile
D|Survival|flat life 8; flat res_all 2|Hardened Hunter:inc life 8; flat res_all 6|Second Skin:flat res_all 8; inc evasion 14
D|Frost Hunting|inc damage 8 cold; flat freeze 2|Cold Trail:flat gain_phys_cold 12; flat freeze 5|Shatterpoint:flat shatter 25; more damage 6 ?vfrozen
SD|Swordplay|inc damage 9 melee; inc speed 1 attack|Riposte:inc damage 20 melee; inc speed 6 attack|Blade Dance:flat bladering 1; inc damage 12 melee
SD|Bleeding|inc damage 10 bleed; flat bleed 4|Butcher's Eye:inc damage 26 bleed; flat bleed 12|Bleed Them:more damage 7 ?vbleeding; flat bleed 8
SD|Leech|flat leech 0.15; inc damage 4|Red Feast:flat leech 0.5; inc recovery 10|Sated:inc damage 24 ?fulllife; flat leech 0.2
SD|Physicality|inc damage 10 phys|Raw Force:inc damage 25 phys|Sunder:flat stunhit 6; inc damage 14 phys
SD|Close Quarters|inc damage 1 ?near; inc damage 5 melee|Surrounded:more damage 1 ?near|Elbow Room:inc aoe 12 melee; inc damage 12 melee
SD|Dual Purpose|inc speed 2; inc damage 6 attack|Ambidextrous:inc speed 6; inc damage 14 attack|Splinter Strikes:flat splash 20 melee; inc damage 10 melee
SD|Momentum|inc damage 6; inc movespeed 1|Rolling Start:inc speed 7 ?moving; inc damage 12 ?moving|Killing Spree:flat surgekill 16
SD|Desperation|inc damage 10 ?lowlife|Edge of Death:more damage 14 ?lowlife|Blood for Blood:flat leech 0.5 ?lowlife; inc speed 8 ?lowlife
SD|Rampage|inc damage 2 ?rampage; inc damage 5|Unstoppable:inc speed 1 ?rampage; inc damage 14|Bloodsoaked:inc aoe 1.5 ?rampage; flat lifekill 6
SD|Finishers|inc damage 9 ?vlow|Headsman:flat cull 6; inc damage 14|No Quarter:more damage 12 ?vlow
SD|Versatility|inc damage 7; flat crit 0.2|Jack of Blades:inc damage 6 ?perskill|Adaptable:inc speed 2 ?perskill; inc damage 10
SD|Channelling|inc damage 9 channel|Breathless:inc damage 22 channel; inc speed 5 channel|Unbroken Focus:flat tw_ramp 5 channel
S|Vitality|inc life 5|Heart of Oak:inc life 14; flat regenpct 0.4|Giant's Blood:inc life 9; inc damage 3 ?perlife
S|Plating|inc armour 10|Iron Hide:inc armour 28; flat armour 60|Tempered Soul:flat armourele 12; inc armour 12
S|Heavy Weapons|inc damage 9 melee|Crushing Weight:inc damage 24 melee; flat stunhit 6|Long Reach:inc aoe 14 melee; inc damage 10 melee
S|Slams|inc damage 9 slam; inc aoe 3 slam|Groundbreaker:inc aoe 12 slam; inc damage 18 slam|Tremors:flat aftershock 18 slam
S|Grit|inc damage 2 ?pergrit; inc armour 5|Stand Fast:flat maxgrit 1|Dug In:flat grithit 15; more taken -1 ?pergrit
S|Forgefire|inc damage 8 fire; inc damage 4 phys|Smelted:flat gain_phys_fire 14; inc damage 12 fire|Slag:flat ground 1; flat ignite 10
S|Stunning|flat stunhit 3; inc damage 5|Concussive:flat stunhit 10; inc damage 12|Off the Ropes:more damage 12 ?vfull; flat stunhit 4
S|Regeneration|flat regenpct 0.25|Troll Blood:flat regenpct 0.8; inc recovery 8|Mending Flesh:inc recovery 16; inc life 6
S|Shieldwork|flat block 1.2 ?shield; inc armour 5|Shield Wall:flat block 5 ?shield|Bash:inc damage 30 ?shield; flat stunhit 6
S|Thorned|flat thorns 14; inc armour 5|Bramble:flat thorns 60; inc damage 12 phys|Spiteful:inc damage 24 ?hurt; flat thorns 30
S|Eruptions|inc damage 8 area|Corpse Pyre:flat explode 10; inc damage 12 area|Overkill:flat explodepow 3; flat explode 5
S|Warleader|inc damage 7; inc life 2|Vanguard:inc damage 20 ?near; inc life 5|Conqueror:more damage 8 ?vboss; inc life 4
SI|Auras|inc auraeff 3; inc damage 5|Radiant:inc auraeff 9; flat spirit 8|Chorus:more damage 2 ?peraura; inc auraeff 4
SI|Totems|inc damage 10 totem|Carver:inc damage 26 totem; inc speed 6 totem|Twin Effigies:flat totemmax 1
SI|Righteous Elements|inc damage 9 ele|Consecrated:inc damage 20 ele; flat ground 0.8|Breaker of Seals:flat pen 6; inc damage 10 ele
SI|Warded Armour|inc ward 5; inc armour 5|Twice Forged:inc ward 14; inc armour 18|Faithguard:inc damage 3 ?perward; inc ward 8
SI|Communion|flat spirit 4; inc mana 3|Open Channel:flat spirit 20|Shared Breath:inc auraeff 6; inc manaregen 20
SI|Runic Blows|inc damage 6 attack; inc damage 6 ele|Spellblade:flat spellattack 40; inc damage 10 attack|Inscribed Steel:flat gain_phys_light 8; flat gain_phys_fire 8; flat gain_phys_cold 8
SI|Resolve|flat res_all 3; inc life 2|Prismatic Skin:flat maxres 1; flat res_all 6|Unbending:more taken -3; flat res_all 5
SI|Block|flat block 1 ?shield; inc ward 5|Mirror Guard:flat block 4 ?shield; flat wardkill 5|Glancing Light:flat spellblock 8
SI|Judgement|inc damage 8 ?vhexed; inc hexeff 3|Sentence:more damage 9 ?vhexed|Execution of Will:flat hexblast 4; inc hexeff 8
SI|Holy Fire|inc damage 6 fire; inc damage 6 light|Sunfire:flat gain_light_fire 12; flat ignite 8|Smiting:flat stormcall 7; inc damage 14 light
SI|Overcharged|inc damage 7 spell; inc mana 3|Pressure:flat seals 1 spell|Heavy Cost:more damage 10 spell; inc cost 20
SI|Mind and Matter|inc mana 4; inc life 2|Balanced:flat mindover 8; inc mana 8|Tranquil:inc damage 4 ?permana; inc life 5`;
for (const l of raw.trim().split('\n')) { const [sec, name, small, ...n] = l.split('|'); M(small); defs.push({ sec, name, small, not: n.map(s => { const i = s.indexOf(':'); M(s.slice(i + 1)); return [s.slice(0, i), s.slice(i + 1)]; }) }); }

const KEYS: [string, string, string, string][] = [
  ['I', 'Glass Loom', 'more ward 45; more life -40; inc damage 25 spell', 'All shell. No substance.'],
  ['I', 'Prismatic Ruin', 'flat ailany 1; more damage -12; more damage 8 ?vailing', 'Everything burns, chills and shocks.'],
  ['I', 'Unquiet Mind', 'flat echo 1 spell; more damage -22 spell; inc cost 30', 'Every spell is spoken twice.'],
  ['ID', 'Hollow Heart', 'flat chaosinoc 1; more ward 25', 'Give up the flesh.'],
  ['ID', 'Master of Puppets', 'flat minions 3; more damage 20 minion; more damage -35 attack; more damage -35 spell', 'Let others get their hands dirty.'],
  ['ID', 'Patient Killer', 'more damage 35 dot; flat nocrit 1; more speed -12', 'There is no hurry.'],
  ['ID', 'Borrowed Strength', 'flat minionyou 100; flat minions -2', 'What is theirs is yours.'],
  ['D', 'Storm of Arrows', 'flat proj 3 projectile; more damage -25 projectile; inc cost 35', 'Accuracy is for people with fewer arrows.'],
  ['D', 'Point of No Return', 'flat ret 1 projectile; flat pierce 2 projectile; more projspeed -25', 'They always come back.'],
  ['D', 'Ghost Step', 'more evasion 40; flat dodge 8; more armour -80', 'Be somewhere else.'],
  ['D', 'Ruthless Precision', 'flat critmulti 60; more damage -20; flat twicecrit 8', 'One in the right place.'],
  ['SD', 'Crimson Dance', 'more damage 40 bleed; more damage -15; flat bleed 25; flat bleedburst 4', 'Let them move. It is worse.'],
  ['SD', 'Pact of Pain', 'flat blood 1; more damage 20; inc cost 25', 'Your blood is the only currency.'],
  ['SD', 'Whetstone Soul', 'flat resolute 1; more damage 28', 'No luck. No mercy. No misses.'],
  ['SD', 'Cornered Beast', 'more damage 35 ?lowlife; more life -20; flat leech 0.6', 'Comfortable is another word for slow.'],
  ['S', 'Iron Reflection', 'flat evatoarmour 1; more armour 25; flat armourele 20', 'Every dodge becomes a dent in someone else.'],
  ['S', 'Mountain Heart', 'more life 25; more speed -10; flat regenpct 1', 'It beats once an hour.'],
  ['S', 'Earthshaker', 'more aoe 45; more damage 12 area; more speed -18', 'Bigger. Slower. Bigger.'],
  ['S', 'Living Bomb', 'flat explode 40; flat explodepow 6; more damage -12', 'Everyone you kill disagrees violently.'],
  ['SI', 'Idol Worship', 'flat totemyou 60; flat totemmax 1', 'They fight. You believe.'],
  ['SI', 'Mind Fortress', 'flat mindover 40; more mana 30; more damage -8', 'Pain is only information.'],
  ['SI', 'Blood of Light', 'flat lifetoward 1; more ward 20; flat leech 0.5', 'What heals the body now heals the shell.'],
  ['SI', 'Zealotry', 'more auraeff 35; more damage -10; flat spirit 20', 'Louder prayers.'],
  ['I', 'Elemental Overflow', 'flat gain_fire_light 20; flat gain_light_cold 20; flat gain_cold_fire 20; more taken 12', 'Open every door at once.'],
];
for (const k of KEYS) M(k[2]);

export const PNODES: PNode[] = [];
/** two short branches beside every class start, so the first notable arrives by level 4 and changes how you fight */
const STARTERS: Record<string, [string, string, string, string][]> = {
  arcanist: [['Wild Magic', 'inc damage 10 spell', 'Unruly Sorcery', 'flat burst 12 spell; inc damage 14 spell'], ['Grand Gestures', 'inc aoe 4; inc damage 6 area', 'Sweeping Motion', 'inc aoe 16; flat aftershock 15 area']],
  reaver: [['Grave Hands', 'inc damage 9 minion; inc minionlife 6', 'One More Body', 'flat minions 1; inc minionlife 15'], ['Rot Within', 'inc damage 9 dot', 'It Spreads', 'flat spread 1; inc duration 10']],
  ranger: [['Loose Quiver', 'inc damage 9 projectile', 'Second Arrow', 'flat proj 1 projectile; inc damage 8 projectile'], ['Fleet of Foot', 'inc movespeed 2; inc evasion 10', 'Hit and Run', 'inc damage 26 ?moving; inc movespeed 5']],
  duelist: [['Red Steps', 'inc damage 8 attack; flat bleed 5', 'Crimson Finish', 'flat bleed 15; flat bleedburst 8'], ['Flourish', 'inc speed 3', 'Encore', 'flat furykill 15; inc speed 5']],
  juggernaut: [['Heavy Hands', 'inc damage 10 melee', 'Tremor', 'flat aftershock 20 slam; inc aoe 12; inc damage 10 melee'], ['Immovable', 'inc life 4; inc armour 10', 'Gritted Teeth', 'flat griton 8; flat maxgrit 1; inc life 5']],
  templar: [['Zeal', 'inc damage 9 ele', 'Judgement', 'flat zap 10; inc damage 14 ele'], ['Vigil', 'flat ward 8; inc auraeff 3', 'Radiant Guard', 'inc auraeff 10; flat ward 20']],
};
export const START: Record<string, number> = {};
export const PCLUSTERS: { name: string; x: number; y: number; r: number; sec: string }[] = [];
const SECS: Record<string, number> = { I: -90, ID: -30, D: 30, SD: 90, S: 150, SI: 210 };
const ATTR: Record<string, [string, string][]> = { I: [['Intelligence', 'flat int 12']], ID: [['Intelligence', 'flat int 12'], ['Dexterity', 'flat dex 12']], D: [['Dexterity', 'flat dex 12']], SD: [['Dexterity', 'flat dex 12'], ['Strength', 'flat str 12']], S: [['Strength', 'flat str 12']], SI: [['Strength', 'flat str 12'], ['Intelligence', 'flat int 12']] };
(function gen() {
  const rng = new Rng(90210); const D2 = Math.PI / 180;
  const add = (x: number, y: number, type: PNode['type'], name: string, mods: string, icon = ''): PNode => { const n: PNode = { id: PNODES.length, x, y, type, name, mods, adj: [], icon }; PNODES.push(n); return n; };
  const link = (a: PNode, b: PNode) => { if (a !== b && !a.adj.includes(b.id)) { a.adj.push(b.id); b.adj.push(a.id); } };
  const secOf = (deg: number) => { let best = 'I', bd = 999; for (const s in SECS) { const d = Math.abs(((deg - SECS[s]) % 360 + 540) % 360 - 180); if (d < bd) { bd = d; best = s; } } return best; };
  const travel = (r: number, deg: number) => { const s = secOf(deg); const [n, m] = rng.pick(ATTR[s]); return add(Math.cos(deg * D2) * r, Math.sin(deg * D2) * r, 'travel', n, m, 'attr'); };
  // ---- rings. Radii, node counts, and gaps so the web has real decisions in it
  const RR = [230, 560, 1010, 1500]; const RC = [18, 36, 54, 72];
  const rings: PNode[][] = [];
  RR.forEach((r, ri) => {
    const ring: PNode[] = [];
    for (let i = 0; i < RC[ri]; i++) { const deg = -90 + i * 360 / RC[ri]; const wob = ri ? Math.sin(deg * D2 * 6 + ri * 1.7) * 20 * ri + rng.range(-9, 9) : 0; ring.push(travel(r + wob, deg)); }
    for (let i = 0; i < ring.length; i++) { const gap = ri === 3 ? i % 12 === 5 : ri === 2 ? i % 9 === 4 : false; if (!gap) link(ring[i], ring[(i + 1) % ring.length]); }
    rings.push(ring);
  });
  const nearest = (ring: PNode[], x: number, y: number) => ring.reduce((a, b) => Math.hypot(a.x - x, a.y - y) < Math.hypot(b.x - x, b.y - y) ? a : b);
  // ---- class starts sit between ring 0 and ring 1
  for (const c of Object.values(CLASSES)) {
    const n = add(Math.cos(c.ang * D2) * 385, Math.sin(c.ang * D2) * 385, 'start', c.name, '', 'start'); n.cls = c.id; START[c.id] = n.id;
    const inN = nearest(rings[0], n.x * .6, n.y * .6); const mid = travel(310, c.ang); link(n, mid); link(mid, inN);
    for (const o of [-13, 13]) { const t = travel(470, c.ang + o); link(n, t); link(t, nearest(rings[1], Math.cos((c.ang + o) * D2) * 560, Math.sin((c.ang + o) * D2) * 560)); }
  }
  // ---- spokes, with jewel sockets part-way along the outer ones
  const spoke = (a: number, b: number, deg: number, socket: boolean) => {
    const A = nearest(rings[a], Math.cos(deg * D2) * RR[a], Math.sin(deg * D2) * RR[a]); const B2 = nearest(rings[b], Math.cos(deg * D2) * RR[b], Math.sin(deg * D2) * RR[b]);
    const len = Math.hypot(A.x - B2.x, A.y - B2.y); const n = Math.max(2, Math.round(len / 105) - 1); let prev = A; const px = -(B2.y - A.y) / len, py = (B2.x - A.x) / len; const bend = rng.range(-24, 24);
    for (let i = 1; i <= n; i++) { const t = i / (n + 1); const x = A.x + (B2.x - A.x) * t + px * Math.sin(t * Math.PI) * bend, y = A.y + (B2.y - A.y) * t + py * Math.sin(t * Math.PI) * bend; const m = socket && i === Math.ceil(n / 2) ? add(x, y, 'jewel', 'Knot Socket', '', 'socket') : travel(Math.hypot(x, y), Math.atan2(y, x) / D2); link(prev, m); prev = m; }
    link(prev, B2);
  };
  for (let i = 0; i < 12; i++) spoke(1, 2, -90 + i * 30, i % 2 === 1);
  for (let i = 0; i < 12; i++) spoke(2, 3, -75 + i * 30, i % 2 === 0);
  // ---- clusters between the rings
  const cells: { x: number; y: number; sec: string; inner: PNode[]; outer: PNode[] | null; r: number }[] = [];
  const cell = (r: number, deg: number, size: number, a: number, b: number) => cells.push({ x: Math.cos(deg * D2) * r, y: Math.sin(deg * D2) * r, sec: secOf(deg), inner: rings[a], outer: b >= 0 ? rings[b] : null, r: size });
  for (let i = 0; i < 12; i++) cell(785, -75 + i * 30, 82, 1, 2);
  for (let i = 0; i < 24; i++) { const spokeAt = i % 2 === 0; if (spokeAt) cell(1255, -90 + i * 15, 86, 2, 3); }
  for (let i = 0; i < 48; i++) cell(1690 + (i % 2) * 215, -90 + i * 7.5 + 3.75, 76, 3, -1);
  const pools: Record<string, CDef[]> = {}; for (const s in SECS) pools[s] = defs.filter(d => d.sec === s);
  const byDist = cells.slice().sort((a, b) => Math.hypot(a.x, a.y) - Math.hypot(b.x, b.y)); const outerC: { n: PNode; ang: number }[] = [];
  for (const c of byDist) {
    const d = pools[c.sec].shift(); if (!d) continue;
    const cid = PCLUSTERS.length; PCLUSTERS.push({ name: d.name, x: c.x, y: c.y, r: c.r, sec: c.sec });
    const ang = Math.atan2(c.y, c.x); const shape = rng.int(0, 3); const local: PNode[] = [];
    const nn = (x: number, y: number, not?: [string, string]) => { const ca = Math.cos(ang), sa = Math.sin(ang); const n = add(c.x + x * ca - y * sa, c.y + x * sa + y * ca, not ? 'notable' : 'small', not ? not[0] : d.name, not ? not[1] : d.small, iconFor(not ? not[1] : d.small)); n.cluster = cid; local.push(n); return n; };
    const R0 = c.r; let entry: PNode, exit: PNode;
    if (shape === 0) { // wheel: ring of smalls, notable in the hub, second on the rim
      const w: PNode[] = []; for (let i = 0; i < 6; i++) { const a = Math.PI + i * Math.PI / 3; w.push(nn(Math.cos(a) * R0 * .8, Math.sin(a) * R0 * .8, i === 3 ? d.not[1] : undefined)); } for (let i = 0; i < 6; i++) link(w[i], w[(i + 1) % 6]); const h = nn(0, 0, d.not[0]); link(h, w[1]); link(h, w[5]); entry = w[0]; exit = w[3];
    } else if (shape === 1) { // fork: a stem splitting to two notables
      const a = nn(-R0 * .9, 0), b = nn(-R0 * .3, 0), c1 = nn(R0 * .2, -R0 * .5), c2 = nn(R0 * .2, R0 * .5), n1 = nn(R0 * .85, -R0 * .5, d.not[0]), n2 = nn(R0 * .85, R0 * .5, d.not[1]); link(a, b); link(b, c1); link(b, c2); link(c1, n1); link(c2, n2); link(n1, n2); entry = a; exit = n1;
    } else if (shape === 2) { // diamond
      const a = nn(-R0 * .9, 0), u = nn(-R0 * .25, -R0 * .6), v = nn(-R0 * .25, R0 * .6), n1 = nn(R0 * .3, -R0 * .55, d.not[0]), n2 = nn(R0 * .3, R0 * .55, d.not[1]), z = nn(R0 * .9, 0); link(a, u); link(a, v); link(u, n1); link(v, n2); link(n1, z); link(n2, z); entry = a; exit = z;
    } else { // spiral
      const ps: PNode[] = []; for (let i = 0; i < 6; i++) { const a = Math.PI + i * 1.02; const r = R0 * (.92 - i * .13); ps.push(nn(Math.cos(a) * r, Math.sin(a) * r, i === 5 ? d.not[0] : i === 3 ? d.not[1] : undefined)); if (i) link(ps[i - 1], ps[i]); } entry = ps[0]; exit = ps[2];
    }
    const inN = nearest(c.inner, entry.x, entry.y); const gap = Math.hypot(inN.x - entry.x, inN.y - entry.y);
    let prev = inN; const hops = Math.floor(gap / 130); for (let i = 1; i <= hops; i++) { const t = i / (hops + 1); const x = inN.x + (entry.x - inN.x) * t, y = inN.y + (entry.y - inN.y) * t; const m = travel(Math.hypot(x, y), Math.atan2(y, x) / D2); link(prev, m); prev = m; } link(prev, entry);
    if (c.outer && rng.chance(.6)) { const o = nearest(c.outer, exit.x, exit.y); link(exit, o); }
    if (!c.outer) outerC.push({ n: exit, ang });
  }
  // ---- bridges between neighbouring outer clusters make loops worth planning around
  outerC.sort((a, b) => a.ang - b.ang); for (let i = 0; i < outerC.length; i += 1) if (i % 3 !== 2) { const a = outerC[i].n, b = outerC[(i + 1) % outerC.length].n; if (Math.hypot(a.x - b.x, a.y - b.y) < 330) { const x = (a.x + b.x) / 2 * 1.02, y = (a.y + b.y) / 2 * 1.02; const m = i % 4 === 0 ? add(x, y, 'jewel', 'Knot Socket', '', 'socket') : travel(Math.hypot(x, y), Math.atan2(y, x) / D2); link(a, m); link(m, b); } }
  // ---- keystones
  const ks: Record<string, number> = {};
  for (const [sec, name, mods, desc] of KEYS) {
    const i = ks[sec] = (ks[sec] ?? -1) + 1; const spots: [number, number, number][] = [[-15, 1235, 2], [15, 1235, 2], [-22, 2120, -1], [22, 2120, -1], [0, 2120, -1]]; const [o, r, ring] = spots[i]; const deg = SECS[sec] + o;
    const x = Math.cos(deg * D2) * r, y = Math.sin(deg * D2) * r;
    const cand = (ring === 2 ? PNODES.filter(n => n.type === 'travel' && Math.hypot(n.x, n.y) > 1060 && Math.hypot(n.x, n.y) < 1440) : PNODES.filter(n => n.type !== 'keystone' && Math.hypot(n.x, n.y) > 1750)); const from = nearest(cand, x, y);
    const a = Math.atan2(y, x); let kx = x, ky = y; if (ring === 2) { const fa = Math.atan2(from.y, from.x), fr = Math.hypot(from.x, from.y); const side = i % 2 ? 1 : -1; const na = fa + side * 62 / fr; kx = Math.cos(na) * fr; ky = Math.sin(na) * fr; }
    const k = add(kx, ky, 'keystone', name, mods, iconFor(mods)); k.desc = desc; void a;
    if (ring === -1) { const m = travel(Math.hypot((kx + from.x) / 2, (ky + from.y) / 2), Math.atan2((ky + from.y) / 2, (kx + from.x) / 2) / D2); link(from, m); link(m, k); } else link(from, k);
  }
  for (const id in STARTERS) { const st = PNODES[START[id]]; const a0 = Math.atan2(st.y, st.x); STARTERS[id].forEach(([nm, sm, nn, nt], k) => { const side = k ? 1 : -1; let prev = st; for (let i = 1; i <= 3; i++) { const a = a0 + side * (.06 + i * .125); const r = 385 + [0, 14, -6, 12][i]; const n = add(Math.cos(a) * r, Math.sin(a) * r, i === 3 ? 'notable' : 'small', i === 3 ? nn : nm, i === 3 ? nt : sm, iconFor(i === 3 ? nt : sm)); link(prev, n); prev = n; } }); }
  // ---- relax anything that ended up too close
  for (let it = 0; it < 80; it++) for (let i = 0; i < PNODES.length; i++) for (let j = i + 1; j < PNODES.length; j++) { const a = PNODES[i], b = PNODES[j]; const dx = a.x - b.x, dy = a.y - b.y; const min = (a.type === 'small' || a.type === 'travel') && (b.type === 'small' || b.type === 'travel') ? 40 : 54; if (Math.abs(dx) > min || Math.abs(dy) > min) continue; const d = Math.hypot(dx, dy) || 1; if (d < min) { const f = (min - d) / 2 / d; if (a.type !== 'start') { a.x += dx * f; a.y += dy * f; } if (b.type !== 'start') { b.x -= dx * f; b.y -= dy * f; } } }
})();

const rows = PNODES.map(n => JSON.stringify([Math.round(n.x * 100) / 100, Math.round(n.y * 100) / 100, n.type, n.name, n.mods, n.adj, n.icon, n.cluster ?? null, n.cls ?? null, n.desc ?? null]));
writeFileSync('src/data/tree.ts', `// Written by scripts/tree.gen.ts. The position of a row is its node number, and saves store those numbers: never reorder or remove rows\nexport const ROWS: any[][] = [\n${rows.join(',\n')}\n];\nexport const STARTS: Record<string, number> = ${JSON.stringify(START)};\nexport const CLUSTERS: { name: string; x: number; y: number; r: number; sec: string }[] = ${JSON.stringify(PCLUSTERS)};\n`); console.log('nodes', PNODES.length);
