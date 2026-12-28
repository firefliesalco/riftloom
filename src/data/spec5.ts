/** Whole trees for the newer skills, Auras and Hexes, and the outer half of the older Auras and Hexes. Same notation as spec4.ts; "-" is a root. A name in {braces} gives the node a key others can grow from */
export const NEWER: Record<string, string> = {
ashserpent: `
Hot Blood{dmg}|2|-|*burn scald 13
Third Eye{heads}|3|dmg|+tw_heads 1; !damage -14
Hydra{hydra}|1|heads|+tw_heads 3; !damage -26; %cost 40
Nest{nest}|2|-|+extra 1; !damage -8
Clutch of Six{six}|1|nest|+extra 3; !damage -20; %duration -20
Quick Tongue{spd}|2|-|*sixth hasten 8
Old Snake{old}|2|-|*rest swell 20
Moult{moult}|3|old|+tw_moult 2
Cobra{cobra}|1|moult|!damage 40; +extra -1
Venom Sac{pois}|3|dmg|+poison 14; +gain_fire_void 8
Adder{adder}|2|pois|*pois wither 7
Spitting Range{far}|3|spd|%projspeed 12; +farshot 8
Wide Jaws{aoe}|2|nest|*pack nova 15
Kindling Scales{ign}|4|dmg|+ignite 10; %damage 8 ignite
Shed Fire{prol}|2|ign|+prolif 1.4
Ring of Coils{ring}|1|heads|+ring 1; +tw_heads 2; !damage -12
Forked{fork}|2|far|+fork 1; !damage -6
Skipping Embers{chain}|2|far|+chain 1; !damage -5
Hungry{leech}|2|moult|*burn mend 2
Cold-Blooded{cold}|1|spd|+conv_fire_cold 100; +freeze 14
Feathered{light}|1|spd|+conv_fire_light 100; +shock 20
Slither{move}|2|cold|*move shield 4
Constrict{pull}|2|aoe|*near draw 1
Egg Tooth{crit}|2|spd|*crit pool 8
Pit Viper{pit}|2|crit|*crit scald 11
Burrow{bur}|2|old|*hurt brace 6
Scorched Nest{grd}|2|aoe|+ground 1.3
Rattle{rat}|2|bur|*sixth stun .4
Basilisk{bas}|2|rat|*rare stun .5
Ouroboros{our}|1|old|*kill quick .4; %duration 8
Molten Fang{ember}|2|prol|+tw_embers 1
Snake Oil{oil}|2|leech|*kill pool 6
Charmer{seek}|1|chain|+homing 1; !damage -5
Heat Pit{heat}|2|pit|*burn bare 7
Pyroclast{split}|2|fork|+split 3; !damage -6
Sunning{sun}|2|cobra|*full double 17
Wyrmling{shade}|2|our|*kill shade 7
Asp's Kiss{asp}|2|adder|*sixth venom 2
Coiled Spring{coil}|2|sun|*fresh hasten 13
Den{den}|2|six|*pack pool 9
Lightning Tongue{lt}|2|light|*shk double 8
Rimed Fang{rf}|2|cold|*froz bolts 5
Smouldering Trail{st}|2|den|*burn mist 9
Garden{gar}|2|oil|*third leave 3`,
frostwall: `
Thick Ice{dmg}|2|-|*chl nova 8
Long Palisade{len}|2|-|*pack shove 4
Second Row{two}|1|len|+extra 1; !damage -12
Maze{maze}|1|two|+extra 2; !damage -20
Burst{burst}|3|dmg|+tw_burstwall 40
Glass House{glass}|1|burst|+tw_burstwall 130; !duration -35
Old Ice{dur}|2|-|*rest swell 20
Quick Frost{spd}|2|-|*move hasten 7
Black Ice{grd}|2|dur|+ground 1.5
Hard Freeze{frz}|4|dmg|+freeze 9
Bitter Wall{exp}|2|frz|+expose 6
Aftershock{after}|2|burst|+aftershock 28
Spiked{bld}|3|dmg|+gain_cold_phys 9; +bleed 14
Impaled{imp}|2|bld|*bld double 13
Hedgehog{hedge}|2|bld|*hurt spikes 22
Shelter{ward}|3|dur|+ward 14; *third shield 4
Rampart{ramp}|2|ward|*still brace 6
Bastion{bast}|1|ramp|!taken -6; !speed -5
Wind Chill{chill}|3|frz|%chilleff 12; *pack numb 7
Shattered{shat}|2|frz|+shatter 35
Avalanche{av}|2|shat|*kill spikes 11
Live Fence{light}|1|spd|+conv_cold_light 100; +shock 30; +zap 14
Burning Fence{fire}|1|spd|+conv_cold_fire 100; +ignite 35
Ember Gate{eg}|2|fire|*burn star 13
Tesla Fence{tf}|2|light|*shk arc 13
Hairline{crit}|2|spd|*crit bolts 6
Crevasse{cm}|2|crit|*froz stick 9
Crash{crash}|2|cm|*crit quake 14
Cold Comfort{cost}|3|dur|%cost -9; *kill sip 1.5
Snowdrift{pull}|2|grd|+pull 1.5
Penned In{pen}|2|pull|*pack tie 21
Wolves at the Gate{wolf}|2|av|*kill shade 10
Ice Mirror{mir}|1|light|+mirage 16
Toll Gate{toll}|2|cost|*full mark 8
Cornerstone{cor}|2|two|*rare frz .6
Frozen Moat{moat}|2|pen|*near rift 18
Echo of Winter{cas}|1|after|+cascade 1; !damage -8
Clear Ice{ci}|2|glass|*full frz 0.6
Battlement{bat}|2|ramp|*far blades 14
Siege{sie}|1|dmg|%speed -30; !damage 20; *rest quake 40
Cold Reception{cr}|2|spd|*fresh nova 20
Portcullis{por}|2|hedge|+stunhit 48; *wall stun 0.6
Prison{pri}|2|chill|*froz bare 7`,
thunderhead: `
Dark Belly{dmg}|2|-|*sixth star 17
More Sky{more}|2|dmg|+extra 1; !damage -10
Overcast{over}|1|more|+extra 2; !damage -18; !aoe -10
Forked Strikes{fork}|2|-|+tw_fork2 1; !damage -22
Tempest{temp}|1|fork|+tw_fork2 2; !damage -26
Wide Front{rad}|2|-|+w_rim 17
Quick Storm{spd}|2|-|*shk hasten 6
Tailwind{gale}|3|spd|+tw_gale .8
Chaser{cha}|2|gale|*run jolt 10
Lingering{dur}|2|-|*rest swell 20
Rolling Thunder{after}|2|rad|+aftershock 26
Shockfront{shk}|3|dmg|+shock 10; %shockeff 9
Discharge{dis}|2|shk|+shockblast 3
Overload{ovl}|2|shk|*shk nova 8
Hail{cold}|1|dur|+conv_light_cold 60; +freeze 14
Thundersnow{ts}|2|cold|*froz quake 12
Dry Lightning{fire}|1|dur|+conv_light_fire 60; +ignite 30
Wildfire Season{wf}|2|fire|*burn pool 11
Acid Rain{void}|1|dur|+conv_light_void 60; +poison 25
Runoff{run}|2|void|*pois mist 10
Silver Lining{leech}|2|rad|*kill shield 3
Fair Weather{fw}|3|leech|%cost -8; *brim hasten 5
Bright Spot{crit}|2|spd|*crit arc 12
Heaven's Aim{cm}|2|crit|+w_heart 10
Called Down{cd}|2|cm|*crit star 9
Low Pressure{pull}|2|rad|+pull 1.4
Funnel{fun}|2|pull|*pack rift 15
Anvil Cloud{anv}|1|dmg|!damage 34; +extra -1
Static Rain{sr}|2|ovl|*shk scald 9
Deafening{stun}|2|after|+stunhit 30; *stn star 28
Rainmaker{rain}|2|run|*third star 13
Weather Witch{hex}|2|stun|+hexhit 9
Eye of the Beholder{eye}|2|cha|*rare jolt 9
Seeded Cloud{seal}|2|fw|+seals 1
Horizon{hor}|2|gale|*far spite 17
Break in the Clouds{brk}|2|seal|*hurt mend 1.6
Ball Lightning{ball}|2|fork|*sixth bolts 6
Umbrella{umb}|2|brk|*hurt arc 26
Penetrating Chill{pen}|2|dis|*shk numb 16
Lightning Field{lf}|2|temp|*pack arc 9
Monsoon{mon}|1|lf|+extra 1; !damage -16
Cold Rain{cr}|2|ts|*near numb 9`,
reaping: `
Heavy Harvest{dmg}|2|-|*weak double 20
Deep Drink{sup}|3|-|+tw_sup .25
Long Handle{rad}|2|-|+w_rim 17
Quick Hands{spd}|2|-|+w_rush 4
Grim Work{grim}|3|dmg|+tw_grim 22
Harvest Festival{fest}|1|grim|+tw_grim 90; !speed -8
Black Edge{void}|3|dmg|+gain_phys_void 9; %damage 6 void
Blight Harvest{pois}|3|void|+poison 14
Fallow Field{fal}|2|pois|*pois pool 10
Death's Door{low}|2|sup|*desp mend 2
At the Threshold{thr}|2|low|*desp shield 7
Chaff{blades}|2|rad|+tw_blades 1
Threshing{thresh}|2|blades|*third blades 13
Soul Wheat{souls}|2|void|+souls 1
Ghost Crop{ghost}|2|souls|*kill shade 8
Gleaning{glean}|3|sup|*kill mend .9
Bone Handle{wall}|2|glean|*near brace 5
Sharp Season{crit}|2|spd|*crit wither 22
Clean Cut{cm}|2|crit|+w_over 60
Last Row{cull}|2|cm|+cull 4
Scythe Song{song}|2|spd|*pack hasten 7
Backswing{echo}|1|spd|+echo 1; !damage -20; !speed 12
Second Pass{cas}|1|rad|+cascade 1; !damage -8
Wide Row{wide}|1|rad|%aoe 40; %speed -20; +w_many 5
Red Harvest{bld}|3|dmg|+bleed 14; %damage 10 bleed
Wine Press{wine}|2|bld|*bld mend .6
Reaped Cold{cold}|1|thresh|+conv_phys_cold 100; +freeze 16
Winter Wheat{ww}|2|cold|*froz blades 10
Stubble Fire{fire}|1|thresh|+conv_phys_fire 100; +ignite 40
Burnt Field{bf}|2|fire|*burn rift 12
Crows{crow}|2|ghost|*rare bolts 6
Scarecrow{scare}|2|wall|*hurt stun .5
Barren{exp}|2|pois|+expose 5
Tithe{tithe}|3|glean|%cost -9; *kill sip 1
Thirteenth Hour{hour}|2|fest|*rare quake 17
Moonless{moon}|2|low|*lone spite 21
Whetstone{whet}|2|cull|*weak lance 13
Whirl of Chaff{wc}|2|wide|*pack draw 1
Sowing Death{sow}|2|exp|*kill venom 1
Close Rows{cr}|2|wine|*kill hasten 6
Dance of Bones{db}|2|song|*move swell 9`,
leapfall: `
Heavy Landing{dmg}|2|-|+w_heart 10
Wide Crater{rad}|2|-|*pack nova 15
Spring{cdr}|2|-|*pack quick 0.4
Hop{hop}|2|cdr|+tw_hop 1; !damage -8
Skipping Giant{skip}|1|hop|+tw_hop 3; !damage -18
Cracks{fis}|3|rad|+extra 1; !damage -5
Riven Earth{riv}|1|fis|+extra 3; !damage -12
Aftershock{after}|3|rad|+aftershock 22
Ringing{stun}|2|dmg|+stunhit 42; *stn quake 27
Flattened{flat}|2|stun|*stn double 33
Run-Up{run}|2|cdr|%movespeed 4; *move swell 12
Touchdown{land}|2|run|*near spikes 13
Shock Absorber{abs}|2|stun|*pack brace 6
Rooted{grit}|2|abs|+griton 12
Meteor{fire}|1|dmg|+conv_phys_fire 70; +ground 3; +ignite 40
Cinder Crater{cin}|2|fire|*burn bolts 7
Icefall{cold}|1|dmg|+conv_phys_cold 70; +freeze 30
Ice Sheet{sheet}|2|cold|*froz arc 17
Thunderfall{light}|1|dmg|+conv_phys_light 70; +shock 40
Ozone{oz}|2|light|*shk nova 16
From Below{void}|1|after|+conv_phys_void 70; +poison 60; *kill rift 26
Boulder{one}|1|dmg|%cdr -25; !damage 25; *third star 35
Vulture{cull}|2|flat|+cull 5
Carrion Hop{car}|2|cull|*kill quick .3
High Fall{crit}|2|skip|*crit spikes 13
Bone Breaker{cm}|2|crit|*stn bare 8
Dust Cloud{dust}|2|abs|*pack numb 14
Crash Site{pull}|2|rad|+pull 2
Pile-Up{pile}|2|pull|*pack stun 0.6
Hungry Drop{leech}|2|grit|*pack mend 2
Second Bounce{echo}|2|hop|*third nova 26
Giant Killer{big}|2|one|*rare gash 22
Quake Engine{qe}|2|riv|*pack quake 22
Vault{vault}|2|run|+dodge 2; *hurt quick .3
Battle Cry{fury}|2|land|*pack fury 25
Light Feet{cost}|3|cdr|%cost -12; %evasion 5
Upheaval{expl}|2|after|+explode 14
Sundered{exp}|2|flat|+expose 7
Tremorsense{ts}|2|exp|*full mark 11
Falling Blades{bl}|2|echo|*full blades 14
Buried Alive{bury}|2|void|*weak double 24`,
siegebolt: `
Heavy Bolt{dmg}|2|-|*wall double 29
Taut String{spd}|2|-|*still hasten 6
Long Sight{far}|4|-|+farshot 9; %projspeed 6
Horizon{hor}|2|far|*far lance 13
Siege Engine{siege}|1|dmg|%speed -30; !damage 25; *far quake 24
Twin Bolts{two}|2|spd|+proj 1; !damage -18
Battery{bat}|1|two|+proj 3; !damage -28; %cost 40
Barbed{bld}|4|dmg|+bleed 16; %damage 10 bleed
Pinned{pin}|2|bld|+stunhit 48; *stn stick 30
Nailed to the Wall{nail}|2|pin|*wall stun 0.6
Steady{still}|2|far|*still swell 11
Held Breath{held}|2|still|*still mark 9
Patience{seal}|2|spd|+seals 1
Splinterwood{split}|2|bld|+split 4; !damage -8
Bodkin{pen}|2|dmg|*far bare 7
Sunder{sun}|2|pen|+expose 7
Killshot{crit}|2|far|*crit stick 15
Between the Eyes{cm}|2|crit|+w_lone 9
Twice as Dead{twice}|2|cm|+twicecrit 8
Trophy{tro}|2|siege|*rare mind 28
Marked Prey{mark}|2|tro|*rare mark 8
Fire Arrow{fire}|1|spd|+conv_phys_fire 70; +ignite 50; *full pool 30
Oil Pot{oil}|2|fire|*burn star 20
Ice Javelin{cold}|1|spd|+conv_phys_cold 70; +freeze 25; +shatter 50
Cold Trajectory{ct}|2|cold|*froz lance 18
Skybolt{light}|1|spd|+conv_phys_light 70; +shock 40; +zap 20
Rod{rod}|2|light|*shk spikes 18
Black Bolt{void}|1|spd|+conv_phys_void 70; +poison 80
Wormwood{worm}|2|void|*pois quake 20
Ricochet{chain}|2|hor|*far bolts 8
Boomerang Bolt{ret}|1|chain|+ret 1
Collapse the Line{coll}|2|split|+w_over 60
Retreat{ret2}|2|held|*near shove 3
Vantage{van}|2|ret2|*far shield 4
Field Dressing{fd}|3|van|%cost -8; *kill mend 1.8
One Shot{one}|2|twice|*full double 30
Sky Pin{sky}|2|one|*lone star 24
Second String{echo}|1|seal|+echo 1; !damage -20; !speed 12
Ballista{ball}|2|bat|*third quake 32
Hunter's Moon{hm}|2|mark|*kill swell 11
Shrapnel{shr}|2|nail|*crit gash 22
Cull the Herd{cull}|2|tro|+cull 5`,
thornsnare: `
Long Thorns{dmg}|2|-|*bld gash 11
More Snares{more}|3|-|+extra 1; !damage -6
Bramble Field{field}|1|more|+extra 3; !damage -18; %cost 35
Deep Roots{root}|3|-|+tw_roots .25
Held Fast{held}|2|root|*pack stun 0.6
Strangling{stra}|2|held|*weak double 15
Wide Teeth{rad}|2|more|+w_rim 17
Quick Fingers{spd}|2|-|*other hasten 10
Barbs{bld}|4|dmg|+bleed 14; %damage 10 bleed
Red Bramble{red}|2|bld|*bld nova 12
Bad Cuts{bb}|2|red|+bleedburst 5
Nightshade{pois}|3|dmg|+poison 25; +gain_phys_void 10
Belladonna{bell}|2|pois|*pois venom 1
Poison Ivy{ivy}|2|bell|*pois mist 12
Spring-Loaded{split}|2|rad|+split 3
Bear Trap{bear}|1|root|!damage 34; +extra -1
Big Game{big}|2|bear|*rare mark 7
Bait{pull}|2|rad|+pull 2
Pitfall{pit}|2|pull|*pack rift 17
Hedge{hedge}|2|pit|*move trap 15
Fire Lily{fire}|1|spd|+conv_phys_fire 70; +ignite 45; +burst 16
Flashfire{ff}|2|fire|*burn arc 14
Ice Trap{cold}|1|spd|+conv_phys_cold 70; +freeze 25
Snow Blind{sb}|2|cold|*froz nova 13
Tesla Snare{light}|1|spd|+conv_phys_light 70; +shock 35; +zap 16
Live Ground{lg}|2|light|*shk bolts 6
Whetted Thorns{crit}|2|spd|*crit venom 2
Artery{cm}|2|crit|*bld wither 22
Sudden{sud}|2|cm|*crit spikes 11
Evergreen{dur}|2|more|*rest leave 3
Overgrowth{grd}|2|dur|+ground 1.5
Second Bite{after}|2|grd|+aftershock 26
Walk Away{walk}|2|spd|*move hasten 7
Lure{lure}|2|walk|*hurt mist 22
Forager{for}|3|walk|%cost -9; *kill mend 1.2
Poacher{poa}|2|big|*rare swell 11
Weak Ankles{exp}|2|held|+expose 6
Tripline{trip}|2|exp|*full stun .4
Thorn Volley{tv}|2|split|*sixth blades 11
Overlapping{ov}|2|field|*third spikes 17
Garden Path{gp}|2|for|*fresh pool 15
Uprooted{upr}|2|after|*kill quake 12`,
shadepack: `
Long Teeth{dmg}|2|-|*bld double 10
More Wolves{more}|2|-|+minions 1; !damage -5 minion
Great Pack{great}|1|more|+minions 3; !damage -22 minion
Pack Hunters{pack}|3|dmg|+tw_pack 5
Pounce{pounce}|3|-|+tw_pounce 20
Alpha{alpha}|1|dmg|+minions -2; !damage 60 minion
Thick Pelt{life}|2|-|*kill brace 8
Lope{spd}|2|-|*kill hasten 6
Hamstring{ham}|2|spd|*full stun .4
Throat{crit}|2|pounce|*crit wither 22
Jugular{jug}|2|crit|*crit gash 13
Red Muzzle{bld}|3|dmg|+bleed 14; %damage 10 bleed
Bloodhounds{bh}|2|bld|*bld bare 7
Rabid{pois}|2|bld|+poison 26; %damage 10 poison
Foam{foam}|2|pois|*pois bolts 5
Winter Wolves{cold}|1|spd|+conv_void_cold 100; +freeze 12
White Howl{wh}|2|cold|*froz stun .5
Hellhounds{fire}|1|spd|+conv_void_fire 100; +ignite 35
Ember Pack{ep}|2|fire|*burn nova 9
Storm Hounds{light}|1|spd|+conv_void_light 100; +shock 25; +zap 14
Skyward Howl{sh}|2|light|*shk star 11
Feast{leech}|2|life|*bld mend 2
Gorge{gor}|2|leech|*kill mend 1.3
Den Mother{den}|2|life|*rare shade 12
Lone Wolf{lone}|2|alpha|*lone double 13
Encircle{enc}|2|pack|*pack numb 16
Whirl of Teeth{spl}|2|pack|+splash 30
Moonstruck{moon}|2|jug|*crit fury 11
Nightfall{dark}|2|foam|*kill rift 12
Cull the Weak{cull}|2|ham|+cull 5
Scent{mark}|2|cull|*weak mark 9
Loyal{loy}|3|den|!taken -2; +block 1
Shared Hunt{you}|1|great|+minionyou 40
Second Litter{ech}|2|more|+echosummon 8
Bone Pile{expl}|2|ech|+minionexplode 25
Worry{wor}|2|spl|*sixth gash 14
Run Them Down{rtd}|2|spd|*far venom 2
Old Scars{old}|2|gor|*hurt nova 24
First Blood{fb}|2|bh|*full mark 9
Winter Coat{wc}|2|loy|*near shield 2
Dogs of War{dow}|2|moon|*sixth hasten 9`,
bloodlash: `
Heavy Cord{dmg}|2|-|*bld double 10
Long Cord{len}|2|-|*pack draw 4
Nine Tails{tails}|2|len|+extra 1; !damage -14
Scourge{scour}|1|tails|+extra 4; !damage -26
Quick Wrist{spd}|2|-|+w_rush 4
Paid Back{debt}|3|-|+tw_debt .15
Interest{int}|2|debt|*pack mend 1
Deep Welts{bld}|4|dmg|+bleed 12; %damage 10 bleed
Reopened{reop}|3|bld|*bld gash 11
Haemorrhage{haem}|2|reop|*bld wither 8
Red Rain{bb}|2|bld|+bleedburst 6
Pain Remembers{low}|2|debt|*desp swell 17
Frantic{fran}|2|low|*desp double 12
Full Heart{full}|2|debt|*full gash 19
Life's Blood{life}|3|full|%life 4; %damage 3 ?perlife
Crack{crit}|2|spd|*crit lance 13
Snap{cm}|2|crit|+w_heart 10
Sting{sting}|2|cm|*crit arc 9
Barbed Tip{tip}|2|len|+aftershock 26
Coil{pull}|2|len|+pull 2
Reel In{reel}|2|pull|*far draw 2
Flay{exp}|2|bb|+expose 6
Whip Crack{stun}|2|tip|+stunhit 39; *stn gash 37
Venom Cord{void}|1|dmg|+conv_phys_void 70; +poison 45
Black Welts{bw}|2|void|*pois double 9
Burning Cord{fire}|1|dmg|+conv_phys_fire 70; +ignite 35
Hot Lash{hl}|2|fire|*burn lance 11
Icy Cord{cold}|1|dmg|+conv_phys_cold 70; +freeze 14
Frost Lash{fl}|2|cold|*froz gash 16
Live Cord{light}|1|dmg|+conv_phys_light 70; +shock 25
Livewire{lw}|2|light|*shk spite 12
Executioner{cull}|2|exp|+cull 5
Martyrdom{mar}|2|fran|*hurt lance 28
Clot{clot}|2|life|*hurt mend 1.2
Red Ribbon{rib}|2|scour|*third lance 15
Twice Bitten{echo}|1|spd|+echo 1; !damage -22; !speed 14
Bloodrush{fury}|2|sting|*pack fury 14
Lead the Dance{dan}|2|spd|*move blades 9
Ringmaster{ring}|2|stun|*pack stun 0.6
Arm's Length{arm}|2|reel|*far lance 13
Transfusion{tra}|2|int|*kill mend 1
Tally Marks{tal}|2|rib|*sixth quake 11`,
dawnpillar: `
First Light{dmg}|2|-|*burn double 10
Colonnade{more}|2|dmg|+extra 1; !damage -10
Cathedral{cath}|1|more|+extra 3; !damage -20; %cost 30
Broad Light{rad}|2|-|+w_rim 17
Long Morning{dur}|2|-|*still mend 2
High Noon{noon}|3|dur|+tw_noon 16
Quick Sunrise{spd}|2|-|*other hasten 10
Procession{walk}|2|dur|+tw_procession 1.2
Pilgrimage{pil}|2|walk|*move mend 1
Blessing{ward}|3|rad|*brim shield 3
Sanctuary{sanc}|2|ward|*still brace 5
Martyr's Light{mart}|2|sanc|*hurt mend 1.6
Glare{shk}|3|dmg|+shock 9; %shockeff 9
Blinding{blind}|2|shk|+stunhit 27; *stn scald 42
Blazing{fire}|1|spd|+conv_light_fire 70; +ignite 30
Hearthlight{hl}|2|fire|*burn pool 10
Eclipse{void}|1|spd|+conv_light_void 70; +poison 25
Umbra{umb}|2|void|*pois rift 11
Northern Light{cold}|1|spd|+conv_light_cold 70; +freeze 11
Halo Ice{hi}|2|cold|*froz star 11
Gather Round{pull}|2|rad|+pull 2
Congregation{cong}|2|pull|*pack scald 25
Judged{exp}|2|shk|+expose 5
Found Wanting{want}|2|exp|*sixth bare 4
Smite{crit}|2|spd|*crit star 14
Radiance{cm}|2|crit|+w_heart 10
Revelation{rev}|2|cm|*crit nova 8
One God{one}|1|dmg|!damage 38; +extra -1
Fall of Angels{fall}|2|one|*rare lance 15
Choir Loft{seal}|2|spd|+seals 1
Bells{bells}|2|cath|*third nova 15
Lux{lux}|2|noon|*full jolt 9
Vespers{ves}|3|dur|%cost -9; *kill sip 1
Afterglow{grd}|2|noon|+ground 1.4
Stained Glass{sg}|2|rev|*crit bolts 4
Lightning Rod{rod}|2|blind|*shk quake 11
Morning Star{star}|2|fall|*far star 13
Absolution{abs}|2|mart|*kill shield 2
Zeal{zeal}|2|seal|*fresh hasten 14
Vigil{vig}|2|walk|*still shield 5
Unblinking{unb}|2|want|*rare double 13`,
wyrdbarrage: `
Darker Darts{dmg}|2|-|*hexd wither 22
More Darts{more}|2|dmg|+proj 1; !damage -22
Downpour{pour}|1|more|+proj 3; !damage -34; %cost 35
Rising Tide{swell}|3|-|+tw_swell 5
Flood{flood}|1|swell|+tw_swell 14; !speed -8
Fingertips{spd}|2|-|+w_rush 4
Stillness{still}|2|swell|*still swell 11
Trance{tran}|2|still|*still mind 14
Piercing Thought{prc}|2|more|+pierce 1
Next!{chain}|2|prc|+chain 1; !damage -6
Splitting Headache{split}|2|prc|+split 2; !damage -5
Numbing{pois}|4|dmg|+poison 8; %damage 9 poison
Overdose{od}|2|pois|*pois wither 5
Seeping Dark{cloud}|2|pois|+poisoncloud 1.5
Hexing Darts{hex}|2|pois|+hexhit 5
Ill Will{ill}|2|hex|*hexd double 17
Cruel Aim{crit}|2|spd|*crit spite 17
Nerve{cm}|2|crit|*crit bare 7
Raw Nerve{raw}|2|cm|*crit jolt 5
Quick Study{ins}|2|crit|+insightcrit 5
Mana Tap{mana}|3|spd|%cost -9; +manaleech .2
Overflow{over}|2|mana|*brim star 11
Bruise{phys}|1|dmg|+conv_void_phys 70; +bleed 15
Blood Blister{bb}|2|phys|*bld star 9
Frost Darts{cold}|1|spd|+conv_void_cold 70; +freeze 7
Icicles{ici}|2|cold|*froz spikes 9
Embers{fire}|1|spd|+conv_void_fire 70; +ignite 14
Slow Match{sm}|2|fire|*burn quake 9
Lock On{lock}|2|flood|*sixth mark 4
Fixation{fix}|2|lock|+w_fifth 25
Spray{spray}|1|pour|+ring 1; +proj 2; !damage -10
Whisper{leech}|2|mana|*sixth sip 4
Shield of Thorns{sh}|2|leech|*hurt bolts 14
Cull{cull}|2|od|+cull 4
Domino{dom}|2|chain|*kill bolts 5
Weak Points{exp}|2|raw|+expose 4
Second Voice{mir}|1|ins|+mirage 7
Point Blank{pb}|1|spray|+pointblank 40
Shudder{shud}|2|fix|*rare numb 11
Tap Tap{tap}|2|tran|*sixth arc 6
Dark Matter{dm}|2|split|*near rift 13`,
hoarsphere: `
Deep Frost{dmg}|2|-|*chl stick 9
Twin Spheres{two}|2|-|+extra 1; !damage -26
Snowfield{field}|1|two|+extra 2; !damage -24; %cost 40
More Shards{more}|3|dmg|+proj 1; !damage -12
Fast Spin{spd}|2|-|*pack hasten 8
Long Roll{dur}|2|-|*rest swell 20
Last Breath{end}|3|dur|+tw_frostend 70
Cometfall{comet}|1|end|+tw_frostend 260; !duration -25
Sharp Shards{prc}|2|more|+pierce 1
Skitter{chain}|1|prc|+chain 1; !damage -8
Freezing Core{frz}|4|dmg|+freeze 4; %chilleff 6
Solid{shat}|2|frz|+shatter 35
Clinging Cold{exp}|2|frz|+expose 4
Rime Tail{grd}|2|end|+ground 1.4
Aftershock{after}|2|end|+aftershock 28
Splinters{split}|1|prc|+split 2; !damage -8
Flint{crit}|2|spd|*crit spikes 13
Fracture{cm}|2|crit|*froz bolts 6
Snowflake{snow}|2|cm|*crit arc 7
Sleet Storm{light}|1|spd|+conv_cold_light 60; +shock 9
Static Snow{ss}|2|light|*shk star 9
Fire Opal{fire}|1|spd|+conv_cold_fire 100; +ignite 14
Kiln Glass{kg}|2|fire|*burn blades 8
Black Pearl{void}|1|spd|+conv_cold_void 60; +poison 14
Oyster{oys}|2|void|*pois nova 8
Slow Roller{slow}|2|dur|%projspeed -25; *near draw 4
Gravity{pull}|2|slow|*pack draw 1
Snowball Effect{sb}|2|slow|+w_many 4
Wind-Up{seal}|2|spd|+seals 1
Snowshoes{shoe}|3|seal|%cost -9; *move sip 1
Drift{drift}|2|shoe|*hurt numb 13
Frostbite{bite}|2|exp|*froz gash 9
Hibernate{hib}|2|shoe|*still shield 3
Snow Angel{ang}|2|drift|*hurt blades 17
Avalanche{av}|2|field|*kill quake 11
Iron Core{iron}|2|dmg|*wall quake 23
Cold Iron{ci}|2|iron|+gain_cold_phys 9; +bleed 5
Whistling Ice{wi}|2|snow|*sixth lance 6
Hoarfrost{hoar}|2|shat|*froz pool 6
Cold Shot{cs}|2|chain|*far mark 6
Deep Freeze{df}|2|hoar|*rare frz .6`,
locusts: `
Gnawing{dmg}|2|-|*weak double 20
More Swarms{more}|3|-|+extra 1; !damage -8
Eighth Plague{eight}|1|more|+extra 3; !damage -20; %cost 30
Wide Swarm{rad}|2|-|*kill pool 6
Long Season{dur}|2|-|*rest leave 3
Feeding{devour}|3|dur|+tw_devour .5
Gorged{glut}|3|devour|+tw_glut 7
Breeding{spread}|2|more|+spread 1
Bites{pois}|3|dmg|+poison 24
Festering{fest}|2|pois|*sick linger 1.5
Miasma{cloud}|2|pois|+poisoncloud 1.5
Quick Wings{spd}|2|-|*kill hasten 6
Frenzy{fast}|2|dmg|*pack quick 0.4
Weak Shell{exp}|2|fest|+expose 5
Famine{fam}|2|exp|*pois numb 16
Mites{leech}|2|dur|+lifekill 6; +wardkill 5
Black Cloud{shield}|2|leech|*brim brace 6
Shed Wings{swg}|2|shield|*hurt bolts 15
Beetles{phys}|1|fast|+conv_void_phys 100; +bleed 50
Marrow Borers{mb}|2|phys|*other spikes 24
Fireflies{fire}|1|fast|+conv_void_fire 100; +ignite 40
Lantern Bugs{lb}|2|fire|*other star 24
Snow Flies{cold}|1|fast|+conv_void_cold 100; +freeze 10
Frost Moths{fm}|2|cold|*other nova 24
Sparkwings{light}|1|fast|+conv_void_light 100; +shock 20
Humming Wire{hw}|2|light|*other bolts 9
Hive Mind{hive}|2|spread|*pack venom 2
Queen{queen}|1|dmg|!damage 38 dot; +extra -1
Royal Guard{rg}|2|queen|*near brace 8
Curse of Wings{hex}|2|cloud|+hexhit 14
Seventh Seal{seal}|2|spd|*third venom 1
Harvest{har}|2|glut|+explode 14
Carrion{car}|2|har|*kill mist 13
Molting Season{mol}|2|spd|%cost -9; *kill quick .1
Chitin{chi}|3|leech|+ward 12; %armour 6
Pestilence{pest}|2|hive|*kill venom 1
Drones{dro}|2|eight|*third bolts 9
Night Chorus{nc}|2|rad|*fresh pool 22
Mandibles{man}|2|fam|*third gash 30
Crawling{cra}|2|rad|*still rift 20
Stragglers{str}|2|rg|*lone wither 22`,
fatespear: `
Heavy Heads{dmg}|2|-|*wall stick 26
Quick Throw{spd}|2|-|*move hasten 7
Paired Spears{two}|2|spd|+proj 1; !damage -14
Volley{vol}|1|two|+proj 2; !damage -20; %cost 30
Longer Leash{more}|2|-|+extra 1; !damage -4
Forest of Spears{forest}|1|more|+extra 4; !damage -12
Come Home{recall}|4|-|+tw_recall 22
Reunion{reu}|2|recall|*third nova 14
Standard{std}|3|more|+tw_standard 16
Planted{plant}|2|std|*still swell 11
Barbed{bld}|4|dmg|+bleed 12; %damage 10 bleed
Pull It Out{pull}|2|bld|*bld double 12
Clean Through{prc}|2|dmg|+pierce 1
Skewer{skew}|3|prc|+tw_grow 8
Sharp Point{crit}|2|spd|*crit gash 19
Heartwood{cm}|2|crit|+w_heart 10
Fated{fate}|2|cm|*crit mark 6
Written{writ}|2|fate|+w_late 6
Storm Spear{light}|1|spd|+conv_phys_light 70; +shock 25; +zap 12
Rod of Heaven{roh}|2|light|*shk star 13
Ember Spear{fire}|1|spd|+conv_phys_fire 70; +ignite 30; +ground 1.5
Sparking Iron{si}|2|fire|*burn lance 13
Ice Spear{cold}|1|spd|+conv_phys_cold 70; +freeze 14
Glacial Haft{gh}|2|cold|*froz arc 11
Grave Spear{void}|1|spd|+conv_phys_void 70; +poison 40
Withered Haft{wh}|2|void|*pois gash 14
Leap After{leap}|2|recall|*move swell 10
Follow Through{ft}|2|leap|*near blades 11
Shield Arm{block}|3|std|+block 2; *near brace 4
Phalanx{phal}|2|block|*hurt lance 24
Spear Dance{dance}|2|leap|*fresh hasten 14
Drag Along{drag}|2|reu|+pull 2
Gathered{gat}|2|drag|*third draw 4
Seeking Point{seek}|1|vol|+homing 1; !damage -6
Fork in Fate{fork}|2|prc|+fork 1; !damage -5
Heavy Haft{stun}|2|dmg|+stunhit 39; *stn spikes 26
Overarm{over}|3|stun|+farshot 12
Hunter's Due{due}|2|over|*far double 13
Light Haft{cost}|3|spd|%cost -9; *kill sip 1
Finishing Throw{cull}|2|writ|+cull 5
Buried Point{bp}|2|plant|*pack quake 16`,
};
