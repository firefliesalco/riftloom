/** further branches for every active skill, and the whole trees of auras and hexes. Same format as spec.ts: key|Name|max|parents|mods per point */
export const MORE: Record<string, string> = {
hailspine: `
great|Glacial Lance|1|sharp|flat proj -3; more damage 130; flat pierce 4; flat w_heart 18
fork|Splitting Path|2|drill|flat fork 1; more damage -5
seek|Cold Seeker|1|back|flat homing 1; more damage -6
wake|Frozen Wake|2|frz|flat ground 1.2
bite|Frostbite|2|frz|flat expose 5
seal|Hoarfrost Seals|2|haste|flat seals 1
twin|Reflection in Ice|1|haste|flat mirage 18
thaw|Scalding Thaw|1|jag,far|flat gain_cold_fire 22; flat ignite 25`,
soulseekers: `
hvy|Heavy Hearts|1|hung|inc speed -25; more damage 20; flat x_sixth_quake 29
rend|Parting|2|chain|flat split 2; more damage -6
cull|Last Rites|2|feed|flat cull 5
raise|Refused Rest|2|harvest|flat echosummon 6
grd|Haunted Ground|2|cloud|flat ground 1.2
fever|Fever Dream|1|quick|flat conv_void_fire 60; flat ignite 30; flat prolif 1.5
mark|Omen|2|hex|inc hexeff 8; more damage 6 ?vhexed
crit|Cruel Whispers|2|quick|flat x_crit_wither 22`,
stormweb: `
single|Lone Bolt|1|volt|flat chain -3; flat w_lone 15; more damage 20
wide|Loose Weave|2|chain|flat x_pack_arc 14
seal|Stored Charge|2|haste|flat seals 1
crits|Flashover|1|sky,cm|flat twicecrit 18
paral|Paralysis|2|shk|flat stunhit 42; flat x_stn_arc 24
echo|Repeater|1|haste|flat echo 1; more damage -22; more speed 15
dark|Black Lightning|1|pen|flat conv_light_void 60; flat poison 30; flat souls 1
cloud|Static Field|2|dis|flat ground 1.2`,
starfall: `
prec|Precise Descent|1|fast|inc aoe -40; more damage 25; flat x_lone_double 38
echo|Falling Twice|1|fast|flat echo 1; more damage -24; more speed 12
seal|Held Heavens|2|fast|flat seals 1
void|Dead Star|1|pull|flat conv_fire_void 60; flat poison 35; flat souls 1
expl|Extinction|2|embers|flat explode 14
hex|Portent|2|stun|flat hexhit 14
cull|Judgement Day|2|third|flat cull 6
storm|Thunderstone|1|crit|flat conv_fire_light 60; flat zap 22`,
winterring: `
pt|Frostheart|1|cold|more damage -10; flat x_near_frz 0.6
echo|Twofold Ring|1|haste|flat echo 1; more damage -22; more speed 15
seal|Stored Winter|2|haste|flat seals 1
kn|Repelling Cold|1|rad|flat knock 2; more taken -4
draw|Drawing Cold|1|rad|flat pull 2.5
cont|Contagious Cold|2|hyp|flat expose 5
ward|Ice Over|2|guard|flat w_shell 5
light|Aurora|1|cm|flat conv_cold_light 60; flat shock 30; flat shockblast 3`,
tempestorb: `
solo|Perfect Storm|1|volt|more damage 28; flat w_lone 15; flat extra -1
seal|Storms in Waiting|2|rate|flat seals 1
burst|Popping Air|2|zap|flat burst 9
hex|Oppressive Sky|2|slow|flat hexhit 10
grd|Drenched Earth|2|orbit,rad|flat ground 1.4
frost|Blizzard Core|1|slow|flat conv_light_cold 60; flat freeze 14; flat shatter 40
pen|Grounded Air|2|shk|flat x_sixth_bare 8
sky|Overcast|2|crit|flat stormcall 10`,
eventhorizon: `
one|Singularity|1|dmg|inc aoe -30; more damage 24; flat x_rare_mark 10
cull|No Way Back|2|dmg|flat cull 6
expl|Hollowed Out|2|col|flat explode 16
raise|From the Other Side|2|souls|flat echosummon 8
slow|Time Thins|2|pull|inc chilleff 15; flat gain_void_cold 12
fire|Burning Rim|1|exp|flat conv_void_fire 60; flat ignite 40; flat prolif 2
ward|Borrowed Mass|2|dur|flat wardkill 6; flat ward 14
seal|Folded Space|1|cdr|flat seals 1`,
creepingrot: `
conc|Concentrated Rot|1|dmg|inc aoe -40; more damage 25; flat x_lone_wither 22
long|Old Sickness|1|dur|inc duration 60; more damage -12; flat x_calm_wither 22
crit|Fatal Dose|1|fast|flat x_weak_wither 22
souls|Restless Dead|2|expl|flat souls 1
ward|Carrion Shell|2|leech|flat wardkill 5; more damage 5 ?ward
cold|Cold Rot|1|haste|flat conv_void_cold 100; flat freeze 15; flat shatter 40
cull|Mercy|2|vir|flat cull 5
min|Plague Bearers|2|minion|flat echosummon 4; flat minionexplode 14`,
cinderbeam: `
lance|Needle of Light|1|dmg|inc aoe -45; more damage 22; flat x_lone_double 38
still|Rooted Stance|2|ramp|flat x_still_swell 11
prol|Spreading Fire|2|ign|flat prolif 1.4
expl|Vaporise|2|boom|flat explode 14
leech|Drinking Flame|2|mana|flat x_burn_mend 2
void|Dark Ray|1|split|flat conv_fire_void 60; flat poison 20
storm|Arc Ray|1|split|flat conv_fire_light 60; flat zap 16
cull|Cauterise|2|melt|flat cull 5`,
rimewave: `
one|Great Floe|1|dmg|inc speed -25; more damage 20; flat x_pack_shove 4
seal|Held Tide|2|haste|flat seals 1
echo|Second Tide|1|haste|flat echo 1; more damage -22; more speed 12
pull|Undertow|2|wide|flat pull 1.6
exp|Exposure|2|hyp|flat expose 5
light|Storm Surge|1|cm|flat conv_cold_light 60; flat shock 25; flat zap 15
bld|Red Ice|2|phys|flat bleed 18; inc damage 10 bleed
blast|Frozen Burst|2|end|flat burst 10`,
razorhalo: `
few|Heavy Blades|1|dmg|more damage 40; flat stages -2
wide|Wide Orbit|1|rad|inc aoe 45; more damage -14; flat x_kill_draw 4
near|Close Shave|2|rate|flat x_near_arc 12
spl|Glancing Cuts|2|throw|flat burst 7
fire|Forge-Hot|1|dur|flat conv_phys_fire 60; flat ignite 25; flat prolif 1.5
cold|Icicle Ring|1|dur|flat conv_phys_cold 60; flat freeze 10; flat shatter 40
cull|Beheading|2|cm|flat cull 5
leech|Thirsting Steel|2|bld|flat x_bld_mend 2`,
galeshot: `
one|Sniper's Breath|1|dmg|flat proj -2; more damage 40; flat w_free 36
near|Point Blank|1|more|flat pointblank 45
seek|Hunting Wind|1|ret|flat homing 1; more damage -6
fork|Forked Wind|2|prc|flat fork 1; more damage -4
seal|Nocked and Ready|2|rate|flat seals 1
mir|Wind Double|1|echo|flat mirage 18
ice|Frost Arrows|1|crit|flat conv_phys_cold 60; flat freeze 12; flat shatter 45
mov|Loose on the Run|2|rate|more damage 7 ?moving; inc movespeed 3`,
blightshot: `
one|Deadly Dose|1|dmg|inc speed -25; more damage 18; flat x_lone_wither 22
pt|Stewing Pools|1|dur|flat x_still_pool 12; flat hold 20
seal|Quivering Vials|2|rate|flat seals 1
seek|Drawn to Warmth|1|more|flat homing 1; more damage -6
perp|Bitter Root|2|pois|flat x_sick_numb 16
raise|Fungal Hosts|2|cloud|flat echosummon 7
fork|Forking Vapour|2|split|flat fork 1; more damage -5
cull|Merciful Dose|2|hit|flat cull 5`,
skyquiver: `
one|Falling Spear|1|dmg|inc speed -30; more damage 25; flat x_third_quake 33
seal|Held Volley|2|rate|flat seals 1
echo|Again|1|rate|flat echo 1; more damage -22; more speed 12
wind|Storm Rain|1|crit|flat conv_phys_light 70; flat shock 25; flat zap 14
pull|Funnel|2|rad|flat pull 1.6
hex|Sky's Curse|2|stun|flat hexhit 12
exp|Pinned Open|2|stun|flat expose 5
expl|Red Weather|2|bb|flat explode 14`,
boneguard: `
few|Chosen Dead|1|dmg|flat minions -2; more damage 40 minion
spd2|Death March|1|spd|inc minionspeed 25; inc minionlife -30; flat x_run_gash 37
guard|Bone Wall|2|life|more taken -3; flat block 2
zap|Galvanised Bone|1|crit|flat conv_phys_light 60; flat shock 25; flat zap 14
ice|Frozen Marrow|1|splash|flat conv_phys_cold 60; flat freeze 10; flat shatter 40
spread|Contagion Carriers|2|pois|flat spread 1; inc damage 10 poison
raise|They Rise Again|2|boom|flat echosummon 9
cull|No Quarter|2|bld|flat cull 5`,
spiritchoir: `
solo|Soloist|1|dmg|flat minions -2; more damage 50 minion
split|Broken Chord|2|prc|flat split 2; more damage -6 minion
home|Beckoning|1|ch|flat homing 1
exp|Dissonance|2|frz|flat expose 5
heal|Lullaby|2|life|flat lifekill 6; flat wardkill 6
hex|Dirge|2|spd|flat hexhit 10; inc hexeff 6
souls|Voices Below|2|void,boom|flat souls 1
yours|Sing Along|1|crit|flat minionyou 40`,
rendarc: `
one|Two-Handed Swing|1|dmg|inc speed -30; more damage 24; flat x_pack_stun 0.6
echo|Backhand|1|rate|flat echo 1; more damage -22; more speed 15
throw|Thrown Edge|1|blades|flat tw_blades 4; more damage -10
near|Press In|2|rad|flat x_near_gash 19
par|Riposte|2|leech|flat block 2; more damage 8 ?hurt
cold|Winter's Edge|1|crit|flat conv_phys_cold 70; flat freeze 14; flat shatter 45
void|Hollow Edge|1|ex|flat conv_phys_void 70; flat poison 40; flat souls 1
light|Lightning Edge|1|fury|flat conv_phys_light 70; flat shock 20; flat zap 18`,
maelstrom: `
one|Slow and Terrible|1|dmg|inc speed -25; more damage 20; flat x_pack_quake 29
far|Reach Beyond|1|rad|inc aoe 45; more damage -14; flat w_rim 25
after|Whirlwind's Wake|2|shock|flat aftershock 20
void|Hollow Spiral|1|pull|flat conv_phys_void 70; flat poison 25; flat poisoncloud 2
fury|Battle Trance|2|ramp|flat furykill 9
blood|Paid in Blood|1|leech|flat blood 1; more damage 16
bb|Red Rain|2|bld|flat bleedburst 5
cull|Reaper|2|crit|flat cull 5`,
earthsplitter: `
one|One Great Blow|1|dmg|inc speed -25; more damage 16; flat w_late 9
echo|Doubled Blow|1|rate|flat echo 1; more damage -20; more speed 10
seal|Pent-Up Force|2|rate|flat seals 1
light|Thunder Below|1|fis|flat conv_phys_light 70; flat shock 25; flat shockblast 3
void|Open Grave|1|after|flat conv_phys_void 70; flat poison 40; flat souls 1
pull|Collapse Inward|2|rad|flat pull 1.8
arm|Weight of Iron|2|grit|flat x_pack_brace 8
cull|Bury Them|2|st2|flat cull 6`,
thunderstrike: `
one|Bolt from Nowhere|1|dmg|inc speed -30; more damage 28; flat x_full_jolt 12
seal|Held Thunder|2|rate|flat seals 1
seek|Living Lightning|1|ch|flat homing 1
fork|Branching Bolts|2|prc|flat fork 1
burn|Fulgurite|1|dmg|flat conv_light_fire 60; flat ignite 30; flat burst 14
frost|Hailstrike|1|full|flat conv_light_cold 60; flat freeze 15; flat shatter 40
fury|Exultation|2|ins|flat furykill 9
expo|Laid Bare|2|dis|flat expose 5`,
riftdash: `
seal|Second Door|2|blink|flat seals 1
expl|Shattered Exit|2|rad|flat explode 20
heal|Mending Fold|2|surge|flat lifekill 6; flat wardkill 6
bolt|Lightning Path|1|clone|flat conv_void_light 100; flat zap 40
souls|What Follows|2|exp|flat souls 1
grit|Braced|2|ward|more taken -3`,
// ------------------------------------------------------------------ auras: these change the hero while the aura is up
emberheart: `
dmg|Stoked|2|-|flat x_sixth_scald 32 fire
ign|Smouldering|3|-|flat ignite 8; inc damage 10 ignite
blast|Tinder|2|ign|flat igniteblast 5
trail|Walking Fire|1|ign|flat firetrail 2.5
pen|White Hot|2|dmg|flat x_burn_bare 10 fire
allf|All to Ash|1|pen|flat gain_phys_fire 15; flat gain_cold_fire 15; flat gain_light_fire 15
life|Hearth|2|-|flat regenpct 0.4; flat res_fire 8
dot|Slow Burn|2|blast|flat x_burn_linger 1.35
min|Shared Warmth|2|life|flat x_burn_double 13 minion
risk|Burnout|1|dmg|more damage 18 fire; more taken 6`,
rimeveil: `
dmg|Deep Winter|2|-|flat x_chl_double 13 cold
frz|Hoarfrost|3|-|flat freeze 5; inc chilleff 8
pulse|Breath of Winter|1|frz|flat frostpulse 3
shat|Brittle World|2|frz|flat shatter 25
pen|Bitter Air|2|dmg|flat x_froz_bare 10
ward|Ice Veil|2|-|flat x_hurt_shield 5
hold|Frozen Moment|1|ward|flat x_still_brace 12
hit|Numbed|2|pulse,shat|flat x_chl_stick 11
crit|Clear Ice|2|pen|flat x_crit_numb 16
all|All to Ice|1|pen|flat gain_phys_cold 15; flat gain_fire_cold 15; flat gain_light_cold 15`,
stormpulse: `
dmg|Gathering Charge|2|-|flat x_sixth_jolt 13
shk|Prickling Air|3|-|flat shock 6; inc shockeff 8
sky|Open Sky|3|shk|flat stormcall 7
dis|Chain Reaction|2|shk|flat shockblast 2
spd|Quickened|2|-|flat x_shk_hasten 8
run|Barely Touching|2|spd|inc movespeed 5; flat dodge 2
pen|Ionised|2|dmg|flat x_shk_bare 10
crit|Static Sight|2|sky|flat x_crit_arc 16 light
all|All to Storm|1|pen|flat gain_phys_light 15; flat gain_fire_light 15; flat gain_cold_light 15
wild|Unearthed|1|spd|more speed 10; more taken 6`,
gravewhisper: `
dmg|Louder Whispers|2|-|flat x_hexd_wither 35
pois|Grave Damp|3|-|flat poison 8; inc damage 10 poison
cloud|Open Tomb|2|pois|flat poisoncloud 1.6
raise|Uneasy Rest|2|pois|flat echosummon 6
mark|Thin Places|1|dmg|flat voidmark 14
pen|Hollowing|2|dmg|flat x_sick_bare 13
dot|Patience|2|-|flat x_pois_linger 1.35
life|Last Breath|2|dot|flat lifekill 6; flat wardkill 6
min|Kept Company|2|raise|flat x_kill_hasten 8 minion
all|All to Dust|1|pen|flat gain_phys_void 15; flat gain_fire_void 15; flat gain_cold_void 15`,
warbanner: `
dmg|Raised High|2|-|flat x_near_double 21 attack
spd|Drumbeat|2|-|flat x_kill_hasten 8
fury|Rally|3|spd|flat furykill 5
maxf|No Retreat|1|fury|flat maxfury 2
bld|Red Standard|2|dmg|flat bleed 12; inc damage 10 bleed
life|Hold the Line|2|-|flat x_hurt_brace 8
min|Follow Me|2|life|flat w_order 13
ramp|Unstoppable|1|fury|flat x_kill_fury 33
near|In the Press|2|dmg|flat x_pack_grit 25
stun|Thunder of Feet|2|bld|flat x_pack_stun 0.6`,
bastion: `
arm|Thick Plate|2|-|flat armourele 10
blk|Raised Shield|3|-|flat block 2
ele|Tempered|1|arm|flat armourele 35
grit|Dig In|2|blk|flat grithit 14
maxg|Immovable|1|grit|flat maxgrit 2
thorn|Spiked|3|arm|flat thorns 60
life|Stout|2|-|flat x_desp_mend 2
off|Weight Behind It|2|ele,thorn|flat x_hurt_nova 24
res|Sealed Plates|2|life|flat x_hurt_grit 25
last|Not Today|1|life|flat phoenix 90`,
wardlight: `
ward|Brighter|2|-|flat x_third_shield 5
rec|Quick Mending|2|-|flat x_calm_shield 5
kill|Gleaned Light|3|rec|flat wardkill 8
dmg|Shining|2|ward|flat x_ward_nova 21
sp|Lit Page|2|dmg|flat x_ward_swell 19 spell
less|Glass and Light|1|ward|more ward 25; more life -15
sup|Dispersal|3|-|flat spellblock 4
mana|Inner Lamp|2|sup|flat x_full_sip 4
void|Against the Dark|2|sup|flat x_hurt_shield 5
per|Radiance|1|sp|flat x_ward_double 48`,
packbond: `
dmg|Pack Hunters|2|-|flat x_pack_gash 29 minion
life|Kin|2|-|flat x_kill_brace 8 minion
more|One More|1|life|flat minions 1; more damage -3 minion
spd|Run Together|2|-|flat x_kill_hasten 8 minion
you|One of Them|1|spd|flat minionyou 50
boom|Grief|2|life|flat minionexplode 14
guard|Between You and Them|2|life|flat x_hurt_brace 8 minion
crit|Go for the Throat|2|dmg|flat x_crit_venom 1 minion
raise|Always More|2|boom|flat echosummon 6
per|Strength in Numbers|1|dmg|flat minionyou 14`,
exactitude: `
crit|Trained Eye|2|-|flat x_crit_swell 14
mult|Follow Through|2|-|flat w_heart 9
ins|Moment of Clarity|2|crit|flat insightcrit 9
maxi|Third Eye|1|ins|flat maxinsight 2
twice|Same Place Twice|2|mult|flat twicecrit 6
sky|Called Shot|2|crit|flat stormcall 6
dot|Fine Poison|1|mult|flat critlife 50
cull|Finishing Eye|2|twice|flat cull 4
pen|Gaps in the Plate|2|crit|flat x_crit_bare 10
calm|Steady|1|maxi|flat x_still_double 35`,
bloodpact: `
leech|Open Vein|2|-|flat x_bld_mend 2
low|Desperation|2|-|flat x_desp_swell 22
bld|Bloodletting|3|leech|flat bleed 10; inc damage 10 bleed
burst|Red Harvest|2|bld|flat bleedburst 5
life|Thick Blood|2|-|flat x_kill_mend 2
regen|Slow Knit|2|life|flat regenpct 0.4
turn|Blood to Light|1|leech|flat lifetoward 1; inc ward 20
per|Vital Force|1|life|flat x_brim_gash 48
hurt|Lash Out|2|low|flat x_hurt_swell 22
rec|Quick Clot|2|regen|flat x_desp_mend 2`,
// ------------------------------------------------------------------ hexes: shape and strength of the hex, and what the hero gains against the hexed
frailty: `
eff|Deeper Frailty|4|-|inc hexeff 8
rad|Wide Ruin|2|-|inc aoe 18; flat x_pack_hexon 2
dur|Lingering Weakness|2|-|flat x_hexd_draw 4
bld|Thin Skin|3|eff|flat bleed 10; inc damage 12 bleed
dmg|Exploit|2|eff|flat x_hexd_double 13
blast|Broken Open|2|rad|flat hexblast 7
cull|Beyond Saving|2|dmg|flat cull 5
hit|Weakness Spreads|2|dur|flat hexhit 8
stun|Buckling Knees|2|bld|flat x_hexd_stun 0.6`,
conduction: `
eff|Better Conductor|4|-|inc hexeff 8
rad|Wide Circuit|2|-|inc aoe 18; flat x_shk_arc 6
dur|Residual Charge|2|-|flat x_shk_linger 1.35
ail|Open Circuit|3|eff|flat ignite 6; flat freeze 4; flat shock 6
pen|Path of Least Resistance|2|eff|flat x_shk_bare 6
blast|Short Circuit|2|rad|flat hexblast 7
sky|Lightning Finds It|2|ail|flat stormcall 7
hit|Contact|2|dur|flat hexhit 8
dmg|Overload|2|pen|flat x_hexd_jolt 7`,
unravelling: `
eff|Loose Threads|4|-|inc hexeff 8
rad|Wide Unravelling|2|-|inc aoe 18; flat x_kill_infect 2
dur|Slow Undoing|2|-|flat x_hexd_hexon 2
dot|Pull the Stitch|2|eff|flat x_hexd_linger 1.4
pois|Seeping|2|dot|flat poison 15
blast|Come Apart|2|rad|flat hexblast 7
raise|Rethreaded|2|blast|flat echosummon 6
hit|Everything Frays|2|dur|flat hexhit 8
fast|Quick Undoing|2|dot|flat x_hexd_wither 22`,
lethargy: `
eff|Leaden Limbs|4|-|inc hexeff 8
rad|Wide Torpor|2|-|inc aoe 18; flat x_pack_numb 16
dur|Long Sleep|2|-|flat x_still_hexon 2
chill|Cold Sweat|2|eff|flat freeze 5; inc chilleff 10
safe|Slow Hands|2|eff|more taken -3
full|Unready|2|safe|flat x_full_double 13
blast|Heavy Fall|2|rad|flat hexblast 7
hit|Yawning|2|dur|flat hexhit 8
spd|Everyone Else is Slow|2|safe|inc speed 4; inc movespeed 3`,
};
