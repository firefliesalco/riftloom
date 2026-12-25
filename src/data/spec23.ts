/** Trees of the skills that came with The Falling Sky. Same notation as spec5.ts */
export const NEWER19: Record<string, string> = {
perihelion: `
Burning Ice{dmg}|5|-|%damage 12 spell
Shorter Years{pr}|3|-|+tw_pround 8
Runaway{pr2}|1|pr|+tw_pround 28; !damage -8
A Second Visitor{mx}|1|pr|+tw_pmax 1
Shower{mx2}|1|mx|+tw_pmax 2; !damage -20
Close Approach{nr}|3|-|+tw_pnear 16
Grazing the Sun{nr2}|1|nr|+tw_pnear 60; %aoe -10
Long Tail{tl}|3|nr|+tw_ptail 7
Two Tails{tl2}|1|tl|+tw_ptail 26; !damage -6
Returns in Our Lifetime{dur}|3|tl|%duration 12
Ephemeris{spd}|4|dmg|%speed 7 spell
Glitter{crit}|4|nr|%crit 20
Head On{cm}|3|crit|+critmulti 12
Wide Orbit{aoe}|3|pr|%aoe 10
Dirty Snowball{cold}|1|dmg|+conv_fire_cold 100; +freeze 14
Frozen Heart{cold2}|2|cold|*froz nova 12
Charged Tail{light}|1|dmg|+conv_fire_light 100; +shock 20
Bow Shock{light2}|2|light|*shk arc 11
Dark Visitor{void}|1|dmg|+conv_fire_void 100; +poison 25
Bad Omen{void2}|2|void|*pois mist 11
Coma{ign}|4|dmg|+ignite 7; %damage 5
Still Burning{ign2}|2|ign|*burn scald 11
Over a Crowded Town{crowd}|3|aoe|!damage 2 ?vcrowd
Drawn to Greatness{boss}|3|cm|!damage 5 ?vboss
Extinction{cull}|2|boss|+cull 5
Panic in the Streets{exp}|2|crowd|+expose 5
Next Appearance{kill}|2|crowd|*kill quick .25
Warm Rain{sip}|2|exp|*kill sip 3
Impact{stun}|3|nr2|+stunhit 22
Aftershock{stun2}|2|stun|%damage 14 spell
Small Observatory{cost}|3|spd|%cost -9
Named After You{lvl}|2|cost|%damage 14
First Sighting{fresh}|2|lvl|!damage 6 ?fresh
Star Dust{leech}|2|dmg|+leech .4`,
ebbflood: `
Salt Edge{dmg}|5|-|%damage 12 attack
High Water{td}|3|-|+tw_etide 1.5
All the Water There Is{td2}|1|td|+tw_etide 5; !damage -8
Strong Current{dr}|3|-|+tw_edraw 12
Riptide{dr2}|1|dr|+tw_edraw 45; %speed -6
Moon Close By{sp}|3|td|+tw_espring 14
Drowned Coast{sp2}|1|sp|+tw_espring 50; !damage -7
Undertow{un}|3|dr|+tw_eundertow 11
It Does Not Let Go{un2}|1|un|+tw_eundertow 40; !damage -9
Twice a Day{two}|1|td2|+extra 1; !damage -33
Quick Tides{spd}|4|dmg|%speed 6 attack
Breaking Wave{crit}|4|dr|%crit 20
Broken on the Rocks{cm}|3|crit|+critmulti 12
Wide Bay{aoe}|3|sp|%aoe 10
Boiling Sea{fire}|1|dmg|+conv_cold_fire 100; +ignite 25
Steam{fire2}|2|fire|*burn scald 11
Storm Surge{light}|1|dmg|+conv_cold_light 100; +shock 20
Lightning on the Water{light2}|2|light|*shk arc 11
Black Water{void}|1|dmg|+conv_cold_void 100; +poison 25
What Washes Up{void2}|2|void|*pois mist 11
Winter Sea{frz}|4|dmg|+freeze 5; %damage 5
Pack Ice{frz2}|2|frz|*froz nova 12
Crowded Beach{crowd}|3|aoe|!damage 2 ?vcrowd
Great Whale{boss}|3|cm|!damage 5 ?vboss
Lost at Sea{cull}|2|boss|+cull 5
Eroded{exp}|2|crowd|+expose 5
Next Tide{kill}|2|crowd|*kill quick .25
Spray{sip}|2|exp|*kill sip 3
Weight of Water{stun}|3|td|+stunhit 22
Knocked Under{stun2}|2|stun|%damage 14 attack
Sea Legs{cost}|3|spd|%cost -9
Old Harbour{lvl}|2|cost|%damage 14
First Wave{fresh}|2|lvl|!damage 6 ?fresh
Salt in the Blood{leech}|2|dmg|+leech .4`,
syzygy: `
In a Row{p}|4|-|+a_syzygy 1
Total{b}|1|p|+a_syzygy 7; %crit -10
Clear Night{c}|3|-|%crit 9
Sharp Shadow{cm}|2|c|+critmulti 6
Long Exposure{s}|4|p|%speed 2
Waiting for It{cd}|2|s|%cdr 3
Red Sky{fi}|2|p|%damage 7 fire
Cold Night{co}|2|p|%damage 7 cold
Moonlight{li}|2|fi|%damage 7 light
New Moon{vo}|2|co|%damage 7 void
Falling Iron{ph}|2|fi|%damage 7 phys
Running for Cover{mv}|2|c|%movespeed 3
Dew{m}|3|-|%manaregen 9
Night Air{l}|3|-|%life 3
Under a Heavy Coat{ar}|2|l|%armour 9
Out of Sight{ev}|2|l|%evasion 9
Starlit{w}|2|l|%ward 7
Asleep Outside{r}|2|l|+regen 5
Weatherproof{res}|2|ar|+res_all 2
Eclipse of the Great{x}|1|b|!damage 5 ?vboss`,
};
