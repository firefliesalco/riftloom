/** Auras and Hexes. OUTER2 grows the older ones; NEWER2 are whole trees. Same notation as spec5.ts. What is on an Aura's tree works for the whole hero */
export const OUTER2: Record<string, string> = {
emberheart: `
Banked|2|blast|*burn pool 8
Bellows{zbellows}|2|dmg|*kill hasten 8
Coal Walker{zcoalwalker}|2|trail|+firetrail .8
Soot|2|life|*hurt mist 14
Sparks Upward|2|ign|*crit scald 8
Ember Shield|2|life|%armour 10; +thorns 40
Firebrand|2|min|+minionexplode 14
Second Flame|3|dot|+gain_fire_void 6
Kiln-Hard|2|risk|+res_all 5; +grithit 8
Beacon{zbeacon}|1|allf|*far star 32
Dry Tinder{zdrytinder}|2|pen|*burn nova 10`,
rimeveil: `
Hush{zhush}|2|hold|*calm sip 4
Snow Load|2|frz|*pack numb 4
Ice Lens{zicelens}|2|crit|*froz lance 10
White Breath{zwhitebreath}|2|dmg|*near numb 16
Glass Skin|2|ward|*hurt nova 14
Long Dark{zlongdark}|2|pulse|*chl shield 5
Frozen Stars|2|shat|*froz star 8
Winter Coat{zwintercoat}|2|ward|*hurt frz 0.6
Even Colder{zevencolder}|2|pen|*froz spikes 10
Slow River{zslowriver}|2|hit|*froz sip 4
Ice Road|2|hold|%movespeed 5; +dodge 1`,
stormpulse: `
Ground Current|2|dis|*shk arc 6
Tail of the Storm|2|run|*move hasten 4.8
Heavy Air{zheavyair}|2|sky|*near stun 0.6
Quick Study|2|crit|+insightcrit 8
Wind Shear|3|spd|%projspeed 9; +farshot 5
Storm Glass{zstormglass}|2|run|*shk shield 5
Fulgurite|2|pen|*crit spikes 6
Racing Heart|2|wild|+furykill 7
Live Wire{zlivewire}|2|dmg|*shk star 11
Cloudbreak{zcloudbreak}|1|all|*pack star 38
Static Charge|2|shk|+zap 5`,
gravewhisper: `
Shallow Graves|2|raise|%minionlife 14; *kill shade 3
Cold Soil|2|dot|%cost -6; +lifekill 5
Worms|2|cloud|*pois gash 11
Second Funeral|2|min|+minionexplode 15
Spite|2|mark|*weak wither 6
Black Candle{zblackcandle}|2|pen|*pois double 13
Bone Chill|2|dmg|+freeze 5; %chilleff 9
Murmur{zmurmur}|2|pois|*hexd hexon 2
Mourning|2|life|+regenpct .4; %ward 8
Open Casket|1|all|%hexeff 14; +hexhit 7
Unmarked|2|mark|+dodge 2; +res_void 6`,
warbanner: `
War Drums|2|spd|*pack hasten 4.8
Standard Bearer|2|life|+block 2; %recovery 6
Vanguard{zvanguard}|2|dmg|*fresh swell 18
Red Mile|2|bld|*bld gash 11
Spoils|2|maxf|+lifekill 7; +manakill 4
Splintered Shields{zsplinteredshie}|2|stun|*stn spikes 34
Breakthrough{zbreakthrough}|2|ramp|*move swell 21
Two Abreast|2|near|+splash 18 melee
Hold Nothing Back|1|ramp|!damage 16; %armour -20
Company of Heroes{zcompanyofheroe}|2|min|*kill brace 8 minion
Whet the Blade{zwhettheblade}|2|dmg|*full gash 24`,
bastion: `
Rivets{zrivets}|2|arm|*hurt spikes 30
Counterweight|2|blk|*hurt quake 18
Gatehouse|2|grit|*near brace 3
Moat|2|res|*near numb 4
Keep|2|life|+regenpct .4; %recovery 5
Bulwark{zbulwark}|2|maxg|*near stun 0.6
Iron Maiden|2|thorn|*hurt gash 26
Portcullis{zportcullis}|2|blk|*near shove 4
Heavy Tread|2|off|%aoe 8; *pack quake 11
Last Wall{zlastwall}|1|last|*desp brace 14
Watchtower|2|ele|+spellblock 4`,
wardlight: `
Lantern{zlantern}|2|ward|*ward numb 16
Prism|2|dmg|*ward spite 8
Glow|2|kill|*kill shield 1
Vigil{zvigil}|2|mana|*still shield 5
Overglow|2|per|*ward lance 8
Borrowed Light|2|sup|+gain_light_cold 9
Hard Light|2|less|+block 2; %ward 6
Moth|2|void|*ward hasten 4.8
Candle Ends{zcandleends}|2|rec|+wicks 1
Halo|1|per|+maxinsight 1; +insightcrit 6
Unshadowed{zunshadowed}|2|less|*full jolt 11`,
packbond: `
Howl|2|spd|*pack hasten 4.8
Scavengers|2|boom|+lifekill 6; +wardkill 5
Big Litter{zbiglitter}|1|more|+echosummon 9
Old Blood|2|crit|+bleed 14; %damage 8 bleed
Play Dead|2|raise|+minionexplode 13
Den|2|guard|%minionlife 13; +regenpct .3
Flank{zflank}|2|dmg|*sixth stick 24 minion
Runt|2|life|*weak double 8
Shared Kill|2|you|+manakill 4; +furykill 6
Moonlight|2|crit|*crit stun .3
Oath|1|per|%auraeff 14`,
exactitude: `
Long Exposure{zlongexposure}|2|calm|*far mark 8
Clockmaker{zclockmaker}|2|ins|*crit quick 0.4
Needlework|2|mult|*crit gash 11
Steady Breath{zsteadybreath}|2|crit|*still sip 4
Threadbare|2|pen|+expose 4
Dead Centre{zdeadcentre}|2|twice|+w_lone 9
Tracer|2|sky|*crit spite 6
Blind Spot|2|cull|+dodge 2; %evasion 8
Sharp Eyes|2|maxi|*crit mind 6
No Wasted Motion{znowastedmotion}|1|calm|!damage 14; !aoe -12; *lone stick 43
Trepan{ztrepan}|2|dot|*crit wither 35`,
bloodpact: `
Signature|2|leech|*desp hasten 8
Clause{zclause}|2|low|*dry gash 40
Collateral|2|hurt|*hurt fury 12
Red Ink{zredink}|2|bld|*bld double 13
Heartbeat|2|per|*bld swell 6
Witness|2|burst|*bld pool 8
Scar Tissue{zscartissue}|2|life|*hurt brace 8
Grace Period|1|rec|+phoenix 100
Usury|2|regen|+lifekill 7
In Full{zinfull}|2|turn|*ward spite 27
Debtor's Haste{zdebtorshaste}|2|low|*desp quick 0.4`,
frailty: `
Brittle|2|bld|*weak gash 14
Second Pair of Eyes{zsecondpairofey}|2|dmg|*hexd bare 6 phys
Old Injuries{zoldinjuries}|2|stun|*stn gash 30
Unarmed|2|eff|!taken -2
Splinter|2|blast|+splash 16
Give Way|2|cull|*weak quake 12
Loose Joints|2|stun|+expose 4
Fallen Standard|2|hit|*full bare 4
Dust{zdust}|2|dur|*hexd stick 12`,
conduction: `
Storm Cellar|2|sky|*shk star 7
Heat Sink{zheatsink}|2|ail|*burn pool 6
Exposed Wire|2|pen|+expose 4
Parallel|2|blast|*shk jolt 3
Tripped{ztripped}|2|hit|*shk stun 0.6
Three Elements|1|ail|+gain_fire_cold 8; +gain_cold_light 8; +gain_light_fire 8
Capacitor{zcapacitor}|2|dur|*froz nova 6
Snap{zsnap}|2|dmg|+w_hexpop 33
Rewired{zrewired}|2|eff|*shk hasten 5`,
unravelling: `
Moth-Eaten|2|dot|%duration 9; *pois wither 3
Bobbin{zbobbin}|2|raise|*pois hasten 5 minion
Dropped Stitch|2|blast|*kill venom 1
Bare Threads|2|hit|+expose 4
Seamripper|2|fast|+bleed 14
Rags|2|pois|+poisoncloud 1.3
Cut Short|2|dur|+cull 4
Pattern{zpattern}|2|eff|*sick bare 8
Selvedge{zselvedge}|2|fast|*hexd venom 1`,
lethargy: `
Lead Boots|2|safe|*near numb 4
Nightcap|2|chill|*froz bare 3
Deep Sleep{zdeepsleep}|2|blast|*stn hexon 2
Dreamless{zdreamless}|2|full|*stn spikes 21
Snooze{zsnooze}|2|hit|*hexd numb 16
Rested|2|spd|%recovery 7; %manaregen 9
Slow to Anger|2|eff|+dodge 1; %evasion 7
Wake-Up Call{zwakeupcall}|1|full|*full nova 18
Oversleep|2|dur|+freeze 4; +shatter 14`,
};
export const NEWER2: Record<string, string> = {
thornmantle: `
Longer Thorns{th}|4|-|+a_mantle 14
Hide{arm}|2|-|*hurt grit 25
Bait{life}|2|-|*hurt mend 2
Briar{br}|2|th|*hurt spikes 18
Rose{bld}|3|th|+bleed 11; %damage 9 bleed
Rosehip{hip}|2|bld|*bld mend .5
Thicket{thick}|1|br|+a_mantle 45; !speed -5
Bark{res}|2|arm|*hurt brace 8
Come and Get It{hurt}|2|life|*hurt lance 24
Brace{brace}|2|res|*near brace 3
Old Growth{reg}|2|life|+regenpct .5
Snagged{pull}|2|br|+pull 1
Bitter Sap{pois}|2|bld|+gain_phys_void 9; +poison 9
Hedgerow{blk}|2|arm|+block 2
Raise Hackles{fury}|2|hurt|+furykill 6; %speed 2
Deadwood{dead}|1|res|!taken -7; !movespeed -6
Barbs{thorns}|3|blk|+thorns 60
Counterstroke{cs}|2|hurt|*hurt gash 22
Needles{pen}|2|pois|*hurt trap 27
Wild Garden{near}|2|pull|*near venom 1`,
hourkeeper: `
Slow Sand{mol}|3|-|+a_molasses 3
Long Shadow{dur}|2|-|*third linger 1.5
Fast Clock{cdr}|2|-|*crit quick 0.4
Standstill{stop}|1|mol|+a_molasses 9; !movespeed -7
Late{late}|2|mol|+w_late 5
Patience{pat}|2|dur|*still mind 18
Second Hand{hand}|2|cdr|*third hasten 4.8
Overwound{wound}|2|hand|*fresh hasten 13
Chime{chime}|2|cdr|*kill quick .06
Winter Hour{cold}|2|mol|+freeze 5; %chilleff 9
Water Clock{water}|2|pat|*rest sip 4
Ample Time{seals}|2|water|+w_free 16
Dust of Ages{dust}|2|late|*sick linger 1.5
Yesterday{yest}|1|dust|*glw again 40
Appointment{app}|2|pat|*rare quick 0.4
Grandfather{gf}|1|wound|%cdr 14; !speed -4; *rest again 96
Tick{tick}|2|chime|*sixth jolt 4.8
Early Grave{early}|2|late|+cull 4
Leap Year{leap}|2|hand|*rest swell 32
Hourglass Figure{fig}|2|cold|+dodge 2`,
gluttony: `
Second Helping{g}|3|-|+a_gluttony .35
Big Bones{life}|2|-|*full mend 2
Table Manners{lk}|3|-|+lifekill 6
Bottomless{bot}|1|g|+a_gluttony 1.1; !speed -4
Picky Eater{pick}|2|g|*rare mend 2
Carving Knife{knife}|2|g|+cull 4
Leftovers{left}|2|lk|+wardkill 6; +manakill 3
Gravy{gravy}|2|lk|*kill mend .5
Heavyweight{hw}|2|life|*full stun 0.6
Hearty{heart}|2|life|*full double 21
Feeding Time{ft}|2|knife|*kill hasten 4.8
Spit Roast{fire}|2|gravy|+gain_phys_fire 9; +ignite 7
Bad Meat{pois}|2|gravy|+poison 12
Food Chain{min}|2|left|%damage 13 minion; +lifekill 3
Marrow{marrow}|2|heart|+regenpct .5
Chew{chew}|2|hw|*pack fury 6
Swallow{sw}|2|chew|+pull 1
Appetite{ap}|2|ft|+w_grow 8
Last Supper{ls}|1|pick|*desp nova 45
Digest{dig}|2|marrow|*kill brace 8`,
galewind: `
Stronger Wind{t}|3|-|+a_tailwind 4
Light Step{ms}|2|-|*move quick 0.4
Feather{eva}|2|-|+dodge 2
Gale Force{gf}|1|t|+a_tailwind 12; !damage 8 ?moving; !damage -6 ?still
Weathercock{wc}|2|t|*move lance 8
Hop, Skip{hs}|2|ms|*move swell 6
Long Reach{far}|2|ms|%projspeed 11; +farshot 6
Untouchable{dodge}|2|eva|+dodge 2
Crosswind{cw}|2|far|*far shove 1
Paper Lantern{pl}|2|eva|*move shield 5
Whistling{cr}|2|wc|*far blades 10
Slipstream{ss}|2|hs|*far sip 4
Draught{fire}|2|cw|+gain_light_fire 9
Cold Front{cold}|2|cw|+gain_light_cold 9
Never Still{ns}|2|hs|*move double 24
Landing{land}|2|ss|*move nova 18
Whirlwind{ww}|2|cr|*crit blades 6
Kite{kite}|2|dodge|*move brace 8
Zephyr{ze}|1|gf|%speed 7; %life -6
Second Breath{sb}|2|pl|*move sip .5`,
procession: `
More Torches{p}|3|-|+a_procession 4
Torchbearers{md}|2|-|*burn double 13 minion
Ironclad{ml}|2|-|*kill brace 8 minion
Totem Pole{td}|2|p|*sixth star 21 totem
Wildfire{wild}|1|p|+a_procession 14; %minionlife -20
Quick March{ms}|2|md|*kill hasten 8 minion
Burnt Offering{ex}|2|ml|+minionexplode 16
Shared Flame{you}|2|md|+minionyou 14
Lit from Within{ign}|2|p|+ignite 12
Kindling{ki}|2|ign|+igniteblast 4
Processional{pr}|1|ml|+minions 1; !damage -3 minion
Ash on the Brow{res}|2|ml|*hurt pool 14
Effigy{tm}|1|td|+totemmax 1; !damage -5
Wax{dur}|2|td|*burn linger 1.35
Smoke Offering{so}|2|res|*hurt mist 14
Candlelight{cl}|2|you|+minionyou 7
Pyrelord{pl}|2|ki|*burn bare 10
Sparks{sp}|2|ms|*crit scald 27
Rekindle{rk}|2|ex|+echosummon 7
Votive{vo}|2|cl|%auraeff 5`,
mirrorveil: `
Thicker Veil{v}|3|-|+a_veil 5
Shimmer{eva}|2|-|+dodge 2
Polished{ward}|2|-|*calm shield 5
Nothing There{no}|1|v|+a_veil 20; %life -8
Double Image{di}|2|v|+dodge 2
Reflection{ref}|2|v|*hurt spite 22
Trick Glass{cr}|2|eva|*crit bolts 10
Slivers{cm}|2|cr|*crit shield 5
Seven Years{sy}|2|cm|*crit wither 4.8
Quicksilver{ms}|2|eva|*move bolts 11
Silvered{sil}|2|ward|*hurt blades 14
Vanity{van}|2|sil|*calm swell 14
Hall of Me{hall}|2|di|*move shade 4
Two-Way{tw}|2|ref|+spellblock 4
Bright Edge{be}|2|cr|+gain_light_phys 7; +gain_phys_light 7
Dazzle{daz}|2|ms|*near numb 4
Sleight{sl}|2|hall|+w_back 40
Refraction{rf}|2|be|*sixth arc 18
Behind Glass{bg}|2|van|*far lance 16
Last Reflection{lr}|1|sil|+phoenix 100`,
deepwells: `
Deeper{w}|3|-|+a_wellspring .15
Reservoir{mana}|2|-|*kill sip 4
Rainfall{mr}|2|-|*calm sip 4
Artesian{art}|1|w|+a_wellspring .5; %cost 15
Full Bucket{fb}|2|mana|*brim double 24
Cistern{cis}|2|mana|+mindover 4
Clear Water{cl}|2|mr|+w_free 16
Undertow{un}|2|w|*brim draw 1
Cold Spring{cold}|2|w|+gain_cold_light 7; +freeze 4
Still Waters{sw}|2|cl|*still sip 4
Moss{moss}|2|un|+regenpct .4
Tides{tid}|2|fb|*brim swell 6
Wishing Well{ww}|2|cis|*brim mind 6
Drink Deep{dd}|2|cl|+manakill 4
Flooded{fl}|2|tid|*brim nova 18
Salt Water{salt}|2|cold|%chilleff 11; +expose 3
Mirror Pool{mp}|1|cis|+mindover 14
Overspill{os}|2|ww|*brim shield 1
Condensation{con}|2|moss|*calm shield 5
Dowser{dow}|2|dd|*dry quick 0.4`,
gallery: `
Front Row{g}|3|-|+a_gallery 4
Sharpened{dmg}|2|-|*full double 21
Block{cull}|3|-|+cull 2
Standing Room{sr}|1|g|+a_gallery 14; !damage -8 ?vfull
Last Words{lw}|2|g|*weak lance 10
Hooded{hood}|2|cull|*crit mark 8
Clean Stroke{cs}|2|hood|*weak swell 6
Encore{enc}|2|lw|*kill again 8
Blood in the Straw{bld}|2|dmg|+bleed 13
Applause{ap}|2|g|+furykill 6
Rotten Fruit{rf}|2|ap|+poison 13
Heavy Axe{ax}|2|dmg|*weak stun 0.6
Next{next}|2|enc|*kill hasten 4.8
Ticket Price{tp}|2|cull|+lifekill 5; +manakill 3
Tyrant{ty}|2|cs|*rare stun 0.6
Drumroll{dr}|2|ax|*stn double 43
Crowd Favourite{cf}|2|rf|+w_many 3
Pardon{par}|2|tp|*rare brace 8
Final Act{fa}|1|sr|*weak quake 38
Souvenir{sou}|2|next|%quantity 4; *kill mend .4`,
sharedtorment: `
Deeper Pain{t}|3|-|+a_torment 4
Spite{hex}|4|-|%hexeff 5
Sores{ail}|2|-|*sick linger 1.5
Agony{ag}|1|t|+a_torment 15; !damage -5
Wide Misery{rad}|2|hex|*kill infect 2
Three Ways to Hurt{three}|2|ail|+ignite 5; +poison 7; +bleed 7
Raw{raw}|2|t|+expose 4
Open Secret{os}|2|hex|+hexhit 7
Bitter Pill{bp}|2|three|*sick mend 2
Compounding{com}|2|bp|*sick double 30
Second Hex{two}|1|os|+hexmax 1; %hexeff -20
Whispered{wh}|2|os|*sixth wither 3.2
Sympathy{sy}|2|raw|+wardkill 5; +lifekill 5
Bruised{br}|2|raw|*sick bare 13
Long Night{ln}|2|ail|*hexd linger 1.4
Burst Boil{bb}|2|rad|+hexblast 6
Contagion{ct}|2|ln|*kill venom 1
Schadenfreude{sch}|2|sy|*hexd hexon 2
Old Hatred{oh}|2|br|+gain_phys_void 9
Mercy{mer}|2|com|+cull 4`,
stormcrown: `
Taller Crown{c}|3|-|+a_stormcrown 11
Bright{dmg}|2|-|*crit star 18 light
Static Hair{shk}|3|-|+shock 7
Tyrant's Circlet{ty}|1|c|+a_stormcrown 38; !speed -5
Points{pt}|2|c|*sixth arc 8
Lightning Rod{lr}|2|shk|*hurt jolt 10
Ozone{oz}|2|shk|*shk linger 1.35
Regalia{reg}|2|c|*shk shield 5
Sceptre{sc}|2|dmg|*pack arc 18 spell
Orb of State{orb}|2|sc|*shk spite 13
Crown Jewels{cj}|2|dmg|*crit jolt 11
Diadem{dia}|2|cj|+twicecrit 5
Heir Apparent{ha}|2|reg|*shk double 13 minion
Royal Decree{rd}|2|pt|*rare stun 0.6
By Right{by}|2|oz|*shk stick 11
Court{court}|2|rd|*pack stun 0.6
Throne{th}|2|reg|*still mend 2
Usurper{us}|1|dia|+conv_light_void 40; +poison 18
Coronation{cor}|2|orb|*fresh star 18
Conduct{cond}|2|by|*shk bare 10`,
doom: `
Heavier Doom{eff}|4|-|%hexeff 8
Wide Doom{rad}|2|-|%aoe 18; *kill hexon 2
Sooner{dur}|2|-|%duration -12; *weak wither 22
Later{later}|1|eff|%duration 45; %hexeff 14
Told You So{dmg}|2|eff|*hexd mark 5
Spreads{hit}|2|dur|+hexhit 8
Knell{knell}|2|dmg|*sixth quake 9
Written in Ash{fire}|2|rad|+gain_void_fire 9; +ignite 8
Cinders After{ca}|2|fire|*kill star 7
Omen{cr}|2|dmg|*crit shade 8
Dread{dread}|2|rad|*near numb 4
Blackened Sky{sky}|2|knell|+stormcall 6
Foretold{ft}|2|hit|*hexd sip 4
Everyone's Turn{exp}|2|ca|+explode 8
Ruin{ruin}|2|cr|+expose 4
Judgement{ju}|2|ruin|*rare star 13
Ending{end}|2|exp|+cull 4
No Tomorrow{nt}|1|later|!damage 14 ?vhexed; !taken 5`,
thirst: `
Parched{eff}|4|-|%hexeff 9
Drought{rad}|2|-|%aoe 18; *kill mend 2
Long Dry{dur}|2|-|*hexd shield 5
Sip{leech}|2|eff|*hexd mend 2
Gulp{lk}|2|leech|+lifekill 6
Bloodwine{bld}|2|leech|+bleed 11; %damage 9 bleed
Salt{salt}|2|rad|+hexblast 7
Shared Cup{min}|2|lk|*bld mend 2 minion
Dregs{dregs}|2|lk|*weak mend .5
Brimming{brim}|2|dur|*calm swell 9
Second Round{sr}|2|bld|*bld pool 6
Hangover{hang}|2|salt|*hexd stun 0.6
Spreading Dryness{hit}|2|dur|+hexhit 8
Mana Drought{mana}|2|hit|+manaleech .2; %cost -4
Oasis{oas}|2|brim|%recovery 8
Mirage{mir}|2|mana|*brim shade 4
Unquenched{unq}|1|dregs|*desp double 36
Heady{heady}|2|oas|*hexd sip 4`,
glass: `
Thinner{eff}|4|-|%hexeff 9
Pane{rad}|2|-|%aoe 18; *froz arc 6
Annealed{dur}|2|-|*hexd frz 0.6
Flaw{cm}|2|eff|*crit stick 12
Hairline{cr}|2|eff|*crit bolts 6
Splinter{spl}|2|cm|*crit gash 7
Shards{sha}|2|spl|*crit spikes 5
Ringing{ring}|2|cr|*crit stun .3
Cold Glass{cold}|2|rad|+freeze 5; +shatter 14
Tempered{temp}|2|dur|+block 1; %armour 6
Spreading Cracks{hit}|2|dur|+hexhit 8
Throwing Stones{ts}|2|hit|*far spikes 10
Broken Pane{blast}|2|rad|+hexblast 7
See-Through{exp}|2|cold|+expose 4
Kaleidoscope{kal}|1|blast|+w_turn 7
Seeing Double{tw}|2|sha|+twicecrit 5
House of Glass{house}|1|cm|+critmulti 30; !taken 6
Insight{ins}|2|ring|+insightcrit 8`,
};
