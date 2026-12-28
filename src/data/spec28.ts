/** Trees of the utility skills (data/utility.ts). Same notation as spec5.ts. What they grant the hero is Afterglow: it holds for some seconds after each use */
export const UTIL: Record<string, string> = {
lodestone: `
Deep Vein{seed}|3|-|+ut_seed 1
Mother Lode{lode}|1|seed|+ut_seed 4; %cost 40
Kindred Stones{kin}|2|-|+ut_kin 14
Every Colour{mix}|1|kin|+fragmix 30; +ut_seed 1
Orrery of Shards{orbit}|1|kin|+ut_orbit 90
Afterimage of Iron{shine}|2|orbit|+bladering 2
Heavier Dust{pow}|2|seed|+fragpow 22
Room for More{max}|2|lode|+fragmax 3
Magnet{pull}|2|-|*third draw 4
Polar Night{pole}|1|pull|*rest rift 30
Iron Filings{filings}|2|pull|*other leave 2
Attraction{noose}|1|pole|+noose 2
Quick Pull{quick}|3|-|%cdr 10; %cost 8
Grounded{ground}|2|quick|!taken -4
Lingering Field{glow}|2|ground|+w_glow 1.5
Sparks Fly{shock}|2|filings|*third nova 18
Pocketful{pock}|2|kin|*kill leave 1
Compass Needle{need}|2|pull|*third mark 9
Scrap Heap{scra}|2|lode|*rest leave 5
Strange Attractor{stra}|1|pole|*other tie 30
True Weight{weig}|2|pow|*third quake 24
Alloy{allo}|2|mix|*third leave 2
Polarity{pola}|1|quick|*other shove 4
Humming{humm}|2|glow|*glw mind 30`,
glassguard: `
Double Glazing{thick}|3|-|+ut_thick 7
Leaded Window{lead}|1|thick|+ut_thick 20; %cdr -20
Shards Everywhere{shards}|2|-|+ut_shards 60
Glass Ground{grd}|1|shards|*hurt leave 2
Throw It Back{pane}|2|-|+ut_pane 90
Hall of Mirrors{mirror}|1|pane|+dodge 6
Tempered{temper}|2|thick|*hurt shield 5
Second Pane{second}|3|-|%cdr 9
Cold to the Touch{cold}|2|second|*other numb 14
Frosted{frost}|1|cold|+frostpulse 2.5
Stained Glass{stain}|2|mirror|+spellblock 4
Rose Window{rose}|1|stain|*rest shield 8
Lasting Putty{dur}|2|temper|%duration 18
Clear View{view}|2|dur|+w_glow 1.5
Hairline{hair}|2|grd|*hurt spikes 40
Breath on Glass{breath}|1|frost|*glw frz .5
Splinter Garden{gard}|2|shards|*hurt blades 24
Light Bends{bend}|2|pane|*hurt numb 16
Greenhouse{gree}|2|dur|*still mend 2
Kintsugi{kint}|1|lead|*hurt mend 4
Smoked Glass{smok}|2|stain|*hurt mist 22
Magnifier{magn}|2|view|*glw swell 14
Safety Glass{safe}|2|temper|*hurt brace 9
Shop Window{shop}|1|second|*hurt tie 30`,
quarrymark: `
Fair Game{prey}|3|-|+ut_prey 4
Big Game{big}|1|prey|+ut_prey 12; %duration -40
Follow the Blood{chase}|2|-|+ut_chase 1
Never Lost One{hunt}|1|chase|+ut_chase 3; %duration -25
First Blood{first}|3|-|+ut_first 30
Every Weapon in Turn{turns}|1|first|*other double 90
Beaters{beat}|2|chase|*rest draw 4
Baying{bay}|2|beat|*third shade 14
Nowhere to Hide{bare}|2|prey|*third bare 6
Pinned{pin}|1|bare|*fresh stun .6
Long Hunt{dur}|2|hunt|%duration 20
Quick Eye{eye}|2|-|%cdr 10
Hunter's Stride{run}|2|eye|%movespeed 7
Trophy Wall{fury}|2|run|*other fury 30
Cold Trail{glow}|2|dur|+w_glow 1.5
Bait{bait}|1|turns|*third trap 60
Scent{scen}|2|chase|*third linger 1
Horn Call{horn}|2|beat|*kill hasten 9
Nets{nets}|2|bare|*third tie 21
Open Season{open}|1|first|+ut_first 60; %cdr -20
Old Hand{hand}|2|eye|*other mind 30
Kill Order{orde}|2|bay|+w_order 12
Trapper{trap}|2|bait|*rest leave 3
Patience{pati}|2|run|*still swell 14`,
secondthoughts: `
As You Were{mend}|3|-|+ut_mend 15
Never Happened{never}|1|mend|+ut_mend 30; %cdr -15
Left Behind{husk}|2|-|+ut_husk 180
Somebody Else's Problem{other}|1|husk|*hurt trap 50
Wind It Back{clock}|3|-|+ut_clock .6
Sooner{cdr}|3|clock|%cdr 9
Déjà Vu{dodge}|2|mend|+dodge 4
Learned Something{learn}|2|dodge|!taken -5
Head Start{run}|2|cdr|%movespeed 9
Two Places at Once{echo}|1|run|+eyestorm 2
Lost Time{lost}|2|husk|*near nova 20
Static{stat}|1|lost|*third jolt 14
Minute Hand{glow}|2|learn|+w_glow 1.5
Second Wind{sip}|2|never|*other sip 6
On Reflection{refl}|1|echo|*glw quick .4
Grandfather Clause{grd}|2|glow|%regen 60
Paradox{para}|1|never|+ut_clock 1.6; %cdr -15
Forwarding Address{forw}|2|husk|*hurt shade 14
Rehearsed{rehe}|2|learn|*other swell 20
Undo{undo}|2|clock|*near shove 4
Stopped Watch{stop}|1|stat|*near frz .8
Scattered Minutes{scat}|2|echo|*other leave 2
Better This Time{bett}|2|mend|*other shield 7
Borrowed Hour{borr}|2|cdr|*glw hasten 9`,
wellspring: `
Deeper{deep}|3|-|+ut_deep 18
Bottomless{bott}|1|deep|+ut_deep 60; %duration -30
It Comes Along{float}|2|-|+ut_float 1.4
Blessed Water{bless}|3|-|+ut_blessing 5
Wide Basin{wide}|2|-|%aoe 22
Still Waters{still}|1|wide|*still shield 6
Long Rain{dur}|2|deep|%duration 18
Ice at the Edges{ice}|2|wide|*other numb 14
Frozen Over{over}|1|ice|*third frz .7
Wet Feet{feet}|2|float|%movespeed 6
Carried Away{pull}|1|feet|+noose 2
Sweet Water{sweet}|2|dur|+regenpct .6
Drink Deep{mana}|2|bless|*other sip 5
Baptism{bap}|1|mana|*third mind 60
Drought Ends{dry}|2|sweet|*dry sip 6
Last Drop{glow}|2|bott|+w_glow 1.5
Wishing Coin{coin}|2|bless|*brim mind 30
Undercurrent{unde}|2|feet|*third draw 4
Reeds{reed}|2|wide|*still brace 8
Fountain{foun}|1|bott|*other nova 40
Holy Ground{holy}|2|bap|*rest grit 40
Drowned Bell{bell}|2|ice|*other jolt 12
Rainbow{rain}|2|sweet|*glw swell 14
Water Table{tabl}|2|dur|*rest leave 3`,
strawman: `
Better Stuffing{stuff}|3|-|+ut_stuffed 35
Two of Them{two}|1|-|+ut_straw 1; !damage -20
Whole Field{field}|1|two|+ut_straw 2; !damage -25; %cost 40
Pins{thorn}|2|stuff|+ut_thorn 25
Pitchfork{fork}|1|thorn|*near spikes 30
Dry Straw{dry}|2|-|*third scald 50
Burning Field{burn}|2|dry|+ground 1.5
Crows{crow}|2|field|+echosummon 6
Harvest Dance{dance}|1|crow|*pack bolts 14
Good Coat{coat}|2|stuff|!taken -4
Long Summer{dur}|2|coat|%duration 18
Quick Work{cdr}|3|-|%cdr 9
Slip Away{slip}|2|cdr|%movespeed 7
Behind You{behind}|1|slip|+dodge 6
Embers in the Straw{emb}|2|burn|*other leave 2
Watching Eyes{glow}|2|dur|+w_glow 1.5
Scarecrow's Hat{hat}|2|stuff|*rest shield 7
Old Nails{nail}|2|thorn|*third gash 40
Chaff{chaf}|2|dry|*third mist 22
Gleaners{glea}|2|crow|*kill leave 2
Rope Belt{rope}|1|coat|*other tie 30
Field Mice{mice}|2|slip|*other trap 24
Harvest Moon{moon}|2|dance|*rest star 30
Two Faces{face}|2|glow|*glw quick .3`,
longshadow: `
Longer Still{dusk}|3|-|+ut_dusk .5
Midnight{mid}|1|dusk|+ut_dusk 2; %cdr -20
Ripening{ripe}|3|-|+ut_ripe 9
Overripe{over}|1|ripe|*third wither 16
Evening Bell{toll}|2|-|+ut_toll 30
Knell{knell}|1|toll|*kill bolts 12
Early Dark{cdr}|3|-|%cdr 9
Wide Dusk{wide}|2|cdr|%aoe 16
Things in the Dark{shade}|2|wide|+echosummon 7
Long Teeth{teeth}|1|shade|*glw shade 30
Twilight Walk{walk}|2|mid|+dodge 3
Lamplight{lamp}|2|walk|+wicks 1
Dew{dew}|2|ripe|*third leave 2
Old Curses{hex}|2|knell|*hexd hexon .8
Cold Ground{cold}|2|dew|*other numb 12
Slow Sunset{glow}|2|lamp|+w_glow 1.5
Grave Hour{grav}|2|toll|+ut_toll 25
Owl Light{owl}|2|wide|*hexd mark 9
Moonrise{moon}|1|mid|*rest star 60
Sleepwalkers{slee}|2|shade|*sick shade 14
Deep Roots{root}|2|hex|*sick linger 1
Bad Dreams{drea}|2|teeth|*hexd infect 2
Night Air{air}|2|dew|*third mist 22
Star Map{map}|2|glow|*glw mind 30`,
passburden: `
More Hands{hands}|3|-|+ut_hands 1
Whole Village{vill}|1|hands|+ut_hands 5; %cost 30
Dead Weight{weight}|3|-|+ut_weight 9
Last Straw{straw}|1|weight|*sick wither 18
Guilt{guilt}|2|-|+ut_guilt 7
Shame{shame}|1|guilt|*hexd jolt 14
Chain of Hands{tie}|2|hands|+w_tie 12
Bad Neighbours{bad}|1|tie|*tied infect 2
Quick to Blame{cdr}|3|-|%cdr 10
Clean Hands{clean}|2|cdr|%recovery 18
Lighter Now{light}|2|clean|%movespeed 7
Not My Fault{not}|1|light|+dodge 6
Slow Poison{pois}|2|weight|*pois venom 2
Open Wounds{bleed}|2|pois|*bld gash 40
Long Memory{mem}|2|shame|*sick linger .8
Relief{glow}|2|not|+w_glow 1.5
Heirloom{heir}|2|mem|*kill infect 2
Borne Together{born}|2|tie|*tied wither 14
Short Straw{shor}|2|straw|*lone double 40
Rumours{rumo}|2|bad|*third infect 2
Turned Away{turn}|2|clean|*other brace 8
Cold Shoulder{shou}|2|shame|*sick numb 16
Fever Chart{feve}|1|pois|*burn wither 30
Unburdened{unbu}|2|glow|*glw hasten 9`,
muster: `
Louder{cheer}|3|-|+ut_cheer 8
Death or Glory{glory}|1|cheer|+ut_cheer 30; %duration -30
Drop from Above{land}|2|-|+ut_land 70
Shake the Earth{shake}|1|land|*sixth quake 26
Field Surgeon{patch}|2|-|+ut_patch 20
No One Left Behind{none}|1|patch|+echosummon 12
Marching Orders{order}|2|cheer|*third brace 9
Point the Way{point}|1|order|*rest mark 14
Drill Sergeant{cdr}|3|-|%cdr 9
Forced March{march}|2|cdr|%movespeed 7
Close Ranks{ranks}|2|march|+block 3
Shield Wall{wall}|1|ranks|!taken -9
Trumpets{trump}|2|glory|*third stun .3
Banners{ban}|2|none|*other grit 40
Last Stand{last}|2|shake|+minionexplode 22
Long Campaign{glow}|2|wall|+w_glow 1.5
Rank and File{rank}|2|order|+w_order 12
Spoils{spoi}|2|glory|*kill leave 1
War Drum{drum}|2|cheer|*third hasten 12
Field Kitchen{kitc}|2|patch|*other sip 5
Vanguard{vang}|1|land|*fresh quake 60
Roll Call{roll}|2|none|*rest shade 20
Iron Discipline{iron}|2|ranks|*still brace 8
Colours Raised{colo}|2|glow|*glw swell 14`,
};
