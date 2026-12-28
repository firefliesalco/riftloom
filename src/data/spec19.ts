/** Trees of the skills that came with What Is Owed. Same notation as spec5.ts */
export const NEWER15: Record<string, string> = {
largesse: `
Good Silver{dmg}|2|-|*crit stick 15
Quick Fingers{spd}|2|-|*kill hasten 6
Generous{co}|2|spd|+tw_coins 1; !damage -7
Purse Upended{co2}|1|co|+tw_coins 3; !damage -16
Change{ch}|4|dmg|+tw_change 6
With Interest{ch2}|1|ch|+tw_change 34; %speed -8
Ringing Coins{rg}|3|co|+tw_ring2 11
Church Bells{rg2}|1|rg|+tw_ring2 32; %cost 20
Left Lying{dur}|2|ch|*rest swell 20
Edges Filed Sharp{bld}|4|dmg|+bleed 7; %damage 5
Clipped{bld2}|2|bld|*bld gash 12
Heads{crit}|2|spd|*crit double 17
Tails{cm}|2|crit|*sixth stun 0.6
Fresh From the Mint{fire}|1|spd|+conv_phys_fire 100; +ignite 25
Hot Metal{fire2}|2|fire|*burn scald 11
Cold Cash{cold}|1|spd|+conv_phys_cold 100; +freeze 14
Frozen Assets{cold2}|2|cold|*froz blades 12
Bad Money{void}|1|spd|+conv_phys_void 100; +poison 25
Verdigris{void2}|2|void|*pois mist 11
Copper{li}|1|spd|+conv_phys_light 100; +shock 25
Wire{li2}|2|li|*shk arc 11
Full House{crowd}|2|rg|*pack leave 3
Private Audience{boss}|2|cm|*rare again 22
Last Coin{cull}|2|boss|+cull 5
Loosened{exp}|2|crowd|+expose 5
Finders Keepers{kill}|2|crowd|*kill quick .25
A Small Fee{sip}|2|exp|*kill sip 3
Heavy Purse{stun}|2|dmg|+stunhit 22; *stn leave 3
Thrift{cost}|2|spd|*third sip 4
Practised Throw{lvl}|2|cost|+w_fifth 25
Advance{fresh}|2|lvl|*full gash 19
Tithe{leech}|2|dmg|*kill mend 2
Milled{pen}|2|cm|*far bare 7
Good Weight{wt}|2|dmg|+w_late 6`,
counterweight: `
Lead{dmg}|2|-|+w_heart 10
Broad Base{aoe}|2|-|+w_rim 17
Long Arm{arm}|4|aoe|+tw_arm 1
Fulcrum{arm2}|1|arm|+tw_arm 7; %speed -8
In the Balance{lev}|2|arm|+tw_level 22
Dead Level{lev2}|1|lev|+tw_level 60; !damage -8
Three Pans{two}|1|lev|+extra 1; !damage -36
Quick Count{spd}|2|-|*third hasten 9
Hasty Count{spd2}|1|spd|%speed 22; !damage -9; *sixth spite 36
Point of the Needle{crit}|2|spd|*crit star 14
Thumb on the Scale{cm}|1|crit|+lucky 45
Molten Lead{fire}|1|spd|+conv_void_fire 100; +ignite 25
Splashes{fire2}|2|fire|*burn scald 11
Ice Block{cold}|1|spd|+conv_void_cold 100; +freeze 14
It Splinters{cold2}|2|cold|*froz nova 12
Magnet{li}|1|spd|+conv_void_light 100; +shock 25
Drawn{li2}|2|li|*shk arc 11
Tarnish{po}|4|dmg|+poison 9; %damage 5
Bad Air{po2}|2|po|*pois mist 11
Full House{crowd}|2|aoe|+w_many 4
Private Audience{boss}|2|cm|+w_lone 9
Weighed{cull}|2|boss|+cull 5
Found Wanting{exp}|2|crowd|+expose 5
Next{kill}|2|crowd|*kill quick .25
Closing the Book{sip}|2|exp|*kill sip 3
Flattened{stun}|2|aoe|+stunhit 22; *stn spite 33
Pinned{stun2}|2|stun|*stn quake 27
Thrift{cost}|2|spd|+w_free 20
Practised Eye{lvl}|2|cost|+w_late 6
Advance{fresh}|2|lvl|*full stun 0.6
Tithe{leech}|2|dmg|*pack shield 5
Dense{pen}|2|cm|*far bare 7
Pure{vd}|2|dmg|*kill rift 8
Counter{ct}|2|lev|*hurt swell 17`,
usury: `
Points{p}|4|-|+a_usury 2
Loan Shark{b}|1|p|+a_usury 10; %life -5
Clear Head{m}|2|-|*kill sip 4
Steady Hand{s}|2|p|+w_rush 3
On the Hour{cd}|2|s|*kill quick 0.4
Bright{li}|2|p|*sixth jolt 13 light
Glassy{co}|2|p|*kill numb 16 cold
Warm{fi}|2|li|*kill scald 22 fire
Hollow{vo}|2|co|*sick wither 35 void
Struck{ph}|2|li|*bld wither 32 phys
Fine Print{c}|2|s|*crit swell 14
Finer Print{cm}|2|c|+w_over 50
House Calls{mv}|2|m|*move quick 0.4
Well Fed{l}|2|-|*kill mend 2
Strongbox{ar}|2|l|*hurt trap 34
Never at Home{ev}|2|l|*hurt quick 0.4
Sealed{w}|2|l|*third shield 5
Allowance{r}|2|l|*rest mend 2
Guarantor{res}|2|ar|*kill shield 5
Final Balance{x}|1|b|+w_late 8`,
};
