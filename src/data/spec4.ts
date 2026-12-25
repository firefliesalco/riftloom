/** The outer half of every existing skill's tree. One line a node: Name|max|grows from|modifiers per point.
 *  "^" is the line above, "^2" the one above that. Modifiers: +flat %increased !more, and "*crit nova 10" is a knack (sim/knacks.ts): on a Critical Strike, a ring for 10% Damage */
export const OUTER: Record<string, string> = {
emberlance: `
Ashen Verdict|3|heavy|*rare star 14
Slow Fuse|2|^|*full quake 22
Coals Underfoot|3|third|*pack pool 9
Bellows|3|bank|*third hasten 6
Every Spark Counts|1|^|+tw_gather 12; +proj 1; !damage -10
Flare Path|2|skip|*far lance 14
Wick and Tallow|3|wake|*burn scald 14
Boil Over|2|inferno|*burn wither 9
Cinder Cloak|2|wide|*hurt nova 22
Duellist's Flame|3|crit|!damage 5 ?valone
Kiln|2|^|%damage 14 ?still
Fan the Flames|3|haste|*kill hasten 5
Backdraft|1|muzzle|*near shove 3; !damage 8 ?vnear
Fire Finds a Way|2|seek|*lone again 16
Bonfire Night|3|rain|*kill bolts 5
Light Hands|3|trail|%cost -8; %damage 6 ?fullmana
Phlogiston|1|blue|+gain_fire_light 25; +shock 20
Searing Script|2|ign|*sixth bare 5
Old Flame|2|prolif|%duration 14; %damage 10 dot
Overture in Red|2|far|*fresh swell 14
Sure Aim|3|trail|%projspeed 10; +critmulti 6
Last Ember|1|black|*weak double 40`,
hailspine: `
Snowblind|3|frz|*pack numb 7
Pins and Needles|1|more|+tw_gather 14; !damage -6
Crackling Trail|2|wake|*froz spikes 14
Cold Reading|3|crit|*crit mark 5
Six-Pointed Star|3|storm|*sixth nova 14
Frozen Tears|2|twin|*third blades 12
Whiteout|1|^|*fresh rift 40; !damage 6 ?fresh
Black Frost|2|bite|*froz bare 5
Hold Fast|2|great|*rare frz .5
Sheer Ice|3|far|!damage 5 ?vfar
Tinkling|2|fractal|*kill arc 10
Rime on the Blade|3|jag|*bld gash 16
Ice Age|2|chainshat|%chilleff 15; %duration 12
Numb Fingers|3|haste|%cost -8; %speed 3
Frost Giant|1|^|!damage 22 ?vboss; !speed -8
Meltwater|3|thaw|*move sip 1.2
Cold Shoulder|2|sharp|*near shield 4
Breath Held|2|seal|*still swell 14
Icebreaker|2|shat|*froz double 16
Cutting Wind|3|drill|%projspeed 9; %damage 6
Glass Menagerie|2|fork|*kill shade 7`,
soulseekers: `
Crowded Grave|3|more|*near mist 9
Whisper Campaign|2|mark|*sixth mark 9
Closing Ranks|1|swarm|+tw_gather 16; !damage -8
Bitter Company|3|hvy|*lone double 12
Borrowed Breath|2|leech|*kill mend 1.5
Marsh Lights|3|long|*far star 12
Old Grievances|2|cull|*weak wither 12
Second Sight|2|crit|*crit mind 14
Mourners|2|raise|*rare shade 14
Cold Hands|2|cold|*froz draw 2
Ferryman's Fee|3|quick|*kill sip 1.5; %cost -4
Nine Nights|2|burst|*third mist 16
Hollow Bones|1|rend|%projspeed 25; !damage 10 ?vfull
Drowned Bells|2|fever|*burn quake 14
Unfinished Business|2|harvest|*kill again 14
Dirge|3|pois|*pois venom 1
Long Memory|3|spread|!damage 4 ?vailing
Grave Goods|2|grd|*full fury 15
No Rest|1|ch2|!speed 14; !damage -5
Shroud|2|leech|*hurt brace 6
Cold Comfort|2|chain|%duration 12; %damage 10 ?lowlife`,
stormweb: `
Lightning Never Forgets|1|chain|+tw_circuit 2; !damage -8
Bright Idea|3|crit|*crit jolt 6
St Elmo's Fire|2|cloud|*shk pool 10
Wet Stone|3|pen|*shk double 11
Kite and Key|2|seal|*far spite 14
Rolling Dark|2|dark|*kill mist 9
Paid in Sparks|3|haste|%cost -9; *brim hasten 4
Hair on End|2|shk|!damage 7 ?vshocked
Crossed Wires|2|echo|*other arc 16
Ground State|2|^|*near stun .4
Eye of It|1|storm|*pack rift 45
Forked Tongue|3|fork|+gain_light_void 8; %damage 5
Late Thunder|3|single|*rare quake 18
White Noise|2|paral|*sixth stun .4
Overtone|2|over|*shk nova 10
Closed Loop|1|rehit|+chain 3; !damage -8
Skin Effect|2|dis|*hurt arc 24
Bottled|2|orb|*kill star 10
Clear Air|3|cm|%crit 20 ?fullmana
Slow Discharge|2|wide|%duration 15; %shockeff 12
Rainmaker|2|sky|*third numb 9`,
starfall: `
Second Coming|1|mass|+tw_twinfall 45
Doom and Gloom|2|hex|*sixth mark 8
Glass Desert|3|burn|*pack scald 12
Night Without End|1|void|*kill rift 24
Wishing Hour|2|seal|*fresh star 16
Aim for the Heart|3|prec|!damage 5 ?valone
Shockfront|2|after|*pack shove 2
Sky Hunger|3|pull|*far draw 2
Falling Glass|2|ice|*froz arc 14
Low Orbit|1|echo|%duration 20; %speed 6; %damage 12 ?moving
Cratered|2|embers|*full quake 14
Lodestar|2|crit|*crit swell 9
Iron Rain|3|phys|*bld spikes 13
Smoke Signals|3|fast|%cost -7; *third sip 2
Ash Cloud|2|ign|*burn mist 13
Stargazer|2|crit|!damage 6 ?still
Meteoric Iron|2|stun|*hurt brace 7
Embers of the First|3|expl|*kill bolts 4
End of Days|1|cull|!damage 24 ?vboss; !aoe -10
Bright Omen|2|storm|*crit jolt 7
Burial Mound|2|hell|%duration 16; %damage 12 dot`,
winterring: `
Breath In|1|after|+tw_inward 45
Quiet Snow|3|pt|*still nova 13
Icicle Crown|2|spikes|*third blades 14
Cold Snap|3|frz|*froz nova 9
Winter Fat|3|guard|*pack shield 4
Black Ice|2|grd|*move pool 14
Hearthless|2|firenova|*burn nova 13
Solstice|1|seal|*fresh hasten 24
Thin Ice|2|hyp|*froz quake 13
Heart of the Storm|3|light|*shk arc 11
Ringing Ears|2|kn|*near stun .4
Come Closer|3|draw|!damage 2 ?vcrowd
Numb|2|cont|*pack numb 12
Snowed In|2|ward|*hurt numb 14
Frost Flowers|3|shat|*kill nova 9
Long Winter|2|cas|%duration 15; %chilleff 12
Fresh Powder|3|haste|%cost -8; %aoe 4
Glacial Pace|1|far|!damage 26; !speed -14
Sharp Air|3|cm|%crit 16; !damage 3 ?vnear
Cracked Mirror|2|echo|*crit lance 9`,
tempestorb: `
Arc Bridge|1|two|+tw_link 55
Static Cling|3|zap|*shk arc 9
Barometer|2|seal|*brim swell 12
Drowned Thunder|3|frost|*froz jolt 8
Wide Skies|2|rad|*pack star 13
Closing Front|2|pull|*near draw 2
Ozone|3|rate|%cost -7; %speed 3
Heat Lightning|1|det|+gain_light_fire 25; +ignite 14; *burn arc 30
Weathervane|2|dur|*move lance 11
Squall Line|2|many|*third spite 15
Conduit|3|pen|!damage 4 ?vshocked
Grounded|2|sky|*sixth stun .4
Night Weather|2|void|*kill venom 1
Patient Sky|3|solo|%duration 14; %damage 8 ?vboss
Eyewall|2|orbit|*hurt shove 2
Afterimage|2|burst|*crit double 11
Low Clouds|2|grd|*pack numb 9
Spark of Genius|2|crit|*crit mind 12
Two Moons|1|two|%projspeed 30; !damage 10 ?vfar
Rumble|2|bigdet|*kill quake 14
Heavy Weather|3|hex|!damage 5 ?vhexed
Lull|2|slow|*still mend 1.2`,
eventhorizon: `
Accretion|1|dur|+tw_flare 30
Tidal Forces|3|pull|!damage 2 ?vcrowd
Spaghetti|2|one|*pack double 16
What It Took|2|dev|*kill sip 2
Cold Equations|2|cold|*froz lance 14
Redshift|2|fire|*burn star 14
Event Memory|3|cdr|*kill quick .15
Lensing|2|rad|*far mark 9
Dark Matter|3|dmg|+gain_void_phys 7
Infinite Density|1|one|!damage 30; !cost 50
Shadow of a Doubt|2|hex|*sixth bare 6
Third Law|2|ward|*hurt spikes 26
Black Letter|2|pois|*pois gash 18
Slow Light|2|slow|*pack frz .3
Vacuum|2|exp|!damage 5 ?vailing
Hawking's Debt|2|expl|*kill nova 13
Deep Field|3|dur|%aoe 6; %duration 8
Naked|1|nocd|%cost -25; !damage -8; %speed 15
Return Address|2|raise|*full shade 14
Curvature|2|trav|*third draw 2`,
creepingrot: `
Ripe|1|dmg|+tw_fester 45
Bedfellows|3|rad|!damage 2 ?vcrowd
Night Sweats|2|fire|*other scald 26
Quiet Ward|2|ward|*kill shield 3
Wasting|3|crit|!damage 6 dot ?vlow
Bad Air|2|cloud|*third mist 13
Rigor|2|cold|*other frz .4
Contact Tracing|3|sp|%aoe 8; *third mark 5
Old Wounds|2|phys|*other gash 24
Second Opinion|2|exp|*third bare 6
Grave Humour|2|min|*kill shade 6
Patience of Mould|3|long|%duration 10; %cost -8
Fast Friends|2|haste|*fresh again 22
Quarantine|1|conc|!damage 24 dot ?valone
Marrow Rot|3|vir|+gain_void_phys 6; %damage 6 dot
Flies|2|expl|*kill bolts 7
Chronic|2|dur|!damage 4 ?vailing
Reservoir Host|2|min|*still venom 2
Gallows Bloom|2|cull|*kill spikes 13
Sickbed|2|leech|*brim mend 1.4
Symbiosis|1|leech|+regenpct .8; %damage 20 ?fulllife`,
cinderbeam: `
Skipping Light|1|two|+tw_jump 3
Slow Burn|3|prol|*burn pool 7
Eye Contact|3|ramp|!damage 4 ?vboss
Mirage Heat|2|still|*still brace 6
Smoke and Mirrors|2|mana|*brim shield 3
Glassblower|2|grd|*pack quake 13
Flashpoint|2|boom|*burn double 11
Cataract|1|void|*pois rift 30
Prominence|2|sweep|*far bolts 5
Sunspot|3|melt|*sixth scald 9
Sun Dog|2|storm|+shock 9; *shk spite 13
Iris|3|crit|!damage 4 ?crit
White Point|2|lance|%crit 20; +critmulti 8
Dazzle|2|fan|*near stun .4
Parallax|2|len|%projspeed 10; !damage 4 ?vfar
Corona|3|wide|*near nova 9
Dry Heat|3|haste|%cost -7; %speed 3
Ash Print|2|expl|*kill star 9
Heatstroke|2|cull|*weak mark 10
Zenith Hour|1|sun|*froz lance 26
Light Meal|2|leech|*kill mend 1.6`,
rimewave: `
Ebb|1|len|+tw_ebb 50
Rising Water|3|dmg|*pack swell 7
Driftwood|2|seal|*move again 16
Salt|3|bld|*bld double 13
Sea Fret|2|grd|*pack numb 9
Cold Front|3|wide|!damage 2 ?vcrowd
Green Water|2|one|*rare spikes 18
Breaking Point|2|big|*froz quake 14
Lagoon|2|pull|*near pool 10
Spindrift|3|haste|%cost -8; *third hasten 6
Undersea Thunder|2|light|*shk nova 11
Shoal|2|star|*sixth blades 10
Flotsam|2|shat|*kill arc 11
Hull Breach|3|exp|*full gash 16
Icebound|2|frz|*lone frz .5
Fathom|3|cm|!damage 4 ?vfrozen
Slack Tide|2|echo|*still sip 2
King Tide|1|big|!aoe 30; !speed -10
Barnacles|2|after|*hurt shield 7
Wrack Line|2|three|%duration 14; %aoe 6`,
razorhalo: `
Loosed|1|storm|+tw_fling 70
Orrery|3|rad|%aoe 6; %duration 8
Scabbard|2|guard|*hurt blades 16
Red Ring|3|bb|*bld gash 13
Grindstone|3|crit|*sixth swell 7
Barber's Kiss|2|near|*near double 9
Slag|2|fire|*burn nova 9
Icicle Fall|2|cold|*froz star 13
Close Company|2|cull|*weak cull 7
Butcher's Yard|2|spl|*pack fury 14
Steel Weather|3|dmg|!damage 3 ?vbleeding
Quiet Edge|2|void|*pois wither 8
Sparks Fly|2|light|+shock 10; *shk bolts 4
Oiled|3|rate|%cost -9; %speed 3
Heirloom|1|few|!damage 16 ?vboss; +critmulti 20
Long Orbit|2|wide|*full blades 12
Shearing|2|max|!damage 2 ?vcrowd
Whetstone Song|2|leech|*kill hasten 7
Second Skin|2|throw|*near brace 5
Centrifuge|2|two|*third shove 2`,
galeshot: `
Tight Grouping|1|more|+tw_gather 14; !damage -5
Crosswind|2|fork|*third lance 14
Feathered Edge|3|crit|*crit gash 14
Second Quiver|2|seal|*fresh hasten 16
Skipping Stones|2|rico|*kill again 12
Headwind|2|near|*near shove 2
Long Shadow|3|far|*far double 12
Whistling Arrows|2|mir|*sixth spite 14
Gust|3|mov|*move hasten 6
Rainy Season|2|storm|+shock 12; *shk arc 10
Tar|2|fire|+ignite 10; *burn pool 13
Thin Air|2|ice|*froz blades 11
Quarry|3|one|!damage 6 ?vboss
Featherweight|3|rate|%cost -8; +dodge 1
Windfall|2|grow|*kill sip 1.6
Bodkin Point|2|prc|+pen 4 phys; %damage 6
Counting Coup|2|cm|*crit fury 12
Nock Nock|2|seek|*lone double 16
Red Feathers|3|bld|!damage 4 ?vbleeding
Loophole|2|wall|*hurt again 24
Still Air|2|rate|*still mark 8`,
blightshot: `
Swamp Gas|2|dur|*kill nova 12
Thick Air|3|pt|%duration 10; %aoe 5
Marsh King|2|raise|*rare shade 16
Witch's Garden|3|cloud|*pois spikes 11
Dripping Points|3|perp|*pois venom 1
Bilious|2|expl|*pois quake 15
Last Rasp|2|cull|*weak wither 13
Cold Sweat|2|frost|*froz mist 12
Dizzy Spell|2|hex|*sixth stun .4
Bad Medicine|2|leech|*kill mend 1.8
Spore Print|2|fan|*pack mist 10
Third Dose|3|stack|*third venom 1
Loose Lid|2|seal|*brim swell 14
Fever Pitch|2|rate|*kill hasten 7
Undergrowth|2|sp|*near draw 2
Pathfinder|2|seek|*far mark 8
Contraindicated|3|dmg|!damage 4 ?vailing
Overripe|2|split|*full nova 13
Slow Acting|1|one|!damage 24 dot; !speed -8
Bitter Wind|2|fork|%projspeed 14; !damage 4 ?vfar
Wax Seal|2|hit|*hurt mist 20`,
skyquiver: `
Under the Same Sky|1|rad|+tw_walk 40
Weather Eye|3|more|*third star 12
Feathers and Tar|2|fire|*burn pool 11
Hail|2|cold|*froz arc 13
Storm Drain|2|wind|*shk quake 11
Black Feathers|2|void|*pois bolts 5
Shepherding|2|pull|*pack draw 2
Red Umbrella|3|bld|*bld nova 9
Nailed Down|3|exp|!damage 5 ?vstunned
Ground Truth|2|conc|*lone star 15
Arrow Debt|3|rate|%cost -9; %speed 2
Last Light|2|end|%duration 14; *weak double 10
Overhead|2|crit|*crit mark 6
High Ground|3|cm|!damage 4 ?still
Cloudburst|1|seal|*fresh quake 34
Thinning the Herd|2|expl|*weak cull 6
Wild Geese|2|hex|*kill spite 14`,
boneguard: `
Grave Orders|2|cull|*weak double 13
Rattle|2|spd2|*full stun .5
Bone Dust|3|splash|*sixth nova 9
Femur for Everyone|1|horde|*kill shade 25; !damage -5 minion
Ossuary|3|life|%minionlife 12; %damage 5 minion
Charnel Breath|2|pois|*pois mist 11
Marching Song|3|spd|%minionspeed 5; *kill hasten 5
Loose Teeth|2|arch|+pierce 1; +bleed 10
Knucklebones|3|crit|*crit fury 10
Hollow Oath|2|guard|*near brace 5
Bonfire of Bones|2|fire|*burn star 11
Exhumed|2|raise|*rare spikes 16
Tooth and Nail|3|bld|*bld gash 12
Coffin Nails|2|frz|!damage 3 ?vcrowd
Bodyguard|2|few|!damage 7 minion ?vboss
Frozen Vigil|2|ice|*froz quake 11
Live Wire|2|zap|*shk double 9
Pale Rider|1|gol|%aoe 25; +stunhit 60
Splints|2|leech|*kill mend 1.4
Cursed Marrow|2|mage|*sixth bare 4`,
spiritchoir: `
Descant|3|bolt|*sixth spite 11
Evensong|2|heal|*far shield 2
Unison|3|solo|!damage 5 ?valone
Hymn of Ash|2|fire|*burn mist 11
Thunder Mass|2|light|+shock 10; *shk rift 12
Black Mass|2|void|*pois quake 13
Echoes in Stone|2|prc|%projspeed 14; %damage 6 minion
Silent Night|2|shat|*froz mark 7
Coda|2|boom|*kill lance 13
Vibrato|3|spd|%minionspeed 5; %crit 8
Perfect Pitch|3|crit|*crit jolt 5
Ground Bass|2|dmg|*sixth quake 13
Antiphon|2|fr|*crit arc 8
Refrain|2|split|*lone bolts 5
Hold the Note|2|exp|*far bare 4
Requiem Bell|2|hex|!damage 5 ?vhexed
Ensemble|3|life|%minionlife 12; %duration 5
Solo Voice|2|yours|*still mind 14
Whisper Parts|2|home|*rare mark 7
Curtain Call|1|grand|*weak nova 26`,
rendarc: `
Crossed Blades|1|rate|+tw_cross 40
Open Wounds|3|bb|*bld spikes 10
Turnabout|2|par|*hurt double 24
Low Guard|3|low|*desp mend 1.2
Footwork|3|near|*move swell 8
Scarlet Letter|2|cm|*crit mark 7
White Edge|2|cold|*froz blades 11
Hollow Laugh|2|void|*kill rift 15
Skewer|2|throw|*fresh lance 34
Flensing|3|bld|!damage 4 ?vbleeding
Arcing|2|light|*shk star 12
Temper|2|fire|*burn gash 14
Whirl|2|full|*pack hasten 7
Mercy Stroke|2|ex|*weak cull 6
Heavy Hands|2|one|*sixth quake 15
Riposte's Riposte|2|after|*hurt fury 30
Second Wind|3|leech|%cost -9; *kill mend .9
Cleave|3|rad|%aoe 6; !damage 1 ?vcrowd
War Paint|2|fury|!damage 5 ?fresh
Notched Blade|2|dmg|*rare bare 6`,
maelstrom: `
Eye Wall|3|pull|*pack draw 1
Dervish|3|move|*move hasten 5
Gutter|2|bb|*bld pool 8
Loose Change|2|bl|*sixth arc 7
Hailstones|2|cold|*froz double 9
Brushfire|2|fire|+ignite 8; *burn bolts 4
Ball of Wire|2|light|+shock 10; *shk nova 8
Drain|2|void|*pois sip 1
Red Mist Rising|2|blood|*desp hasten 9
Millstone|3|one|*sixth quake 9
Crowd Work|3|near|!damage 2 ?vcrowd
Dizzy|2|shock|*pack stun .4
Undertaker's Waltz|2|cull|*kill mend .8
Vertigo|2|after|*crit spikes 7
Iron Lungs|3|ramp|%cost -8; %speed 2
Hard Centre|3|grit|*hurt brace 5
Slipstream|2|move|*fresh hasten 14
Fury's Edge|2|fury|*weak swell 9
Threshing Floor|2|pull|!damage 5 ?vstunned
Long Spin|2|rad|*other blades 26`,
earthsplitter: `
Rolling Ground|1|after|+tw_ripple 45
Landslide|3|star|*pack spikes 11
Deep Roots|3|arm|*still brace 6
Tectonic|2|echo|*third quake 20
Molten Core|2|fire|*burn rift 14
Permafrost|2|cold|*froz stun .5
Grounding|2|light|*shk jolt 9
Bonepit|2|void|*kill mist 13
Sinkhole|2|pull|*near draw 2
Boulders|3|one|*rare double 16
Off the Back Foot|3|st2|!damage 5 ?vstunned
Loud|2|rad|*pack shove 2
Quarryman|3|crit|*crit star 11
Coiled|2|seal|*still swell 13
Heave|3|rate|%cost -8; %speed 3
Dust Devil|2|grit|*hurt nova 24
Stone's Throw|2|fis|*move spite 18
Coup de Grace|2|cull|*weak quake 15
Weathered|2|af2|*kill grit 18
Backfill|2|expl|%aoe 8; !damage 1 ?vcrowd`,
thunderstrike: `
Long Fuse|2|seal|*brim lance 14
Rod and Reel|2|seek|*far draw 1
Forge Lightning|2|burn|*burn arc 11
Rime Hammer|2|frost|*froz jolt 8
Eight Fingers|2|ring|*third bolts 6
Anvil|3|one|*rare stun .4
Struck Twice|2|echo|*crit double 9
Aftercrackle|2|dis|*kill spite 12
Loose Current|3|bolts|+tw_grow 6
Copper Taste|2|ins|*crit mind 11
White Knuckles|3|rate|%cost -9; %speed 2
Conductor|3|full|!damage 4 ?vshocked
Hair Trigger|2|sky|*full star 13
Thunderhead|3|crit|*sixth jolt 5
Clap|2|sp|*near nova 10
Static Shroud|2|shk|*hurt jolt 14
Brass|2|fury|*pack fury 13
Afterburn|2|expo|*shk scald 10
Lightning Never Sleeps|2|orb|*fresh double 18
Drumroll|2|ch|*third hasten 7`,
riftdash: `
Running Cut|1|dmg|+tw_trample 90
Doorstep|2|pull|*near stun .5
Landing Gear|3|surge|!damage 6 ?landed
Loose Ends|2|souls|*kill quick .25
Trapdoor|2|exp|*full rift 28
Slip|2|ward|*hurt quick .3
Afterburner|2|trail|+ignite 25; *burn star 22
Glass Slipper|2|cold|*froz nova 24
Static Step|2|bolt|+shock 25; *shk arc 20
Borrowed Time|2|cdr|%cost -20; %duration 15
Twin Doors|1|seal|*third nova 60
Look Behind You|2|clone|*pack swell 22
Quick Exit|2|grit|*hurt brace 7
Arrivals|3|rad|%aoe 9; *pack shield 3
Curtsey|2|heal|*pack mend 1.8
Ill Wind|2|hex|!damage 8 ?vhexed`,
kindlebrand: `
Sympathetic Burn|3|more|*burn arc 9
Quick Iron|3|fast|%cost -8; %speed 3
Shared Mark|2|hex|*sixth jolt 7
Sealed in Ash|2|end|*kill rift 17
Slow Roast|3|grnd|%duration 9; %damage 8 dot
Blister|2|ign|*burn wither 6
Branding Party|2|brood|*pack star 14
Frostbitten Mark|2|cold|*froz bolts 6
Scar Map|2|void|*pois lance 14
Old Debts|3|blast|*kill double 13
Pay Attention|2|crit|*crit stun .4
Livestock|2|pull|!damage 2 ?vcrowd
Hearthstone|2|chainb|*kill mend 1.6
Cooling Rack|2|after|*full mark 9
Second Degree|3|exp|!damage 5 ?vignited
Rubber Stamp|2|feed|*third again 15
Signature|2|kind|*lone quake 16
Fine Print|2|wide|*far bare 4
Long Handle|1|hot|!damage 18 ?vfar; %projspeed 10
Quench|2|prolif|*hurt mist 22`,
duskglaive: `
Spare Rim|2|wide|*sixth lance 9
Boomerang Law|3|speed|%cost -8; %projspeed 8
Whirligig|2|pull|*pack arc 9
Homecoming|2|guard|*near mend .7
Moonrise|3|hang|%duration 10; *lone double 8
Hedge Trimmer|3|quake|!damage 2 ?vcrowd
Bloodied Rim|2|burstb|*bld bolts 4
Blackened|2|void|*pois rift 11
Copper Rim|2|light|+shock 12; *shk spite 11
Flying Lesson|2|chain|*far hasten 6
Nightfall|3|crit|*crit swell 7
Cutting Remarks|2|cull|*weak mark 8
Toll|2|leech|*kill sip 1
Three Moons|1|dance|*third blades 26
Backswing|2|catch|*hurt lance 26
Sharp Turn|2|grow|*full arc 11
Tide Puller|2|flank|*far draw 1
Weighted|3|hone|!damage 5 ?vboss
Splinter Moon|2|split|*crit nova 7
Lull Before|2|two|*still blades 13`,
oathcry: `
Name Them|3|wide|*pack mark 8
Broken Ranks|2|stun|!damage 8 ?vstunned
Last to Leave|2|uses|*kill quick .3
Hoarse|3|cd|%cost -12; *fresh hasten 12
Stamp|2|back|*pack quake 30
Drawn Breath|2|in|*still mend 2
Blood Oath|2|heal|*hurt fury 40
Shoulder to Shoulder|3|army|+tw_rally 6
Frost on the Breath|2|cold|*froz arc 20
Sparks from the Anvil|2|light|*shk star 24
Fire in the Belly|2|fire|*burn bolts 11
Sworn In|2|grit|*pack grit 25
Second Wind|2|hymn|*fresh sip 3
Echoing Hall|3|long|%aoe 9; %duration 8
Spit It Out|2|dmg|*full gash 30
In Unison|2|expo|*rare shove 3
Black Tongue|2|hex|!damage 7 ?vhexed`,
soultether: `
Tug|3|more|*pack draw 1
Loose Thread|2|knit|*kill arc 14
Shared Fever|2|spread|*pois spikes 13
Taut|3|long|%duration 9; !damage 2 ?vcrowd
Backstitch|2|cd|*kill quick .2
Bloodline|2|leech|*pois mend .7
Pinprick|2|hurt|*crit gash 15
Blind Stitch|2|hex|!damage 5 ?vhexed
Red String|2|ramp|*sixth double 9
Frozen Thread|2|cold|*froz nova 11
Copper Wire|2|light|*shk bolts 5
Selvage|2|bind|*hurt shield 8
Cut from the Same Cloth|3|death|*kill mist 10
Overlock|2|all|*pack jolt 9
Tangled|2|pull|*lone stun .5
Slipknot|2|cull|*weak hasten 7
Whipstitch|3|pois|*pois wither 5
Hem|2|expo|*rare bare 6
Unspooled|2|souls|*kill shade 9`,
riftprism: `
Prismatic|2|facet|*sixth jolt 6
Fault Plane|3|ray|*crit lance 8
Refraction|2|bounce|*far arc 9
Clean Room|3|fast|%cost -10; %duration 7
Hall of Mirrors|2|two|*third again 22
Living Rock|2|wide|*hurt nova 26
Chandelier|2|star|*sixth star 12
Phantom Light|2|seek|*lone spite 13
Solar Glass|2|fire|*burn lance 11
Frozen Light|2|cold|*froz mark 8
Overexposed|3|shock|!damage 4 ?vshocked
Facet Nine|2|crit|*crit jolt 5
Trick of the Light|2|zap|*shk rift 13
Pane|2|long|%aoe 10; *still shield 4
Sunbeam|2|bolt|!damage 5 ?fullmana
Splinters|2|end|*kill blades 8
Rainbow's End|2|sky|*rare star 15
Loupe|2|pierce|!damage 4 ?vfar`,
gravebloom: `
Late Bloomer|3|marrow|*third quake 14
Pollen|2|spread|*pois mist 11
Tangled Roots|3|pull|!damage 3 ?vcrowd
Bouquet|2|field|*pack bolts 6
Cut Flowers|2|bb|*bld arc 11
Green Thumb|3|fast|%cost -8; *move hasten 5
Mourning Dress|2|raise|*weak shade 9
Bone Meal|2|grnd|*kill mend 1.8
Hothouse|2|fire|*burn quake 14
Winter Garden|2|cold|*froz spikes 12
Wither on the Vine|2|cloud|*pois wither 7
Nettles|3|thorn|*near gash 14
Rose Window|2|crit|*crit star 10
Overgrown|2|wide|%duration 14; %aoe 6
First Flower|2|after|*full nova 13
Grave Tender|2|chainb|*kill shield 3
Thornbush|2|bleed|*hurt spikes 24
Perfume|2|regrow|*far mist 10
Compost|3|more|!damage 4 ?vailing
Lily of the Valley|1|pois|*pois quake 26`,
};
