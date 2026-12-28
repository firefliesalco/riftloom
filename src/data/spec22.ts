/** Trees of the skills that came with The Long Table. Same notation as spec5.ts */
export const NEWER18: Record<string, string> = {
tablesilver: `
Polished{dmg}|2|-|*bld double 10
Bread Knife{kn}|3|dmg|+tw_sknife 14
Boning Knife{kn2}|1|kn|+tw_sknife 45; +pen 6; %speed -6
Pickle Fork{fo}|2|-|+tw_sprong 1
Pitchfork{fo2}|1|fo|+tw_sprong 3; !damage -9
Soup Spoon{sp}|3|-|+tw_sspoon 14
Ladle{sp2}|1|sp|+tw_sspoon 55; %speed -7
Second Set{fu}|3|kn|+tw_sfull 12
Everything at Once{fu2}|1|fu|+tw_sfull 45; !damage -8
Silver for Two{two}|1|fo2|+extra 1; !damage -33
Quick Service{spd}|2|dmg|+w_rush 4
Keen Edges{crit}|2|kn|*crit gash 19
Straight to the Bone{cm}|2|crit|+w_fifth 25
Long Reach{aoe}|2|sp|*far lance 13
Flambe{fire}|1|dmg|+conv_phys_fire 100; +ignite 25
Hot Plate{fire2}|2|fire|*burn scald 11
On Ice{cold}|1|dmg|+conv_phys_cold 100; +freeze 14
Chilled Forks{cold2}|2|cold|*froz blades 12
Tarnish{void}|1|dmg|+conv_phys_void 100; +poison 25
Never Washed{void2}|2|void|*pois mist 11
Rare{bld}|4|dmg|+bleed 7; %damage 5
Still Bleeding{bld2}|2|bld|*bld gash 12
Full House{crowd}|2|aoe|+w_many 4
Guest of Honour{boss}|2|cm|*rare bare 8
Clear the Plates{cull}|2|boss|+cull 5
Tenderised{exp}|2|crowd|+expose 5
Next Course{kill}|2|crowd|*kill quick .25
Taste of It{sip}|2|exp|*kill sip 3
Heavy Handles{stun}|2|sp|+stunhit 22; *stn lance 26
Knocked Off the Chair{stun2}|2|stun|*stn blades 15
Good Manners{cost}|2|spd|*third sip 4
Heirloom Pattern{lvl}|2|cost|*sixth boomer 11
First Cut{fresh}|2|lvl|*full stick 15
Bloody Napkin{leech}|2|dmg|*bld mend 2`,
chalice: `
Strong Wine{dmg}|2|-|*pois wither 22
Overfull{rim}|3|-|+tw_chrim 9
Flood{rim2}|1|rim|+tw_chrim 32; !damage -7
Another Round{mx}|1|rim|+tw_chmax 1
Open Bar{mx2}|1|mx|+tw_chmax 2; !damage -16
Tipped Over{tip}|3|-|+tw_chtip 22
Dropped{tip2}|1|tip|+tw_chtip 85; %duration -12
Deep Red{dp}|3|rim|+tw_chdeep 9
Dregs{dp2}|1|dp|+tw_chdeep 30; !damage -7
Slow Drinker{dur}|2|dp|*still pool 7
Steady Pour{spd}|2|dmg|*other hasten 10
Glint in the Cup{crit}|2|tip|*crit mist 7
Broken Stem{cm}|2|crit|*sixth spikes 15
Mulled{fire}|1|dmg|+conv_void_fire 100; +ignite 25
Spiced{fire2}|2|fire|*burn scald 11
Ice Wine{cold}|1|dmg|+conv_void_cold 100; +freeze 14
Frosted Glass{cold2}|2|cold|*froz nova 12
Sparkling{light}|1|dmg|+conv_void_light 100; +shock 20
Bubbles{light2}|2|light|*shk arc 11
Something in the Wine{psn}|4|dmg|+poison 7; %damage 5
It Was in the Glass{psn2}|2|psn|*pois mist 11
Large Party{crowd}|2|rim|*pack infect 2
Private Toast{boss}|2|cm|+w_lone 9
Last Orders{cull}|2|boss|+cull 5
Loosened Tongue{exp}|2|crowd|+expose 5
Refill{kill}|2|crowd|*kill quick .25
A Sip for You{sip}|2|exp|*kill sip 3
Heavy Head{stun}|2|tip|+stunhit 22; *stn mist 14
Under the Table{stun2}|2|stun|*sick stun 0.6
House Wine{cost}|2|spd|*dry sip 4
Good Year{lvl}|2|cost|+w_late 6
First Glass{fresh}|2|lvl|*fresh swell 13
Blood of the Vine{leech}|2|dmg|*pois mend 2
Acid{pen}|2|cm|*pois bare 7`,
manners: `
Sit Up Straight{p}|4|-|+a_manner 1
Speak When Spoken To{b}|1|p|+a_manner 6; %evasion -8
Elbows In{m}|2|-|*other sip 4
Do Not Rush{s}|2|p|*rest hasten 16
After the Soup{cd}|2|s|*other quick 0.4
Warm Plates{fi}|2|p|*third scald 37 fire
Cold Cuts{co}|2|p|*third numb 16 cold
Candlelight{li}|2|fi|*third arc 21 light
Dark Meat{vo}|2|co|*third mist 13 void
Firm Handshake{ph}|2|fi|*third gash 34 phys
Sharp Remarks{c}|2|s|*crit stick 19
Cutting Remarks{cm}|2|c|*hurt double 32
Quick to Rise{mv}|2|m|*fresh hasten 13
Hearty Eater{l}|2|-|*other mend 2
Stiff Collar{ar}|2|l|*hurt grit 25
Light on Your Feet{ev}|2|l|*hurt spite 40
Folded Napkin{w}|2|l|*other shield 5
Digestion{r}|2|l|*calm mend 2
Unmoved{res}|2|ar|*hurt brace 8
Say It to the Host{x}|1|b|*rare mark 16`,
};
