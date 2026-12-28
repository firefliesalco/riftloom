/** The outer half of every existing skill's tree. One line a node: Name|max|grows from|modifiers per point.
 *  "^" is the line above, "^2" the one above that. Modifiers: +flat %increased !more, and "*crit nova 10" is a knack (sim/knacks.ts): on a Critical Strike, a ring for 10% Damage */
export const OUTER: Record<string, string> = {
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
Sheer Ice{zsheerice}|2|far|*chl spikes 8
Tinkling|2|fractal|*kill arc 10
Rime on the Blade|3|jag|*bld gash 16
Ice Age{ziceage}|2|chainshat|*froz nova 7
Numb Fingers{znumbfingers}|2|haste|*near numb 16
Frost Giant{zfrostgiant}|1|^|*rare stick 33
Meltwater|3|thaw|*move sip 1.2
Cold Shoulder|2|sharp|*near shield 4
Breath Held|2|seal|*still swell 14
Icebreaker|2|shat|*froz double 16
Cutting Wind{zcuttingwind}|2|drill|*far boomer 9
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
Hollow Bones{zhollowbones}|1|rend|!damage -10; %projspeed 40; +w_over 60
Drowned Bells|2|fever|*burn quake 14
Unfinished Business|2|harvest|*kill again 14
Dirge|3|pois|*pois venom 1
Long Memory{zlongmemory}|2|spread|*hexd bolts 6
Grave Goods|2|grd|*full fury 15
No Rest{znorest}|1|ch2|+w_free 36
Shroud|2|leech|*hurt brace 6
Cold Comfort{zcoldcomfort}|2|chain|*chl shield 5`,
stormweb: `
Lightning Never Forgets|1|chain|+tw_circuit 2; !damage -8
Bright Idea|3|crit|*crit jolt 6
St Elmo's Fire|2|cloud|*shk pool 10
Wet Stone|3|pen|*shk double 11
Kite and Key|2|seal|*far spite 14
Rolling Dark|2|dark|*kill mist 9
Paid in Sparks|3|haste|%cost -9; *brim hasten 4
Hair on End{zhaironend}|2|shk|*pack stun 0.6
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
Clear Air{zclearair}|2|cm|+w_shine 10
Slow Discharge{zslowdischarge}|2|wide|+w_late 6
Rainmaker|2|sky|*third numb 9`,
starfall: `
Second Coming|1|mass|+tw_twinfall 45
Doom and Gloom|2|hex|*sixth mark 8
Glass Desert|3|burn|*pack scald 12
Night Without End|1|void|*kill rift 24
Wishing Hour|2|seal|*fresh star 16
Aim for the Heart{zaimfortheheart}|2|prec|*rare mark 7
Shockfront|2|after|*pack shove 2
Sky Hunger|3|pull|*far draw 2
Falling Glass|2|ice|*froz arc 14
Low Orbit{zloworbit}|1|echo|+w_leap 40
Cratered|2|embers|*full quake 14
Lodestar|2|crit|*crit swell 9
Iron Rain|3|phys|*bld spikes 13
Smoke Signals|3|fast|%cost -7; *third sip 2
Ash Cloud|2|ign|*burn mist 13
Stargazer{zstargazer}|2|crit|*still swell 11
Meteoric Iron|2|stun|*hurt brace 7
Embers of the First|3|expl|*kill bolts 4
End of Days{zendofdays}|1|cull|%speed -25; +w_same 13
Bright Omen|2|storm|*crit jolt 7
Burial Mound{zburialmound}|2|hell|*kill trap 12`,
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
Come Closer{zcomecloser}|2|draw|*pack draw 4
Numb|2|cont|*pack numb 12
Snowed In|2|ward|*hurt numb 14
Frost Flowers|3|shat|*kill nova 9
Long Winter{zlongwinter}|2|cas|+w_late 6
Fresh Powder{zfreshpowder}|2|haste|*fresh nova 15
Glacial Pace{zglacialpace}|1|far|%speed -25; +w_same 13
Sharp Air{zsharpair}|2|cm|*sixth lance 15
Cracked Mirror|2|echo|*crit lance 9`,
tempestorb: `
Arc Bridge|1|two|+tw_link 55
Static Cling|3|zap|*shk arc 9
Barometer|2|seal|*brim swell 12
Drowned Thunder|3|frost|*froz jolt 8
Wide Skies|2|rad|*pack star 13
Closing Front|2|pull|*near draw 2
Ozone{zozone}|2|rate|*shk mind 23
Heat Lightning|1|det|+gain_light_fire 25; +ignite 14; *burn arc 30
Weathervane|2|dur|*move lance 11
Squall Line|2|many|*third spite 15
Conduit{zconduit}|2|pen|+w_tie 20
Grounded|2|sky|*sixth stun .4
Night Weather|2|void|*kill venom 1
Patient Sky{zpatientsky}|2|solo|*calm star 14
Eyewall|2|orbit|*hurt shove 2
Afterimage|2|burst|*crit double 11
Low Clouds|2|grd|*pack numb 9
Spark of Genius|2|crit|*crit mind 12
Two Moons{ztwomoons}|1|two|*rest again 45
Rumble|2|bigdet|*kill quake 14
Heavy Weather{zheavyweather}|2|hex|*run numb 16
Lull|2|slow|*still mend 1.2`,
eventhorizon: `
Accretion|1|dur|+tw_flare 30
Tidal Forces{ztidalforces}|2|pull|*third nova 18
Spaghetti|2|one|*pack double 16
What It Took|2|dev|*kill sip 2
Cold Equations|2|cold|*froz lance 14
Redshift|2|fire|*burn star 14
Event Memory|3|cdr|*kill quick .15
Lensing|2|rad|*far mark 9
Dark Matter|3|dmg|+gain_void_phys 7
Infinite Density{zinfinitedensit}|1|one|%duration -40; %speed 25; +w_free 36
Shadow of a Doubt|2|hex|*sixth bare 6
Third Law|2|ward|*hurt spikes 26
Black Letter|2|pois|*pois gash 18
Slow Light|2|slow|*pack frz .3
Vacuum{zvacuum}|2|exp|*pack bare 8
Hawking's Debt|2|expl|*kill nova 13
Deep Field{zdeepfield}|2|dur|*other mist 17
Naked{znaked}|1|nocd|*still star 23; %cost 20
Return Address|2|raise|*full shade 14
Curvature|2|trav|*third draw 2`,
creepingrot: `
Ripe|1|dmg|+tw_fester 45
Bedfellows{zbedfellows}|2|rad|*pack infect 2
Night Sweats|2|fire|*other scald 26
Quiet Ward|2|ward|*kill shield 3
Wasting{zwasting}|2|crit|*sick bare 8
Bad Air|2|cloud|*third mist 13
Rigor|2|cold|*other frz .4
Contact Tracing|3|sp|%aoe 8; *third mark 5
Old Wounds|2|phys|*other gash 24
Second Opinion|2|exp|*third bare 6
Grave Humour|2|min|*kill shade 6
Patience of Mould{zpatienceofmoul}|2|long|*still pool 7
Fast Friends|2|haste|*fresh again 22
Quarantine{zquarantine}|1|conc|!damage -10; *lone double 38; *lone gash 42
Marrow Rot|3|vir|+gain_void_phys 6; %damage 6 dot
Flies|2|expl|*kill bolts 7
Chronic{zchronic}|2|dur|*third linger 1.5
Reservoir Host|2|min|*still venom 2
Gallows Bloom|2|cull|*kill spikes 13
Sickbed|2|leech|*brim mend 1.4
Symbiosis|1|leech|+regenpct .8; %damage 20 ?fulllife`,
cinderbeam: `
Skipping Light|1|two|+tw_jump 3
Slow Burn|3|prol|*burn pool 7
Eye Contact{zeyecontact}|2|ramp|*rare mark 7
Mirage Heat|2|still|*still brace 6
Smoke and Mirrors|2|mana|*brim shield 3
Glassblower|2|grd|*pack quake 13
Flashpoint|2|boom|*burn double 11
Cataract|1|void|*pois rift 30
Prominence|2|sweep|*far bolts 5
Sunspot|3|melt|*sixth scald 9
Sun Dog|2|storm|+shock 9; *shk spite 13
Iris{ziris}|2|crit|*full jolt 9
White Point{zwhitepoint}|2|lance|+w_fifth 25
Dazzle|2|fan|*near stun .4
Parallax{zparallax}|1|len|+w_back 60
Corona|3|wide|*near nova 9
Dry Heat{zdryheat}|2|haste|*sixth sip 1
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
Cold Front{zcoldfront}|2|wide|*fresh numb 16
Green Water|2|one|*rare spikes 18
Breaking Point|2|big|*froz quake 14
Lagoon|2|pull|*near pool 10
Spindrift|3|haste|%cost -8; *third hasten 6
Undersea Thunder|2|light|*shk nova 11
Shoal|2|star|*sixth blades 10
Flotsam|2|shat|*kill arc 11
Hull Breach|3|exp|*full gash 16
Icebound|2|frz|*lone frz .5
Fathom{zfathom}|2|cm|+w_late 6
Slack Tide|2|echo|*still sip 2
King Tide{zkingtide}|1|big|%cost 40; +w_same 13
Barnacles|2|after|*hurt shield 7
Wrack Line{zwrackline}|2|three|*kill leave 3`,
razorhalo: `
Loosed|1|storm|+tw_fling 70
Orrery{zorrery}|2|rad|*move boomer 10
Scabbard|2|guard|*hurt blades 16
Red Ring|3|bb|*bld gash 13
Grindstone|3|crit|*sixth swell 7
Barber's Kiss|2|near|*near double 9
Slag|2|fire|*burn nova 9
Icicle Fall|2|cold|*froz star 13
Close Company|2|cull|*weak cull 7
Butcher's Yard|2|spl|*pack fury 14
Steel Weather{zsteelweather}|2|dmg|*sixth nova 15
Quiet Edge|2|void|*pois wither 8
Sparks Fly|2|light|+shock 10; *shk bolts 4
Oiled{zoiled}|2|rate|*kill brace 8
Heirloom{zheirloom}|1|few|%duration -40; !damage 20
Long Orbit|2|wide|*full blades 12
Shearing{zshearing}|2|max|*pack bare 8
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
Quarry{zquarry}|2|one|*rare again 22
Featherweight|3|rate|%cost -8; +dodge 1
Windfall|2|grow|*kill sip 1.6
Bodkin Point{zbodkinpoint}|2|prc|+pierce 1; *wall stick 26
Counting Coup|2|cm|*crit fury 12
Nock Nock|2|seek|*lone double 16
Red Feathers{zredfeathers}|2|bld|*bld venom 1
Loophole|2|wall|*hurt again 24
Still Air|2|rate|*still mark 8`,
blightshot: `
Swamp Gas|2|dur|*kill nova 12
Thick Air{zthickair}|2|pt|*pack rift 11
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
Contraindicated{zcontraindicate}|2|dmg|*sick wither 22
Overripe|2|split|*full nova 13
Slow Acting{zslowacting}|1|one|+w_late 9
Bitter Wind{zbitterwind}|2|fork|*far spite 17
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
Nailed Down{znaileddown}|2|exp|*sixth stick 18
Ground Truth|2|conc|*lone star 15
Arrow Debt{zarrowdebt}|2|rate|+w_late 6
Last Light|2|end|%duration 14; *weak double 10
Overhead|2|crit|*crit mark 6
High Ground{zhighground}|2|cm|*far spite 17
Cloudburst|1|seal|*fresh quake 34
Thinning the Herd|2|expl|*weak cull 6
Wild Geese|2|hex|*kill spite 14`,
boneguard: `
Grave Orders|2|cull|*weak double 13
Rattle|2|spd2|*full stun .5
Bone Dust|3|splash|*sixth nova 9
Femur for Everyone|1|horde|*kill shade 25; !damage -5 minion
Ossuary{zossuary}|2|life|*kill trap 12
Charnel Breath|2|pois|*pois mist 11
Marching Song|3|spd|%minionspeed 5; *kill hasten 5
Loose Teeth|2|arch|+pierce 1; +bleed 10
Knucklebones|3|crit|*crit fury 10
Hollow Oath|2|guard|*near brace 5
Bonfire of Bones|2|fire|*burn star 11
Exhumed|2|raise|*rare spikes 16
Tooth and Nail|3|bld|*bld gash 12
Coffin Nails{zcoffinnails}|2|frz|*sixth stick 18
Bodyguard{zbodyguard}|2|few|+minionexplode 15
Frozen Vigil|2|ice|*froz quake 11
Live Wire|2|zap|*shk double 9
Pale Rider{zpalerider}|1|gol|+stunhit 60; *sixth shove 4
Splints|2|leech|*kill mend 1.4
Cursed Marrow|2|mage|*sixth bare 4`,
spiritchoir: `
Descant|3|bolt|*sixth spite 11
Evensong|2|heal|*far shield 2
Unison{zunison}|2|solo|+w_tie 20
Hymn of Ash|2|fire|*burn mist 11
Thunder Mass|2|light|+shock 10; *shk rift 12
Black Mass|2|void|*pois quake 13
Echoes in Stone{zechoesinstone}|2|prc|*wall bolts 10
Silent Night|2|shat|*froz mark 7
Coda|2|boom|*kill lance 13
Vibrato{zvibrato}|2|spd|*froz arc 7
Perfect Pitch|3|crit|*crit jolt 5
Ground Bass|2|dmg|*sixth quake 13
Antiphon|2|fr|*crit arc 8
Refrain|2|split|*lone bolts 5
Hold the Note|2|exp|*far bare 4
Requiem Bell{zrequiembell}|2|hex|*weak quake 16
Ensemble{zensemble}|2|life|+w_fifth 25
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
Flensing{zflensing}|2|bld|*bld bare 7
Arcing|2|light|*shk star 12
Temper|2|fire|*burn gash 14
Whirl|2|full|*pack hasten 7
Mercy Stroke|2|ex|*weak cull 6
Heavy Hands|2|one|*sixth quake 15
Riposte's Riposte|2|after|*hurt fury 30
Second Wind|3|leech|%cost -9; *kill mend .9
Cleave{zcleave}|2|rad|+w_many 4
War Paint{zwarpaint}|2|fury|*kill fury 23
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
Crowd Work{zcrowdwork}|2|near|*pack hasten 8
Dizzy|2|shock|*pack stun .4
Undertaker's Waltz|2|cull|*kill mend .8
Vertigo|2|after|*crit spikes 7
Iron Lungs{zironlungs}|2|ramp|+w_free 20
Hard Centre|3|grit|*hurt brace 5
Slipstream|2|move|*fresh hasten 14
Fury's Edge|2|fury|*weak swell 9
Threshing Floor{zthreshingfloor}|2|pull|*kill leave 3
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
Off the Back Foot{zoffthebackfoot}|2|st2|*run stun 0.6
Loud|2|rad|*pack shove 2
Quarryman|3|crit|*crit star 11
Coiled|2|seal|*still swell 13
Heave{zheave}|2|rate|*near shove 4
Dust Devil|2|grit|*hurt nova 24
Stone's Throw|2|fis|*move spite 18
Coup de Grace|2|cull|*weak quake 15
Weathered|2|af2|*kill grit 18
Backfill{zbackfill}|1|expl|+w_back 60`,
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
White Knuckles{zwhiteknuckles}|2|rate|*still swell 11
Conductor{zconductor}|2|full|*rare arc 14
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
Landing Gear{zlandinggear}|2|surge|*near nova 13
Loose Ends|2|souls|*kill quick .25
Trapdoor|2|exp|*full rift 28
Slip|2|ward|*hurt quick .3
Afterburner|2|trail|+ignite 25; *burn star 22
Glass Slipper|2|cold|*froz nova 24
Static Step|2|bolt|+shock 25; *shk arc 20
Borrowed Time{zborrowedtime}|2|cdr|*rest mind 35
Twin Doors|1|seal|*third nova 60
Look Behind You|2|clone|*pack swell 22
Quick Exit|2|grit|*hurt brace 7
Arrivals|3|rad|%aoe 9; *pack shield 3
Curtsey|2|heal|*pack mend 1.8
Ill Wind{zillwind}|2|hex|*third mist 10`,
kindlebrand: `
Sympathetic Burn|3|more|*burn arc 9
Quick Iron{zquickiron}|2|fast|+w_swift 17
Shared Mark|2|hex|*sixth jolt 7
Sealed in Ash|2|end|*kill rift 17
Slow Roast{zslowroast}|2|grnd|+w_late 6
Blister|2|ign|*burn wither 6
Branding Party|2|brood|*pack star 14
Frostbitten Mark|2|cold|*froz bolts 6
Scar Map|2|void|*pois lance 14
Old Debts|3|blast|*kill double 13
Pay Attention|2|crit|*crit stun .4
Livestock{zlivestock}|2|pull|*kill shade 8
Hearthstone|2|chainb|*kill mend 1.6
Cooling Rack|2|after|*full mark 9
Second Degree{zseconddegree}|2|exp|*burn bare 7
Rubber Stamp|2|feed|*third again 15
Signature|2|kind|*lone quake 16
Fine Print|2|wide|*far bare 4
Long Handle{zlonghandle}|1|hot|%duration -30; !damage 15; *far spite 30
Quench|2|prolif|*hurt mist 22`,
duskglaive: `
Spare Rim|2|wide|*sixth lance 9
Boomerang Law{zboomeranglaw}|2|speed|*move boomer 10
Whirligig|2|pull|*pack arc 9
Homecoming|2|guard|*near mend .7
Moonrise|3|hang|%duration 10; *lone double 8
Hedge Trimmer{zhedgetrimmer}|2|quake|*pack bare 8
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
Weighted{zweighted}|1|hone|%projspeed -25; !damage 14; *near stun 0.6
Splinter Moon|2|split|*crit nova 7
Lull Before|2|two|*still blades 13`,
oathcry: `
Name Them|3|wide|*pack mark 8
Broken Ranks{zbrokenranks}|2|stun|*pack bare 8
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
Echoing Hall{zechoinghall}|2|long|*wall quake 23
Spit It Out|2|dmg|*full gash 30
In Unison|2|expo|*rare shove 3
Black Tongue{zblacktongue}|2|hex|*hexd wither 22`,
soultether: `
Tug|3|more|*pack draw 1
Loose Thread|2|knit|*kill arc 14
Shared Fever|2|spread|*pois spikes 13
Taut{ztaut}|2|long|*tied stun 0.6
Backstitch|2|cd|*kill quick .2
Bloodline|2|leech|*pois mend .7
Pinprick|2|hurt|*crit gash 15
Blind Stitch{zblindstitch}|2|hex|*third stick 21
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
Clean Room{zcleanroom}|2|fast|*full mark 6
Hall of Mirrors|2|two|*third again 22
Living Rock|2|wide|*hurt nova 26
Chandelier|2|star|*sixth star 12
Phantom Light|2|seek|*lone spite 13
Solar Glass|2|fire|*burn lance 11
Frozen Light|2|cold|*froz mark 8
Overexposed{zoverexposed}|2|shock|*sixth bare 8
Facet Nine|2|crit|*crit jolt 5
Trick of the Light|2|zap|*shk rift 13
Pane|2|long|%aoe 10; *still shield 4
Sunbeam{zsunbeam}|2|bolt|+w_fifth 25
Splinters|2|end|*kill blades 8
Rainbow's End|2|sky|*rare star 15
Loupe{zloupe}|1|pierce|!damage 18; +w_lone 15; %aoe -20`,
gravebloom: `
Late Bloomer|3|marrow|*third quake 14
Pollen|2|spread|*pois mist 11
Tangled Roots{ztangledroots}|2|pull|*pack tie 21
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
Overgrown{zovergrown}|1|wide|%cost 35; +w_same 13
First Flower|2|after|*full nova 13
Grave Tender|2|chainb|*kill shield 3
Thornbush|2|bleed|*hurt spikes 24
Perfume|2|regrow|*far mist 10
Compost{zcompost}|2|more|*kill pool 6
Lily of the Valley|1|pois|*pois quake 26`,
};
