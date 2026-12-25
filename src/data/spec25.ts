/** Trees of the skills that came with The Night Train. Same notation as spec5.ts */
import './train.ts';
export const NEWER21: Record<string, string> = {
expressline: `
Full Boiler{dmg}|5|-|%damage 12 spell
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
On Time{spd}|4|dmg|%speed 6 spell
Sharp Whistle{crit}|4|cr|%crit 20
Buffers{cm}|3|crit|+critmulti 12
Wide Embankment{aoe}|3|ln|%aoe 10
Red Hot Rails{fire}|1|dmg|+conv_phys_fire 100; +ignite 25
Sparks from the Chimney{fire2}|2|fire|*burn scald 11
Snow Plough{cold}|1|dmg|+conv_phys_cold 100; +freeze 14
Ice on the Line{cold2}|2|cold|*froz nova 12
Overhead Wire{light}|1|dmg|+conv_phys_light 100; +shock 20
Arcing{light2}|2|light|*shk arc 11
Heavy Goods{st}|3|wd2|+stunhit 22
Coal Dust{st2}|2|st|%damage 14 spell
Under the Wheels{bl}|4|dmg|+bleed 9; %damage 5
Long Stain{bl2}|2|bl|*bld gash 12
Rush Hour{crowd}|3|aoe|!damage 2 ?vcrowd
Priority Traffic{boss}|3|cm|!damage 5 ?vboss
Terminus{cull}|2|boss|+cull 5
Loose Ballast{exp}|2|crowd|+expose 5
Next Departure{kill}|2|crowd|*kill quick .25
Thrifty Stoker{cost}|3|spd|%cost -9
Old Rolling Stock{lvl}|2|cost|%damage 14
First Train{fresh}|2|lvl|!damage 6 ?fresh
Tea Trolley{leech}|2|dmg|+leech .4`,
pistons: `
Heavy Rods{dmg}|5|-|%damage 12 attack
Longer Stroke{st}|1|-|+tw_pstroke 1
Six Cylinders{st2}|1|st|+tw_pstroke 2; !damage -6
Last Push{ls}|3|-|+tw_plast 12
All of It at Once{ls2}|1|ls|+tw_plast 50; %speed -8
Safety Off{sm}|3|ls|+tw_psteam 22
Boiler Burst{sm2}|1|sm|+tw_psteam 75; !damage -7
Warming Up{ht}|3|st|+tw_pheat 4
White Hot{ht2}|1|ht|+tw_pheat 13; %speed -6
Two Engines{two}|1|st2|+extra 1; !damage -33
Oiled Crank{spd}|4|dmg|%speed 6 attack
Loose Bolts{crit}|4|ls|%crit 20
Hammer Out{cm}|3|crit|+critmulti 12
Wide Swing{aoe}|3|sm|%aoe 10
Running Hot{fire}|4|dmg|+ignite 9; %damage 5
Slag{fire2}|2|fire|*burn scald 11
Cold Start{cold}|1|dmg|+conv_fire_cold 100; +freeze 14
Frosted Gauges{cold2}|2|cold|*froz nova 12
Dynamo{light}|1|dmg|+conv_fire_light 100; +shock 20
Short Circuit{light2}|2|light|*shk arc 11
Driving Wheel{mv}|2|spd|+leech .4
Broken Ribs{sn}|3|ls2|+stunhit 22
Overpressure{sn2}|2|sn|%damage 14 attack
Shift Change{crowd}|3|aoe|!damage 2 ?vcrowd
Foreman{boss}|3|cm|!damage 5 ?vboss
Scrap Heap{cull}|2|boss|+cull 5
Dented Plates{exp}|2|crowd|+expose 5
Assembly Line{kill}|2|crowd|*kill quick .25
Coal Break{sip}|2|exp|*kill sip 3
Lean Mixture{cost}|3|spd|%cost -9
Thirty Years' Service{lvl}|2|cost|%damage 14
Morning Shift{fresh}|2|lvl|!damage 6 ?fresh
Leather Apron{ar}|3|dmg|%armour 6
Grease{ev}|2|ar|+res_fire 4`,
nightshift: `
Overtime{p}|4|-|+a_shift .1
Double Shift{b}|1|p|+a_shift .8; %movespeed -4
Work Clothes{ar}|3|-|%armour 9
Hard Hat{ar2}|2|ar|+block 2
Knows the Shortcuts{ev}|2|ar|%evasion 9
Lamp Oil{w}|3|-|%ward 8
Packed Lunch{l}|3|-|%life 3
Second Helping{r}|2|l|+regen 6
Black Coffee{m}|2|l|%manaregen 9
Good Boots{res}|2|w|+res_all 2
Steady Pace{s}|4|p|%speed 2
Clocking Off{cd}|2|s|%cdr 3
Keen Eye{c}|2|p|%crit 9
Practised Hand{cm}|2|c|+critmulti 6
Furnace Room{f}|2|s|%damage 7 fire
Cold Store{co}|2|s|%damage 7 cold
Switchboard{li}|2|s|%damage 7 light
Tunnel{vo}|2|s|%damage 7 void
Loading Bay{ph}|2|s|%damage 7 phys
The Boss Is Watching{bo}|1|b|!damage 5 ?vboss`,
};
