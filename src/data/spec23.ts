/** Trees of the skills that came with The Falling Sky. Same notation as spec5.ts */
export const NEWER19: Record<string, string> = {
perihelion: `
Burning Ice{dmg}|2|-|*burn numb 16
Shorter Years{pr}|3|-|+tw_pround 8
Runaway{pr2}|1|pr|+tw_pround 28; !damage -8
A Second Visitor{mx}|1|pr|+tw_pmax 1
Shower{mx2}|1|mx|+tw_pmax 2; !damage -20
Close Approach{nr}|3|-|+tw_pnear 16
Grazing the Sun{nr2}|1|nr|+tw_pnear 60; %aoe -10
Long Tail{tl}|3|nr|+tw_ptail 7
Two Tails{tl2}|1|tl|+tw_ptail 26; !damage -6
Returns in Our Lifetime{dur}|2|tl|*rest swell 20
Ephemeris{spd}|2|dmg|*other hasten 10
Glitter{crit}|2|nr|*crit bolts 6
Head On{cm}|2|crit|+w_heart 10
Wide Orbit{aoe}|2|pr|*far nova 13
Dirty Snowball{cold}|1|dmg|+conv_fire_cold 100; +freeze 14
Frozen Heart{cold2}|2|cold|*froz nova 12
Charged Tail{light}|1|dmg|+conv_fire_light 100; +shock 20
Bow Shock{light2}|2|light|*shk arc 11
Dark Visitor{void}|1|dmg|+conv_fire_void 100; +poison 25
Bad Omen{void2}|2|void|*pois mist 11
Coma{ign}|4|dmg|+ignite 7; %damage 5
Still Burning{ign2}|2|ign|*burn scald 11
Over a Crowded Town{crowd}|2|aoe|*pack pool 9
Drawn to Greatness{boss}|2|cm|*rare star 17
Extinction{cull}|2|boss|+cull 5
Panic in the Streets{exp}|2|crowd|+expose 5
Next Appearance{kill}|2|crowd|*kill quick .25
Warm Rain{sip}|2|exp|*kill sip 3
Impact{stun}|2|nr2|+stunhit 22; *stn star 28
Aftershock{stun2}|2|stun|*stn quake 27
Small Observatory{cost}|2|spd|*calm sip 4
Named After You{lvl}|2|cost|+w_fifth 25
First Sighting{fresh}|2|lvl|*full scald 21
Star Dust{leech}|2|dmg|*kill leave 3`,
ebbflood: `
Salt Edge{dmg}|2|-|*near stick 15
High Water{td}|3|-|+tw_etide 1.5
All the Water There Is{td2}|1|td|+tw_etide 5; !damage -8
Strong Current{dr}|3|-|+tw_edraw 12
Riptide{dr2}|1|dr|+tw_edraw 45; %speed -6
Moon Close By{sp}|3|td|+tw_espring 14
Drowned Coast{sp2}|1|sp|+tw_espring 50; !damage -7
Undertow{un}|3|dr|+tw_eundertow 11
It Does Not Let Go{un2}|1|un|+tw_eundertow 40; !damage -9
Twice a Day{two}|1|td2|+extra 1; !damage -33
Quick Tides{spd}|2|dmg|+w_rush 4
Breaking Wave{crit}|2|dr|*crit nova 13
Broken on the Rocks{cm}|2|crit|*wall stun 0.6
Wide Bay{aoe}|2|sp|+w_rim 17
Boiling Sea{fire}|1|dmg|+conv_cold_fire 100; +ignite 25
Steam{fire2}|2|fire|*burn scald 11
Storm Surge{light}|1|dmg|+conv_cold_light 100; +shock 20
Lightning on the Water{light2}|2|light|*shk arc 11
Black Water{void}|1|dmg|+conv_cold_void 100; +poison 25
What Washes Up{void2}|2|void|*pois mist 11
Winter Sea{frz}|4|dmg|+freeze 5; %damage 5
Pack Ice{frz2}|2|frz|*froz nova 12
Crowded Beach{crowd}|2|aoe|+w_many 4
Great Whale{boss}|2|cm|*rare quake 16
Lost at Sea{cull}|2|boss|+cull 5
Eroded{exp}|2|crowd|+expose 5
Next Tide{kill}|2|crowd|*kill quick .25
Spray{sip}|2|exp|*kill sip 3
Weight of Water{stun}|2|td|+stunhit 22; *stn shove 4
Knocked Under{stun2}|2|stun|*stn double 33
Sea Legs{cost}|2|spd|+w_free 20
Old Harbour{lvl}|2|cost|+w_late 6
First Wave{fresh}|2|lvl|*fresh numb 16
Salt in the Blood{leech}|2|dmg|*near shield 5`,
syzygy: `
In a Row{p}|4|-|+a_syzygy 1
Total{b}|1|p|+a_syzygy 7; %crit -10
Clear Night{c}|2|-|*crit lance 16
Sharp Shadow{cm}|2|c|*far double 21
Long Exposure{s}|2|p|*still mark 8
Waiting for It{cd}|2|s|*rest quick 0.4
Red Sky{fi}|2|p|*far star 18 fire
Cold Night{co}|2|p|*far numb 16 cold
Moonlight{li}|2|fi|*far arc 16 light
New Moon{vo}|2|co|*far rift 11 void
Falling Iron{ph}|2|fi|*far spikes 16 phys
Running for Cover{mv}|2|c|*move brace 8
Dew{m}|2|-|*rest sip 4
Night Air{l}|2|-|*rest mend 2
Under a Heavy Coat{ar}|2|l|*hurt shield 5
Out of Sight{ev}|2|l|*hurt star 34
Starlit{w}|2|l|+wicks 1
Asleep Outside{r}|2|l|*still mend 2
Weatherproof{res}|2|ar|*calm brace 8
Eclipse of the Great{x}|1|b|*rare star 38`,
};
