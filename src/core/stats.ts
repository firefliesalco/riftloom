// Modifier DSL and database.
//   "inc damage 12 fire spell ?lowlife; flat chain 2 projectile; more aoe 8~20"
export type El = 'phys' | 'fire' | 'cold' | 'light' | 'void';
export const ELS: El[] = ['phys', 'light', 'cold', 'fire', 'void'];
export const EL_NAME: Record<string, string> = { phys: 'Physical', fire: 'Fire', cold: 'Cold', light: 'Lightning', void: 'Void' };
export const EL_COL: Record<string, string> = { phys: '#e8d9c5', fire: '#ff7a2a', cold: '#5fd4ff', light: '#ffe95c', void: '#b45cff', poison: '#7dff4a', bleed: '#ff3048' };
export type Kind = 'flat' | 'inc' | 'more';
export interface Mod { k: Kind; s: string; v: number; v2?: number; t?: string[]; c?: string }

const cache = new Map<string, Mod[]>();
export function M(src: string): Mod[] {
  const hit = cache.get(src); if (hit) return hit;
  const out: Mod[] = [];
  for (const part of src.split(';')) {
    const w = part.trim().split(/\s+/); if (w.length < 3) { if (part.trim()) throw new Error('bad mod: ' + part); continue; }
    const [k, s, val, ...rest] = w;
    if (k !== 'flat' && k !== 'inc' && k !== 'more') throw new Error('bad mod kind: ' + part);
    const [a, b] = val.split('~').map(Number);
    if (Number.isNaN(a)) throw new Error('bad mod value: ' + part);
    const m: Mod = { k, s, v: a }; if (b !== undefined) m.v2 = b;
    const t: string[] = [];
    for (const r of rest) if (r[0] === '?') m.c = r.slice(1); else t.push(r);
    if (t.length) m.t = t;
    if (!STAT[s] ) throw new Error('unknown stat: ' + s + ' in ' + part);
    if (m.c && !COND[m.c]) throw new Error('unknown cond: ' + m.c);
    out.push(m);
  }
  cache.set(src, out); return out;
}
/** resolve a~b ranges at t in [0,1] and scale by n points */
export function at(mods: Mod[], t: number, n = 1): Mod[] {
  return mods.map(m => {
    let v = m.v2 !== undefined ? m.v + (m.v2 - m.v) * t : m.v;
    if (m.v2 !== undefined) v = Math.abs(m.v2 - m.v) >= 4 ? Math.round(v) : Math.round(v * 10) / 10;
    const r: Mod = { k: m.k, s: m.s, v: n === 1 ? v : m.k === 'more' ? (Math.pow(1 + v / 100, n) - 1) * 100 : v * n };
    if (m.t) r.t = m.t; if (m.c) r.c = m.c; return r;
  });
}

// --- conditions. hero-side evaluate to a multiplier; "v*" are per-victim.
export const COND: Record<string, string> = {
  lowlife: 'while on Low Life', fulllife: 'while on Full Life', ward: 'while you have Ward', noward: 'while you have no Ward',
  moving: 'while moving', still: 'while stationary', kill: 'if you have Killed Recently', crit: 'if you have Crit Recently', hurt: 'if you have been Hit Recently',
  perfury: 'per Fury Charge', perinsight: 'per Insight Charge', pergrit: 'per Grit Charge', perminion: 'per Minion', pertotem: 'per Totem',
  perstr: 'per 20 Strength', perdex: 'per 20 Dexterity', perint: 'per 20 Intelligence', near: 'per nearby Enemy, up to 10', perward: 'per 100 maximum Ward', perlife: 'per 200 maximum Life', permana: 'per 200 maximum Mana',
  rampage: 'per 10 Rampage kills, up to 100', ramp100: 'per 100 Rampage, up to 1000', perarmour: 'per 1000 Armour', perevasion: 'per 1000 Evasion', peraura: 'per active Aura', dual: 'while Dual Wielding', shield: 'while holding a Shield', twohand: 'while wielding a Two-Handed Weapon', staff: 'while wielding a Staff', bow: 'while wielding a Bow',
  percandle: 'per Candle burning around you', starved: 'per second since your last Kill, up to 8', lowmana: 'while on Low Mana', perskill: 'per different Skill used Recently', surge: 'during Surge',
  vignited: 'against Ignited Enemies', vfrozen: 'against Frozen Enemies', vchilled: 'against Chilled Enemies', vshocked: 'against Shocked Enemies', vpoisoned: 'against Poisoned Enemies', vbleeding: 'against Bleeding Enemies',
  brew: 'while a Draught works', perglow: 'per Afterglow on you', vtied: 'against Tied Enemies', fresh: 'during the first 4 seconds of a fight', landed: 'for 3 seconds after a Movement Skill', fullmana: 'above 85% Mana', vstunned: 'against Broken Enemies', vembedded: 'against Enemies with something Embedded in them', vpoise: 'against Enemies, in proportion to the Poise they have lost', valone: 'against Enemies standing alone', vcrowd: 'per other Enemy crowding the target, up to 6', vwinding: 'against Enemies about to strike', vmarked: 'against Enemies you have marked',
  vhexed: 'against Hexed Enemies', vboss: 'against Rare and Unique Enemies', vfull: 'against Enemies on Full Life', vlow: 'against Enemies on Low Life', vnear: 'against Close Enemies', vfar: 'against Distant Enemies', vperpoison: 'per Poison on Enemy, up to 20', vailing: 'per Ailment on Enemy',
};
export const isVictim = (c?: string) => !!c && c[0] === 'v';

/** label, and how to print: p = flat value is a percentage, b = boolean feature (custom text only) */
interface SDef { n: string; p?: boolean; txt?: string; g?: string }
export const STAT: Record<string, SDef> = {
  damage: { n: 'Damage' }, speed: { n: 'Speed' }, crit: { n: 'Critical Strike Chance', p: true }, critmulti: { n: 'Critical Strike Multiplier', p: true },
  aoe: { n: 'Area of Effect' }, projspeed: { n: 'Projectile Speed' }, duration: { n: 'Skill Effect Duration' }, cdr: { n: 'Cooldown Recovery Rate' }, cost: { n: 'Mana Cost' },
  proj: { n: 'Projectiles', txt: '+# Projectiles' }, pierce: { n: 'Pierce', txt: 'Projectiles Pierce # additional Enemies' }, chain: { n: 'Chain', txt: 'Chains # additional times' }, fork: { n: 'Fork', txt: 'Projectiles Fork # times' },
  split: { n: 'Split', txt: 'Projectiles Shatter into # shards on impact' }, ret: { n: 'Return', txt: 'Projectiles Return to you' }, homing: { n: 'Homing', txt: 'Projectiles seek Enemies' }, ring: { n: 'Ring', txt: 'Projectiles fire in a full circle' },
  farshot: { n: 'Far Shot', txt: 'Projectiles deal up to #% more Damage with distance travelled' }, pointblank: { n: 'Point Blank', txt: 'Projectiles deal up to #% more Damage at close range' },
  cascade: { n: 'Cascade', txt: 'Area Skills repeat # times outward in a line' }, aftershock: { n: 'Aftershock', txt: '#% chance to cause an Aftershock' }, echo: { n: 'Repeat', txt: 'Skill repeats # additional times' },
  seals: { n: 'Seals', txt: 'Gains a Seal every second, up to #. Casting releases all Seals as extra casts' },
  explode: { n: 'Explode', txt: '#% chance for slain Enemies to Explode for 10% of their Life' }, explodepow: { n: 'Explosion Power', txt: 'Enemy Explosions deal +#% of their Life' },
  spread: { n: 'Spread', txt: 'On death, your Damage over Time spreads to # nearby Enemies' }, shatter: { n: 'Shatter', txt: '#% chance for Chilled or Frozen Enemies to Shatter into icy shards on death' }, prolif: { n: 'Proliferation', txt: 'Ignites spread to Enemies within # metres' },
  souls: { n: 'Souls', txt: 'Kills release # Soul Seekers' }, zap: { n: 'Arc', txt: '#% chance on Hit to arc Lightning to 3 nearby Enemies' }, burst: { n: 'Burst', txt: '#% chance on Hit to detonate a small explosion' },
  totem: { n: 'Totem', txt: 'Skill is cast by a Totem. Up to # Totems' }, totemmax: { n: 'Totems', txt: '+# maximum Totems' }, mirage: { n: 'Mirage', txt: '#% chance to summon a Mirage that repeats this skill for 4 seconds' }, mine: { n: 'Mine', txt: 'Skill is laid as a Mine that detonates near Enemies' },
  critcast: { n: 'Cast on Crit', txt: 'Triggered when your other skills Crit (#% chance)' }, hurtcast: { n: 'Cast when Hit', txt: 'Triggered when you are Hit (#% chance)' }, killcast: { n: 'Cast on Kill', txt: 'Triggered when your other skills Kill (#% chance)' },
  leech: { n: 'Life Leech', txt: '#% of Damage Leeched as Life' }, manaleech: { n: 'Mana Leech', txt: '#% of Damage Leeched as Mana' }, blood: { n: 'Blood', txt: 'Skills cost Life instead of Mana' },
  pull: { n: 'Pull', txt: 'Hits pull Enemies inward (strength #)' }, knock: { n: 'Knockback', txt: 'Hits knock Enemies back (strength #)' }, cull: { n: 'Culling', txt: 'Kills Enemies left below #% Life' },
  furykill: { n: 'Fury on Kill', txt: '#% chance to gain a Fury Charge on Kill' }, insightcrit: { n: 'Insight on Crit', txt: '#% chance to gain an Insight Charge on Crit' }, grithit: { n: 'Grit when Hit', txt: '#% chance to gain a Grit Charge when Hit' }, griton: { n: 'Grit on Hit', txt: '#% chance to gain a Grit Charge on Hit' },
  splash: { n: 'Splash', txt: 'Strikes deal #% Damage to surrounding Enemies' }, hexhit: { n: 'Hex on Hit', txt: '#% chance to inflict your Hexes on Hit' }, lucky: { n: 'Lucky', txt: 'Damage rolls are wildly volatile (up to #% higher)' },
  ground: { n: 'Ground', txt: 'Leaves elemental ground for # seconds' }, noailment: { n: 'No Ailments', txt: 'Cannot inflict Ailments' }, nocrit: { n: 'No Crit', txt: 'Never deals Critical Strikes' },
  extra: { n: 'Extra', txt: '+# more of whatever the skill makes' }, stages: { n: 'Stages', txt: '+# maximum Stages' }, physonly: { n: 'Pure Physical', txt: 'Deals no Elemental or Void Damage' },
  added_phys: { n: 'added Physical Damage', g: 'phys' }, added_fire: { n: 'added Fire Damage', g: 'fire' }, added_cold: { n: 'added Cold Damage', g: 'cold' }, added_light: { n: 'added Lightning Damage', g: 'light' }, added_void: { n: 'added Void Damage', g: 'void' },
  pen: { n: 'Resistance Penetration', txt: 'Penetrates #% Resistances' }, expose: { n: 'Exposure', txt: 'Hits lower Resistances by #% for 4 seconds' },
  ignite: { n: 'Ignite Chance', p: true }, freeze: { n: 'Freeze Chance', p: true }, shock: { n: 'Shock Chance', p: true }, bleed: { n: 'Bleed Chance', p: true }, poison: { n: 'Poison Chance', p: true },
  chilleff: { n: 'Chill Effect' }, shockeff: { n: 'Shock Effect' }, ailspeed: { n: 'Ailment Damage Rate' }, ailany: { n: 'Any Ailment', txt: 'All Damage Types can Ignite, Shock and Chill' },
  life: { n: 'maximum Life' }, mana: { n: 'maximum Mana' }, ward: { n: 'maximum Ward' }, armour: { n: 'Armour' }, evasion: { n: 'Evasion' }, block: { n: 'Block Chance', p: true }, spellblock: { n: 'Spell Suppression', p: true },
  res_fire: { n: 'Fire Resistance', p: true }, res_cold: { n: 'Cold Resistance', p: true }, res_light: { n: 'Lightning Resistance', p: true }, res_void: { n: 'Void Resistance', p: true }, res_all: { n: 'all Elemental Resistances', p: true }, maxres: { n: 'maximum Elemental Resistances', p: true },
  regen: { n: 'Life Regenerated per second' }, regenpct: { n: 'Life Regen', txt: 'Regenerate #% of Life per second' }, manaregen: { n: 'Mana Regeneration' }, wardregen: { n: 'Ward Recharge Rate' }, wardkill: { n: 'Ward on Kill', txt: 'Gain # Ward on Kill' }, lifekill: { n: 'Life on Kill', txt: 'Gain # Life on Kill' }, lifehit: { n: 'Life on Hit', txt: 'Gain # Life per Enemy Hit' }, manakill: { n: 'Mana on Kill', txt: 'Gain # Mana on Kill' },
  taken: { n: 'Damage Taken' }, movespeed: { n: 'Movement Speed' }, recovery: { n: 'Life Recovery Rate' },
  str: { n: 'Strength' }, dex: { n: 'Dexterity' }, int: { n: 'Intelligence' }, attrs: { n: 'all Attributes' },
  maxfury: { n: 'maximum Fury Charges' }, maxinsight: { n: 'maximum Insight Charges' }, maxgrit: { n: 'maximum Grit Charges' }, chargedur: { n: 'Charge Duration' },
  minions: { n: 'maximum Minions' }, minionlife: { n: 'Minion Life' }, minionexplode: { n: 'Minion Explode', txt: 'Minions Explode on death for #% of their Life' }, minionspeed: { n: 'Minion Attack and Movement Speed' },
  spirit: { n: 'Spirit' }, auraeff: { n: 'Aura Effect' }, hexeff: { n: 'Hex Effect' }, hexmax: { n: 'Hex Limit', txt: 'You can apply # additional Hexes' }, reserve: { n: 'Spirit Cost of Auras' },
  level: { n: 'Level', txt: '+# to Level of Skills' }, rarity: { n: 'Rarity of Items found' }, quantity: { n: 'Quantity of Items found' }, xp: { n: 'Experience gained' },
  wdmg: { n: 'Weapon Damage' }, wspeed: { n: 'Attack Speed (local)' }, wcrit: { n: 'Critical Strike Chance (local)' },
  lodestar: { n: '', txt: 'Reads the shortest lit path to its twin, a Lodestar of the same kind. Two can be set' }, kinstone: { n: '', txt: 'Grows with every Kinstone set in your tree, up to five' }, rootless: { n: '', txt: 'Its socket is a root. Passives joined to it need no way back to where you began' },
  resolute: { n: '', txt: 'Your Hits cannot be Evaded, but never Crit' }, chaosinoc: { n: '', txt: 'Maximum Life becomes 1. Immune to Void Damage. Ward protects everything' }, lifetoward: { n: '', txt: 'Life Leech and Regeneration recover Ward instead' },
  mindover: { n: '', txt: '#% of Damage Taken is taken from Mana first' }, armourele: { n: '', txt: 'Armour applies to Elemental Hits at #% value' }, evatoarmour: { n: '', txt: 'Evasion is converted to Armour' }, critlife: { n: '', txt: '#% of Crit Multiplier also applies to Damage over Time' },
  minionyou: { n: '', txt: 'Modifiers to Minion Damage also apply to you at #% value' }, spellattack: { n: '', txt: 'Increases to Spell Damage also apply to Attacks at #% value' }, castatk: { n: '', txt: 'Increases to Cast Speed apply to Attack Speed at #% value' },
  dodge: { n: 'Dodge', txt: '#% chance to phase through a Hit entirely' }, thorns: { n: 'Thorns', txt: 'Reflects # Physical Damage to attackers' }, phoenix: { n: '', txt: 'Fatal Damage instead heals you to 50% Life, every # seconds' },
  hexblast: { n: '', txt: 'Slain Hexed Enemies burst with Void for #% of their Life' }, igniteblast: { n: '', txt: 'Slain Ignited Enemies erupt for #% of their Life as Fire' }, shockblast: { n: '', txt: 'Slain Shocked Enemies discharge Lightning at # Enemies' }, poisoncloud: { n: '', txt: 'Slain Poisoned Enemies leave a toxic cloud for # seconds' }, bleedburst: { n: '', txt: 'Slain Bleeding Enemies burst for #% of their Life as Physical' },
  windup: { n: '', txt: 'Deals #% more Damage for each second since its last use, up to 5' }, crossfire: { n: '', txt: 'Deals #% more Damage for each other skill you have used in the last 4 seconds, up to 4' }, gravefeed: { n: '', txt: 'Each use consumes up to 3 Remains within 7 metres, dealing #% more Damage for each' }, stockpile: { n: '', txt: 'Can hold # more use while its Cooldown runs' }, farewell: { n: '', txt: 'What it leaves behind bursts for #% of Hit Damage when it ends' }, packhunt: { n: '', txt: 'These Minions deal #% more Damage to Enemies you have hit in the last 3 seconds' }, headstart: { n: '', txt: 'Your next other skill within 3 seconds deals #% more Damage' },
  echosummon: { n: '', txt: 'Kills have #% chance to raise a Shade Minion for 12 seconds' }, stormcall: { n: '', txt: 'Crits have #% chance to call a Lightning Bolt from the sky' }, frostpulse: { n: '', txt: 'Release a Frost Nova every # seconds in combat' }, firetrail: { n: '', txt: 'Leave a trail of fire while moving for # seconds' }, bladering: { n: '', txt: '# spectral blades orbit you' }, noose: { n: '', txt: 'Every 3 seconds in a fight, drag up to # distant Enemies to you' }, eyestorm: { n: '', txt: 'Every second in a fight, Lightning strikes # Enemies more than 4 metres away from you' }, wicks: { n: '', txt: '# Candles burn around you. Each time you are Hit one goes out, and is soon lit again' }, erupt: { n: '', txt: 'Movement Skills take you underground, where nothing can hit you, and end in an eruption for #% Damage' }, clutch: { n: '', txt: 'Slain Enemies have #% chance to leave an Egg, which soon hatches into 3 spirits that hunt Enemies' }, voidmark: { n: '', txt: 'Every #th Hit collapses into a small Void Rift' },
  surgekill: { n: '', txt: 'Killing # Enemies within a few seconds grants Surge: 30% more Speed and Movement for 5 seconds' }, chargeall: { n: '', txt: 'Gaining any Charge grants every Charge type (#% chance)' },
  supports: { n: '', txt: '+# Thread socket on every Skill' }, twicecrit: { n: '', txt: '#% chance for Crits to strike twice as hard' }, totemyou: { n: '', txt: 'You deal #% less Damage, Totems deal as much more' }, dotcrit: { n: '', txt: 'Damage over Time you inflict can tick critically' }, projaoe: { n: '', txt: 'Increases to Area of Effect also widen Projectiles' }, tw_over: { n: '', txt: 'Winds up twice as fast while it waits, and for 15% more Damage' }, tw_count: { n: '', txt: 'Every fifth use deals #% more Damage' }, /** growths of Coral worn, counted by the hero */ reefs: { n: '', txt: '# growths of Coral' }, stunhit: { n: 'Poise Damage', txt: '#% increased Poise Damage' },
};
const convs = ['phys', 'light', 'cold', 'fire', 'void'];
for (const a of convs) for (const b of convs) if (a !== b) {
  STAT[`conv_${a}_${b}`] = { n: '', txt: `#% of ${EL_NAME[a]} Damage Converted to ${EL_NAME[b]}` };
  STAT[`gain_${a}_${b}`] = { n: '', txt: `Gain #% of ${EL_NAME[a]} Damage as extra ${EL_NAME[b]}` };
}
const TAGN: Record<string, string> = { phys: 'Physical', fire: 'Fire', cold: 'Cold', light: 'Lightning', void: 'Void', ele: 'Elemental', spell: 'Spell', attack: 'Attack', melee: 'Melee', projectile: 'Projectile', area: 'Area', minion: 'Minion', dot: 'Damage over Time', bow: 'Bow', ignite: 'Ignite', poison: 'Poison', bleed: 'Bleed', totem: 'Totem', duration: 'Duration', channel: 'Channelled', orb: 'Orb', slam: 'Slam', chaining: 'Chaining', trigger: 'Triggered', trap: 'Mine', utility: 'Utility', movement: 'Movement', aura: 'Aura', hex: 'Hex' };
export const tagName = (t: string) => TAGN[t] || (t[0].toUpperCase() + t.slice(1));
const num = (v: number) => { const a = Math.abs(v); return (a >= 20 || Number.isInteger(+a.toFixed(4)) ? Math.round(a) : +a.toFixed(a < 2 ? 2 : 1)).toString(); };

/** what "extra" counts for each skill: one, several. Filled in by skills.ts */
export const COUNTS: Record<string, [string, string]> = {};
/** `skill`: whose tree this modifier belongs to, so it can name what is counted */
export function modText(m: Mod, skill?: string | number): string {
  const d = STAT[m.s]; const tags = m.t ? m.t.filter(t => !t.startsWith('sk:')).map(tagName) : [];
  const sk = m.t?.find(t => t.startsWith('sk:'));
  const cond = m.c ? ' ' + COND[m.c] : ''; const neg = m.v < 0;
  const range = m.v2 !== undefined ? (Math.abs(m.v2) < Math.abs(m.v) ? `${num(m.v2)}–${num(m.v)}` : `${num(m.v)}–${num(m.v2)}`) : num(m.v);
  let s: string; const cn = m.s === 'extra' ? COUNTS[sk?.slice(3) || m.t?.find(t => COUNTS[t]) || String(skill)] : null;
  if (cn) s = `${neg ? '-' : '+'}${range} ${Math.abs(m.v2 ?? m.v) === 1 ? cn[0] : cn[1]}${tags.length ? ` for ${tags.join(' ')} Skills` : ''}`;
  else if (m.k === 'flat' && d.txt) {
    const tx = tags.length ? ` for ${tags.join(' ')} Skills` : '';
    s = neg && d.txt.startsWith('+#') ? d.txt.replace('+#', '-' + range) : d.txt.replace('#', range); if (range === '1') s = ONE.reduce((a, [x, y]) => a.replace(x, y), s); /* 'moth{s}', 'cop{y|ies}' */ s = s.replace(/\{(\w*)(?:\|(\w*))?\}/g, (_, x, y) => y === undefined ? (range === '1' ? '' : x) : range === '1' ? x : y); s += tx;
  } else {
    let name = d.n;
    if (m.s === 'damage') name = tags.includes('Damage over Time') ? [...tags.filter(t => t !== 'Damage over Time'), 'Damage over Time'].join(' ') : (tags.join(' ') + ' Damage').trim();
    else if (m.s === 'speed') name = tags.includes('Spell') ? 'Cast Speed' : tags.includes('Attack') ? 'Attack Speed' : 'Attack and Cast Speed';
    else if (tags.length) name = name + ' for ' + tags.join(' ') + ' Skills';
    if (m.k === 'flat') s = `${neg ? '-' : '+'}${range}${d.p || m.s === 'critmulti' ? '%' : ''} ${d.p ? 'to ' : m.s.startsWith('added_') ? '' : 'to '}${name}`;
    else if (m.k === 'inc') s = `${range}% ${neg ? 'reduced' : 'increased'} ${name}`;
    else s = `${range}% ${neg ? 'less' : 'more'} ${name}`;
  }
  if (sk) s += ` [${SKN[sk.slice(3)] || sk.slice(3)}]`;
  return s + cond;
}
export const SKN: Record<string, string> = {};
const ONE: [RegExp, string][] = [[/1 additional times/, '1 additional time'], [/1 additional Enemies/, '1 additional Enemy'], [/1 additional Hexes/, '1 additional Hex'], [/\b1 times\b/, '1 time'], [/\+1 Projectiles/, '+1 Projectile'], [/1 nearby Enemies/, '1 nearby Enemy'], [/1 seconds/, '1 second'], [/1 Totems/, '1 Totem'], [/1 maximum Totems/, '1 maximum Totem'], [/1 Soul Seekers/, '1 Soul Seeker'], [/1 metres/, '1 metre'], [/1 spectral blades orbit/, '1 spectral blade orbits'], [/1 Seals/, '1 Seal'], [/1 shards/, '1 shard'], [/at 1 Enemies/, 'at 1 Enemy'], [/after 1 other targets/, 'after 1 other target'], [/1 maximum Stages/, '1 maximum Stage']];

export class ModDB {
  by = new Map<string, Mod[]>();
  add(ms: readonly Mod[]) { for (const m of ms) { let a = this.by.get(m.s); if (!a) this.by.set(m.s, (a = [])); a.push(m); } return this; }
  clone() { const d = new ModDB(); for (const [k, v] of this.by) d.by.set(k, v.slice()); return d; }
  /** returns [flat, inc fraction multiplier, more multiplier] ignoring victim conditions */
  get(s: string, tags: ReadonlySet<string> | null, cs: Record<string, number>): [number, number, number] {
    let f = 0, i = 0, mo = 1; const a = this.by.get(s);
    if (a) for (const m of a) {
      if (m.t && !matches(m.t, tags)) continue;
      let v = m.v;
      if (m.c) { if (m.c[0] === 'v') continue; v *= cs[m.c] || 0; if (!v) continue; }
      if (m.k === 'flat') f += v; else if (m.k === 'inc') i += v; else mo *= Math.max(0, 1 + v / 100);
    }
    return [f, Math.max(0, 1 + i / 100), mo];
  }
  flat(s: string, tags: ReadonlySet<string> | null, cs: Record<string, number>) { return this.get(s, tags, cs)[0]; }
  /** (base+flat)*inc*more */
  calc(s: string, base: number, tags: ReadonlySet<string> | null, cs: Record<string, number>) { const [f, i, m] = this.get(s, tags, cs); return (base + f) * i * m; }
  mult(s: string, tags: ReadonlySet<string> | null, cs: Record<string, number>) { const [, i, m] = this.get(s, tags, cs); return i * m; }
}
export function matches(t: string[], tags: ReadonlySet<string> | null): boolean {
  if (!tags) return false;
  for (const x of t) if (!tags.has(x)) return false;
  return true;
}

/** "every # ..." stats: lower is better, and several sources use the best one instead of adding up */
export const INTERVAL = new Set(['voidmark', 'frostpulse', 'phoenix', 'surgekill', 'tw_shock']);
/** counted things: a scaled roll is rounded */
export const WHOLE = new Set<string>();
export function best(db: ModDB, s: string, tags: ReadonlySet<string> | null): number { let r = 0; const a = db.by.get(s); if (a) for (const m of a) if (!m.t || matches(m.t, tags)) r = r ? Math.min(r, m.v) * .92 : m.v; return r; }

/** how much longer a cast takes with echoes: the first costs 45% more time, each one after it 32% */
export const echoTime = (n: number) => n > 0 ? 1.45 + (n - 1) * .32 : 1;
