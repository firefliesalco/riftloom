/** Trees of the skills that came with the Drowned Fleet. Same notation as spec5.ts */
export const NEWER9: Record<string, string> = {
ghostship: `
Heavier Timbers{dmg}|2|-|*wall quake 23
More Guns{gun}|4|-|+tw_guns 2; !damage -3
Man of War{gun2}|1|gun|+tw_guns 8; !damage -16; %cost 20
Iron Prow{ram}|4|dmg|+tw_ram 14
Ramming Speed{ram2}|1|ram|+tw_ram 75; +tw_guns -3
Wake{wake}|2|gun|+tw_iwake 14
Cold Wake{wake2}|1|wake|+tw_iwake 40; !damage -8
About Ship{turn}|1|ram|+tw_about 55; !damage -14
Sister Ship{two}|1|dmg|+extra 1; !damage -36
Broad in the Beam{aoe}|2|-|+w_rim 17
Trade Wind{spd}|2|-|*move hasten 7
Following Wind{spd2}|2|spd|*far shove 4
Marksmen{crit}|2|spd|*crit spikes 13
Below the Waterline{cm}|2|crit|*froz double 10
Frozen Hull{chl}|4|dmg|+freeze 7; %damage 6
Ice Floe{chl2}|2|chl|*froz nova 12
Chain Shot{phys}|1|spd|+conv_cold_phys 100; +bleed 25
Splinters{phys2}|2|phys|*bld gash 12
Red Hot Shot{fire}|1|spd|+conv_cold_fire 100; +ignite 25
Fire on Deck{fire2}|2|fire|*burn scald 10
Saint's Fire{light}|1|spd|+conv_cold_light 100; +shock 20
From the Masthead{light2}|2|light|*shk arc 11
Soaking{soak}|1|wake|+tw_soak 1
Boom{poi}|2|ram|+stunhit 26; *stn stick 30
All Hands Down{poi2}|2|poi|*stn draw 4
Whole Fleet{crowd}|2|aoe|+w_many 4
Flagship{boss}|2|cm|*rare star 17
No Quarter Given{cull}|2|boss|+cull 5
Holed{exp}|2|crowd|+expose 5
Plunder{kill}|2|crowd|*kill quick .25
Rum Ration{ward}|2|exp|*kill sip 3
Skeleton Crew{cost}|2|spd|*dry sip 4
Drilled{lvl}|1|cost|+w_back 60
Swell{after}|2|poi|+aftershock 24`,
anchorfall: `
Heavier Iron{dmg}|2|-|*wall double 29
Longer Haul{haul}|4|dmg|+tw_haul 14
Keelhaul{haul2}|1|haul|+tw_haul 90; !damage -10
Windlass{pull}|2|haul|+tw_reel 1
Dead Weight{wt}|2|-|+stunhit 26; *stn shove 4
Sinker{wt2}|1|wt|+tw_sink 45
Two Anchors{two}|1|dmg|+extra 1; !damage -36
Wide Flukes{aoe}|2|-|+w_rim 17
Sea Legs{spd}|2|-|*move hasten 7
Quick Release{spd2}|2|spd|*other quick 0.4
Barbed Fluke{crit}|2|spd|*crit gash 19
Caught Fast{cm}|2|crit|*rare tie 21
Rust{bld}|4|dmg|+bleed 14
Tetanus{bld2}|2|bld|*bld gash 12
Forge Hot{fire}|1|spd|+conv_phys_fire 100; +ignite 25
Hissing{fire2}|2|fire|*burn scald 10
Deep Cold{cold}|1|spd|+conv_phys_cold 100; +freeze 14
Black Ice{cold2}|2|cold|*froz blades 12
Lightning Rod{light}|1|spd|+conv_phys_light 100; +shock 20
Down the Chain{light2}|2|light|*shk arc 11
Bilge Water{soak}|1|aoe|+tw_soak 1
Broken Backs{poi2}|2|wt|*stn quake 27
Among Them{crowd}|2|aoe|*pack nova 15
Hold Fast{still}|2|wt|*still brace 8
Whale{boss}|2|cm|*rare mark 7
Send Them Down{cull}|2|boss|+cull 5
Dented{exp}|2|crowd|+expose 5
Salt Pork{ward}|2|exp|*kill sip 3
Leeches{leech}|2|bld|*bld mend 2
Second Throw{echo}|1|spd2|+echo 1; !damage -36
Well Oiled{cost}|2|spd|*lone sip 4
Practised Arm{lvl}|2|cost|+w_fifth 25
Sea Floor{after}|2|wt|+aftershock 24
Opening Throw{fresh}|2|lvl|*fresh swell 13`,
drown: `
Deeper{p}|4|-|%hexeff 5
Wider Water{a}|2|-|%aoe 12; *pack draw 4
Long Breath{d}|2|-|*chl hexon 2
Colder{c}|2|p|*chl frz 0.6
Undertow{u}|2|a|+pull 20
Weight of Water{w}|2|p|*chl stun 0.6
Collapse{b}|2|w|*stn double 27
Quick Tide{q}|2|a|*kill hasten 5
Cheap{m}|2|q|*hexd sip 4
Lungful{l}|2|d|%recovery 8
Crushed{x}|2|b|+expose 4
Rapture{r}|2|c|*crit nova 10
Salt Eyes{s}|2|c|*froz stick 7
Bends{n}|2|x|*hexd wither 22
Sounding{o}|2|u|*sixth bare 7
Black Water{k}|1|b|*stn quake 38; %cost 12
Many Hands{h}|2|l|*hexd double 13 minion
Steadfast{t}|2|w|%armour 9`,
};
