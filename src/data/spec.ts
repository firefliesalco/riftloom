import { REMADE } from './spec29.ts';
import { UTIL } from './spec28.ts';
import { EXT } from '../leagues/index.ts'; import { M } from '../core/stats.ts';
import { S, SKILLS, T } from './skills.ts'; import { MORE } from './spec2.ts'; import { ODD } from './spec3.ts'; import { OUTER } from './spec4.ts'; import { NEWER } from './spec5.ts'; import { NEWER3 } from './spec7.ts'; import { NEWER4 } from './spec8.ts'; import { NEWER5 } from './spec9.ts'; import { NEWER6 } from './spec10.ts'; import { NEWER7 } from './spec11.ts'; import { NEWER8 } from './spec12.ts'; import { NEWER9 } from './spec13.ts'; import { NEWER10 } from './spec14.ts'; import { NEWER11 } from './spec15.ts'; import { NEWER12 } from './spec16.ts'; import { NEWER13 } from './spec17.ts'; import { NEWER14 } from './spec18.ts'; import { NEWER23 } from './spec27.ts'; import { NEWER22 } from './spec26.ts'; import { NEWER21 } from './spec25.ts'; import { NEWER20 } from './spec24.ts'; import { NEWER19 } from './spec23.ts'; import { NEWER18 } from './spec22.ts'; import { NEWER17 } from './spec21.ts'; import { NEWER16 } from './spec20.ts'; import { NEWER15 } from './spec19.ts'; import { NEWER2, OUTER2 } from './spec6.ts';
export interface SpecNode { id: string; name: string; max: number; /** grows from the skill itself */ root: boolean; /** what it was drawn from */ req: string[]; /** every node it is joined to: any one of them opens it */ adj: string[]; mods: string; x: number; y: number; big: boolean }
/* new leagues bring skills and their trees */ export const SPEC: Record<string, SpecNode[]> = {};
/** key|Name|max|parents (comma; any one of them, '-' = root)|mods per point */
const src: Record<string, string> = {
/* every point works on the lance: how it is thrown, how it flies, how it goes off, what it leaves, what kind of fire it is. scripts/ember.test.ts holds it to that */
emberlance: `
split|Split Lance|3|-|flat proj 1; more damage -12
held|Held Fire|1|split|flat hold 25
quick|Idle Hands|2|held|flat holdself 1
great|One Great Lance|1|split|flat em_merge 70
muzzle|Muzzle Flash|2|split|flat em_breath 45
sky|Skyfire|1|-|flat em_sky 40
rain|Scattered Sky|2|sky|flat em_rain 2; more damage -8
skip|Skipping Fire|3|-|flat chain 1; more damage -7
seek|Guided Flame|1|skip|flat homing 1; inc projspeed -20
home|Homeward Fire|1|skip|flat ret 1; more damage -30
catch|Catch|2|home|flat em_catch 1
needle|Tempered Tip|2|-|flat pierce 1; more damage -5
comet|Comet|1|needle|flat em_comet 80; inc projspeed -45
trail|Burning Wake|2|needle|flat tw_wall 1.5
powder|Powder Trail|1|trail|flat groundburst 45
fork|Forked Flame|1|needle|flat fork 1; more damage -10
fuse|Slow Fuse|1|-|flat embed 25
pack|Packed Charge|3|fuse|flat embedpack 3
jump|Jumping Fuse|1|fuse|flat embedjump 1
cinder|Burnt Down to Cinders|2|fuse|flat embedfrag 2
draw|Backdraught|2|-|flat em_draw 1.5
shape|Shaped Charge|1|draw|flat em_shape 40
roll|Rolling Detonation|2|draw|flat cascade 1; more damage -16
embers|Scattering Embers|3|draw|flat tw_embers 2
after|Second Bloom|2|roll|flat aftershock 40
coal|Live Coals|1|-|flat frag 1
bed|Bed of Coals|2|coal|flat frag 1
stoke|Stoke|3|coal|flat fraggather 1
mixed|Mixed Kindling|2|stoke|flat fragmix 40
hearth|Hearthside|1|stoke|flat fraghearth 25
flash|Flashover|2|bed|flat fragburst 25
wisp|Will-o'-the-Wisps|1|bed|flat fragwalk 45
arc|Bridge of Fire|1|stoke|flat fragarc 20
slow|Slow Burn|1|-|flat ignite 60; more damage 150 ignite; more damage -40
prolif|Leaping Flames|2|slow|flat prolif 2
feed|Fuel for the Fire|2|slow|flat em_feed 40
pyre|Funeral Pyre|1|prolif|flat em_pyre 50
black|Black Flame|1|slow|flat conv_fire_void 100; flat poison 100
hole|Hollow Fire|1|black|flat em_hole 60
blue|Blue Flame|1|-|flat conv_fire_cold 100; flat freeze 45
rime|Frozen Heart|1|blue|flat em_rime 300; flat frag 1
white|White Flame|1|blue|flat conv_fire_light 100; flat shock 40; flat zap 25`,
hailspine: `
sharp|Honed Ice|2|-|flat x_third_stick 21
more|Extra Spines|3|sharp|flat proj 1; more damage -4
storm|Hailstorm|1|more|flat ring 1; flat proj 4; more damage -12
drill|Drilling Ice|3|-|flat pierce 1
grow|Gathering Frost|3|drill|flat tw_grow 9
back|Returning Cold|1|grow|flat ret 1
frz|Bitter Cold|4|-|flat freeze 6; inc chilleff 8
shat|Shatter|2|frz|flat shatter 35
chainshat|Avalanche|1|shat|flat explodepow 4; more damage 12 ?vfrozen
crit|Glasscutter|2|-|flat x_crit_bolts 6
cm|Splintered Heart|2|crit|flat x_froz_bolts 6
fractal|Fractal Ice|2|crit,drill|flat split 3; more damage -5
haste|Flurry|2|sharp|flat w_rush 4
far|Icicle Lance|2|drill|flat farshot 18; inc projspeed 12
jag|Jagged Edges|3|sharp|flat gain_cold_phys 8; flat bleed 12
arc|Static Frost|1|jag,crit|flat conv_cold_light 50; flat shock 25; flat zap 12`,
soulseekers: `
hung|Hunger|2|-|flat x_weak_again 23
more|Choir of the Lost|3|hung|flat proj 1; more damage -4
swarm|Endless Procession|1|more|flat proj 3; inc speed -10
feed|Feeding Frenzy|3|hung|flat tw_feed 15
long|Restless|1|-|flat w_late 9
chain|Unquiet|2|long|flat chain 1
ch2|Never Resting|1|chain|flat chain 3; more damage -15
pois|Grave Rot|4|-|flat poison 12; inc damage 8 poison
cloud|Miasma|2|pois|flat poisoncloud 1.5
spread|Pestilence|2|cloud|flat spread 1; inc damage 15 dot
leech|Sipping Souls|2|-|flat x_hexd_mend 2
harvest|Soul Harvest|2|leech,feed|flat souls 1
burst|Wailing Burst|3|leech|flat burst 9
hex|Haunting|2|pois|flat hexhit 12
cold|Chill of the Grave|1|long|flat conv_void_cold 50; flat freeze 12
quick|Quick Rites|2|long|flat x_kill_hasten 6`,
stormweb: `
volt|High Voltage|2|-|flat x_sixth_jolt 10
chain|Extended Web|4|-|flat chain 1
rehit|Closed Circuit|1|chain|flat tw_rehit 1; more damage -10
grow|Building Charge|3|chain|flat tw_grow 6
orb|Ball Lightning|3|grow|flat tw_orbspawn 10
fork|Twin Bolts|2|volt|flat proj 1; more damage -12
storm|Storm Front|1|fork|flat proj 2; inc cost 40; more damage -10
shk|Conductive|4|-|flat shock 10; inc shockeff 10
dis|Discharge|2|shk|flat shockblast 3
over|Overload|1|dis|flat burst 25; more damage 10 ?vshocked
crit|Lightning Rod|2|-|flat x_crit_star 14
sky|Heaven's Answer|3|crit|flat stormcall 12
cm|Thunderhead|2|crit|flat x_shk_stick 9
haste|Quicksilver|2|volt|flat w_rush 4
pen|Grounding|2|shk|flat x_shk_bare 7
cold|Winter Storm|1|haste|flat conv_light_cold 50; flat freeze 15`,
starfall: `
mass|Greater Mass|2|-|flat w_heart 10
more|Meteor Shower|2|mass|flat extra 1; more damage -14
rain|Falling Sky|1|more|flat extra 3; more damage -25; more aoe -20
crater|Wide Crater|2|-|flat w_rim 17
after|Tremor|2|crater|flat aftershock 30
embers|Ejecta|3|crater|flat tw_embers 2
burn|Molten Ground|3|-|flat ground 1; inc damage 15 dot
hell|Lake of Fire|1|burn|more damage -12; flat ground 3; flat groundburst 40
ign|Cinder Rain|3|burn|flat ignite 12; inc damage 12 ignite
fast|Rapid Descent|2|-|flat x_full_hasten 7
third|Doomstar|1|fast,mass|flat tw_big 150
stun|Impact|2|mass|flat stunhit 45; flat x_stn_quake 27
ice|Comet|1|fast|flat conv_fire_cold 100; flat freeze 30; flat shatter 60
phys|Iron Star|1|stun|flat gain_fire_phys 35; flat bleed 30
pull|Gravity Well|2|crater|flat pull 2
crit|Falling Fortune|2|fast|flat x_crit_star 14`,
winterring: `
cold|Deep Cold|2|-|flat x_froz_spikes 7
rad|Wider Ring|2|-|flat w_rim 17
after|Second Winter|2|rad|flat aftershock 35
cas|Echoing Rings|1|after|flat cascade 2; more damage -20
frz|Hard Freeze|4|-|flat freeze 10
shat|Glass Garden|2|frz|flat shatter 40
hyp|Heart of Ice|2|frz|flat x_chl_numb 16
guard|Frozen Shell|3|-|flat wardkill 6; flat ward 12
pulse|Living Winter|1|guard,rad|flat frostpulse 2.5
spikes|Rime Spikes|2|cold|flat tw_blades 3
haste|Brisk|2|cold|flat x_pack_hasten 8
grd|Permafrost|3|rad|flat ground 1.5
firenova|Solar Ring|1|haste|flat conv_cold_fire 100; flat ignite 40
crit|Brittle|2|cold|flat x_crit_blades 8
cm|Splinter|2|crit|flat x_froz_arc 7
far|Point Zero|1|guard|inc aoe -35; flat w_heart 18; flat x_near_double 30`,
tempestorb: `
volt|Charged Core|2|-|flat x_shk_star 9
two|Twin Orbs|2|volt|flat proj 1; more damage -15
many|Storm Convoy|1|two|flat proj 2; inc duration -20
rad|Greater Reach|2|-|flat w_rim 17
rate|Rapid Discharge|2|-|flat x_pack_hasten 8
zap|Forked Lashes|3|rate|flat zap 10
det|Collapse|3|rad|flat tw_detonate 150
bigdet|Supercell|1|det|flat tw_detonate 400; inc duration -30
orbit|Eye of the Storm|1|rad|flat tw_follow 1; inc duration 50
dur|Long Storm|2|-|flat x_rest_swell 20
slow|Heavy Air|2|dur|inc projspeed -20; flat x_near_rift 9
pull|Low Pressure|2|slow|flat pull 1.5
shk|Ionise|3|volt|flat shock 8; inc shockeff 12
crit|Spark Gap|2|rate|flat x_crit_arc 12
void|Dark Tempest|1|slow|flat conv_light_void 60; flat poison 25
cm|Arc Flash|2|crit|flat x_crit_jolt 9`,
eventhorizon: `
dmg|Unmake|2|-|flat x_pack_wither 22
rad|Wider Tear|2|-|flat x_far_draw 4
two|Binary Collapse|1|rad|flat extra 1; more damage -20
col|Implosion|3|dmg|flat tw_detonate 200
cold|Absolute Zero|1|col|flat conv_void_cold 50; flat freeze 25
dur|Lasting Tear|2|-|flat x_rest_rift 35
dev|Devourer|3|dur|flat tw_devour 0.4
trav|Wandering Rift|1|dev|flat tw_travel 1; inc aoe 10
pull|Crushing Gravity|3|rad|flat pull 1.5; inc damage 6
cdr|Thin Veil|2|-|flat x_kill_swell 11
nocd|Torn Open|1|cdr|inc cdr 60; more damage -22
pois|Entropy|3|dmg|flat poison 25; inc damage 12 poison
hex|Dark Omen|2|pois|flat hexhit 20
souls|Lost Within|2|dev,pois|flat souls 1
exp|Weakened Seams|2|dmg|flat expose 6
grow|Event Cascade|1|two,col|flat burst 20; inc aoe 20`,
creepingrot: `
dmg|Virulent|2|-|flat x_pois_venom 1
vir|Epidemic|3|dmg|flat tw_virulence 3
fast|Galloping Rot|2|dmg|flat x_kill_hasten 6
sp|Contagious|4|-|flat spread 1
rad|Wide Infection|2|sp|flat x_kill_mist 6
expl|Ripe Bodies|2|sp|flat explode 20
dur|Slow Decay|2|-|flat x_sick_linger 1.5
haste|Hasty Rites|2|-|flat w_rush 4
pois|Toxin|3|dur|flat poison 25
cloud|Foul Air|2|pois|flat poisoncloud 1.5
leech|Feast|2|dur|flat lifekill 6; flat wardkill 6
minion|Rise Again|2|expl,leech|flat echosummon 10
fire|Fever|1|fast|flat conv_void_fire 100; flat ignite 40; flat igniteblast 8
phys|Flesh Rot|1|fast|flat conv_void_phys 100; flat bleed 60; flat bleedburst 8
exp|Weaken|3|haste|flat expose 5
hex|Accursed|1|exp|flat hexhit 30; inc hexeff 10`,
cinderbeam: `
dmg|Focus|2|-|flat x_burn_scald 13
ramp|Rising Heat|3|dmg|flat tw_ramp 8
melt|Meltdown|1|ramp|flat expose 12; more damage 12 ?vignited
wide|Broad Beam|2|-|flat x_pack_arc 14
two|Prism|2|wide|flat extra 1; more damage -18
fan|Spectrum|1|two|flat extra 2; more damage -20; flat tw_sweep 30
sweep|Sweeping Ray|2|wide|flat tw_sweep 25
len|Long Lens|2|-|flat x_far_lance 13
split|Refraction|2|len|flat zap 14
ign|Set Alight|3|-|flat ignite 6; inc damage 10 ignite
grd|Scorch Line|2|ign|flat ground 1
boom|Overheat|3|ign|flat burst 7
mana|Efficient|2|len|flat x_brim_hasten 7
haste|Rapid Pulse|2|dmg|flat w_rush 4
sun|Moonbeam|1|len,sweep|flat conv_fire_cold 100; flat freeze 8
crit|Magnify|2|haste|flat x_crit_pool 8`,
rimewave: `
dmg|Jagged|2|-|flat x_wall_spikes 22
len|Glacier's Reach|3|-|flat extra 1
three|Trident|1|len|flat tw_spiral 3; more damage -15
star|Frozen Star|1|three|flat tw_spiral 3; more damage -15
wide|Broad Floe|2|len|flat cascade 1; more damage -9
end|Iceberg|3|-|flat tw_icewall 60
big|Calving|1|end|flat tw_icewall 150; inc speed -10
frz|Flash Freeze|3|-|flat freeze 9
shat|Icefall|2|frz|flat shatter 35
hyp|Cold Snap|2|frz|flat x_chl_frz 0.6
haste|Quick Thaw|2|dmg|flat x_run_hasten 7
phys|Stone and Ice|2|dmg|flat gain_cold_phys 18; flat stunhit 30
after|Refreeze|2|wide,end|flat aftershock 30
grd|Black Ice|2|wide|flat ground 1.5
crit|Hairline Crack|2|haste|flat x_crit_bolts 6
cm|Fracture|2|crit|flat x_froz_spikes 7`,
razorhalo: `
dmg|Whetted|2|-|flat x_bld_venom 1
max|More Blades|4|-|flat stages 1
two|Twin Conjuring|1|max|flat extra 1
storm|Blade Storm|1|two|flat stages 5; more damage -15
rad|Wider Halo|2|-|flat w_rim 17
throw|Cast Off|2|rad|flat tw_blades 2
rate|Faster Whirl|2|-|flat w_rush 4
dur|Lasting Steel|2|rate|flat x_rest_swell 20
bld|Lacerate|3|dmg|flat bleed 14; inc damage 10 bleed
bb|Red Mist|2|bld|flat bleedburst 5
crit|Razor Edge|2|rate|flat x_crit_bolts 6
cm|Severing|2|crit|flat x_crit_gash 19
light|Charged Blades|1|rate|flat conv_phys_light 60; flat zap 18
void|Night Blades|1|dmg|flat conv_phys_void 60; flat poison 40
guard|Parry|3|rad|flat block 2; flat ward 8
hex|Cursed Steel|1|bld|flat hexhit 20`,
galeshot: `
dmg|Broadheads|2|-|flat x_far_gash 19
more|Extra Arrow|3|dmg|flat proj 1; more damage -5
wall|Wall of Arrows|1|more|flat proj 4; more damage -18
prc|Piercing Gale|3|-|flat pierce 1
grow|Tailwind|3|prc|flat tw_grow 8
ret|Whirling Return|1|grow|flat ret 1; more damage -5
rate|Rapid Fire|2|-|flat x_far_hasten 7
echo|Double Tap|1|rate|flat echo 1; more damage -20; more speed 20
rico|Ricochet|2|-|flat chain 1
split|Splinter Heads|2|rico|flat split 3; more damage -6
far|Eagle Eye|2|prc|flat farshot 18
crit|Fletcher's Mark|2|dmg|flat x_crit_boomer 9
cm|Heartseeker|2|crit|flat x_full_double 17
storm|Storm Arrows|1|rico,rate|flat conv_phys_light 60; flat zap 18
fire|Pitch Arrows|1|rate|flat conv_phys_fire 60; flat burst 18
bld|Barbs|3|crit|flat bleed 15; inc damage 10 bleed`,
blightshot: `
dmg|Concentrated Venom|2|-|flat x_pois_double 10
pois|Virulent Tip|4|dmg|flat poison 10; inc damage 10 poison
stack|Toxic Flood|1|pois|more damage -12; flat x_sixth_mist 15; flat x_sixth_venom 2
rad|Spreading Cloud|2|-|flat x_kill_mist 6
dur|Heavy Vapour|2|rad|flat x_pois_linger 1.5
expl|Combustible Gas|1|dur|flat burst 25; flat gain_void_fire 25
more|Blight Volley|2|-|flat proj 1; more damage -10
fan|Plague Fan|1|more|flat proj 3; more damage -18
split|Spore Burst|2|more|flat split 4; more damage -8
sp|Outbreak|3|rad|flat spread 1
cloud|Dead Air|2|sp|flat poisoncloud 1.5
rate|Quick Draw|2|-|flat x_pois_hasten 6
hit|Weakening Toxin|2|pois|flat expose 6
leech|Sap|2|rate|flat x_pois_mend 2
hex|Witch Venom|2|hit|flat hexhit 14
frost|Numbing Venom|1|rate|flat freeze 15; flat gain_void_cold 25`,
skyquiver: `
dmg|Weighted Arrows|2|-|flat x_wall_stun 0.6
more|Darkened Sky|4|dmg|flat extra 2; inc cost 6
end|Endless Rain|1|more|flat extra 8; more damage -20
rad|Broad Volley|2|-|flat x_kill_star 12
conc|Tight Grouping|1|rad|inc aoe -35; more damage 18; flat w_heart 18
after|Second Volley|2|rad|flat aftershock 30
rate|Rapid Draw|2|-|flat x_still_hasten 6
stun|Pinning Rain|2|-|flat stunhit 30; flat x_stn_stick 30
bld|Bloodrain|3|stun|flat bleed 14; inc damage 10 bleed
bb|Red Harvest|2|bld|flat bleedburst 5
fire|Burning Rain|1|rate|flat conv_phys_fire 70; flat ground 2; flat ignite 25
cold|Sleet|1|rate|flat conv_phys_cold 70; flat freeze 15; flat shatter 50
crit|Skybound Aim|2|dmg|flat x_crit_star 14
cm|Plunging Shot|2|crit|flat x_bld_double 10
grd|Splitting Heads|1|more,conc|flat split 3; more damage -12
void|Black Rain|1|stun|flat conv_phys_void 70; flat poison 40`,
boneguard: `
dmg|Sharpened Bones|2|-|flat x_crit_gash 19
max|Mass Grave|2|-|flat minions 1; more damage -5 minion
horde|Endless Horde|1|max|flat minions 4; more damage -26 minion
arch|Bone Archers|2|max|flat tw_archers 35
mage|Bone Magi|2|arch|flat tw_mages 30
gol|Bone Colossus|1|dmg|flat tw_golem 45
life|Thick Skulls|2|-|flat x_sixth_brace 8
boom|Volatile Marrow|2|life|flat minionexplode 25
spd|Eager Dead|2|-|flat x_crit_hasten 8
frz|Frenzy of the Fallen|2|spd|flat tw_frenzied 3
bld|Serrated Bone|3|dmg|flat bleed 15; inc damage 10 bleed
pois|Grave Mould|2|dmg|flat poison 25; flat gain_phys_void 12
leech|Bound in Blood|2|life|flat x_bld_mend 2
crit|Marrow Seekers|2|spd|flat x_crit_spikes 13
fire|Ember Skulls|1|boom|flat conv_phys_fire 70; flat ignite 30
splash|Reaping Swings|2|dmg|flat splash 30`,
spiritchoir: `
dmg|Colder Song|2|-|flat x_chl_nova 8
max|Fuller Choir|2|-|flat minions 1; more damage -7 minion
grand|Grand Chorus|1|max|flat minions 3; more damage -24 minion
bolt|Harmony|2|dmg|flat proj 1; more damage -10 minion
prc|Resonant Notes|2|bolt|flat pierce 1
ch|Canon|2|bolt|flat chain 1
spd|Tempo|2|-|flat x_sixth_hasten 8
frz|Freezing Aria|3|dmg|flat freeze 8
shat|Shattering Note|2|frz|flat shatter 35
fire|Ember Hymn|1|spd|flat conv_cold_fire 100; flat ignite 25
light|Storm Hymn|1|spd|flat conv_cold_light 100; flat zap 18
void|Requiem|1|max|flat conv_cold_void 100; flat poison 35
life|Lasting Spirits|2|-|flat x_kill_shield 5
boom|Final Note|2|life|flat minionexplode 40
crit|High Note|2|spd|flat x_crit_star 14
fr|Crescendo|2|prc,ch|flat tw_frenzied 4`,
rendarc: `
dmg|Heavy Edge|2|-|flat x_bld_double 10
bld|Deep Cuts|4|dmg|flat bleed 10; inc damage 12 bleed
bb|Exsanguinate|2|bld|flat bleedburst 6
rad|Long Sweep|2|-|flat w_rim 17
full|Full Circle|1|rad|flat tw_circle 1; more aoe 15
rate|Relentless|2|-|flat w_rush 4
three|Combo|1|rate|flat tw_big 90
blades|Edge Wind|2|rad|flat tw_blades 2
leech|Red Thirst|2|-|flat x_bld_mend 2
low|Cornered|2|leech|flat x_desp_nova 19
crit|Vital Strike|2|dmg|flat x_crit_blades 8
cm|Butcher|2|crit|flat w_heart 10
fury|Bloodlust|3|rate|flat furykill 10
fire|Burning Blade|1|three|flat conv_phys_fire 70; flat ignite 40
ex|Executioner|2|bld|flat cull 5
after|Echoing Cut|2|blades,full|flat aftershock 30`,
maelstrom: `
dmg|Whirling Steel|2|-|flat x_sixth_blades 9
rad|Wider Reach|2|-|flat x_move_draw 4
shock|Shockwaves|2|rad|flat tw_shock 4
rate|Faster|2|-|flat w_rush 4
move|Windborne|3|rate|inc movespeed 7
pull|Drawn In|2|rad|flat pull 1.5
bl|Flung Blades|2|dmg|flat tw_blades 1
ramp|Momentum|3|rate|flat tw_ramp 7
bld|Shred|3|dmg|flat bleed 14; inc damage 10 bleed
leech|Blood Spiral|2|-|flat x_near_mend 2
grit|Eye of the Storm|2|leech|flat griton 4; more taken -4
light|Storm Spiral|1|bl|flat conv_phys_light 70; flat zap 14
fire|Fire Spiral|1|bl|flat conv_phys_fire 70; flat firetrail 2.5
cold|Ice Spiral|1|pull|flat conv_phys_cold 70; flat freeze 12
crit|Razor Winds|2|rate|flat x_crit_gash 19
near|In the Thick|2|leech|flat x_near_nova 13`,
earthsplitter: `
dmg|Heavier Blow|2|-|flat x_wall_quake 23
rad|Wide Impact|2|-|flat cascade 1; more damage -10
fis|More Fissures|3|rad|flat extra 1
star|Shattered World|1|fis|flat extra 4; more damage -12
after|Aftershocks|3|dmg|flat aftershock 20
af2|Restless Earth|1|after|flat aftershock 50; more damage -8
stun|Concussion|2|-|flat stunhit 36; flat x_stn_nova 26
st2|Off Balance|2|stun|flat x_stn_spikes 26
rate|Swift Swing|2|-|flat x_move_hasten 7
third|Cataclysm|1|rate|flat tw_big 140
grit|Rooted|2|stun|flat griton 12; inc armour 10
fire|Volcanic Fissure|1|fis|flat conv_phys_fire 70; flat ground 3; flat ignite 35
cold|Glacial Fissure|1|fis|flat conv_phys_cold 70; flat freeze 30; flat shatter 50
expl|Upheaval|2|rad|flat explode 15
crit|Fault Line|2|rate|flat x_crit_spikes 13
cm|Epicentre|2|crit|flat w_heart 10`,
thunderstrike: `
dmg|Charged Metal|2|-|flat x_shk_double 10
bolts|More Bolts|4|-|flat tw_bolts 1
ring|Thunderclap|1|bolts|flat ring 1; flat tw_bolts 3; more damage -10
prc|Penetrating Bolts|2|bolts|flat pierce 1
ch|Leaping Bolts|2|bolts|flat chain 1
rate|Storm Tempo|2|-|flat w_rush 4
echo|Rolling Thunder|1|rate|flat echo 1; more damage -18; more speed 20
shk|Static|3|dmg|flat shock 12; inc shockeff 10
dis|Grounded|2|shk|flat shockblast 3
sky|Wrath|3|-|flat stormcall 12
crit|Flashpoint|2|sky|flat x_crit_star 14
cm|Smite|2|crit|flat twicecrit 9
sp|Wide Strike|2|dmg|flat splash 35
full|Pure Current|1|shk|flat conv_phys_light 40; flat pen 10
orb|Caged Storm|2|sky|flat tw_orbspawn 10
ins|Clarity|2|crit|flat insightcrit 15`,
riftdash: `
cdr|Quick Seams|2|-|flat x_pack_quick 0.4
blink|Blink|1|cdr|flat tw_blink 1; inc cdr 10
dmg|Violent Arrival|2|-|flat x_pack_quake 22
rad|Wide Tear|2|dmg|flat x_pack_rift 11
clone|Afterimage|3|cdr|flat tw_clone 120
exp|Rent Veil|2|dmg|flat expose 8
trail|Burning Path|2|-|flat tw_wall 2; flat conv_void_fire 50
cold|Frozen Path|1|trail|flat conv_void_cold 100; flat freeze 60
ward|Phase Shell|3|-|flat ward 12; flat dodge 1
pull|Riftpull|2|rad|flat pull 3
hex|Ill Omen|1|exp|flat hexhit 60
surge|Slipstream|2|ward|inc movespeed 6; inc speed 4 ?moving`,
};
const SIGN: Record<string, string> = { '+': 'flat', '%': 'inc', '!': 'more' };
/** spells out the short notation of spec4 to spec6 */
export const long = (mods: string) => mods.split(';').map(q => { const t = q.trim(); if (t[0] === '*') { const [a, b, v] = t.slice(1).split(' '); return `flat x_${a}_${b} ${v}`; } const k = SIGN[t[0]]; if (!k) return t; return k + ' ' + t.slice(1); }).join('; ');
const slug = (n: string) => n.toLowerCase().replace(/[^a-z]/g, '').slice(0, 14);
function expand(text: string): string {
  const keys: string[] = []; return text.trim().split('\n').map(l => { const [nm, max, par, mods] = l.split('|'); const m = /^(.*)\{(\w+)\}$/.exec(nm); const name = m ? m[1] : nm, key = m ? m[2] : 'z' + slug(nm); const back = /^\^(\d*)$/.exec(par); const req = back ? keys[keys.length - (+back[1] || 1)] : par; keys.push(key); return [key, name, max, req, long(mods)].join('|'); }).join('\n');
}
const SP = 84;
/** Lays a tree out as a web. Branches fan out from the skill, the whole is pressed into a disc, and then neighbours on different branches are joined, so there is more than one way to most nodes */
function build(id: string, text: string): SpecNode[] {
  const ns: SpecNode[] = [];
  for (const line of text.trim().split('\n')) {
    const [key, name, max, req, mods] = line.split('|'); try { M(mods); } catch (e) { throw new Error(`${id}: ${name}: ${(e as Error).message}`); } if (!(+max > 0)) throw new Error(`${id}: ${line}`);
    ns.push({ id: key, name, max: +max, root: req === '-', req: req === '-' ? [] : req.split(','), adj: [], mods, x: 0, y: 0, big: +max === 1 });
  }
  const by = new Map(ns.map(n => [n.id, n])); if (by.size !== ns.length) throw new Error(id + ': node id used twice: ' + ns.filter(n => by.get(n.id) !== n).map(n => n.id));
  for (const n of ns) for (const r of n.req) if (!by.has(r)) throw new Error(id + ': missing parent ' + r);
  const kids = (n: SpecNode | null) => ns.filter(m => n ? m.req[0] === n.id : m.root);
  const width = (n: SpecNode): number => { const k = kids(n); return k.length ? Math.max(1, k.reduce((a, b) => a + width(b), 0)) : 1; };
  const place = (n: SpecNode, a0: number, a1: number, d: number) => { const a = (a0 + a1) / 2, r = 40 + d * 74; n.x = Math.cos(a) * r; n.y = Math.sin(a) * r; const k = kids(n), tot = k.reduce((x, y) => x + width(y), 0); let c = a0; for (const m of k) { const w = (a1 - a0) * width(m) / tot; place(m, c, c + w, d + 1); c += w; } };
  const roots = kids(null), tot = roots.reduce((x, y) => x + width(y), 0); let c = -Math.PI / 2; for (const m of roots) { const w = Math.PI * 2 * width(m) / tot; place(m, c, c + w, 1); c += w; }
  const N = ns.length; for (let it = 0; it < 260; it++) {
    const soft = it < 200; for (const n of ns) { if (soft) { n.x *= .985; n.y *= .985; } const p = n.root ? null : by.get(n.req[0])!; const px = p ? p.x : 0, py = p ? p.y : 0, dx = n.x - px, dy = n.y - py, d = Math.hypot(dx, dy) || 1, want = p ? SP : 96; if (soft && d > want) { const f = (d - want) / d * .3; n.x -= dx * f; n.y -= dy * f; if (p) { p.x += dx * f * .5; p.y += dy * f * .5; } } const r = Math.hypot(n.x, n.y) || 1; if (r < 92) { n.x *= 92 / r; n.y *= 92 / r; } }
    for (let i = 0; i < N; i++) for (let j = i + 1; j < N; j++) { const p = ns[i], q = ns[j], dx = p.x - q.x || .01, dy = p.y - q.y || .01, d = Math.hypot(dx, dy); if (d < SP) { const f = (SP - d) / 2 / d; p.x += dx * f; p.y += dy * f; q.x -= dx * f; q.y -= dy * f; } }
  }
  for (const n of ns) { n.x = Math.round(n.x); n.y = Math.round(n.y); }
  const seg: [SpecNode, SpecNode][] = []; const join = (a: SpecNode, b: SpecNode) => { if (a !== b && !a.adj.includes(b.id)) { a.adj.push(b.id); b.adj.push(a.id); seg.push([a, b]); } };
  for (const n of ns) for (const r of n.req) join(n, by.get(r)!);
  // the joins between branches: short ones first, none across another line, through a node or past five to a node
  const side = (a: SpecNode, b: SpecNode, p: SpecNode) => Math.sign((b.x - a.x) * (p.y - a.y) - (b.y - a.y) * (p.x - a.x)); const cross = (a: SpecNode, b: SpecNode, p: SpecNode, q: SpecNode) => a !== p && a !== q && b !== p && b !== q && side(a, b, p) !== side(a, b, q) && side(p, q, a) !== side(p, q, b);
  const gap = (a: SpecNode, b: SpecNode, x: number, y: number) => { const dx = b.x - a.x, dy = b.y - a.y, k = Math.max(0, Math.min(1, ((x - a.x) * dx + (y - a.y) * dy) / (dx * dx + dy * dy))); return Math.hypot(a.x + dx * k - x, a.y + dy * k - y); };
  const pairs: [number, SpecNode, SpecNode][] = []; for (let i = 0; i < N; i++) for (let j = i + 1; j < N; j++) { const a = ns[i], b = ns[j], d = Math.hypot(a.x - b.x, a.y - b.y); if (d < 150 && !a.adj.includes(b.id) && !(a.root && b.root)) pairs.push([d + (a.adj.length + b.adj.length) * 6, a, b]); } pairs.sort((p, q) => p[0] - q[0] || (p[1].id + p[2].id < q[1].id + q[2].id ? -1 : 1));
  for (const cap of [3, 4]) for (const [, a, b] of pairs) { if (a.adj.length >= cap || b.adj.length >= cap || a.adj.includes(b.id) || cap === 4 && a.adj.length > 2 && b.adj.length > 2) continue; if (gap(a, b, 0, 0) < 58 || ns.some(p => p !== a && p !== b && gap(a, b, p.x, p.y) < 34) || seg.some(([p, q]) => cross(a, b, p, q))) continue; join(a, b); }
  return ns;
}
/** can this node be taken, given what is already taken? */
export const specOpen = (n: SpecNode, sp: Record<string, number>) => n.root || n.adj.some(r => sp[r] > 0);
/** every point still hangs together with the skill in the middle */
export function specHolds(T: SpecNode[], sp: Record<string, number>): boolean { const ok = new Set<string>(), q = T.filter(n => n.root && sp[n.id] > 0); for (const n of q) ok.add(n.id); const by = new Map(T.map(n => [n.id, n])); while (q.length) for (const a of q.pop()!.adj) if (sp[a] > 0 && !ok.has(a)) { ok.add(a); q.push(by.get(a)!); } return Object.keys(sp).every(k => !(sp[k] > 0) || ok.has(k)); }
for (const k in ODD) src[k] = ODD[k];
for (const k in MORE) src[k] = (src[k] || '') + (src[k] ? '\n' : '') + MORE[k].trim();
for (const o of [NEWER, NEWER2, NEWER3, NEWER4, NEWER5, NEWER6, NEWER7, NEWER8, NEWER9, NEWER10, NEWER11, NEWER12, NEWER13, NEWER14, NEWER15, NEWER16, NEWER17, NEWER18, NEWER19, NEWER20, NEWER21, NEWER22, NEWER23, UTIL, REMADE]) for (const k in o) src[k] = expand(o[k]);
for (const o of [OUTER, OUTER2]) for (const k in o) { if (!src[k]) throw new Error('nothing to grow from: ' + k); src[k] = src[k].trim() + '\n' + expand(o[k]); }
EXT.registerSkills({ st: S as any, Ph: src, Ie: SKILLS, de: T });
for (const k in SKILLS) if (!src[k]) throw new Error('no tree for ' + k);
for (const k in src) { if (!SKILLS[k]) throw new Error('spec for unknown skill ' + k); SPEC[k] = build(k, src[k]); }
