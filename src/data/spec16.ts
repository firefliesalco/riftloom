/** Trees of the skills that came with the Blank Country. Same notation as spec5.ts */
export const NEWER12: Record<string, string> = {
enclosure: `
Thick Ink{dmg}|2|-|*wall quake 23
Generous Border{aoe}|2|-|+w_rim 17
Snap Shut{snap}|4|dmg|+tw_snap 24
Annexed{snap2}|1|snap|+tw_snap 100; %speed -12
Census{cnt}|3|snap|+tw_count2 5
Extra Corners{posts}|2|aoe|+tw_posts 1; %aoe 6
Double Fence{two}|1|dmg|+extra 1; !damage -34
Partition{two2}|1|two|+extra 1; !damage -28
Quick Hand{spd}|2|-|*other hasten 10
Scribble{spd2}|1|spd|!damage -12; +w_same 13
Fine Nib{crit}|2|spd|*crit stick 15
Underlined{cm}|2|crit|+w_heart 10
Wet Ink{poi}|4|dmg|+poison 12; %damage 5
It Runs{poi2}|2|poi|*pois mist 11
Red Border{fire}|1|spd|+conv_void_fire 100; +ignite 25
Burnt Edge{fire2}|2|fire|*burn scald 11
Blue Border{cold}|1|spd|+conv_void_cold 100; +freeze 14
Frozen Conflict{cold2}|2|cold|*froz nova 12
Yellow Border{light}|1|spd|+conv_void_light 100; +shock 25
Live Fence{light2}|2|light|*shk arc 11
Fence Posts{stun}|2|aoe|+stunhit 26; *stn tie 28
No Way Out{stun2}|2|stun|*stn double 33
Overcrowded{crowd}|2|aoe|*pack tie 21
Personal Ban{boss}|2|cm|+w_lone 9
Struck Off{cull}|2|boss|+cull 5
Open Border{exp}|2|crowd|+expose 5
Moving On{kill}|2|crowd|*kill quick .25
Toll{ward}|2|exp|*kill sip 3
Cheap Paper{cost}|2|spd|+w_free 20
Precedent{lvl}|2|cost|+w_late 6
Clean Page{fresh}|2|lvl|*fresh rift 10
Smudge{after}|2|stun2|+aftershock 24
Steady Hand{still}|2|two|*still swell 11
Small Print{leech}|2|dmg|*pack shield 5`,
upheaval: `
Heavier Ground{dmg}|2|-|*stn double 33
Wide Plates{aoe}|2|-|+w_rim 17
Another Ring{ring}|2|aoe|+tw_plates 1; !damage -5
Continental{ring2}|1|ring|+tw_plates 2; !damage -16
Comes Down Hard{fall}|4|dmg|+tw_fall 26
Sinkhole{fall2}|1|fall|+tw_fall 110; %aoe -15
Somewhere Else{there}|1|aoe|+tw_there 1; %damage 12
Twin Faults{two}|1|dmg|+extra 1; !damage -36
Quick Tremor{spd}|2|-|*near hasten 7
Impatient Earth{spd2}|1|spd|%speed 20; !damage -8; *sixth quake 29
Fault Line{crit}|2|spd|*crit spikes 13
Pressure Point{cm}|2|crit|+w_heart 10
Sharp Edges{bld}|4|dmg|+bleed 14; %damage 5
Scree{bld2}|2|bld|*bld gash 12
Magma Below{fire}|1|spd|+conv_phys_fire 100; +ignite 25
Vent{fire2}|2|fire|*burn scald 11
Permafrost{cold}|1|spd|+conv_phys_cold 100; +freeze 14
Ice Heave{cold2}|2|cold|*froz blades 12
Ore Bearing{light}|1|spd|+conv_phys_light 100; +shock 25
Earthlight{light2}|2|light|*shk arc 11
Off Their Feet{stun}|2|aoe|+stunhit 28; *stn shove 4
Buried{stun2}|2|stun|*stn trap 28
Standing Room{crowd}|2|aoe|+w_many 4
Bedrock{boss}|2|cm|*rare bare 8
Swallowed{cull}|2|boss|+cull 5
Broken Ground{exp}|2|crowd|+expose 5
Landslide{kill}|2|crowd|*kill quick .25
Spring Water{ward}|2|exp|*kill sip 3
Deep Roots{leech}|2|dmg|*near mend 2
Light Soil{cost}|2|spd|+w_free 20
Old Mountain{lvl}|2|cost|+w_late 6
First Shock{fresh}|2|lvl|*fresh stun 0.6
Aftershock{after}|2|stun2|+aftershock 24
Firm Footing{still}|2|two|*still brace 8`,
survey: `
Sharp Eyes{p}|4|-|+a_survey .6
All Three{b}|1|p|+a_survey 2.2; %life -5
Long View{a}|2|-|+w_rim 13
Whole Horizon{a2}|2|a|*far draw 4
Marked Up{d}|2|p|*rest mark 16
True Line{c}|2|d|*far lance 16
Corrected{cm}|2|c|+w_heart 9
Walking Pace{s}|2|a|*move hasten 10
Long Stride{m}|2|s|*move quick 0.4
Dry Socks{l}|2|-|*move mend 2
Oilskin{ar}|2|l|*far shield 5
Side Path{ev}|2|l|+dodge 2
Lamp Oil{w}|2|l|+wicks 1
Packed Lunch{r}|2|l|*rest mend 2
Flask of Tea{mn}|2|a|*rest sip 4
Every Direction{res}|2|ar|*move shield 5
Landmarks{hit}|2|d|*wall stun 0.6
Border Dispute{e}|2|d|+expose 3
Second Opinion{x}|1|b|+w_leap 40
Nobody About{q}|1|m|*lone double 48`,
};
