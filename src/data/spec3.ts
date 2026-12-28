/** trees for the stranger skills */
export const ODD: Record<string, string> = {
kindlebrand: `
hot|Deeper Mark|2|-|flat x_burn_double 10
more|Second Iron|2|hot|flat extra 1; more damage -12
brood|Whole Set of Irons|1|more|flat extra 2; more damage -14; inc cost 30
kind|Kindling Leap|3|hot|flat tw_kindle 12
blast|Parting Gift|3|kind|flat tw_leapblast 60
chainb|Nothing Wasted|2|blast|flat explode 9; flat explodepow 2
wide|Broad Iron|2|-|flat x_pack_scald 25
pull|Come and See|2|wide|flat pull 2
after|Second Sear|2|wide|flat aftershock 25
grnd|Weeping Coals|2|after|flat ground 1.5
fast|Quick Pulse|2|-|flat x_kill_hasten 6
feed|Fed by Ends|2|fast|flat tw_devour .6
long|Slow to Fade|2|fast|flat x_burn_linger 1.5
end|Last Word|1|long|flat tw_detonate 350
ign|Cauterise|4|-|flat ignite 12; inc damage 8 ignite
prolif|Spreading Scorch|2|ign|flat prolif 1.5
exp|Scar Tissue|2|ign|flat expose 6
cold|Frostbrand|1|exp|flat conv_fire_cold 100; flat freeze 15
void|Mark of Ruin|1|exp|flat conv_fire_void 100; flat poison 50
hex|Witch's Iron|2|exp|flat hexhit 8
crit|True Aim|2|fast|flat x_crit_bolts 6`,
duskglaive: `
hone|Honed Rim|2|-|flat x_bld_double 10
two|Paired Glaives|2|hone|flat proj 1; more damage -14
dance|Glaive Storm|1|two|flat proj 3; more damage -28; inc cost 35
bleed|Ragged Edge|4|hone|flat bleed 14; inc damage 8 bleed
burstb|Red Wheel|1|bleed|flat bleedburst 12
hang|Hanging Dusk|3|-|flat tw_hover .25
pull|Undertow of Steel|2|hang|flat pull 2.5
quake|Grinding Halt|2|hang|flat aftershock 35
split|Shed Blades|2|quake|flat split 4
chain|Skipping Stone|3|-|flat chain 1; more damage -5
grow|Gathering Speed|2|chain|flat tw_grow 14
wide|Longer Arms|2|-|flat w_rim 17
flank|Wing Blades|2|wide|flat tw_blades 2
catch|Clean Catch|3|wide|flat tw_catch 90
guard|Sure Hands|2|catch|more taken -3 ?still; flat block 2
speed|Loose Wrist|2|-|flat x_pack_hasten 8
crit|Moon's Edge|2|speed|flat x_crit_gash 19
void|Eclipse|1|crit|flat conv_phys_void 70; flat poison 40
light|Lightning Rod|1|crit|flat conv_phys_light 70; flat zap 12
leech|Drinks on the Way Back|2|catch|flat x_third_mend 2
cull|Reaper's Arc|2|bleed|flat cull 4`,
oathcry: `
vow|Louder|4|-|flat tw_oath 7
uses|Second Verse|2|vow|flat tw_uses 1
hymn|Whole Hymn|1|uses|flat tw_uses 3; flat tw_oath -20
cd|Breath Control|2|-|flat x_pack_quick 0.4
wide|Carrying Voice|2|cd|flat x_pack_shove 4
long|Held Note|2|cd|flat x_fresh_hexon 2
stun|Shaken Loose|3|-|flat tw_shake 8
expo|Fear Shows|2|stun|flat expose 7
hex|Curse Them All|1|expo|flat hexhit 100
back|Out of My Sight|1|stun|flat knock 3
in|Come Here|1|stun|flat pull 3
heal|Heart Restored|3|-|flat tw_solace 1.2
grit|Stand Together|2|heal|flat griton 12
army|Rallying Cry|3|heal|flat tw_rally 14
dmg|Shout It Down|3|vow|inc damage 40; flat aftershock 20
light|Thunder in the Throat|1|dmg|flat conv_phys_light 100; flat shock 60
fire|Dragon's Lungs|1|dmg|flat conv_phys_fire 100; flat ignite 100
cold|Winter's Name|1|dmg|flat conv_phys_cold 100; flat freeze 30`,
soultether: `
bind|Tighter Knots|4|-|flat tw_share 7
more|Longer Thread|3|bind|flat extra 1
all|Everyone Is Everyone|1|more|flat extra 4; more damage -25
knit|Reknit|2|-|flat tw_reknit 2
death|Shared Endings|2|knit|flat explode 10; flat explodepow 3
souls|What Is Left|2|death|flat souls 1
hurt|Strain|2|-|flat x_tied_wither 22
ramp|Fraying|3|hurt|flat tw_ramp 10
pois|Bad Blood|3|hurt|flat poison 25; inc damage 8 poison
spread|Common Sickness|2|pois|flat spread 1
cd|Quick Needle|2|-|flat x_tied_quick 0.4
long|Waxed Thread|2|cd|flat x_third_draw 4
pull|Drawstring|2|cd|flat pull 2
hex|Sewn with Curses|2|pull|flat hexhit 12
expo|Laid Open|2|bind|flat expose 6
leech|Siphon|2|ramp|flat x_tied_mend 2
cull|Cut Short|2|expo|flat cull 5
cold|Frozen Together|1|ramp|flat conv_void_cold 100; flat freeze 12
light|Live Wires|1|ramp|flat conv_void_light 100; flat shock 30`,
riftprism: `
facet|Extra Facet|2|-|flat tw_facets 1; flat tw_lens -8
rose|Rose Window|1|facet|flat tw_facets 3; flat tw_lens -22
lens|Polished|4|facet|flat tw_lens 13
two|Hall of Crystal|2|-|flat extra 1
long|Set in Stone|2|two|flat x_rest_swell 20
wide|Broad Face|2|two|flat x_wall_arc 20
bolt|Brighter Rays|2|-|flat x_sixth_lance 15
ray|Split Ray|2|bolt|flat proj 1; more damage -6
star|Starburst|1|ray|flat ring 1; flat proj 4; more damage -14
pierce|Clear Through|2|ray|flat pierce 1
bounce|Internal Reflection|2|pierce|flat chain 1
seek|Living Light|1|pierce|flat homing 1
fast|Quicker Pulse|2|-|flat x_far_hasten 7
shock|Static Lattice|3|fast|flat shock 14; inc shockeff 8
zap|Loose Current|2|shock|flat zap 9
sky|Drawn from Above|2|shock|flat stormcall 9
crit|Perfect Cut|2|fast|flat x_crit_bolts 6
fire|Burning Glass|1|crit|flat conv_light_fire 100; flat ignite 40
cold|Ice Lens|1|crit|flat conv_light_cold 100; flat freeze 14
end|Shatterpoint|2|ray|flat split 2`,
gravebloom: `
thorn|Bone Thorns|2|-|flat x_bld_spikes 8
more|Mass Grave|3|thorn|flat extra 1; more damage -4
field|Field of Poppies|1|more|flat extra 3; more damage -15; inc cost 30
marrow|Rich Marrow|4|-|flat tw_marrow 1
regrow|Perennial|3|marrow|flat tw_regrow 12
chainb|Bloom Begets Bloom|2|regrow|flat explode 10; flat explodepow 2
wide|Wide Petals|2|-|flat w_rim 17
after|Second Flowering|2|wide|flat aftershock 25
grnd|Red Soil|2|wide|flat ground 1.8
pull|Roots|2|after|flat pull 2.5
bleed|Haemal|4|-|flat bleed 18; inc damage 8 bleed
bb|Bled Dry|2|bleed|flat bleedburst 7
pois|Deathcap|1|bleed|flat conv_phys_void 80; flat poison 80
cloud|Spores|2|pois|flat poisoncloud 1.5
spread|Seeds|2|cloud|flat spread 1
raise|Something Stirs|2|regrow|flat echosummon 7
fast|Hasty Spring|2|bleed|flat x_kill_quick 0.4
crit|Sharp Petals|2|fast|flat x_crit_gash 19
fire|Pyre Lily|1|crit|flat conv_phys_fire 100; flat ignite 40
cold|Snowdrop|1|crit|flat conv_phys_cold 100; flat freeze 15`,
};
