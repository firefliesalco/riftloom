/** Trees of the skills that came with The Long Table. Same notation as spec5.ts */
export const NEWER18: Record<string, string> = {
tablesilver: `
Polished{dmg}|5|-|%damage 12 attack
Bread Knife{kn}|3|dmg|+tw_sknife 14
Boning Knife{kn2}|1|kn|+tw_sknife 45; +pen 6; %speed -6
Pickle Fork{fo}|2|-|+tw_sprong 1
Pitchfork{fo2}|1|fo|+tw_sprong 3; !damage -9
Soup Spoon{sp}|3|-|+tw_sspoon 14
Ladle{sp2}|1|sp|+tw_sspoon 55; %speed -7
Second Set{fu}|3|kn|+tw_sfull 12
Everything at Once{fu2}|1|fu|+tw_sfull 45; !damage -8
Silver for Two{two}|1|fo2|+extra 1; !damage -33
Quick Service{spd}|4|dmg|%speed 6 attack
Keen Edges{crit}|4|kn|%crit 20
Straight to the Bone{cm}|3|crit|+critmulti 12
Long Reach{aoe}|3|sp|%aoe 10
Flambe{fire}|1|dmg|+conv_phys_fire 100; +ignite 25
Hot Plate{fire2}|2|fire|*burn scald 11
On Ice{cold}|1|dmg|+conv_phys_cold 100; +freeze 14
Chilled Forks{cold2}|2|cold|*froz blades 12
Tarnish{void}|1|dmg|+conv_phys_void 100; +poison 25
Never Washed{void2}|2|void|*pois mist 11
Rare{bld}|4|dmg|+bleed 7; %damage 5
Still Bleeding{bld2}|2|bld|*bld gash 12
Full House{crowd}|3|aoe|!damage 2 ?vcrowd
Guest of Honour{boss}|3|cm|!damage 5 ?vboss
Clear the Plates{cull}|2|boss|+cull 5
Tenderised{exp}|2|crowd|+expose 5
Next Course{kill}|2|crowd|*kill quick .25
Taste of It{sip}|2|exp|*kill sip 3
Heavy Handles{stun}|3|sp|+stunhit 22
Knocked Off the Chair{stun2}|2|stun|%damage 14 attack
Good Manners{cost}|3|spd|%cost -9
Heirloom Pattern{lvl}|2|cost|%damage 14
First Cut{fresh}|2|lvl|!damage 6 ?fresh
Bloody Napkin{leech}|2|dmg|+leech .4`,
chalice: `
Strong Wine{dmg}|5|-|%damage 12 spell
Overfull{rim}|3|-|+tw_chrim 9
Flood{rim2}|1|rim|+tw_chrim 32; !damage -7
Another Round{mx}|1|rim|+tw_chmax 1
Open Bar{mx2}|1|mx|+tw_chmax 2; !damage -16
Tipped Over{tip}|3|-|+tw_chtip 22
Dropped{tip2}|1|tip|+tw_chtip 85; %duration -12
Deep Red{dp}|3|rim|+tw_chdeep 9
Dregs{dp2}|1|dp|+tw_chdeep 30; !damage -7
Slow Drinker{dur}|3|dp|%duration 12
Steady Pour{spd}|4|dmg|%speed 7 spell
Glint in the Cup{crit}|4|tip|%crit 20
Broken Stem{cm}|3|crit|+critmulti 12
Mulled{fire}|1|dmg|+conv_void_fire 100; +ignite 25
Spiced{fire2}|2|fire|*burn scald 11
Ice Wine{cold}|1|dmg|+conv_void_cold 100; +freeze 14
Frosted Glass{cold2}|2|cold|*froz nova 12
Sparkling{light}|1|dmg|+conv_void_light 100; +shock 20
Bubbles{light2}|2|light|*shk arc 11
Something in the Wine{psn}|4|dmg|+poison 7; %damage 5
It Was in the Glass{psn2}|2|psn|*pois mist 11
Large Party{crowd}|3|rim|!damage 2 ?vcrowd
Private Toast{boss}|3|cm|!damage 5 ?vboss
Last Orders{cull}|2|boss|+cull 5
Loosened Tongue{exp}|2|crowd|+expose 5
Refill{kill}|2|crowd|*kill quick .25
A Sip for You{sip}|2|exp|*kill sip 3
Heavy Head{stun}|3|tip|+stunhit 22
Under the Table{stun2}|2|stun|%damage 14 spell
House Wine{cost}|3|spd|%cost -9
Good Year{lvl}|2|cost|%damage 14
First Glass{fresh}|2|lvl|!damage 6 ?fresh
Blood of the Vine{leech}|2|dmg|+leech .4
Acid{pen}|3|cm|+pen 3`,
manners: `
Sit Up Straight{p}|4|-|+a_manner 1
Speak When Spoken To{b}|1|p|+a_manner 6; %evasion -8
Elbows In{m}|3|-|%manaregen 9
Do Not Rush{s}|4|p|%speed 2
After the Soup{cd}|2|s|%cdr 3
Warm Plates{fi}|2|p|%damage 7 fire
Cold Cuts{co}|2|p|%damage 7 cold
Candlelight{li}|2|fi|%damage 7 light
Dark Meat{vo}|2|co|%damage 7 void
Firm Handshake{ph}|2|fi|%damage 7 phys
Sharp Remarks{c}|3|s|%crit 9
Cutting Remarks{cm}|2|c|+critmulti 6
Quick to Rise{mv}|2|m|%movespeed 4
Hearty Eater{l}|3|-|%life 3
Stiff Collar{ar}|2|l|%armour 9
Light on Your Feet{ev}|2|l|%evasion 9
Folded Napkin{w}|2|l|%ward 7
Digestion{r}|2|l|+regen 5
Unmoved{res}|2|ar|+res_all 2
Say It to the Host{x}|1|b|!damage 5 ?vboss`,
};
