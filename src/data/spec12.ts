/** Trees of the skills that came with the Masquerade. Same notation as spec5.ts */
export const NEWER8: Record<string, string> = {
marionette: `
Shared Strings{dmg}|2|-|*rare tie 21
One More Turn{turn}|4|-|+tw_turns 1; !damage -3
Dizzy{turn2}|1|turn|+tw_turns 4; !damage -14
Let Go{drop}|4|dmg|+tw_drop 14
From the Rafters{drop2}|1|drop|+tw_drop 70; +tw_turns -2
Duet{duet}|2|turn|+tw_duet 16
Pas de Deux{duet2}|1|duet|+tw_duet 38; %cost 20
Two Hands{two}|1|dmg|+extra 1; !damage -34
Long Arms{aoe}|2|-|*far draw 4
Quick Fingers{spd}|2|-|+w_rush 4
Nimble{spd2}|1|spd|+w_free 36
Sharp Joints{crit}|2|spd|*crit gash 19
Wooden Heart{cm}|2|crit|*wall stick 26
Rot in the Wood{pois}|4|dmg|+poison 15
Worms{pois2}|2|pois|*pois mist 10
Burning Strings{fire}|1|spd|+conv_void_fire 100; +ignite 25
Tinder Doll{fire2}|2|fire|*burn star 11
Wire Strings{light}|1|spd|+conv_void_light 100; +shock 20
Spark Gap{light2}|2|light|*shk arc 11
Glass Puppet{cold}|1|spd|+conv_void_cold 100; +freeze 12
Smashed{cold2}|2|cold|*froz blades 12
Heavy Head{poi}|2|drop|+stunhit 26; *stn double 33
Knock-Kneed{poi2}|2|poi|*stn quake 27
Full Stage{crowd}|2|aoe|*pack shove 4
Solo{alone}|2|cm|+w_lone 9
The Villain{boss}|2|two|*rare numb 16
Loose Ends{cull}|2|boss|+cull 5
Unravel{exp}|2|crowd|+expose 5
Applause{kill}|2|crowd|*kill quick .25
Borrowed Breath{ward}|2|exp|*kill sip 3
Aftershock{after}|2|poi|+aftershock 24
Easy Money{cost}|2|spd|*third sip 4
Rehearsed{lvl}|1|cost|+w_same 13
Curtain{cur}|1|duet|*third nova 40`,
finale: `
Stronger Powder{dmg}|2|-|*burn double 10
One More{more}|4|-|+tw_rockets 1; !damage -5
Whole Crate{more2}|1|more|+tw_rockets 5; !damage -20; %cost 25
Save the Best{last}|4|dmg|+tw_last2 13
The Big One{last2}|1|last|+tw_last2 80; +tw_rockets -2
Glitter{glit}|2|more|+tw_glitter 1
Golden Rain{glit2}|1|glit|+tw_glitter 3; !damage -8
Wide Bursts{aoe}|2|-|+w_rim 17
Short Fuses{spd}|2|-|*fresh hasten 8
No Fuse{spd2}|1|spd|!damage -10; +w_leap 40
Bright Colours{crit}|2|spd|*crit bolts 6
White Heart{cm}|2|crit|+w_heart 10
Singed{ign}|4|dmg|+ignite 12; %damage 8 ignite
Sparks on the Roof{prol}|2|ign|+prolif 1.3
Burnt Seats{grd}|2|ign|*burn scald 10
Blue Powder{cold}|1|spd|+conv_fire_cold 100; +freeze 12
Frost Flowers{cold2}|2|cold|*froz nova 12
White Powder{light}|1|spd|+conv_fire_light 100; +shock 20
Crackle{light2}|2|light|*shk arc 11
Black Powder{void}|1|spd|+conv_fire_void 100; +poison 25
Smoke{void2}|2|void|*pois mist 10
Thunderclap{poi}|2|last|+stunhit 26; *stn nova 26
Ringing Ears{poi2}|2|poi|*stn star 28
Over the Crowd{crowd}|2|aoe|*pack scald 25
Private Show{boss}|2|cm|+w_lone 9
Mop Up{cull}|2|boss|+cull 5
Shell Casings{exp}|2|crowd|+expose 5
Second Volley{echo}|1|more|+echo 1; !damage -36
Aftershock{after}|2|poi|+aftershock 24
Warm Hands{ward}|2|exp|*kill sip 3
Cheap Seats{cost}|2|spd|+w_free 20
Practised{lvl}|2|cost|+w_late 6
Opening Night{fresh}|2|lvl|*fresh nova 15
Ooh{ooh}|2|crowd|*pack swell 8`,
limelight: `
Brighter{p}|4|-|+a_limelight 2
Blinding{b}|1|p|+a_limelight 12; %life -6
Good Side{c}|2|-|*crit swell 14
Profile{d}|2|c|*rare double 26
Follow Me{m}|2|-|*move draw 4
Star Billing{s}|2|p|*rare mark 10
Small Parts{t}|2|s|*sixth bolts 10
Warm Up There{f}|2|c|%damage 9 fire; +ignite 4
Moonlight{g}|2|c|%damage 9 cold; +freeze 3
Arc Lamp{a}|2|c|%damage 9 light; +shock 5
Blackout{v}|2|c|%damage 9 void; +poison 6
Steady Hands{h}|2|m|*still hasten 8
Quick Cue{k}|2|h|*other quick 0.4
Costume{w}|2|m|*rare shield 5
Greasepaint{e}|2|w|*hurt blades 14
House Lights{l}|2|w|*rare mend 2
Supporting Cast{n}|2|t|+w_order 13
Critics{o}|2|s|*full bare 10
Hold It{q}|2|e|*still brace 8
The Long Shadow{z}|1|b|*calm star 32`,
};
