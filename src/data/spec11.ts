/** Trees of the skills that came with the Old War. Same notation as spec5.ts */
export const NEWER7: Record<string, string> = {
phalanx: `
Heavier Spears{dmg}|5|-|%damage 12 attack
Third Rank{rank}|1|dmg|+tw_ranks 1; !damage -14
Fourth Rank{rank2}|1|rank|+tw_ranks 1; !damage -14
Longer Line{aoe}|4|-|%aoe 12
About Face{face}|3|aoe|+tw_aboutface 14
And Again{face2}|1|face|+tw_aboutface 38; %cost 20
Wedge{wedge}|2|aoe|+tw_wedge 22
Flying Wedge{wedge2}|1|wedge|+tw_wedge 34; %aoe -10
Drilled{drill}|3|dmg|+tw_drill 3
Shield Shove{push}|1|drill|+tw_push 1; +stunhit 40
Second Column{two}|1|rank|+extra 1; !damage -32
Quick March{spd}|5|-|%speed 6
Double Time{spd2}|2|spd|%speed 5; %cost 8
Long Points{crit}|4|spd|%crit 20
Under the Plate{cm}|3|crit|+critmulti 12
Barbed{bld}|4|dmg|+bleed 14
Trail of Red{bld2}|2|bld|*bld gash 12
Tar and Torches{fire}|1|spd|+conv_phys_fire 100; +ignite 25
Burning Ranks{fire2}|2|fire|*burn blades 11
Grave Cold{void}|1|spd|+conv_phys_void 100; +poison 25
Mustard Fog{void2}|2|void|*pois mist 10
Winter Campaign{cold}|1|spd|+conv_phys_cold 100; +freeze 12
Ice on the Shields{cold2}|2|cold|*froz shield 4
Breach{brk}|3|drill|!damage 6 ?vstunned
Pour Through{brk2}|2|brk|!damage 4 ?vstunned; %speed 3
Against Many{crowd}|3|aoe|!damage 2 ?vcrowd
Against One{boss}|3|cm|!damage 5 ?vboss
Mop Up{cull}|2|cm|+cull 5
Broken Mail{exp}|2|aoe|+expose 5
Plunder{leech}|2|bld|+leech .4
Close Ranks{ward}|2|leech|*hurt shield 3
Forage{cost}|3|spd|%cost -9
Orders Carried{lvl}|2|two|%damage 16
Old Soldiers{old}|2|cost|%damage 10 phys; %cost -5
Volley Behind{vol}|2|crowd|*crit star 11`,
shatterpoint: `
Heavier Hand{dmg}|5|-|%damage 12 melee
One Good Blow{one}|3|dmg|%damage 14; %speed -3
Fault Lines{fault}|3|-|+tw_faults 1
Quarry Work{fault2}|1|fault|+tw_faults 3; !damage -12
Verdict{verd}|3|dmg|+tw_verdict 22
Final Verdict{verd2}|1|verd|+tw_verdict 60; !damage -8
Patience{pat}|3|one|+tw_patient 6
Long Patience{pat2}|1|pat|+tw_patient 16; %speed -12
Chip Away{poi}|3|-|+stunhit 26
Hammer and Wedge{poi2}|2|poi|+stunhit 34; %damage 6
Quick Eye{spd}|5|-|%speed 6
Quick Wrist{spd2}|2|spd|%speed 5; %cost 8
Exact{crit}|5|spd|%crit 22
Exactly There{cm}|4|crit|+critmulti 13
Open Vein{bld}|4|dmg|+bleed 16
Bleed Out{bld2}|2|bld|*bld gash 12
Hot Iron{fire}|1|spd|+conv_phys_fire 100; +ignite 25
Sparks Fly{fire2}|2|fire|*burn star 11
Live Wire{light}|1|spd|+conv_phys_light 100; +shock 20
Grounding{light2}|2|light|*shk arc 11
Brittle{cold}|1|spd|+conv_phys_cold 100; +freeze 14
Shards{cold2}|2|cold|*froz blades 12
Twice{echo}|1|spd2|+echo 1; !damage -36
Overreach{aoe}|2|fault|%aoe 14
Giants First{boss}|4|one|!damage 5 ?vboss
No Witnesses{alone}|3|cm|!damage 5 ?valone
End It{cull}|2|cm|+cull 5
Unmake{exp}|2|poi|+expose 6
Drink{leech}|2|bld|+leech .4
Second Wind{ward}|2|leech|*kill sip 3
Steady{cost}|3|spd|%cost -9
Measure Twice{still}|2|pat|!damage 5 ?still
Opening Move{full}|3|crit|!damage 5 ?vfull
Splitting Maul{mul}|2|boss|%damage 16; %cost 6`,
drumbeat: `
Louder{p}|4|-|+a_drum 1.5
Thunder in It{b}|1|p|+a_drum 7; %life -6
Marching Time{s}|3|-|%speed 2 attack
Double Beat{d}|2|s|%speed 3
War Drum{m}|3|p|%damage 10 attack
Battered Hide{h}|3|-|%armour 9
Stand Fast{f}|2|h|%life 3
Shield Wall{w}|2|f|+block 2
Broken Rhythm{v}|3|m|!damage 4 ?vstunned
Follow Through{g}|2|v|+critmulti 9
Hammering{a}|3|m|+stunhit 24
Deep Bass{o}|2|a|%aoe 7
Rally{r}|2|s|%damage 12 minion
Long Column{l}|2|r|%minionlife 12
Blood Up{x}|2|d|%damage 2 ?rampage
Steady Pulse{c}|2|h|%cost -6
Finish Them{e}|2|g|+cull 3
Quickstep{q}|2|d|%movespeed 3
Skin and Hoop{k}|3|o|%crit 12
Dirge{z}|1|o|%damage 30 phys; %ward -20`,
};
