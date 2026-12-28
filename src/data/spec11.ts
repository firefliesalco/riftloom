/** Trees of the skills that came with the Old War. Same notation as spec5.ts */
export const NEWER7: Record<string, string> = {
phalanx: `
Heavier Spears{dmg}|2|-|*bld double 10
Third Rank{rank}|1|dmg|+tw_ranks 1; !damage -14
Fourth Rank{rank2}|1|rank|+tw_ranks 1; !damage -14
Longer Line{aoe}|2|-|*wall lance 22
About Face{face}|3|aoe|+tw_aboutface 14
And Again{face2}|1|face|+tw_aboutface 38; %cost 20
Wedge{wedge}|2|aoe|+tw_wedge 22
Flying Wedge{wedge2}|1|wedge|+tw_wedge 34; %aoe -10
Drilled{drill}|3|dmg|+tw_drill 3
Shield Shove{push}|1|drill|+tw_push 1; +stunhit 40
Second Column{two}|1|rank|+extra 1; !damage -32
Quick March{spd}|2|-|*move hasten 7
Double Time{spd2}|1|spd|%speed 20; !damage -8; *third again 46
Long Points{crit}|2|spd|*crit gash 19
Under the Plate{cm}|2|crit|*wall stick 26
Barbed{bld}|4|dmg|+bleed 14
Trail of Red{bld2}|2|bld|*bld gash 12
Tar and Torches{fire}|1|spd|+conv_phys_fire 100; +ignite 25
Burning Ranks{fire2}|2|fire|*burn blades 11
Grave Cold{void}|1|spd|+conv_phys_void 100; +poison 25
Mustard Fog{void2}|2|void|*pois mist 10
Winter Campaign{cold}|1|spd|+conv_phys_cold 100; +freeze 12
Ice on the Shields{cold2}|2|cold|*froz shield 4
Breach{brk}|2|drill|*stn lance 26
Pour Through{brk2}|2|brk|*stn fury 35
Against Many{crowd}|2|aoe|+w_many 4
Against One{boss}|2|cm|+w_lone 9
Mop Up{cull}|2|cm|+cull 5
Broken Mail{exp}|2|aoe|+expose 5
Plunder{leech}|2|bld|*pack mend 2
Close Ranks{ward}|2|leech|*hurt shield 3
Forage{cost}|2|spd|+w_free 20
Orders Carried{lvl}|2|two|+w_order 17
Old Soldiers{old}|1|cost|+w_back 60
Volley Behind{vol}|2|crowd|*crit star 11`,
shatterpoint: `
Heavier Hand{dmg}|2|-|*stn double 33
One Good Blow{one}|1|dmg|%speed -20; !damage 18; *third stun 0.6
Fault Lines{fault}|3|-|+tw_faults 1
Quarry Work{fault2}|1|fault|+tw_faults 3; !damage -12
Verdict{verd}|3|dmg|+tw_verdict 22
Final Verdict{verd2}|1|verd|+tw_verdict 60; !damage -8
Patience{pat}|3|one|+tw_patient 6
Long Patience{pat2}|1|pat|+tw_patient 16; %speed -12
Chip Away{poi}|2|-|+stunhit 26; *stn bare 8
Hammer and Wedge{poi2}|2|poi|+stunhit 34; *stn swell 20
Quick Eye{spd}|2|-|*kill hasten 6
Quick Wrist{spd2}|1|spd|%speed 20; !damage -8; *sixth again 40
Exact{crit}|2|spd|*crit bare 7
Exactly There{cm}|2|crit|+w_fifth 25
Open Vein{bld}|4|dmg|+bleed 16
Bleed Out{bld2}|2|bld|*bld gash 12
Hot Iron{fire}|1|spd|+conv_phys_fire 100; +ignite 25
Sparks Fly{fire2}|2|fire|*burn star 11
Live Wire{light}|1|spd|+conv_phys_light 100; +shock 20
Grounding{light2}|2|light|*shk arc 11
Brittle{cold}|1|spd|+conv_phys_cold 100; +freeze 14
Shards{cold2}|2|cold|*froz blades 12
Twice{echo}|1|spd2|+echo 1; !damage -36
Overreach{aoe}|2|fault|*near spikes 13
Giants First{boss}|2|one|*rare quake 16
No Witnesses{alone}|2|cm|+w_lone 9
End It{cull}|2|cm|+cull 5
Unmake{exp}|2|poi|+expose 6
Drink{leech}|2|bld|*stn mend 2
Second Wind{ward}|2|leech|*kill sip 3
Steady{cost}|2|spd|+w_free 20
Measure Twice{still}|2|pat|*still swell 11
Opening Move{full}|2|crit|*full gash 19
Splitting Maul{mul}|2|boss|*stn spikes 26`,
drumbeat: `
Louder{p}|4|-|+a_drum 1.5
Thunder in It{b}|1|p|+a_drum 7; %life -6
Marching Time{s}|2|-|*third hasten 11 attack
Double Beat{d}|2|s|+w_swift 13
War Drum{m}|2|p|*third quake 24 attack
Battered Hide{h}|2|-|*hurt grit 25
Stand Fast{f}|2|h|*near brace 8
Shield Wall{w}|2|f|+block 2
Broken Rhythm{v}|2|m|*stn double 43
Follow Through{g}|2|v|*stn stick 38
Hammering{a}|2|m|*third stun 0.6
Deep Bass{o}|2|a|*pack nova 19
Rally{r}|2|s|+w_order 13
Long Column{l}|2|r|*kill brace 8 minion
Blood Up{x}|2|d|*kill fury 18
Steady Pulse{c}|2|h|*sixth sip 4
Finish Them{e}|2|g|+cull 3
Quickstep{q}|2|d|*move hasten 11
Skin and Hoop{k}|2|o|*crit stun 0.6
Dirge{z}|1|o|%damage 30 phys; %ward -20`,
};
