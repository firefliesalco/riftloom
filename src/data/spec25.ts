/** Trees of the skills that came with The Night Train. Same notation as spec5.ts */
import './train.ts';
export const NEWER21: Record<string, string> = {
expressline: `
Full Boiler{dmg}|2|-|*far lance 13
Broad Gauge{wd}|3|-|+tw_ewide 10
Broader Still{wd2}|1|wd|+tw_ewide 34; !damage -7
Extra Carriage{car}|2|-|+tw_ecars 1; !damage -3
Eight Behind{car2}|1|car|+tw_ecars 3; !damage -12
Return Service{bk}|2|car|+tw_eback 25
There and Back{bk2}|1|bk|+tw_eback 60; !damage -9
Long Distance{ln}|3|wd|+tw_elong 12
Level Crossing{cr}|3|-|+tw_ecross 20
Clapham{cr2}|1|cr|+tw_ecross 70; !damage -8
Double Track{two}|1|wd2|+extra 1; !damage -33
On Time{spd}|2|dmg|*third hasten 9
Sharp Whistle{crit}|2|cr|*crit shove 4
Buffers{cm}|2|crit|*wall quake 23
Wide Embankment{aoe}|2|ln|+w_rim 17
Red Hot Rails{fire}|1|dmg|+conv_phys_fire 100; +ignite 25
Sparks from the Chimney{fire2}|2|fire|*burn scald 11
Snow Plough{cold}|1|dmg|+conv_phys_cold 100; +freeze 14
Ice on the Line{cold2}|2|cold|*froz nova 12
Overhead Wire{light}|1|dmg|+conv_phys_light 100; +shock 20
Arcing{light2}|2|light|*shk arc 11
Heavy Goods{st}|2|wd2|+stunhit 22; *stn spikes 26
Coal Dust{st2}|2|st|*kill pool 6
Under the Wheels{bl}|4|dmg|+bleed 9; %damage 5
Long Stain{bl2}|2|bl|*bld gash 12
Rush Hour{crowd}|2|aoe|+w_many 4
Priority Traffic{boss}|2|cm|*rare double 20
Terminus{cull}|2|boss|+cull 5
Loose Ballast{exp}|2|crowd|+expose 5
Next Departure{kill}|2|crowd|*kill quick .25
Thrifty Stoker{cost}|2|spd|+w_free 20
Old Rolling Stock{lvl}|1|cost|%speed -20; +w_same 13
First Train{fresh}|2|lvl|*fresh swell 13
Tea Trolley{leech}|2|dmg|*third mend 2`,
pistons: `
Heavy Rods{dmg}|2|-|*stn double 33
Longer Stroke{st}|1|-|+tw_pstroke 1
Six Cylinders{st2}|1|st|+tw_pstroke 2; !damage -6
Last Push{ls}|3|-|+tw_plast 12
All of It at Once{ls2}|1|ls|+tw_plast 50; %speed -8
Safety Off{sm}|3|ls|+tw_psteam 22
Boiler Burst{sm2}|1|sm|+tw_psteam 75; !damage -7
Warming Up{ht}|3|st|+tw_pheat 4
White Hot{ht2}|1|ht|+tw_pheat 13; %speed -6
Two Engines{two}|1|st2|+extra 1; !damage -33
Oiled Crank{spd}|2|dmg|+w_rush 4
Loose Bolts{crit}|2|ls|*crit bolts 6
Hammer Out{cm}|2|crit|+w_heart 10
Wide Swing{aoe}|2|sm|+w_rim 17
Running Hot{fire}|4|dmg|+ignite 9; %damage 5
Slag{fire2}|2|fire|*burn scald 11
Cold Start{cold}|1|dmg|+conv_fire_cold 100; +freeze 14
Frosted Gauges{cold2}|2|cold|*froz nova 12
Dynamo{light}|1|dmg|+conv_fire_light 100; +shock 20
Short Circuit{light2}|2|light|*shk arc 11
Driving Wheel{mv}|2|spd|*move swell 13
Broken Ribs{sn}|2|ls2|+stunhit 22; *stn scald 42
Overpressure{sn2}|2|sn|*sixth nova 15
Shift Change{crowd}|2|aoe|*pack scald 25
Foreman{boss}|2|cm|*rare bare 8
Scrap Heap{cull}|2|boss|+cull 5
Dented Plates{exp}|2|crowd|+expose 5
Assembly Line{kill}|2|crowd|*kill quick .25
Coal Break{sip}|2|exp|*kill sip 3
Lean Mixture{cost}|2|spd|+w_free 20
Thirty Years' Service{lvl}|2|cost|*still hasten 6
Morning Shift{fresh}|2|lvl|*fresh fury 27
Leather Apron{ar}|2|dmg|%armour 9
Grease{ev}|2|ar|*burn brace 8`,
nightshift: `
Overtime{p}|4|-|+a_shift .1
Double Shift{b}|1|p|+a_shift .8; %movespeed -4
Work Clothes{ar}|2|-|*hurt brace 8
Hard Hat{ar2}|2|ar|+block 2
Knows the Shortcuts{ev}|2|ar|*move quick 0.4
Lamp Oil{w}|2|-|+wicks 1
Packed Lunch{l}|2|-|*kill mend 2
Second Helping{r}|2|l|*rest mend 2
Black Coffee{m}|2|l|*third sip 4
Good Boots{res}|2|w|*move brace 8
Steady Pace{s}|2|p|+w_fifth 22
Clocking Off{cd}|2|s|*rest sip 4
Keen Eye{c}|2|p|*crit quick 0.4
Practised Hand{cm}|2|c|*sixth double 26
Furnace Room{f}|2|s|*burn pool 10 fire
Cold Store{co}|2|s|*chl nova 10 cold
Switchboard{li}|2|s|*shk arc 10 light
Tunnel{vo}|2|s|*far rift 11 void
Loading Bay{ph}|2|s|*wall quake 29 phys
The Boss Is Watching{bo}|1|b|*rare brace 8`,
};
