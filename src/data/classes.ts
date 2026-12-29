import './skills.ts';
import { M } from '../core/stats.ts';
export interface AscNode { id: string; name: string; mods: string; desc: string; req?: string; x: number; y: number }
export interface Asc { id: string; name: string; desc: string; nodes: AscNode[]; col: string }
export interface ClassDef { id: string; name: string; desc: string; str: number; dex: number; int: number; ang: number; start: string[]; weapon: string; offhand?: string; base: string; col: string; cape: string; asc: string[] }
export const CLASSES: Record<string, ClassDef> = {};
export const ASC: Record<string, Asc> = {};
const C = (d: ClassDef) => { M(d.base); CLASSES[d.id] = d; };
C({ id: 'arcanist', name: 'Arcanist', desc: 'A scholar of ruin. Fragile, and very loud.', str: 14, dex: 14, int: 32, ang: -90, start: ['emberlance', 'stormweb', 'hailspine', 'winterring'], weapon: 'staff_int_0', base: 'inc damage 12 spell; inc aoe 8', col: '#5a4a9a', cape: '#2a2060', asc: ['stormcaller', 'pyromancer', 'shardwright', 'breathkeeper'] });
C({ id: 'reaver', name: 'Gravebinder', desc: 'Neither the dead nor the dying are finished working.', str: 14, dex: 23, int: 23, ang: -30, start: ['boneguard', 'creepingrot', 'soulseekers'], weapon: 'wand_int_0', offhand: 'focus_int_0', base: 'inc damage 15 dot; more damage 30 minion', col: '#3f5a4a', cape: '#16302a', asc: ['necromancer', 'plaguebearer', 'weftwitch', 'barrowkeeper'] });
C({ id: 'ranger', name: 'Windstalker', desc: 'Distance is an argument, and the arrows make it.', str: 14, dex: 32, int: 14, ang: 30, start: ['galeshot', 'blightshot', 'skyquiver'], weapon: 'bow_dex_0', offhand: 'quiver_dex_0', base: 'inc damage 12 projectile; inc movespeed 6', col: '#3f6a3a', cape: '#1c3a20', asc: ['deadeye', 'venomancer', 'needlewright', 'stillhunter'] });
C({ id: 'duelist', name: 'Bladedancer', desc: 'Everything is choreography. Some of it is blood.', str: 23, dex: 23, int: 14, ang: 90, start: ['rendarc', 'maelstrom', 'razorhalo'], weapon: 'sword_dex_0', offhand: 'shield_str_0', base: 'inc speed 6 attack; flat leech 0.3', col: '#8a3038', cape: '#4a1018', asc: ['bloodletter', 'whirlwind', 'riposteur', 'quickchange'] });
C({ id: 'juggernaut', name: 'Juggernaut', desc: 'The front line, singular.', str: 32, dex: 14, int: 14, ang: 150, start: ['earthsplitter', 'rendarc', 'maelstrom'], weapon: 'mace_str_0', base: 'inc life 8; inc armour 20', col: '#7a5a30', cape: '#5a2a10', asc: ['warbringer', 'ironbound', 'landslide', 'drumbearer'] });
C({ id: 'templar', name: 'Oathsworn', desc: 'Faith, hammered into something with an edge.', str: 23, dex: 14, int: 23, ang: 210, start: ['thunderstrike', 'razorhalo', 'winterring', 'emberlance'], weapon: 'mace_str_0', base: 'inc damage 10 ele; inc auraeff 8', col: '#b09040', cape: '#6a4a10', asc: ['effigist', 'hierophant', 'castellan', 'lamplighter'] });
/** 8 nodes: four inner, each leading to an outer one */
const A = (id: string, name: string, col: string, desc: string, rows: string) => {
  const nodes: AscNode[] = rows.trim().split('\n').map((l, i) => {
    const [n, mods, d] = l.split('|'); M(mods); const inner = i < 4; const a = -Math.PI / 2 + (i % 4) * Math.PI / 2 + (inner ? 0 : .25); const r = inner ? 105 : 215;
    return { id: id + i, name: n.trim(), mods, desc: d || '', req: inner ? undefined : id + (i - 4), x: Math.cos(a) * r, y: Math.sin(a) * r };
  });
  ASC[id] = { id, name, desc, nodes, col };
};
A('stormcaller', 'Stormcaller', '#ffe95c', 'Lightning that keeps finding new places to be.', `
Unbroken Circuit|flat chain 1 chaining; inc damage 25 light
Skybreaker|flat stormcall 25; inc crit 30
Saturation|inc shockeff 40; flat shock 20
Quickened Mind|inc speed 10 spell; inc manaregen 40
Endless Arc|flat chain 2 chaining; flat tw_rehit 1 chaining
Eye of Heaven|flat stormcall 20; flat critmulti 30; flat insightcrit 20
Conductor of Souls|flat shockblast 5; more damage 12 ?vshocked
Overflowing|flat echo 1 spell; more damage -20 spell; inc cost 20`);
A('pyromancer', 'Cataclyst', '#ff7a2a', 'Bigger. Hotter. Again.', `
Tinder|flat ignite 25; more damage 20 ignite
Vast Works|inc aoe 25; inc damage 20 area
Volatile Dead|flat explode 25; inc damage 15 fire
Molten Core|flat gain_phys_fire 20; flat gain_cold_fire 20; flat gain_light_fire 20
Wildfire Heart|flat prolif 3; flat igniteblast 8
Cataclysm|flat cascade 1 area; more damage -8 area
Chain Reaction|flat explodepow 6; flat burst 12
Crucible|flat pen 10; flat expose 8`);
A('necromancer', 'Bone Sovereign', '#7ad8ff', 'A one-person army.', `
Mass Rising|flat minions 2; inc minionlife 20
Command|inc minionspeed 18; inc damage 20 minion
Unholy Bond|flat minionyou 60; more damage 1.5 ?perminion
Shadeweaver|flat echosummon 20; inc damage 15 minion
Endless Legion|flat minions 3; more minionlife -15
Bone Frenzy|more damage 18 minion; flat furykill 10
Shared Ruin|inc speed 1 ?perminion; more taken -1 ?perminion
Death March|flat minionexplode 45; flat echosummon 15`);
A('plaguebearer', 'Plaguebearer', '#7dff4a', 'Patient. Contagious.', `
Festering|flat poison 35; more damage 15 poison
Miasma|flat poisoncloud 3; inc aoe 15
Epidemic|flat spread 2; inc damage 25 dot
Slow Death|inc duration 25; more damage 10 dot
Critical Condition|flat dotcrit 1; flat critlife 50
Black Fog|flat poisoncloud 2; flat expose 8
Pandemic|flat spread 2; more damage 1 ?vperpoison
Carrion Feast|flat lifekill 25; flat wardkill 25`);
A('deadeye', 'Deadeye', '#aaff8a', 'More arrows. Fewer witnesses.', `
Extra Quiver|flat proj 1 projectile; inc damage 15 projectile
Through and Through|flat pierce 2 projectile; inc projspeed 25
Far Sight|flat farshot 35; inc crit 25
Tailwind|inc movespeed 12; inc speed 8
Endless Volley|flat proj 2 projectile; more damage -10 projectile
Ricochet Master|flat chain 1 projectile; flat fork 1 projectile
Heartseeker|flat critmulti 35; flat twicecrit 10
Gale Force|flat surgekill 10; inc damage 25 ?surge`);
A('venomancer', 'Thornwarden', '#5ad06a', 'The forest, with intent.', `
Barbed|flat poison 30; flat bleed 30
Decoys|flat mirage 12; inc damage 10 projectile
Toxic Tips|flat gain_phys_void 25; inc damage 20 void
Overgrowth|inc aoe 20; flat stunhit 30
Hemotoxin|more damage 22 bleed; more damage 22 poison
Hall of Mirrors|flat mirage 15; inc speed 8
Withering Touch|flat expose 10; inc ailspeed 12
Wild Harvest|flat split 3 projectile; more damage -5 projectile`);
A('bloodletter', 'Bloodletter', '#ff3048', 'Nothing wasted, especially yours.', `
Open Wounds|flat bleed 35; more damage 18 bleed
Thirst|flat leech 0.8; inc recovery 25
Living on Edge|more damage 18 ?lowlife; flat leech 0.4 ?lowlife
Bloodrite|flat blood 1; more damage 14
Red Mist|flat bleedburst 9; inc aoe 12
Glut|flat lifekill 30; inc speed 8 ?kill
Last Breath|flat phoenix 35; more taken -15 ?lowlife
Exsanguinate|more damage 20 ?vbleeding`);
A('whirlwind', 'Whirling Blade', '#e0c8ff', 'Standing still is for targets.', `
Flourish|inc speed 12 attack; inc movespeed 8
Dancing Steel|flat bladering 4; inc damage 15 phys
Precise Cuts|inc crit 40; flat critmulti 15
Evasive Steps|flat dodge 10; inc evasion 40
Momentum|inc damage 3 ?perfury; flat furykill 15; flat maxfury 1
Blade Tempest|flat bladering 4; inc aoe 20
Killing Rhythm|flat twicecrit 12; flat furykill 10
Untouchable|flat dodge 8; more damage 12 ?moving`);
A('warbringer', 'Warbringer', '#ffb04a', 'The ground flinches first.', `
Heavy Hands|flat aftershock 35; inc damage 20 melee
Crush|flat stunhit 60; more damage 14 ?vfull
War Cry|flat griton 8; inc damage 3 ?pergrit
Quake|inc aoe 25; inc damage 15 area
Tectonic Fury|flat extra 2 slam; flat aftershock 25
Headtaker|flat cull 12; more damage 12 ?vlow
Battle Trance|flat maxgrit 2; more damage 2 ?pergrit
Cracked World|flat explode 25; flat explodepow 3`);
A('ironbound', 'Ironbound', '#c8c8d8', 'Unmoved.', `
Plated Soul|inc armour 45; flat armourele 25
Stubborn|flat maxres 2; flat res_all 15
Endurance|flat maxgrit 1; flat grithit 40; more taken -1 ?pergrit
Spiked|flat thorns 200; inc damage 10 phys
Iron Fury|inc damage 4 ?perarmour
Unkillable|flat phoenix 40; flat regenpct 1.5
Vengeance|flat thorns 300; inc damage 25 ?hurt
Bedrock|flat block 10; inc life 10`);
A('effigist', 'Effigist', '#d8a04a', 'Let the idols do the kneeling.', `
Carved Host|flat totemmax 1; inc damage 25 totem
Sacred Ground|flat ground 2; inc aoe 15
Conviction|inc damage 30 ele; flat pen 5
Vigil|inc auraeff 12; flat spirit 20
Idolatry|flat totemmax 1; more damage 2 ?pertotem
Burning Idols|flat burst 15; inc damage 20 area
Trinity|flat ailany 1; more damage 5 ?vailing
Choir of Light|inc auraeff 12; more damage 2 ?peraura`);
A('hierophant', 'Lightwarden', '#8ab4ff', 'Shielded by certainty.', `
Woven Faith|inc ward 25; inc wardregen 25
Judgement|flat hexhit 20; inc hexeff 15
Zeal|inc speed 10; inc damage 15 spell
Mantra|inc mana 25; flat mindover 20
Bastion of Will|inc damage 5 ?perward; flat ward 40
Condemn|flat hexmax 1; flat hexblast 8
Fervour|flat insightcrit 15; flat maxinsight 1; inc damage 3 ?perinsight
Transcendence|more damage 12 ?ward; flat dodge 5`);
// ------------------------------------------------------------ the third and fourth of every class (0.32). Each stands on one idea the whole game shares; its own rules are in sim/ascend.ts
A('shardwright', 'Shardwright', '#6fe0cf', 'What breaks is only getting started.', `
First Crack|flat frag 1; inc damage 15 spell
Room on the Shelf|flat fragmax 6; flat fragpow 20
Sweeping Up|flat fraggather 3
Mixed Drawer|flat fragmix 20; flat pen 4
Breakage|flat fragburst 12
Top Shelf|flat as_shelf 45
Pocketful of Edges|flat as_pocket 5
Prism|flat as_prism 40`);
A('breathkeeper', 'Breathkeeper', '#b9a4ff', 'Wait. Wait. Now.', `
Held Breath|flat hold 15; flat as_alike 1
Deep Lungs|inc mana 25; inc manaregen 30
Quiet Room|inc ward 20; inc wardregen 20
Slow Count|flat windup 5; inc crit 25
Long Exhale|flat as_exhale 110
Bated|flat as_bated 6
In Through the Nose|flat as_inhale 14
Without Being Asked|flat holdself 1`);
A('weftwitch', 'Weftwitch', '#c98cff', 'Everyone here is related now.', `
First Stitch|flat w_tie 12
Family Trouble|more damage 14 ?vtied
Long Illness|inc damage 25 dot; inc duration 15
Many Hands|inc damage 20 minion; flat w_order 10
What One Has|flat as_fever 90
Pull the Threads|flat as_loom 60
Shroud|flat as_shroud 6
Run in the Family|flat spread 2; flat w_over 40`);
A('barrowkeeper', 'Barrowkeeper', '#9ed6a4', 'One good servant. Nobody has complained since.', `
The Favourite|flat minions -1; more damage 30 minion
Fed First|inc minionlife 60; inc armour 20
Off the Leash|inc minionspeed 20; flat w_order 10
Shared Grave|flat minionyou 50
Sole Heir|flat as_only 90
Called Back|flat as_calledback 60
Heavy Hand|flat as_maul 70
Mourning|flat as_mourning 12`);
A('needlewright', 'Needlewright', '#e6bd62', 'Small things, left in.', `
Barbs|flat embed 8
Steady Fingers|inc crit 30; flat critmulti 15
Thin Points|flat pen 6; inc projspeed 20
Eye of the Needle|flat homing 1; inc damage 12 projectile
Passing Stitch|flat embedjump 1; flat embedfrag 1
Running Seam|flat as_seam 30
Pins and Needles|flat as_numbed 22
Pincushion|flat as_crowded 6`);
A('stillhunter', 'Stillhunter', '#86b89c', 'One breath. One arrow. One fewer.', `
Settled|more damage 18 ?still
Single Purpose|flat w_lone 14
Long Look|flat farshot 30; inc damage 15 ?vfar
Soft Boots|flat dodge 5; inc evasion 30
Take Aim|flat as_aim 8
Same Place Twice|flat as_follow 3
Clean Through|flat w_over 60; flat cull 6
Part of the Hedge|flat as_blind 28`);
A('riposteur', 'Riposteur', '#ffd09a', 'After you. No, I insist.', `
On Guard|flat block 7; flat dodge 4
Measure|inc evasion 40; inc speed 6
Opening|more damage 14 ?hurt
Small Cuts|flat thorns 150; inc damage 20 phys
Riposte|flat as_riposte 130
Tempo|flat as_tempo 5
Remise|flat as_remise 45
Parry|flat as_parry 65`);
A('quickchange', 'Quickchange', '#ff96d4', 'Nobody has seen the same step twice.', `
Change of Step|flat as_restless 1; flat w_swift 18
Repertoire|more damage 4 ?perskill
Carried Over|flat w_many 2.5
Light Feet|inc movespeed 10; flat dodge 4
Medley|flat as_medley 110
Encore|flat as_encore 60
Never Seen Coming|flat as_unseen 28
Catch Your Breath|flat as_breather 1.2`);
A('landslide', 'Landslide', '#cc9668', 'It started with one step.', `
First Stone|inc movespeed 10; inc damage 15
Downhill|more damage 14 ?moving
Running Start|more damage 14 ?landed; inc cdr 12
Thick Hide|inc armour 35; inc life 6
Trampled|flat as_trample 90
Gathering Weight|flat as_roll 7
Ground Gives Way|flat as_impact 130
Not Stopping|flat as_inertia 20`);
A('drumbearer', 'Drumbearer', '#ff6c5c', 'The march is the weapon.', `
Marching Order|flat furykill 15; flat grithit 20
Full Voice|flat maxfury 1; flat maxgrit 1; flat maxinsight 1
Downbeat|flat chargeall 15; inc damage 10
Hearts in Step|inc chargedur 40; inc speed 5
Never Out of Time|flat as_beat 50
Louder|flat as_march 3.5
Drum Roll|flat as_volley 80
Close Ranks|flat as_ranks 2.5`);
A('castellan', 'Castellan', '#d6c88c', 'The house is in order.', `
Good Staff|flat as_orders 30
Keys to Every Door|inc cdr 12; inc speed 5
Household Guard|inc armour 25; flat block 5
Evening Prayers|flat spirit 15; inc auraeff 8
Full Service|flat as_service 35
Fair Wages|flat as_wages 9
Locked Up at Night|flat as_locked 5
Making the Rounds|flat as_rounds 45`);
A('lamplighter', 'Lamplighter', '#ffe09c', 'Someone has to go round in the dark.', `
Every Lamp Lit|flat as_wick 1; flat w_glow 1
By Lamplight|flat w_shine 10
Warm Hands|inc damage 6 ?perglow
Oil|inc auraeff 10; flat spirit 15
Left Burning|flat as_lantern 60
Flare|flat as_flare 80
All Night Long|flat as_vigil .6
Ring of Light|flat as_dusk 16`);
