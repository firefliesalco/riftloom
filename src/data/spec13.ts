/** Trees of the skills that came with the Drowned Fleet. Same notation as spec5.ts */
export const NEWER9: Record<string, string> = {
ghostship: `
Heavier Timbers{dmg}|5|-|%damage 12 spell
More Guns{gun}|4|-|+tw_guns 2; !damage -3
Man of War{gun2}|1|gun|+tw_guns 8; !damage -16; %cost 20
Iron Prow{ram}|4|dmg|+tw_ram 14
Ramming Speed{ram2}|1|ram|+tw_ram 75; +tw_guns -3
Wake{wake}|2|gun|+tw_iwake 14
Cold Wake{wake2}|1|wake|+tw_iwake 40; !damage -8
About Ship{turn}|1|ram|+tw_about 55; !damage -14
Sister Ship{two}|1|dmg|+extra 1; !damage -36
Broad in the Beam{aoe}|4|-|%aoe 12
Trade Wind{spd}|5|-|%speed 6
Following Wind{spd2}|2|spd|%speed 5; %cost 8
Marksmen{crit}|4|spd|%crit 20
Below the Waterline{cm}|3|crit|+critmulti 12
Frozen Hull{chl}|4|dmg|+freeze 7; %damage 6
Ice Floe{chl2}|2|chl|*froz nova 12
Chain Shot{phys}|1|spd|+conv_cold_phys 100; +bleed 25
Splinters{phys2}|2|phys|*bld gash 12
Red Hot Shot{fire}|1|spd|+conv_cold_fire 100; +ignite 25
Fire on Deck{fire2}|2|fire|*burn scald 10
Saint's Fire{light}|1|spd|+conv_cold_light 100; +shock 20
From the Masthead{light2}|2|light|*shk arc 11
Soaking{soak}|1|wake|+tw_soak 1
Boom{poi}|3|ram|+stunhit 26
All Hands Down{poi2}|2|poi|!damage 5 ?vstunned
Whole Fleet{crowd}|3|aoe|!damage 2 ?vcrowd
Flagship{boss}|3|cm|!damage 5 ?vboss
No Quarter Given{cull}|2|boss|+cull 5
Holed{exp}|2|crowd|+expose 5
Plunder{kill}|2|crowd|*kill quick .25
Rum Ration{ward}|2|exp|*kill sip 3
Skeleton Crew{cost}|3|spd|%cost -9
Drilled{lvl}|2|cost|%damage 14
Swell{after}|2|poi|+aftershock 24`,
anchorfall: `
Heavier Iron{dmg}|5|-|%damage 12 attack
Longer Haul{haul}|4|dmg|+tw_haul 14
Keelhaul{haul2}|1|haul|+tw_haul 90; !damage -10
Windlass{pull}|2|haul|+tw_reel 1
Dead Weight{wt}|4|-|+stunhit 26
Sinker{wt2}|1|wt|+tw_sink 45
Two Anchors{two}|1|dmg|+extra 1; !damage -36
Wide Flukes{aoe}|4|-|%aoe 12
Sea Legs{spd}|5|-|%speed 6 attack
Quick Release{spd2}|2|spd|%speed 5; %cost 8
Barbed Fluke{crit}|4|spd|%crit 20
Caught Fast{cm}|3|crit|+critmulti 12
Rust{bld}|4|dmg|+bleed 14
Tetanus{bld2}|2|bld|*bld gash 12
Forge Hot{fire}|1|spd|+conv_phys_fire 100; +ignite 25
Hissing{fire2}|2|fire|*burn scald 10
Deep Cold{cold}|1|spd|+conv_phys_cold 100; +freeze 14
Black Ice{cold2}|2|cold|*froz blades 12
Lightning Rod{light}|1|spd|+conv_phys_light 100; +shock 20
Down the Chain{light2}|2|light|*shk arc 11
Bilge Water{soak}|1|aoe|+tw_soak 1
Broken Backs{poi2}|2|wt|!damage 5 ?vstunned
Among Them{crowd}|3|aoe|!damage 2 ?vcrowd
Hold Fast{still}|2|wt|!damage 5 ?still
Whale{boss}|3|cm|!damage 5 ?vboss
Send Them Down{cull}|2|boss|+cull 5
Dented{exp}|2|crowd|+expose 5
Salt Pork{ward}|2|exp|*kill sip 3
Leeches{leech}|2|bld|+leech .4
Second Throw{echo}|1|spd2|+echo 1; !damage -36
Well Oiled{cost}|3|spd|%cost -9
Practised Arm{lvl}|2|cost|%damage 14
Sea Floor{after}|2|wt|+aftershock 24
Opening Throw{fresh}|2|lvl|!damage 6 ?fresh`,
drown: `
Deeper{p}|4|-|%hexeff 5
Wider Water{a}|3|-|%aoe 9
Long Breath{d}|3|-|%duration 9
Colder{c}|3|p|%damage 10 cold
Undertow{u}|2|a|+pull 20
Weight of Water{w}|3|p|+stunhit 16
Collapse{b}|2|w|!damage 4 ?vstunned
Quick Tide{q}|2|a|%speed 6
Cheap{m}|2|q|%cost -9
Lungful{l}|2|d|%recovery 8
Crushed{x}|2|b|+expose 4
Rapture{r}|2|c|%crit 14
Salt Eyes{s}|2|c|%damage 10 spell
Bends{n}|2|x|%damage 11 dot
Sounding{o}|2|u|+pen 3
Black Water{k}|1|b|%damage 26 ?vstunned; %cost 12
Many Hands{h}|2|l|%damage 12 minion
Steadfast{t}|2|w|%armour 9`,
};
