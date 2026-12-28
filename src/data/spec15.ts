/** Trees of the skills that came with the Cold Forge. Same notation as spec5.ts */
export const NEWER11: Record<string, string> = {
slagfall: `
Hotter Metal{dmg}|2|-|*burn double 10
Longer Mould{len}|4|-|+tw_flow 1; %damage 4
Wide Channel{aoe}|2|-|*pack pool 9
Second Channel{two}|1|len|+tw_rivers 1; !damage -30
Delta{two2}|1|two|+tw_rivers 2; !damage -34
Hard Set{set}|4|dmg|+tw_set 24
Thick Walls{set2}|1|set|+tw_set 90; %duration -20
Slow to Cool{dur}|2|set|*other pool 18
Never Cools{dur2}|1|dur|%duration 45; +tw_set -40
Quick Hands{spd}|2|-|*other hasten 10
Careless Hands{spd2}|1|spd|!damage -10; +w_leap 40
Bright Metal{crit}|2|spd|*crit bolts 6
Spatter{cm}|2|crit|*wall nova 22
Set Alight{ign}|4|dmg|+ignite 12; %damage 5
Clinker{ign2}|2|ign|*burn scald 11
Cold Pour{cold}|1|spd|+conv_fire_cold 100; +freeze 14
Frost Bloom{cold2}|2|cold|*froz nova 12
Molten Copper{light}|1|spd|+conv_fire_light 100; +shock 25
Live Metal{light2}|2|light|*shk arc 11
Lead Pour{void}|1|spd|+conv_fire_void 100; +poison 25
Bad Air{void2}|2|void|*pois gash 12
Heavy Metal{poi}|2|aoe|+stunhit 26; *stn pool 15
Knocked Flat{poi2}|2|poi|*stn quake 27
Full Floor{crowd}|2|aoe|*pack scald 25
One Big One{boss}|2|cm|+w_lone 9
Clean Up{cull}|2|boss|+cull 5
Eats Through{exp}|2|crowd|+expose 5
Bellows Boy{kill}|2|crowd|*kill quick .25
Water Break{ward}|2|exp|*kill sip 3
Scrap Metal{cost}|2|spd|*dry leave 3
Practised Pour{lvl}|2|cost|+w_late 6
First Pour{fresh}|2|lvl|*fresh spikes 15
Shrinkage{after}|2|poi2|+aftershock 24
Steady Hand{still}|2|two|*still swell 11`,
anvilchorus: `
Heavier Head{dmg}|2|-|*stn double 33
Broad Face{aoe}|2|-|+w_rim 17
The Great One{big}|4|dmg|+tw_great 14
All in One{big2}|1|big|+tw_great 110; +tw_blows -1
More Taps{taps}|3|dmg|+tw_blows 1; !damage -7
Rattle{taps2}|1|taps|+tw_blows 4; +tw_great -40
Down the Line{march}|1|aoe|+tw_march 1; %damage 12
Two Smiths{two}|1|dmg|+extra 1; !damage -36
Quick Strike{spd}|2|-|*near hasten 7
Double Time{spd2}|1|spd|%speed 22; !damage -9; *sixth again 40
True Eye{crit}|2|spd|*crit scald 21
The Spot{cm}|2|crit|+w_heart 10
Rough Edge{bld}|4|dmg|+bleed 14; %damage 5
Burr{bld2}|2|bld|*bld gash 12
Hot Work{fire}|1|spd|+conv_phys_fire 100; +ignite 25
Scale{fire2}|2|fire|*burn scald 11
Cold Work{cold}|1|spd|+conv_phys_cold 100; +freeze 14
Brittle Fracture{cold2}|2|cold|*froz blades 12
Struck Copper{light}|1|spd|+conv_phys_light 100; +shock 25
Bench Lightning{light2}|2|light|*shk arc 11
Stagger{poi}|2|aoe|+stunhit 28; *stn swell 20
Lay It Out{poi2}|2|poi|*stn bare 8
Everybody on the Anvil{crowd}|2|aoe|*pack quake 16
Commission{boss}|2|cm|*rare gash 22
Cut to Length{cull}|2|boss|+cull 5
Work Loose{exp}|2|crowd|+expose 5
Payday{kill}|2|crowd|*kill quick .25
Small Beer{ward}|2|exp|*kill sip 3
Red Hands{leech}|2|dmg|*near mend 2
Short Handle{cost}|2|spd|+w_free 20
Forty Years{lvl}|2|cost|+w_fifth 25
Cold Start{fresh}|2|lvl|*fresh fury 27
Ring of the Anvil{after}|2|poi2|+aftershock 24
Planted Feet{still}|2|two|*still brace 8`,
whiteheat: `
Hotter{p}|4|-|+a_whiteheat .3
Past White{b}|1|p|+a_whiteheat 1.2; %life -5
Pace{s}|2|-|+w_rush 3
Piecework{s2}|2|s|*move hasten 10
Coals{d}|2|p|*other scald 64
Fire in the Shed{ig}|3|d|+ignite 6
Bright Spots{c}|2|d|*crit pool 10
Steam{m}|2|c|*burn numb 16
Sweat{l}|2|-|*burn mend 2
Leather Apron{ar}|2|l|*hurt brace 8
Wet Cloth{rf}|2|l|*hurt pool 14
Water Bucket{h}|2|l|*rest shield 5
Small Coal{sp}|2|-|*burn sip 4
Two at the Bellows{mi}|2|d|*burn hasten 8 minion
Bang{po}|2|s2|*burn stun 0.6
In and Out{mv}|2|s|*move scald 37
Thick Smoke{ev}|2|l|*hurt numb 16
Radiance{ao}|2|m|*burn nova 10
Glow{w}|2|l|*burn shield 5
Last Heat{fin}|1|b|*weak scald 59`,
};
