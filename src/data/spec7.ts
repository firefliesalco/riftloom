/** Trees of the third set of skills. Same notation as spec5.ts */
export const NEWER3: Record<string, string> = {
cinderhew: `
Hot Edge{dmg}|2|-|*burn double 10
Felling Blow{fin}|4|-|+tw_finish 35
Woodcutter{wood}|2|fin|+extra 1; !damage -8
Clear the Grove{grove}|1|wood|+extra 2; %aoe 15; !damage -14
Quick Hands{spd}|2|-|+w_rush 4
Long Haft{aoe}|2|-|+w_rim 17
Wall of Fire{wave}|3|fin|+tw_firewave 1
Backdraft{back}|1|wave|+tw_firewave 3; !damage -12
Kindling{ign}|4|dmg|+ignite 12; %damage 8 ignite
Spreading Fire{prol}|2|ign|+prolif 1.3
Bonfire{bon}|2|prol|*burn star 11
Burning Ground{grd}|2|wave|+ground 1.5
Aftershock{after}|2|grove|+aftershock 26
Temper{crit}|2|spd|*crit pool 8
Quenched{cm}|2|crit|+w_heart 10
White Heat{white}|2|cm|*crit scald 12
Sap{leech}|2|dmg|*burn mend 2
Rings of Years{years}|2|leech|*kill mend 2
Heavy Axe{stun}|2|aoe|+stunhit 36; *stn swell 20
Topple{top}|2|stun|*rare stun 0.6
Splitting Wedge{exp}|2|ign|+expose 5
Heartwood{heart}|2|exp|*stn quake 27
Charcoal{void}|1|dmg|+conv_fire_void 60; +poison 25
Soot{soot}|2|void|*pois mist 10
Frostbitten Axe{cold}|1|spd|+conv_fire_cold 100; +freeze 12
Winter Fuel{fuel}|2|cold|*froz nova 12
Lightning-Struck{light}|1|spd|+conv_fire_light 100; +shock 20
Forked Trunk{ft}|2|light|*shk arc 11
Bark{bark}|3|years|*hurt brace 6
Rooted{root}|2|bark|*still shield 3
Stride{stride}|2|spd|*move hasten 9
Finish It{cull}|2|heart|+cull 5
Drag Them In{pull}|2|aoe|+pull 1.5
Thick of It{thick}|2|pull|*pack pool 9
Third Beat{beat}|2|fin|*third quake 13
Flying Chips{chips}|2|beat|*pack blades 11
Fresh Edge{fresh}|2|stride|*fresh swell 11
Easy Swing{cost}|3|spd|%cost -9; *kill sip 1
Pitch{pitch}|2|soot|*kill leave 3
Mighty Blow{big}|2|top|+tw_big 26`,
rimeneedle: `
Cold Points{dmg}|2|-|*emb double 60
Handful{proj}|3|-|+proj 1; !damage -10
Porcupine{porc}|1|proj|+proj 3; !damage -22; %cost 35
Quick Loose{spd}|2|-|*emb hasten 10
Deep Set{deep}|4|-|+tw_deepburst 16
Eager Ice{less}|1|deep|+tw_less 1; !damage -4
Hair Trigger{hair}|1|less|+tw_less 2; !aoe -20
Splinters{shrap}|3|deep|+tw_shrap 2
Hedgehog{hedge}|1|shrap|+tw_shrap 8; !damage -8
Wide Burst{aoe}|2|deep|*froz nova 7
Aftershock{after}|2|aoe|+aftershock 25
Ice Patch{grd}|2|aoe|+ground 1.4
Freezing Wounds{frz}|4|dmg|+freeze 5; %chilleff 6
Brittle{shat}|2|frz|+shatter 35
Glass Skin{glass}|2|shat|*froz bare 7
Bare the Wound{exp}|2|frz|+expose 5
Straight Through{prc}|2|proj|+pierce 1
Skipping Needle{chain}|2|prc|+chain 1; !damage -5
Forked Icicle{fork}|1|prc|+fork 1; !damage -5
Threading{seek}|1|porc|+homing 1; !damage -6
Back Through{ret}|1|chain|+ret 1; !damage -10
Keen Tip{crit}|2|spd|*crit bolts 6
Nerve{cm}|2|crit|*emb frz 0.6
Acupuncture{acu}|2|cm|*crit gash 10
Long Draw{far}|3|spd|+farshot 11
Marked Vein{vein}|2|far|*far mark 6
Whistle{wind}|2|far|*far lance 13
Venom Drip{void}|1|spd|+conv_cold_void 100; +poison 35
Hemlock{hem}|2|void|*pois wither 7
Hot Needles{fire}|1|spd|+conv_cold_fire 100; +ignite 25
Cautery{caut}|2|fire|*burn double 12
Copper Needles{light}|1|spd|+conv_cold_light 100; +shock 20
Ground Wire{gw}|2|light|*shk star 12
Icicle Rain{rain}|2|hedge|*sixth bolts 6
Pinned{pin}|2|glass|*rare frz .5
Big Game{big}|2|vein|*rare stick 18
Coup de Grace{cull}|2|big|+cull 5
Blood on Snow{bld}|3|dmg|+bleed 12
Light Quiver{cost}|3|spd|%cost -9; *kill sip 1
Backstep{back}|2|cost|*hurt numb 14
Cold Hands{cold}|2|back|*still swell 9`,
thunderstep: `
Charged Edge{dmg}|2|-|*shk double 10
Another Step{more}|3|-|+extra 1; !damage -9
Everywhere{every}|1|more|+extra 3; !damage -20; %cost 30
Quickness{spd}|2|-|*crit quick 0.4
Thunderclap{wake}|4|-|+tw_wake 14
Rolling Thunder{roll}|1|wake|+tw_wake 60; !speed -10
Last Word{last}|4|more|+tw_last 30
Full Stop{full}|1|last|+tw_last 160; +extra -1
Long Legs{far}|3|spd|+tw_far2 1
Wide Arc{aoe}|2|wake|*pack arc 14
Splash of Light{spl}|3|aoe|+splash 14
Aftershock{after}|2|last|+aftershock 30
Scorched Prints{grd}|2|after|+ground 1.4
Live Wire{shk}|4|dmg|+shock 9; %shockeff 7
Conductor{cond}|2|shk|*shk arc 11
Overload{over}|2|cond|*shk nova 8
Forked{zap}|2|shk|+zap 10
Flash{crit}|2|spd|*crit bolts 6
Blinding{cm}|2|crit|*crit stun 0.6
Bolt from Nowhere{bolt}|2|cm|*crit star 11
First Strike{first}|3|far|+tw_firststrike 14
Fresh Trail{fresh}|2|first|*full double 12
Gone Again{gone}|3|spd|*hurt brace 6
Afterglow{glow}|2|gone|*move shield 4
Static Skin{static}|2|glow|*hurt nova 18
Borrowed Breath{leech}|2|dmg|*near shield 5
Heartbeat{heart}|2|leech|*kill quick .4
Hunter of Giants{boss}|2|over|*rare jolt 10
Finish{cull}|2|boss|+cull 5
Ember Step{fire}|1|spd|+conv_light_fire 100; +ignite 25
Firewalk{walk}|2|fire|*burn quake 13
Ghost Step{void}|1|spd|+conv_light_void 100; +poison 35
Haunt{haunt}|2|void|*pois shade 6
Skate{cold}|1|spd|+conv_light_cold 100; +freeze 12
Black Ice{ice}|2|cold|*froz blades 11
Crowd Work{crowd}|2|spl|+w_many 4
Into the Thick{thick}|2|crowd|*pack nova 11
Fury{fury}|2|first|*kill fury 14
Light Feet{cost}|3|spd|%cost -9; *kill sip 1
Hammer Down{stun}|2|full|+stunhit 42; *stn jolt 12`,
millstone: `
Heavy Stone{dmg}|2|-|*stn double 33
Pair of Stones{two}|2|-|+extra 1; !damage -28
Landslide{slide}|1|two|+extra 2; !damage -28; %cost 40
Downhill{roll}|4|-|+tw_roll 5
Unstoppable{unst}|1|roll|+tw_roll 22; %duration 30; !damage -15
Great Stone{aoe}|2|-|*pack stun 0.6
Quick Push{spd}|2|-|*kill hasten 6
Long Road{dur}|2|roll|*far quake 13
Short Fuse{short}|1|brk|!duration -40; +tw_break 90
Come Apart{brk}|3|dmg|+tw_break 26
Rubble{rub}|2|brk|+tw_rubble 3
Shrapnel{shrap}|1|rub|+tw_rubble 6; !damage -6
Lodestone{seek}|2|dur|+tw_seek 1.2
Hound of Stone{hound}|1|seek|+tw_seek 3; !damage -8
Greased{fast}|3|spd|%damage 8; *fresh hasten 9
Every Way{ring}|1|slide|+ring 1; +extra 1; !damage -12
Flattened{stun}|2|dmg|+stunhit 27; *stn draw 4
Under the Wheel{under}|2|stun|*near gash 19
Crushed Bones{bld}|3|dmg|+bleed 12; %damage 10 bleed
Red Road{red}|2|bld|*bld quake 13
Aftershock{after}|2|aoe|+aftershock 26
Burning Track{grd}|2|after|+ground 1.5
Fault Line{exp}|2|stun|+expose 5
Flint{crit}|2|spd|*crit spikes 13
Sharp Side{cm}|2|crit|*wall nova 22
Spark Stone{ss}|2|cm|*crit lance 11
Molten Core{fire}|1|spd|+conv_phys_fire 100; +ignite 25
Slag{slag}|2|fire|*burn pool 9
Glacier{cold}|1|spd|+conv_phys_cold 100; +freeze 12
Moraine{mor}|2|cold|*froz spikes 13
Meteorite{void}|1|spd|+conv_phys_void 100; +poison 35
Starstone{star}|2|void|*pois star 12
Thunderstone{light}|1|spd|+conv_phys_light 100; +shock 20
Struck Twice{twice}|2|light|*shk double 11
Grist{grist}|2|under|*kill leave 3
Boss Breaker{boss}|2|exp|*rare bare 8
Gathered Moss{moss}|2|dur|*still shield 3
Behind the Stone{behind}|3|moss|*hurt brace 6
Easy Slope{cost}|3|spd|%cost -9; *kill sip 1
Drag{pull}|2|grist|*pack draw 1
Wear Them Down{wear}|2|red|+w_fifth 25`,
blacktide: `
Dark Water{dmg}|2|-|*hexd wither 22
Undertow{pull}|2|-|+pull 2
Deeper{deep}|3|-|+tw_fathom 1
Trench{trench}|1|deep|+tw_fathom 4; !duration -20
Abyss{abyss}|3|deep|+tw_abyss 5
Floodplain{aoe}|2|-|*pack draw 4
Second Pool{two}|1|aoe|+extra 1; !damage -10
Archipelago{arch}|1|two|+extra 2; !damage -14
Slow Ebb{dur}|2|-|*rest leave 3
Quick Pour{spd}|2|-|*other hasten 10
Rising{crawl}|3|dur|+tw_crawl .6
Tidal{tidal}|1|crawl|+tw_crawl 2.4; !aoe -12
Drowned{drown}|3|abyss|+tw_drown 14
Mass Grave{grave}|2|drown|*kill shade 7
Black Algae{pois}|3|dmg|+poison 14
Bloom{bloom}|2|pois|*pois venom 1
Red Tide{bld}|1|dmg|+conv_void_phys 60; +bleed 20
Boiling{fire}|1|dmg|+conv_void_fire 100; +ignite 20
Oil Slick{oil}|2|fire|*burn pool 7
Frozen Sea{cold}|1|dmg|+conv_void_cold 100; +freeze 10
Pack Ice{pack}|2|cold|*froz spikes 10
Electric Eels{light}|1|dmg|+conv_void_light 100; +shock 16
Storm Surge{surge}|2|light|*shk bolts 5
Salt{exp}|3|pois|+expose 5
Rot{rot}|2|salt|*pois linger 1.5
Soaked{salt}|2|exp|*third bare 4
Cold Depths{chill}|2|pull|*third numb 8
Hypothermia{hyp}|2|chill|*sick numb 16
Leviathan{lev}|2|abyss|*rare bare 8
Maw{maw}|2|lev|+cull 5
Full Moon{moon}|2|spd|*third star 11
Spring Tide{spring}|2|moon|*fresh swell 9
Driftwood{drift}|3|dur|*hurt brace 6
Safe Harbour{harb}|2|drift|*still shield 3
Lighthouse{light2}|2|harb|*brim lance 8
Crowded Shore{crowd}|2|aoe|*pack nova 15
Whispers{hex}|2|crowd|+hexhit 14
Wellspring{cost}|3|spd|%cost -9; *kill sip 1
Hungry Water{hung}|2|cost|*kill mend 2
Salt Wounds{sw}|2|rot|*third wither 7`,
twincoils: `
High Voltage{dmg}|2|-|*shk double 10
Third Coil{more}|3|-|+extra 1; !damage -5
Coil Field{field}|1|more|+extra 4; !damage -18; %cost 30
Humming{spd}|2|-|*other hasten 10
Chorus{chor}|4|more|+tw_chorus 5
Stray Sparks{stray}|2|-|+tw_stray 1
Tangle{tangle}|1|stray|+tw_stray 3; !damage -14
Copper Core{dur}|2|-|*rest swell 20
Wide Arc{aoe}|2|stray|*pack arc 14
Discharge{dis}|2|dur|+tw_dis 80
Overload{over}|1|dis|+tw_dis 300; !duration -35
Skipping Sparks{chain}|2|stray|+chain 1
Aftershock{after}|2|dis|+aftershock 28
Scorched Earth{grd}|2|after|+ground 1.5
Shocking{shk}|4|dmg|+shock 9; %shockeff 7
Grounded{gnd}|2|shk|*shk mark 6
Conductive{cond}|2|gnd|*shk bare 7
Insulation{exp}|2|shk|+expose 4
Flicker{crit}|2|spd|*crit star 14
Surge{cm}|2|crit|*crit stun 0.6
Arc Flash{flash}|2|cm|*crit nova 9
Unlucky Current{luck}|2|crit|+lucky 24
Fire Hazard{fire}|1|dmg|+conv_light_fire 100; +ignite 22
Short Circuit{sc}|2|fire|*burn star 10
Superconductor{cold}|1|dmg|+conv_light_cold 100; +freeze 9
Cold Coil{cc}|2|cold|*froz arc 9
Dark Current{void}|1|dmg|+conv_light_void 100; +poison 30
Leak{leak}|2|void|*pois mist 8
Magnet{pull}|2|aoe|*pack draw 1
Iron Filings{iron}|2|pull|*pack tie 21
Paralysis{stun}|2|exp|+stunhit 21; *stn arc 24
Defibrillate{defib}|2|stun|*rare stun .4
Lightning Rod{rod}|2|cond|*rare jolt 10
Fused{cull}|2|rod|+cull 4
Safe Distance{far}|2|dur|*far double 9
Fence{fence}|3|far|*hurt brace 6
Battery{bat}|2|fence|*still shield 3
Quick Planting{fresh}|2|spd|*fresh hasten 10
Stockpile{cost}|3|spd|%cost -9; *kill sip 1
Sixth Sense{six}|2|field|*sixth bolts 5
Transformer{trans}|1|chor|+conv_light_phys 60; +bleed 25`,
barrowking: `
Heavy Hands{dmg}|2|-|*stn double 33
Full Belly{feast}|4|-|+tw_feast 1
Second Stomach{maw}|2|feast|+tw_maw 3
Bottomless{deep}|1|maw|+tw_maw 9; !minionspeed -15
Quarry Stone{life}|2|-|*kill brace 8
Long Stride{spd}|2|-|*kill hasten 6
Earthshaker{quake}|4|dmg|+tw_quake 22
Wide Ruin{wide}|3|quake|+tw_wide 14
Avalanche{ava}|1|wide|+tw_wide 40; +tw_quake 60; !minionspeed -20
Loose Bones{retch}|2|quake|+tw_retch 2
Ossuary{oss}|1|retch|+tw_retch 5; !damage -10 minion
Last Meal{grave}|3|life|+tw_grave 25
Body of Bodies{body}|3|feast|+tw_golem 12
One Great Grave{one}|1|body|+tw_golem 45; !minionlife -20
Reach{aoe}|2|dmg|*pack quake 16
Dazed{stun}|2|quake|+stunhit 27; *stn quake 27
Under Its Heel{heel}|2|stun|*sixth stun 0.6
Fault Lines{after}|2|wide|+aftershock 26
Broken Ground{grd}|2|after|+ground 1.5
Marrow Seep{bld}|3|dmg|+bleed 14; %damage 10 bleed
Red Tally{red}|2|bld|*bld quake 12
Pyre King{fire}|1|spd|+conv_phys_fire 100; +ignite 28
Slag Tears{slag}|2|fire|*burn pool 8
Glacier King{cold}|1|spd|+conv_phys_cold 100; +freeze 12
Permafrost Heart{perm}|2|cold|*froz spikes 11
Hollow King{void}|1|spd|+conv_phys_void 100; +poison 35
Tomb Air{tomb}|2|void|*pois mist 8
Thunder King{light}|1|spd|+conv_phys_light 100; +shock 22
Lightning in the Stone{lis}|2|light|*shk star 11
Hard to Bury{hard}|2|grave|+echosummon 8
Shield of the Dead{shield}|3|life|!taken -2; +block 1
Shared Strength{you}|1|shield|+minionyou 40
Giant Killer{boss}|2|heel|*rare bare 8
Crowd Pleaser{crowd}|2|aoe|*pack shove 4
Cracked Skulls{crit}|2|spd|*crit nova 13
Grave Tithe{tithe}|2|deep|*kill mend 1.3`,
};
