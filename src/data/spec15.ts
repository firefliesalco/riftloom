/** Trees of the skills that came with the Cold Forge. Same notation as spec5.ts */
export const NEWER11: Record<string, string> = {
slagfall: `
Hotter Metal{dmg}|5|-|%damage 12 spell
Longer Mould{len}|4|-|+tw_flow 1; %damage 4
Wide Channel{aoe}|4|-|%aoe 11
Second Channel{two}|1|len|+tw_rivers 1; !damage -30
Delta{two2}|1|two|+tw_rivers 2; !damage -34
Hard Set{set}|4|dmg|+tw_set 24
Thick Walls{set2}|1|set|+tw_set 90; %duration -20
Slow to Cool{dur}|3|set|%duration 14
Never Cools{dur2}|1|dur|%duration 45; +tw_set -40
Quick Hands{spd}|5|-|%speed 6 spell
Careless Hands{spd2}|2|spd|%speed 5; %cost 8
Bright Metal{crit}|4|spd|%crit 20
Spatter{cm}|3|crit|+critmulti 12
Set Alight{ign}|4|dmg|+ignite 12; %damage 5
Clinker{ign2}|2|ign|*burn scald 11
Cold Pour{cold}|1|spd|+conv_fire_cold 100; +freeze 14
Frost Bloom{cold2}|2|cold|*froz nova 12
Molten Copper{light}|1|spd|+conv_fire_light 100; +shock 25
Live Metal{light2}|2|light|*shk arc 11
Lead Pour{void}|1|spd|+conv_fire_void 100; +poison 25
Bad Air{void2}|2|void|*pois gash 12
Heavy Metal{poi}|3|aoe|+stunhit 26
Knocked Flat{poi2}|2|poi|!damage 5 ?vstunned
Full Floor{crowd}|3|aoe|!damage 2 ?vcrowd
One Big One{boss}|3|cm|!damage 5 ?vboss
Clean Up{cull}|2|boss|+cull 5
Eats Through{exp}|2|crowd|+expose 5
Bellows Boy{kill}|2|crowd|*kill quick .25
Water Break{ward}|2|exp|*kill sip 3
Scrap Metal{cost}|3|spd|%cost -9
Practised Pour{lvl}|2|cost|%damage 14
First Pour{fresh}|2|lvl|!damage 6 ?fresh
Shrinkage{after}|2|poi2|+aftershock 24
Steady Hand{still}|2|two|!damage 5 ?still`,
anvilchorus: `
Heavier Head{dmg}|5|-|%damage 12 attack
Broad Face{aoe}|4|-|%aoe 11
The Great One{big}|4|dmg|+tw_great 14
All in One{big2}|1|big|+tw_great 110; +tw_blows -1
More Taps{taps}|3|dmg|+tw_blows 1; !damage -7
Rattle{taps2}|1|taps|+tw_blows 4; +tw_great -40
Down the Line{march}|1|aoe|+tw_march 1; %damage 12
Two Smiths{two}|1|dmg|+extra 1; !damage -36
Quick Strike{spd}|5|-|%speed 6 attack
Double Time{spd2}|2|spd|%speed 5; %cost 8
True Eye{crit}|4|spd|%crit 20
The Spot{cm}|3|crit|+critmulti 12
Rough Edge{bld}|4|dmg|+bleed 14; %damage 5
Burr{bld2}|2|bld|*bld gash 12
Hot Work{fire}|1|spd|+conv_phys_fire 100; +ignite 25
Scale{fire2}|2|fire|*burn scald 11
Cold Work{cold}|1|spd|+conv_phys_cold 100; +freeze 14
Brittle Fracture{cold2}|2|cold|*froz blades 12
Struck Copper{light}|1|spd|+conv_phys_light 100; +shock 25
Bench Lightning{light2}|2|light|*shk arc 11
Stagger{poi}|4|aoe|+stunhit 28
Lay It Out{poi2}|2|poi|!damage 5 ?vstunned
Everybody on the Anvil{crowd}|3|aoe|!damage 2 ?vcrowd
Commission{boss}|3|cm|!damage 5 ?vboss
Cut to Length{cull}|2|boss|+cull 5
Work Loose{exp}|2|crowd|+expose 5
Payday{kill}|2|crowd|*kill quick .25
Small Beer{ward}|2|exp|*kill sip 3
Red Hands{leech}|2|dmg|+leech .4
Short Handle{cost}|3|spd|%cost -9
Forty Years{lvl}|2|cost|%damage 14
Cold Start{fresh}|2|lvl|!damage 6 ?fresh
Ring of the Anvil{after}|2|poi2|+aftershock 24
Planted Feet{still}|2|two|!damage 5 ?still`,
whiteheat: `
Hotter{p}|4|-|+a_whiteheat .3
Past White{b}|1|p|+a_whiteheat 1.2; %life -5
Pace{s}|3|-|%speed 2
Piecework{s2}|2|s|%speed 3; %cost 5
Coals{d}|4|p|%damage 7
Fire in the Shed{ig}|3|d|+ignite 6
Bright Spots{c}|3|d|%crit 10
Glare{m}|2|c|+critmulti 6
Sweat{l}|3|-|%life 2
Leather Apron{ar}|2|l|%armour 9
Wet Cloth{rf}|2|l|+res_fire 5
Water Bucket{h}|2|l|%recovery 7
Small Coal{sp}|2|-|%cost -5
Two at the Bellows{mi}|3|d|%damage 9 minion
Bang{po}|2|s2|+stunhit 12
In and Out{mv}|2|s|%movespeed 3
Thick Smoke{ev}|2|l|%evasion 9
Radiance{ao}|2|m|%aoe 4
Glow{w}|2|l|%ward 7
Last Heat{fin}|1|b|!damage 5 ?vboss`,
};
