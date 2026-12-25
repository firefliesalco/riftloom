/** Trees of the skills that came with the Blank Country. Same notation as spec5.ts */
export const NEWER12: Record<string, string> = {
enclosure: `
Thick Ink{dmg}|5|-|%damage 12 spell
Generous Border{aoe}|4|-|%aoe 11
Snap Shut{snap}|4|dmg|+tw_snap 24
Annexed{snap2}|1|snap|+tw_snap 100; %speed -12
Census{cnt}|3|snap|+tw_count2 5
Extra Corners{posts}|2|aoe|+tw_posts 1; %aoe 6
Double Fence{two}|1|dmg|+extra 1; !damage -34
Partition{two2}|1|two|+extra 1; !damage -28
Quick Hand{spd}|5|-|%speed 6 spell
Scribble{spd2}|2|spd|%speed 5; %cost 8
Fine Nib{crit}|4|spd|%crit 20
Underlined{cm}|3|crit|+critmulti 12
Wet Ink{poi}|4|dmg|+poison 12; %damage 5
It Runs{poi2}|2|poi|*pois mist 11
Red Border{fire}|1|spd|+conv_void_fire 100; +ignite 25
Burnt Edge{fire2}|2|fire|*burn scald 11
Blue Border{cold}|1|spd|+conv_void_cold 100; +freeze 14
Frozen Conflict{cold2}|2|cold|*froz nova 12
Yellow Border{light}|1|spd|+conv_void_light 100; +shock 25
Live Fence{light2}|2|light|*shk arc 11
Fence Posts{stun}|3|aoe|+stunhit 26
No Way Out{stun2}|2|stun|!damage 5 ?vstunned
Overcrowded{crowd}|3|aoe|!damage 2 ?vcrowd
Personal Ban{boss}|3|cm|!damage 5 ?vboss
Struck Off{cull}|2|boss|+cull 5
Open Border{exp}|2|crowd|+expose 5
Moving On{kill}|2|crowd|*kill quick .25
Toll{ward}|2|exp|*kill sip 3
Cheap Paper{cost}|3|spd|%cost -9
Precedent{lvl}|2|cost|%damage 14
Clean Page{fresh}|2|lvl|!damage 6 ?fresh
Smudge{after}|2|stun2|+aftershock 24
Steady Hand{still}|2|two|!damage 5 ?still
Small Print{leech}|2|dmg|+leech .4`,
upheaval: `
Heavier Ground{dmg}|5|-|%damage 12 attack
Wide Plates{aoe}|4|-|%aoe 10
Another Ring{ring}|2|aoe|+tw_plates 1; !damage -5
Continental{ring2}|1|ring|+tw_plates 2; !damage -16
Comes Down Hard{fall}|4|dmg|+tw_fall 26
Sinkhole{fall2}|1|fall|+tw_fall 110; %aoe -15
Somewhere Else{there}|1|aoe|+tw_there 1; %damage 12
Twin Faults{two}|1|dmg|+extra 1; !damage -36
Quick Tremor{spd}|5|-|%speed 6 attack
Impatient Earth{spd2}|2|spd|%speed 5; %cost 8
Fault Line{crit}|4|spd|%crit 20
Pressure Point{cm}|3|crit|+critmulti 12
Sharp Edges{bld}|4|dmg|+bleed 14; %damage 5
Scree{bld2}|2|bld|*bld gash 12
Magma Below{fire}|1|spd|+conv_phys_fire 100; +ignite 25
Vent{fire2}|2|fire|*burn scald 11
Permafrost{cold}|1|spd|+conv_phys_cold 100; +freeze 14
Ice Heave{cold2}|2|cold|*froz blades 12
Ore Bearing{light}|1|spd|+conv_phys_light 100; +shock 25
Earthlight{light2}|2|light|*shk arc 11
Off Their Feet{stun}|4|aoe|+stunhit 28
Buried{stun2}|2|stun|!damage 5 ?vstunned
Standing Room{crowd}|3|aoe|!damage 2 ?vcrowd
Bedrock{boss}|3|cm|!damage 5 ?vboss
Swallowed{cull}|2|boss|+cull 5
Broken Ground{exp}|2|crowd|+expose 5
Landslide{kill}|2|crowd|*kill quick .25
Spring Water{ward}|2|exp|*kill sip 3
Deep Roots{leech}|2|dmg|+leech .4
Light Soil{cost}|3|spd|%cost -9
Old Mountain{lvl}|2|cost|%damage 14
First Shock{fresh}|2|lvl|!damage 6 ?fresh
Aftershock{after}|2|stun2|+aftershock 24
Firm Footing{still}|2|two|!damage 5 ?still`,
survey: `
Sharp Eyes{p}|4|-|+a_survey .6
All Three{b}|1|p|+a_survey 2.2; %life -5
Long View{a}|3|-|%aoe 3
Whole Horizon{a2}|2|a|%aoe 5; %cost 5
Marked Up{d}|4|p|%damage 7
True Line{c}|3|d|%crit 10
Corrected{cm}|2|c|+critmulti 6
Walking Pace{s}|3|a|%speed 2
Long Stride{m}|2|s|%movespeed 4
Dry Socks{l}|3|-|%life 3
Oilskin{ar}|2|l|%armour 9
Side Path{ev}|2|l|%evasion 9
Lamp Oil{w}|2|l|%ward 7
Packed Lunch{r}|2|l|+regen 5
Flask of Tea{mn}|2|a|%mana 5
Every Direction{res}|2|ar|+res_all 2
Landmarks{hit}|2|d|+stunhit 8
Border Dispute{e}|2|d|+expose 3
Second Opinion{x}|1|b|!damage 5 ?vboss
Nobody About{q}|1|m|!damage 4 ?still`,
};
