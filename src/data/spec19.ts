/** Trees of the skills that came with What Is Owed. Same notation as spec5.ts */
export const NEWER15: Record<string, string> = {
largesse: `
Good Silver{dmg}|5|-|%damage 12 spell
Quick Fingers{spd}|5|-|%speed 6 spell
Generous{co}|2|spd|+tw_coins 1; !damage -7
Purse Upended{co2}|1|co|+tw_coins 3; !damage -16
Change{ch}|4|dmg|+tw_change 6
With Interest{ch2}|1|ch|+tw_change 34; %speed -8
Ringing Coins{rg}|3|co|+tw_ring2 11
Church Bells{rg2}|1|rg|+tw_ring2 32; %cost 20
Left Lying{dur}|3|ch|%duration 14
Edges Filed Sharp{bld}|4|dmg|+bleed 7; %damage 5
Clipped{bld2}|2|bld|*bld gash 12
Heads{crit}|4|spd|%crit 20
Tails{cm}|3|crit|+critmulti 12
Fresh From the Mint{fire}|1|spd|+conv_phys_fire 100; +ignite 25
Hot Metal{fire2}|2|fire|*burn scald 11
Cold Cash{cold}|1|spd|+conv_phys_cold 100; +freeze 14
Frozen Assets{cold2}|2|cold|*froz blades 12
Bad Money{void}|1|spd|+conv_phys_void 100; +poison 25
Verdigris{void2}|2|void|*pois mist 11
Copper{li}|1|spd|+conv_phys_light 100; +shock 25
Wire{li2}|2|li|*shk arc 11
Full House{crowd}|3|rg|!damage 2 ?vcrowd
Private Audience{boss}|3|cm|!damage 5 ?vboss
Last Coin{cull}|2|boss|+cull 5
Loosened{exp}|2|crowd|+expose 5
Finders Keepers{kill}|2|crowd|*kill quick .25
A Small Fee{sip}|2|exp|*kill sip 3
Heavy Purse{stun}|3|dmg|+stunhit 22
Thrift{cost}|3|spd|%cost -9
Practised Throw{lvl}|2|cost|%damage 14
Advance{fresh}|2|lvl|!damage 6 ?fresh
Tithe{leech}|2|dmg|+leech .4
Milled{pen}|3|cm|+pen 3
Good Weight{wt}|3|dmg|%damage 8 phys`,
counterweight: `
Lead{dmg}|5|-|%damage 12 spell
Broad Base{aoe}|4|-|%aoe 11
Long Arm{arm}|4|aoe|+tw_arm 1
Fulcrum{arm2}|1|arm|+tw_arm 7; %speed -8
In the Balance{lev}|2|arm|+tw_level 22
Dead Level{lev2}|1|lev|+tw_level 60; !damage -8
Three Pans{two}|1|lev|+extra 1; !damage -36
Quick Count{spd}|5|-|%speed 6 spell
Hasty Count{spd2}|2|spd|%speed 5; %cost 8
Point of the Needle{crit}|4|spd|%crit 20
Thumb on the Scale{cm}|3|crit|+critmulti 12
Molten Lead{fire}|1|spd|+conv_void_fire 100; +ignite 25
Splashes{fire2}|2|fire|*burn scald 11
Ice Block{cold}|1|spd|+conv_void_cold 100; +freeze 14
It Splinters{cold2}|2|cold|*froz nova 12
Magnet{li}|1|spd|+conv_void_light 100; +shock 25
Drawn{li2}|2|li|*shk arc 11
Tarnish{po}|4|dmg|+poison 9; %damage 5
Bad Air{po2}|2|po|*pois mist 11
Full House{crowd}|3|aoe|!damage 2 ?vcrowd
Private Audience{boss}|3|cm|!damage 5 ?vboss
Weighed{cull}|2|boss|+cull 5
Found Wanting{exp}|2|crowd|+expose 5
Next{kill}|2|crowd|*kill quick .25
Closing the Book{sip}|2|exp|*kill sip 3
Flattened{stun}|3|aoe|+stunhit 22
Pinned{stun2}|2|stun|%damage 14 spell
Thrift{cost}|3|spd|%cost -9
Practised Eye{lvl}|2|cost|%damage 14
Advance{fresh}|2|lvl|!damage 6 ?fresh
Tithe{leech}|2|dmg|+leech .4
Dense{pen}|3|cm|+pen 3
Pure{vd}|3|dmg|%damage 8 void
Counter{ct}|2|lev|!damage 4; %cost 6`,
usury: `
Points{p}|4|-|+a_usury 2
Loan Shark{b}|1|p|+a_usury 10; %life -5
Clear Head{m}|3|-|%manaregen 9
Steady Hand{s}|4|p|%speed 2
On the Hour{cd}|2|s|%cdr 3
Bright{li}|2|p|%damage 7 light
Glassy{co}|2|p|%damage 7 cold
Warm{fi}|2|li|%damage 7 fire
Hollow{vo}|2|co|%damage 7 void
Struck{ph}|2|li|%damage 7 phys
Fine Print{c}|3|s|%crit 9
Finer Print{cm}|2|c|+critmulti 6
House Calls{mv}|2|m|%movespeed 4
Well Fed{l}|3|-|%life 3
Strongbox{ar}|2|l|%armour 9
Never at Home{ev}|2|l|%evasion 9
Sealed{w}|2|l|%ward 7
Allowance{r}|2|l|+regen 5
Guarantor{res}|2|ar|+res_all 2
Final Balance{x}|1|b|!damage 5 ?vboss`,
};
