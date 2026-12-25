/** Auras and Hexes. OUTER2 grows the older ones; NEWER2 are whole trees. Same notation as spec5.ts. What is on an Aura's tree works for the whole hero */
export const OUTER2: Record<string, string> = {
emberheart: `
Banked|2|blast|*burn pool 5
Bellows|3|dmg|%speed 2; %cost -3
Coal Walker|2|trail|%movespeed 4; !damage 3 ?moving
Soot|2|life|*hurt mist 9
Sparks Upward|2|ign|*crit scald 5
Ember Shield|2|life|%armour 10; +thorns 40
Firebrand|2|min|+minionexplode 14
Second Flame|3|dot|+gain_fire_void 6
Kiln-Hard|2|risk|+res_all 5; +grithit 8
Beacon|1|allf|%aoe 14; %projspeed 14
Dry Tinder|3|pen|!damage 4 ?vignited`,
rimeveil: `
Hush|2|hold|%manaregen 16; !damage 4 ?still
Snow Load|2|frz|*pack numb 4
Ice Lens|2|crit|+critmulti 9
White Breath|3|dmg|%aoe 5
Glass Skin|2|ward|*hurt nova 9
Long Dark|2|pulse|%duration 11
Frozen Stars|2|shat|*froz star 5
Winter Coat|2|ward|%armour 9; +res_all 3
Even Colder|3|pen|!damage 4 ?vfrozen
Slow River|2|hit|%manaregen 14; %cost -4
Ice Road|2|hold|%movespeed 5; +dodge 1`,
stormpulse: `
Ground Current|2|dis|*shk arc 4
Tail of the Storm|2|run|*move hasten 3
Heavy Air|2|sky|+stunhit 24
Quick Study|2|crit|+insightcrit 8
Wind Shear|3|spd|%projspeed 9; +farshot 5
Storm Glass|2|run|%ward 11; %wardregen 10
Fulgurite|2|pen|*crit spikes 4
Racing Heart|2|wild|+furykill 7
Live Wire|3|dmg|!damage 4 ?vshocked
Cloudbreak|1|all|%aoe 16; %crit 20
Static Charge|2|shk|+zap 5`,
gravewhisper: `
Shallow Graves|2|raise|%minionlife 14; *kill shade 3
Cold Soil|2|dot|%cost -6; +lifekill 5
Worms|2|cloud|*pois gash 7
Second Funeral|2|min|+minionexplode 15
Spite|2|mark|*weak wither 4
Black Candle|3|pen|!damage 4 ?vpoisoned
Bone Chill|2|dmg|+freeze 5; %chilleff 9
Murmur|3|pois|%ailspeed 4
Mourning|2|life|+regenpct .4; %ward 8
Open Casket|1|all|%hexeff 14; +hexhit 7
Unmarked|2|mark|+dodge 2; +res_void 6`,
warbanner: `
War Drums|2|spd|*pack hasten 3
Standard Bearer|2|life|+block 2; %recovery 6
Vanguard|3|dmg|!damage 5 ?fresh
Red Mile|2|bld|*bld gash 7
Spoils|2|maxf|+lifekill 7; +manakill 4
Splintered Shields|2|stun|!damage 6 ?vstunned
Breakthrough|2|ramp|%movespeed 4; %aoe 5
Two Abreast|2|near|+splash 18 melee
Hold Nothing Back|1|ramp|!damage 16; %armour -20
Company of Heroes|2|min|%minionlife 13; %minionspeed 4
Whet the Blade|3|dmg|+pen 3 phys`,
bastion: `
Rivets|3|arm|%armour 8; %damage 2 ?perarmour
Counterweight|2|blk|*hurt quake 11
Gatehouse|2|grit|*near brace 3
Moat|2|res|*near numb 4
Keep|2|life|+regenpct .4; %recovery 5
Bulwark|2|maxg|!damage 2 ?pergrit
Iron Maiden|2|thorn|*hurt gash 16
Portcullis|2|blk|+stunhit 27
Heavy Tread|2|off|%aoe 8; *pack quake 7
Last Wall|1|last|!taken -8 ?lowlife; +res_all 6
Watchtower|2|ele|+spellblock 4`,
wardlight: `
Lantern|3|ward|%aoe 5; %damage 4 ?ward
Prism|2|dmg|*ward spite 5
Glow|2|kill|*kill shield 1
Vigil|2|mana|!damage 4 ?still; %wardregen 8
Overglow|2|per|*ward lance 5
Borrowed Light|2|sup|+gain_light_cold 9
Hard Light|2|less|+block 2; %ward 6
Moth|2|void|*ward hasten 3
Candle Ends|3|rec|%cost -5; %manaregen 8
Halo|1|per|+maxinsight 1; +insightcrit 6
Unshadowed|2|less|!damage 5 ?fulllife`,
packbond: `
Howl|2|spd|*pack hasten 3
Scavengers|2|boom|+lifekill 6; +wardkill 5
Big Litter|1|more|+minions 1; !damage -4 minion
Old Blood|2|crit|+bleed 14; %damage 8 bleed
Play Dead|2|raise|+minionexplode 13
Den|2|guard|%minionlife 13; +regenpct .3
Flank|2|dmg|!damage 4 minion ?vcrowd
Runt|2|life|*weak double 5
Shared Kill|2|you|+manakill 4; +furykill 6
Moonlight|2|crit|*crit stun .3
Oath|1|per|%auraeff 14`,
exactitude: `
Long Exposure|2|calm|!damage 5 ?vfar
Clockmaker|2|ins|%cdr 6
Needlework|2|mult|*crit gash 7
Steady Breath|2|crit|%manaregen 12; %cost -4
Threadbare|2|pen|+expose 4
Dead Centre|3|twice|!damage 4 ?valone
Tracer|2|sky|*crit spite 4
Blind Spot|2|cull|+dodge 2; %evasion 8
Sharp Eyes|2|maxi|*crit mind 6
No Wasted Motion|1|calm|!damage 14; !aoe -12
Trepan|2|dot|%ailspeed 6`,
bloodpact: `
Signature|2|leech|*desp hasten 5
Clause|2|low|%cost -7; %damage 8 ?lowlife
Collateral|2|hurt|*hurt fury 12
Red Ink|3|bld|!damage 4 ?vbleeding
Heartbeat|2|per|*bld swell 4
Witness|2|burst|*bld pool 5
Scar Tissue|2|life|%armour 10; +res_all 3
Grace Period|1|rec|+phoenix 100
Usury|2|regen|+lifekill 7
In Full|2|turn|!damage 5 ?ward
Debtor's Haste|2|low|%speed 4 ?lowlife; %movespeed 3`,
frailty: `
Brittle|2|bld|*weak gash 14
Second Pair of Eyes|2|dmg|+pen 4 phys
Old Injuries|2|stun|!damage 5 ?vstunned
Unarmed|2|eff|!taken -2
Splinter|2|blast|+splash 16
Give Way|2|cull|*weak quake 12
Loose Joints|2|stun|+expose 4
Fallen Standard|2|hit|*full bare 4
Dust|2|dur|%cost -6; %damage 8 phys`,
conduction: `
Storm Cellar|2|sky|*shk star 7
Heat Sink|2|ail|%ailspeed 6
Exposed Wire|2|pen|+expose 4
Parallel|2|blast|*shk jolt 3
Tripped|2|hit|+stunhit 27
Three Elements|1|ail|+gain_fire_cold 8; +gain_cold_light 8; +gain_light_fire 8
Capacitor|2|dur|%shockeff 10; %chilleff 10
Snap|2|dmg|!damage 4 ?vhexed; %crit 7
Rewired|2|eff|%speed 3; %cost -4`,
unravelling: `
Moth-Eaten|2|dot|%duration 9; *pois wither 3
Bobbin|2|raise|%minionspeed 6; %damage 9 minion
Dropped Stitch|2|blast|*kill venom 1
Bare Threads|2|hit|+expose 4
Seamripper|2|fast|+bleed 14
Rags|2|pois|+poisoncloud 1.3
Cut Short|2|dur|+cull 4
Pattern|2|eff|%aoe 5; %damage 8 void
Selvedge|2|fast|!damage 4 dot ?vhexed`,
lethargy: `
Lead Boots|2|safe|*near numb 4
Nightcap|2|chill|*froz bare 3
Deep Sleep|2|blast|+stunhit 27
Dreamless|2|full|!damage 5 ?vstunned
Snooze|2|hit|%duration 10
Rested|2|spd|%recovery 7; %manaregen 9
Slow to Anger|2|eff|+dodge 1; %evasion 7
Wake-Up Call|1|full|!damage 14 ?vfull
Oversleep|2|dur|+freeze 4; +shatter 14`,
};
export const NEWER2: Record<string, string> = {
thornmantle: `
Longer Thorns{th}|4|-|+a_mantle 14
Hide{arm}|4|-|%armour 11
Bait{life}|3|-|%life 4
Briar{br}|2|th|*hurt spikes 11
Rose{bld}|3|th|+bleed 11; %damage 9 bleed
Rosehip{hip}|2|bld|*bld mend .5
Thicket{thick}|1|br|+a_mantle 45; !speed -5
Bark{res}|3|arm|+res_all 4
Come and Get It{hurt}|3|life|%damage 14 ?hurt
Brace{brace}|2|res|*near brace 3
Old Growth{reg}|2|life|+regenpct .5
Snagged{pull}|2|br|+pull 1
Bitter Sap{pois}|2|bld|+gain_phys_void 9; +poison 9
Hedgerow{blk}|2|arm|+block 2
Raise Hackles{fury}|2|hurt|+furykill 6; %speed 2
Deadwood{dead}|1|res|!taken -7; !movespeed -6
Barbs{thorns}|3|blk|+thorns 60
Counterstroke{cs}|2|hurt|*hurt gash 14
Needles{pen}|2|pois|+pen 3 phys
Wild Garden{near}|2|pull|!damage 1.5 ?near`,
hourkeeper: `
Slow Sand{mol}|3|-|+a_molasses 3
Long Shadow{dur}|4|-|%duration 8
Fast Clock{cdr}|4|-|%cdr 4
Standstill{stop}|1|mol|+a_molasses 9; !movespeed -7
Late{late}|2|mol|!damage 4 ?vnear
Patience{pat}|3|dur|!damage 4 ?still
Second Hand{hand}|2|cdr|*third hasten 3
Overwound{wound}|2|hand|*fresh hasten 8
Chime{chime}|2|cdr|*kill quick .06
Winter Hour{cold}|2|mol|+freeze 5; %chilleff 9
Water Clock{water}|3|pat|%manaregen 10
Ample Time{seals}|2|water|%cost -7
Dust of Ages{dust}|2|late|%damage 11 dot
Yesterday{yest}|2|dust|%ailspeed 6
Appointment{app}|2|pat|!damage 6 ?vboss
Grandfather{gf}|1|wound|%cdr 14; !speed -4
Tick{tick}|2|chime|*sixth jolt 3
Early Grave{early}|2|late|+cull 4
Leap Year{leap}|2|hand|%speed 4
Hourglass Figure{fig}|2|cold|+dodge 2`,
gluttony: `
Second Helping{g}|3|-|+a_gluttony .35
Big Bones{life}|4|-|%life 4
Table Manners{lk}|3|-|+lifekill 6
Bottomless{bot}|1|g|+a_gluttony 1.1; !speed -4
Picky Eater{pick}|2|g|!damage 5 ?vboss
Carving Knife{knife}|2|g|+cull 4
Leftovers{left}|2|lk|+wardkill 6; +manakill 3
Gravy{gravy}|2|lk|*kill mend .5
Heavyweight{hw}|2|life|+stunhit 27; %aoe 4
Hearty{heart}|2|life|%damage 3 ?perlife
Feeding Time{ft}|2|knife|*kill hasten 3
Spit Roast{fire}|2|gravy|+gain_phys_fire 9; +ignite 7
Bad Meat{pois}|2|gravy|+poison 12
Food Chain{min}|2|left|%damage 13 minion; +lifekill 3
Marrow{marrow}|2|heart|+regenpct .5
Chew{chew}|2|hw|*pack fury 6
Swallow{sw}|2|chew|+pull 1
Appetite{ap}|2|ft|!damage 3 ?rampage
Last Supper{ls}|1|pick|!damage 14 ?lowlife
Digest{dig}|2|marrow|%recovery 7; !taken -2`,
galewind: `
Stronger Wind{t}|3|-|+a_tailwind 4
Light Step{ms}|4|-|%movespeed 4
Feather{eva}|4|-|%evasion 11
Gale Force{gf}|1|t|+a_tailwind 12; !damage 8 ?moving; !damage -6 ?still
Weathercock{wc}|2|t|*move lance 5
Hop, Skip{hs}|2|ms|*move swell 4
Long Reach{far}|2|ms|%projspeed 11; +farshot 6
Untouchable{dodge}|2|eva|+dodge 2
Crosswind{cw}|2|far|*far shove 1
Paper Lantern{pl}|2|eva|%ward 11
Whistling{cr}|3|wc|%crit 13
Slipstream{ss}|2|hs|%cost -7
Draught{fire}|2|cw|+gain_light_fire 9
Cold Front{cold}|2|cw|+gain_light_cold 9
Never Still{ns}|2|hs|!damage 5 ?moving
Landing{land}|2|ss|!damage 7 ?landed
Whirlwind{ww}|2|cr|*crit blades 4
Kite{kite}|2|dodge|!taken -3 ?moving
Zephyr{ze}|1|gf|%speed 7; %life -6
Second Breath{sb}|2|pl|*move sip .5`,
procession: `
More Torches{p}|3|-|+a_procession 4
Torchbearers{md}|4|-|%damage 9 minion
Ironclad{ml}|3|-|%minionlife 13
Totem Pole{td}|3|p|%damage 11 totem
Wildfire{wild}|1|p|+a_procession 14; %minionlife -20
Quick March{ms}|3|md|%minionspeed 5
Burnt Offering{ex}|2|ml|+minionexplode 16
Shared Flame{you}|2|md|+minionyou 14
Lit from Within{ign}|2|p|+ignite 12
Kindling{ki}|2|ign|+igniteblast 4
Processional{pr}|1|ml|+minions 1
Ash on the Brow{res}|2|ml|+res_all 4
Effigy{tm}|1|td|+totemmax 1; !damage -5
Wax{dur}|2|td|%duration 11
Smoke Offering{so}|2|res|*hurt mist 9
Candlelight{cl}|2|you|%damage 3 ?perminion
Pyrelord{pl}|2|ki|!damage 5 ?vignited
Sparks{sp}|2|ms|%crit 13; +critmulti 4
Rekindle{rk}|2|ex|+echosummon 7
Votive{vo}|2|cl|%auraeff 5`,
mirrorveil: `
Thicker Veil{v}|3|-|+a_veil 5
Shimmer{eva}|4|-|%evasion 11
Polished{ward}|3|-|%ward 10
Nothing There{no}|1|v|+a_veil 20; %life -8
Double Image{di}|2|v|+dodge 2
Reflection{ref}|2|v|*hurt spite 14
Trick Glass{cr}|3|eva|%crit 14
Slivers{cm}|2|cr|+critmulti 9
Seven Years{sy}|2|cm|*crit wither 3
Quicksilver{ms}|2|eva|%movespeed 5
Silvered{sil}|2|ward|+res_all 4
Vanity{van}|2|sil|!damage 5 ?fulllife
Hall of Me{hall}|2|di|*move shade 4
Two-Way{tw}|2|ref|+spellblock 4
Bright Edge{be}|2|cr|+gain_light_phys 7; +gain_phys_light 7
Dazzle{daz}|2|ms|*near numb 4
Sleight{sl}|2|hall|%speed 3
Refraction{rf}|2|be|%projspeed 9; %damage 9 projectile
Behind Glass{bg}|2|van|!damage 5 ?vfar
Last Reflection{lr}|1|sil|+phoenix 100`,
deepwells: `
Deeper{w}|3|-|+a_wellspring .15
Reservoir{mana}|4|-|%mana 6
Rainfall{mr}|4|-|%manaregen 11
Artesian{art}|1|w|+a_wellspring .5; %cost 15
Full Bucket{fb}|2|mana|!damage 4 ?fullmana
Cistern{cis}|2|mana|%damage 2 ?permana
Clear Water{cl}|3|mr|%cost -4
Undertow{un}|2|w|*brim draw 1
Cold Spring{cold}|2|w|+gain_cold_light 7; +freeze 4
Still Waters{sw}|2|cl|!damage 4 ?still
Moss{moss}|2|un|+regenpct .4
Tides{tid}|2|fb|*brim swell 4
Wishing Well{ww}|2|cis|*brim mind 6
Drink Deep{dd}|2|cl|+manakill 4
Flooded{fl}|2|tid|%aoe 6
Salt Water{salt}|2|cold|%chilleff 11; +expose 3
Mirror Pool{mp}|1|cis|+mindover 14
Overspill{os}|2|ww|*brim shield 1
Condensation{con}|2|moss|%ward 9
Dowser{dow}|2|dd|%cdr 5`,
gallery: `
Front Row{g}|3|-|+a_gallery 4
Sharpened{dmg}|4|-|%damage 7
Block{cull}|3|-|+cull 2
Standing Room{sr}|1|g|+a_gallery 14; !damage -8 ?vfull
Last Words{lw}|2|g|*weak lance 6
Hooded{hood}|2|cull|%crit 13; +critmulti 4
Clean Stroke{cs}|2|hood|*weak swell 4
Encore{enc}|2|lw|*kill again 5
Blood in the Straw{bld}|2|dmg|+bleed 13
Applause{ap}|2|g|+furykill 6
Rotten Fruit{rf}|2|ap|+poison 13
Heavy Axe{ax}|2|dmg|+stunhit 27; %aoe 4
Next{next}|2|enc|*kill hasten 3
Ticket Price{tp}|2|cull|+lifekill 5; +manakill 3
Tyrant{ty}|2|cs|!damage 5 ?vboss
Drumroll{dr}|2|ax|!damage 5 ?vstunned
Crowd Favourite{cf}|2|rf|!damage 1.5 ?vcrowd
Pardon{par}|2|tp|!taken -3
Final Act{fa}|1|sr|!damage 16 ?vlow
Souvenir{sou}|2|next|%quantity 4; *kill mend .4`,
sharedtorment: `
Deeper Pain{t}|3|-|+a_torment 4
Spite{hex}|4|-|%hexeff 5
Sores{ail}|4|-|%ailspeed 4
Agony{ag}|1|t|+a_torment 15; !damage -5
Wide Misery{rad}|2|hex|%aoe 6
Three Ways to Hurt{three}|2|ail|+ignite 5; +poison 7; +bleed 7
Raw{raw}|2|t|+expose 4
Open Secret{os}|2|hex|+hexhit 7
Bitter Pill{bp}|2|three|%damage 11 dot
Compounding{com}|2|bp|!damage 4 ?vailing
Second Hex{two}|1|os|+hexmax 1; %hexeff -20
Whispered{wh}|2|os|*sixth wither 2
Sympathy{sy}|2|raw|+wardkill 5; +lifekill 5
Bruised{br}|2|raw|+pen 3 void
Long Night{ln}|2|ail|%duration 9
Burst Boil{bb}|2|rad|+hexblast 6
Contagion{ct}|2|ln|*kill venom 1
Schadenfreude{sch}|2|sy|!damage 5 ?vhexed
Old Hatred{oh}|2|br|+gain_phys_void 9
Mercy{mer}|2|com|+cull 4`,
stormcrown: `
Taller Crown{c}|3|-|+a_stormcrown 11
Bright{dmg}|4|-|%damage 9 light
Static Hair{shk}|3|-|+shock 7
Tyrant's Circlet{ty}|1|c|+a_stormcrown 38; !speed -5
Points{pt}|2|c|*sixth arc 5
Lightning Rod{lr}|2|shk|*hurt jolt 6
Ozone{oz}|2|shk|%shockeff 10
Regalia{reg}|2|c|%ward 11
Sceptre{sc}|3|dmg|%damage 8 spell; %aoe 3
Orb of State{orb}|2|sc|%duration 9; %damage 9 orb
Crown Jewels{cj}|3|dmg|%crit 13
Diadem{dia}|2|cj|+critmulti 9
Heir Apparent{ha}|2|reg|%minionspeed 5; %damage 11 minion
Royal Decree{rd}|2|pt|+stunhit 27
By Right{by}|2|oz|!damage 4 ?vshocked
Court{court}|2|rd|!damage 1.5 ?vcrowd
Throne{th}|2|reg|!damage 4 ?still; %recovery 5
Usurper{us}|1|dia|+conv_light_void 40; +poison 18
Coronation{cor}|2|orb|*fresh star 11
Conduct{cond}|2|by|+pen 3 light`,
doom: `
Heavier Doom{eff}|4|-|%hexeff 8
Wide Doom{rad}|3|-|%aoe 15
Sooner{dur}|3|-|%duration -10; %damage 4
Later{later}|1|eff|%duration 45; %hexeff 14
Told You So{dmg}|2|eff|!damage 6 ?vhexed
Spreads{hit}|2|dur|+hexhit 8
Knell{knell}|2|dmg|*sixth quake 9
Written in Ash{fire}|2|rad|+gain_void_fire 9; +ignite 8
Cinders After{ca}|2|fire|*kill star 7
Omen{cr}|2|dmg|%crit 12
Dread{dread}|2|rad|*near numb 4
Blackened Sky{sky}|2|knell|+stormcall 6
Foretold{ft}|2|hit|%cost -6; %speed 2
Everyone's Turn{exp}|2|ca|+explode 8
Ruin{ruin}|2|cr|+expose 4
Judgement{ju}|2|ruin|!damage 5 ?vboss
Ending{end}|2|exp|+cull 4
No Tomorrow{nt}|1|later|!damage 14 ?vhexed; !taken 5`,
thirst: `
Parched{eff}|4|-|%hexeff 9
Drought{rad}|3|-|%aoe 15
Long Dry{dur}|3|-|%duration 15
Sip{leech}|2|eff|+leech .2
Gulp{lk}|2|leech|+lifekill 6
Bloodwine{bld}|2|leech|+bleed 11; %damage 9 bleed
Salt{salt}|2|rad|+hexblast 7
Shared Cup{min}|2|lk|%damage 12 minion; %minionlife 8
Dregs{dregs}|2|lk|*weak mend .5
Brimming{brim}|2|dur|!damage 4 ?fulllife
Second Round{sr}|2|bld|*bld pool 6
Hangover{hang}|2|salt|+stunhit 27
Spreading Dryness{hit}|2|dur|+hexhit 8
Mana Drought{mana}|2|hit|+manaleech .2; %cost -4
Oasis{oas}|2|brim|%recovery 8
Mirage{mir}|2|mana|*brim shade 4
Unquenched{unq}|1|dregs|!damage 14 ?lowlife
Heady{heady}|2|oas|!damage 5 ?vhexed`,
glass: `
Thinner{eff}|4|-|%hexeff 9
Pane{rad}|3|-|%aoe 15
Annealed{dur}|3|-|%duration 15
Flaw{cm}|3|eff|+critmulti 8
Hairline{cr}|3|eff|%crit 13
Splinter{spl}|2|cm|*crit gash 7
Shards{sha}|2|spl|*crit spikes 5
Ringing{ring}|2|cr|*crit stun .3
Cold Glass{cold}|2|rad|+freeze 5; +shatter 14
Tempered{temp}|2|dur|+block 1; %armour 6
Spreading Cracks{hit}|2|dur|+hexhit 8
Throwing Stones{ts}|2|hit|%projspeed 9; !damage 4 ?vfar
Broken Pane{blast}|2|rad|+hexblast 7
See-Through{exp}|2|cold|+expose 4
Kaleidoscope{kal}|2|blast|%damage 11 ele
Seeing Double{tw}|2|sha|+twicecrit 5
House of Glass{house}|1|cm|+critmulti 30; !taken 6
Insight{ins}|2|ring|+insightcrit 8`,
};
