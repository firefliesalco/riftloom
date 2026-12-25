/** further branches for every active skill, and the whole trees of auras and hexes. Same format as spec.ts: key|Name|max|parents|mods per point */
export const MORE: Record<string, string> = {
emberlance: `
heavy|Great Lance|1|hot|more damage 40; more speed -20; more aoe 20
fork|Forked Flame|2|needle|flat fork 1; more damage -5
skip|Skipping Fire|1|fork|flat chain 2; more damage -12
far|Long Throw|2|needle|flat farshot 16
muzzle|Muzzle Flash|1|wide|flat pointblank 45; inc aoe 15
bank|Banked Embers|2|haste|flat seals 1
black|Black Flame|1|inferno,prolif|flat conv_fire_void 60; flat poison 30; flat spread 1
home|Homeward Fire|1|seek|flat ret 1`,
hailspine: `
great|Glacial Lance|1|sharp|more damage 42; more speed -20
fork|Splitting Path|2|drill|flat fork 1; more damage -5
seek|Cold Seeker|1|back|flat homing 1; more damage -6
wake|Frozen Wake|2|frz|flat ground 1.2
bite|Frostbite|2|frz|flat expose 5
seal|Hoarfrost Seals|2|haste|flat seals 1
twin|Reflection in Ice|1|haste|flat mirage 18
thaw|Scalding Thaw|1|jag,far|flat gain_cold_fire 22; flat ignite 25`,
soulseekers: `
hvy|Heavy Hearts|1|hung|more damage 38; more speed -18
rend|Parting|2|chain|flat split 2; more damage -6
cull|Last Rites|2|feed|flat cull 5
raise|Refused Rest|2|harvest|flat echosummon 6
grd|Haunted Ground|2|cloud|flat ground 1.2
fever|Fever Dream|1|quick|flat conv_void_fire 60; flat ignite 30; flat prolif 1.5
mark|Omen|2|hex|inc hexeff 8; more damage 6 ?vhexed
crit|Cruel Whispers|4|quick|inc crit 20; flat critmulti 5`,
stormweb: `
single|Lone Bolt|1|volt|more damage 45; more speed -18
wide|Loose Weave|2|chain|inc projspeed 15; inc damage 8
seal|Stored Charge|2|haste|flat seals 1
crits|Flashover|2|sky,cm|more damage 8 ?crit
paral|Paralysis|2|shk|flat stunhit 42
echo|Repeater|1|haste|flat echo 1; more damage -22; more speed 15
dark|Black Lightning|1|pen|flat conv_light_void 60; flat poison 30; flat souls 1
cloud|Static Field|2|dis|flat ground 1.2`,
starfall: `
prec|Precise Descent|1|fast|more damage 30; more aoe -30
echo|Falling Twice|1|fast|flat echo 1; more damage -24; more speed 12
seal|Held Heavens|2|fast|flat seals 1
void|Dead Star|1|pull|flat conv_fire_void 60; flat poison 35; flat souls 1
expl|Extinction|2|embers|flat explode 14
hex|Portent|2|stun|flat hexhit 14
cull|Judgement Day|2|third|flat cull 6
storm|Thunderstone|1|crit|flat conv_fire_light 60; flat zap 22`,
winterring: `
pt|Frostheart|1|cold|more damage 28 ?still; more speed -8
echo|Twofold Ring|1|haste|flat echo 1; more damage -22; more speed 15
seal|Stored Winter|2|haste|flat seals 1
kn|Repelling Cold|1|rad|flat knock 2; more taken -4
draw|Drawing Cold|1|rad|flat pull 2.5
cont|Contagious Cold|2|hyp|flat expose 5
ward|Ice Over|2|guard|more damage 7 ?ward
light|Aurora|1|cm|flat conv_cold_light 60; flat shock 30; flat shockblast 3`,
tempestorb: `
solo|Perfect Storm|1|volt|more damage 35; more speed -12
seal|Storms in Waiting|2|rate|flat seals 1
burst|Popping Air|2|zap|flat burst 9
hex|Oppressive Sky|2|slow|flat hexhit 10
grd|Drenched Earth|2|orbit,rad|flat ground 1.4
frost|Blizzard Core|1|slow|flat conv_light_cold 60; flat freeze 14; flat shatter 40
pen|Grounded Air|3|shk|flat pen 4
sky|Overcast|2|crit|flat stormcall 10`,
eventhorizon: `
one|Singularity|1|dmg|more damage 40; more aoe -25
cull|No Way Back|2|dmg|flat cull 6
expl|Hollowed Out|2|col|flat explode 16
raise|From the Other Side|2|souls|flat echosummon 8
slow|Time Thins|2|pull|inc chilleff 15; flat gain_void_cold 12
fire|Burning Rim|1|exp|flat conv_void_fire 60; flat ignite 40; flat prolif 2
ward|Borrowed Mass|2|dur|flat wardkill 6; flat ward 14
seal|Folded Space|1|cdr|flat seals 1`,
creepingrot: `
conc|Concentrated Rot|1|dmg|more damage 32 dot; more aoe -25
long|Old Sickness|1|dur|inc duration 60; more damage -8 dot
crit|Fatal Dose|1|fast|inc ailspeed 40; more duration -20
souls|Restless Dead|2|expl|flat souls 1
ward|Carrion Shell|2|leech|flat wardkill 5; more damage 5 ?ward
cold|Cold Rot|1|haste|flat conv_void_cold 100; flat freeze 15; flat shatter 40
cull|Mercy|2|vir|flat cull 5
min|Plague Bearers|2|minion|flat echosummon 4; flat minionexplode 14`,
cinderbeam: `
lance|Needle of Light|1|dmg|more damage 30; more aoe -30
still|Rooted Stance|2|ramp|more damage 9 ?still
prol|Spreading Fire|2|ign|flat prolif 1.4
expl|Vaporise|2|boom|flat explode 14
leech|Drinking Flame|2|mana|flat leech 0.4
void|Dark Ray|1|split|flat conv_fire_void 60; flat poison 20
storm|Arc Ray|1|split|flat conv_fire_light 60; flat zap 16
cull|Cauterise|2|melt|flat cull 5`,
rimewave: `
one|Great Floe|1|dmg|more damage 35; more speed -15; more aoe 15
seal|Held Tide|2|haste|flat seals 1
echo|Second Tide|1|haste|flat echo 1; more damage -22; more speed 12
pull|Undertow|2|wide|flat pull 1.6
exp|Exposure|2|hyp|flat expose 5
light|Storm Surge|1|cm|flat conv_cold_light 60; flat shock 25; flat zap 15
bld|Red Ice|2|phys|flat bleed 18; inc damage 10 bleed
blast|Frozen Burst|2|end|flat burst 10`,
razorhalo: `
few|Heavy Blades|1|dmg|more damage 40; flat stages -2
wide|Wide Orbit|1|rad|more aoe 40; more damage -10
near|Close Shave|2|rate|more damage 1.5 ?near
spl|Glancing Cuts|2|throw|flat burst 7
fire|Forge-Hot|1|dur|flat conv_phys_fire 60; flat ignite 25; flat prolif 1.5
cold|Icicle Ring|1|dur|flat conv_phys_cold 60; flat freeze 10; flat shatter 40
cull|Beheading|2|cm|flat cull 5
leech|Thirsting Steel|2|bld|flat leech 0.4`,
galeshot: `
one|Sniper's Breath|1|dmg|more damage 45; more speed -20
near|Point Blank|1|more|flat pointblank 45
seek|Hunting Wind|1|ret|flat homing 1; more damage -6
fork|Forked Wind|2|prc|flat fork 1; more damage -4
seal|Nocked and Ready|2|rate|flat seals 1
mir|Wind Double|1|echo|flat mirage 18
ice|Frost Arrows|1|crit|flat conv_phys_cold 60; flat freeze 12; flat shatter 45
mov|Loose on the Run|2|rate|more damage 7 ?moving; inc movespeed 3`,
blightshot: `
one|Deadly Dose|1|dmg|more damage 36; more speed -18
pt|Stewing Pools|1|dur|more damage 18 dot; more duration 40; more speed -10
seal|Quivering Vials|2|rate|flat seals 1
seek|Drawn to Warmth|1|more|flat homing 1; more damage -6
perp|Bitter Root|2|pois|more damage 1 ?vperpoison
raise|Fungal Hosts|2|cloud|flat echosummon 7
fork|Forking Vapour|2|split|flat fork 1; more damage -5
cull|Merciful Dose|2|hit|flat cull 5`,
skyquiver: `
one|Falling Spear|1|dmg|more damage 34; more speed -14
seal|Held Volley|2|rate|flat seals 1
echo|Again|1|rate|flat echo 1; more damage -22; more speed 12
wind|Storm Rain|1|crit|flat conv_phys_light 70; flat shock 25; flat zap 14
pull|Funnel|2|rad|flat pull 1.6
hex|Sky's Curse|2|stun|flat hexhit 12
exp|Pinned Open|2|stun|flat expose 5
expl|Red Weather|2|bb|flat explode 14`,
boneguard: `
few|Chosen Dead|1|dmg|more damage 45 minion; more minionlife 30; flat minions -2
spd2|Death March|1|spd|more minionspeed 20; more minionlife -20
guard|Bone Wall|2|life|more taken -3; flat block 2
zap|Galvanised Bone|1|crit|flat conv_phys_light 60; flat shock 25; flat zap 14
ice|Frozen Marrow|1|splash|flat conv_phys_cold 60; flat freeze 10; flat shatter 40
spread|Contagion Carriers|2|pois|flat spread 1; inc damage 10 poison
raise|They Rise Again|2|boom|flat echosummon 9
cull|No Quarter|2|bld|flat cull 5`,
spiritchoir: `
solo|Soloist|1|dmg|more damage 45 minion; flat minions -1
split|Broken Chord|2|prc|flat split 2; more damage -6 minion
home|Beckoning|1|ch|flat homing 1
exp|Dissonance|2|frz|flat expose 5
heal|Lullaby|2|life|flat lifekill 6; flat wardkill 6
hex|Dirge|2|spd|flat hexhit 10; inc hexeff 6
souls|Voices Below|2|void,boom|flat souls 1
yours|Sing Along|1|crit|flat minionyou 40`,
rendarc: `
one|Two-Handed Swing|1|dmg|more damage 38; more speed -18; more aoe 12
echo|Backhand|1|rate|flat echo 1; more damage -22; more speed 15
throw|Thrown Edge|1|blades|flat tw_blades 4; more damage -10
near|Press In|2|rad|more damage 1.5 ?near
par|Riposte|2|leech|flat block 2; more damage 8 ?hurt
cold|Winter's Edge|1|crit|flat conv_phys_cold 70; flat freeze 14; flat shatter 45
void|Hollow Edge|1|ex|flat conv_phys_void 70; flat poison 40; flat souls 1
light|Lightning Edge|1|fury|flat conv_phys_light 70; flat shock 20; flat zap 18`,
maelstrom: `
one|Slow and Terrible|1|dmg|more damage 40; more speed -20; more aoe 15
far|Reach Beyond|1|rad|more aoe 35; more damage -10
after|Whirlwind's Wake|2|shock|flat aftershock 20
void|Hollow Spiral|1|pull|flat conv_phys_void 70; flat poison 25; flat poisoncloud 2
fury|Battle Trance|2|ramp|flat furykill 9
blood|Paid in Blood|1|leech|flat blood 1; more damage 16
bb|Red Rain|2|bld|flat bleedburst 5
cull|Reaper|2|crit|flat cull 5`,
earthsplitter: `
one|One Great Blow|1|dmg|more damage 45; more speed -22
echo|Doubled Blow|1|rate|flat echo 1; more damage -20; more speed 10
seal|Pent-Up Force|2|rate|flat seals 1
light|Thunder Below|1|fis|flat conv_phys_light 70; flat shock 25; flat shockblast 3
void|Open Grave|1|after|flat conv_phys_void 70; flat poison 40; flat souls 1
pull|Collapse Inward|2|rad|flat pull 1.8
arm|Weight of Iron|2|grit|more damage 2 ?perarmour
cull|Bury Them|2|st2|flat cull 6`,
thunderstrike: `
one|Bolt from Nowhere|1|dmg|more damage 40; more speed -18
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
dmg|Stoked|4|-|inc damage 10 fire
ign|Smouldering|3|-|flat ignite 8; inc damage 10 ignite
blast|Tinder|2|ign|flat igniteblast 5
trail|Walking Fire|1|ign|flat firetrail 2.5
pen|White Hot|3|dmg|flat pen 3 fire
allf|All to Ash|1|pen|flat gain_phys_fire 15; flat gain_cold_fire 15; flat gain_light_fire 15
life|Hearth|2|-|flat regenpct 0.4; flat res_fire 8
dot|Slow Burn|2|blast|inc ailspeed 8
min|Shared Warmth|2|life|inc damage 14 minion
risk|Burnout|1|dmg|more damage 18 fire; more taken 6`,
rimeveil: `
dmg|Deep Winter|4|-|inc damage 10 cold
frz|Hoarfrost|3|-|flat freeze 5; inc chilleff 8
pulse|Breath of Winter|1|frz|flat frostpulse 3
shat|Brittle World|2|frz|flat shatter 25
pen|Bitter Air|3|dmg|flat pen 3 cold
ward|Ice Veil|3|-|inc ward 8; flat res_cold 5
hold|Frozen Moment|1|ward|more taken -8 ?still
hit|Numbed|2|pulse,shat|more damage 7 ?vchilled
crit|Clear Ice|3|pen|inc crit 15
all|All to Ice|1|pen|flat gain_phys_cold 15; flat gain_fire_cold 15; flat gain_light_cold 15`,
stormpulse: `
dmg|Gathering Charge|4|-|inc damage 10 light
shk|Prickling Air|3|-|flat shock 6; inc shockeff 8
sky|Open Sky|3|shk|flat stormcall 7
dis|Chain Reaction|2|shk|flat shockblast 2
spd|Quickened|3|-|inc speed 3
run|Barely Touching|2|spd|inc movespeed 5; flat dodge 2
pen|Ionised|3|dmg|flat pen 3 light
crit|Static Sight|3|sky|inc crit 15
all|All to Storm|1|pen|flat gain_phys_light 15; flat gain_fire_light 15; flat gain_cold_light 15
wild|Unearthed|1|spd|more speed 10; more taken 6`,
gravewhisper: `
dmg|Louder Whispers|4|-|inc damage 10 void
pois|Grave Damp|3|-|flat poison 8; inc damage 10 poison
cloud|Open Tomb|2|pois|flat poisoncloud 1.6
raise|Uneasy Rest|2|pois|flat echosummon 6
mark|Thin Places|1|dmg|flat voidmark 14
pen|Hollowing|3|dmg|flat pen 3 void
dot|Patience|3|-|inc damage 10 dot; inc duration 5
life|Last Breath|2|dot|flat lifekill 6; flat wardkill 6
min|Kept Company|2|raise|inc damage 14 minion
all|All to Dust|1|pen|flat gain_phys_void 15; flat gain_fire_void 15; flat gain_cold_void 15`,
warbanner: `
dmg|Raised High|4|-|inc damage 10 attack
spd|Drumbeat|3|-|inc speed 3 attack
fury|Rally|3|spd|flat furykill 5
maxf|No Retreat|1|fury|flat maxfury 2
bld|Red Standard|2|dmg|flat bleed 12; inc damage 10 bleed
life|Hold the Line|3|-|inc life 3; inc armour 8
min|Follow Me|2|life|inc damage 14 minion; inc minionspeed 5
ramp|Unstoppable|1|fury|more damage 3 ?rampage
near|In the Press|2|dmg|more damage 1 ?near
stun|Thunder of Feet|2|bld|flat stunhit 30`,
bastion: `
arm|Thick Plate|4|-|inc armour 12
blk|Raised Shield|3|-|flat block 2
ele|Tempered|1|arm|flat armourele 35
grit|Dig In|2|blk|flat grithit 14
maxg|Immovable|1|grit|flat maxgrit 2
thorn|Spiked|3|arm|flat thorns 60
life|Stout|3|-|inc life 4
off|Weight Behind It|2|ele,thorn|more damage 1.5 ?perarmour
res|Sealed Plates|3|life|flat res_all 4
last|Not Today|1|life|flat phoenix 90`,
wardlight: `
ward|Brighter|4|-|inc ward 9
rec|Quick Mending|3|-|inc wardregen 12
kill|Gleaned Light|3|rec|flat wardkill 8
dmg|Shining|3|ward|more damage 5 ?ward
sp|Lit Page|2|dmg|inc damage 12 spell
less|Glass and Light|1|ward|more ward 25; more life -15
sup|Dispersal|3|-|flat spellblock 4
mana|Inner Lamp|2|sup|inc mana 8; inc manaregen 10
void|Against the Dark|2|sup|flat res_void 7
per|Radiance|1|sp|inc damage 6 ?perward`,
packbond: `
dmg|Pack Hunters|4|-|inc damage 10 minion
life|Kin|3|-|inc minionlife 14
more|One More|1|life|flat minions 1
spd|Run Together|3|-|inc minionspeed 6
you|One of Them|1|spd|flat minionyou 50
boom|Grief|2|life|flat minionexplode 14
guard|Between You and Them|2|life|more taken -3
crit|Go for the Throat|3|dmg|inc crit 15; flat critmulti 5
raise|Always More|2|boom|flat echosummon 6
per|Strength in Numbers|1|dmg|inc damage 3 ?perminion`,
exactitude: `
crit|Trained Eye|4|-|inc crit 14
mult|Follow Through|4|-|flat critmulti 7
ins|Moment of Clarity|2|crit|flat insightcrit 9
maxi|Third Eye|1|ins|flat maxinsight 2
twice|Same Place Twice|2|mult|flat twicecrit 6
sky|Called Shot|2|crit|flat stormcall 6
dot|Fine Poison|1|mult|flat critlife 50
cull|Finishing Eye|2|twice|flat cull 4
pen|Gaps in the Plate|3|crit|flat pen 3
calm|Steady|1|maxi|more damage 14 ?still`,
bloodpact: `
leech|Open Vein|3|-|flat leech 0.25
low|Desperation|3|-|more damage 6 ?lowlife
bld|Bloodletting|3|leech|flat bleed 10; inc damage 10 bleed
burst|Red Harvest|2|bld|flat bleedburst 5
life|Thick Blood|3|-|inc life 4
regen|Slow Knit|2|life|flat regenpct 0.4
turn|Blood to Light|1|leech|flat lifetoward 1; inc ward 20
per|Vital Force|1|life|inc damage 5 ?perlife
hurt|Lash Out|2|low|inc damage 20 ?hurt
rec|Quick Clot|2|regen|inc recovery 8`,
// ------------------------------------------------------------------ hexes: shape and strength of the hex, and what the hero gains against the hexed
frailty: `
eff|Deeper Frailty|4|-|inc hexeff 8
rad|Wide Ruin|3|-|inc aoe 15
dur|Lingering Weakness|3|-|inc duration 15
bld|Thin Skin|3|eff|flat bleed 10; inc damage 12 bleed
dmg|Exploit|2|eff|more damage 6 ?vhexed
blast|Broken Open|2|rad|flat hexblast 7
cull|Beyond Saving|2|dmg|flat cull 5
hit|Weakness Spreads|2|dur|flat hexhit 8
stun|Buckling Knees|2|bld|flat stunhit 30`,
conduction: `
eff|Better Conductor|4|-|inc hexeff 8
rad|Wide Circuit|3|-|inc aoe 15
dur|Residual Charge|3|-|inc duration 15
ail|Open Circuit|3|eff|flat ignite 6; flat freeze 4; flat shock 6
pen|Path of Least Resistance|2|eff|flat pen 4
blast|Short Circuit|2|rad|flat hexblast 7
sky|Lightning Finds It|2|ail|flat stormcall 7
hit|Contact|2|dur|flat hexhit 8
dmg|Overload|2|pen|more damage 6 ?vhexed`,
unravelling: `
eff|Loose Threads|4|-|inc hexeff 8
rad|Wide Unravelling|3|-|inc aoe 15
dur|Slow Undoing|3|-|inc duration 15
dot|Pull the Stitch|3|eff|inc damage 12 dot
pois|Seeping|2|dot|flat poison 15
blast|Come Apart|2|rad|flat hexblast 7
raise|Rethreaded|2|blast|flat echosummon 6
hit|Everything Frays|2|dur|flat hexhit 8
fast|Quick Undoing|2|dot|inc ailspeed 8`,
lethargy: `
eff|Leaden Limbs|4|-|inc hexeff 8
rad|Wide Torpor|3|-|inc aoe 15
dur|Long Sleep|3|-|inc duration 15
chill|Cold Sweat|2|eff|flat freeze 5; inc chilleff 10
safe|Slow Hands|2|eff|more taken -3
full|Unready|2|safe|more damage 8 ?vfull
blast|Heavy Fall|2|rad|flat hexblast 7
hit|Yawning|2|dur|flat hexhit 8
spd|Everyone Else is Slow|2|safe|inc speed 4; inc movespeed 3`,
};
