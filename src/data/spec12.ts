/** Trees of the skills that came with the Masquerade. Same notation as spec5.ts */
export const NEWER8: Record<string, string> = {
marionette: `
Stronger Strings{dmg}|5|-|%damage 12 spell
One More Turn{turn}|4|-|+tw_turns 1; !damage -3
Dizzy{turn2}|1|turn|+tw_turns 4; !damage -14
Let Go{drop}|4|dmg|+tw_drop 14
From the Rafters{drop2}|1|drop|+tw_drop 70; +tw_turns -2
Duet{duet}|2|turn|+tw_duet 16
Pas de Deux{duet2}|1|duet|+tw_duet 38; %cost 20
Two Hands{two}|1|dmg|+extra 1; !damage -34
Long Arms{aoe}|4|-|%aoe 12
Quick Fingers{spd}|5|-|%speed 6
Nimble{spd2}|2|spd|%speed 5; %cost 8
Sharp Joints{crit}|4|spd|%crit 20
Wooden Heart{cm}|3|crit|+critmulti 12
Rot in the Wood{pois}|4|dmg|+poison 15
Worms{pois2}|2|pois|*pois mist 10
Burning Strings{fire}|1|spd|+conv_void_fire 100; +ignite 25
Tinder Doll{fire2}|2|fire|*burn star 11
Wire Strings{light}|1|spd|+conv_void_light 100; +shock 20
Spark Gap{light2}|2|light|*shk arc 11
Glass Puppet{cold}|1|spd|+conv_void_cold 100; +freeze 12
Smashed{cold2}|2|cold|*froz blades 12
Heavy Head{poi}|3|drop|+stunhit 26
Knock-Kneed{poi2}|2|poi|!damage 5 ?vstunned
Full Stage{crowd}|3|aoe|!damage 2 ?vcrowd
Solo{alone}|3|cm|!damage 5 ?valone
The Villain{boss}|3|two|!damage 5 ?vboss
Loose Ends{cull}|2|boss|+cull 5
Unravel{exp}|2|crowd|+expose 5
Applause{kill}|2|crowd|*kill quick .25
Borrowed Breath{ward}|2|exp|*kill sip 3
Aftershock{after}|2|poi|+aftershock 24
Easy Money{cost}|3|spd|%cost -9
Rehearsed{lvl}|2|cost|%damage 14
Curtain{cur}|1|duet|*third nova 40`,
finale: `
Stronger Powder{dmg}|5|-|%damage 12 spell
One More{more}|4|-|+tw_rockets 1; !damage -5
Whole Crate{more2}|1|more|+tw_rockets 5; !damage -20; %cost 25
Save the Best{last}|4|dmg|+tw_last2 13
The Big One{last2}|1|last|+tw_last2 80; +tw_rockets -2
Glitter{glit}|2|more|+tw_glitter 1
Golden Rain{glit2}|1|glit|+tw_glitter 3; !damage -8
Wide Bursts{aoe}|4|-|%aoe 12
Short Fuses{spd}|5|-|%speed 6
No Fuse{spd2}|2|spd|%speed 5; %cost 8
Bright Colours{crit}|4|spd|%crit 20
White Heart{cm}|3|crit|+critmulti 12
Singed{ign}|4|dmg|+ignite 12; %damage 8 ignite
Sparks on the Roof{prol}|2|ign|+prolif 1.3
Burnt Seats{grd}|2|ign|*burn scald 10
Blue Powder{cold}|1|spd|+conv_fire_cold 100; +freeze 12
Frost Flowers{cold2}|2|cold|*froz nova 12
White Powder{light}|1|spd|+conv_fire_light 100; +shock 20
Crackle{light2}|2|light|*shk arc 11
Black Powder{void}|1|spd|+conv_fire_void 100; +poison 25
Smoke{void2}|2|void|*pois mist 10
Thunderclap{poi}|3|last|+stunhit 26
Ringing Ears{poi2}|2|poi|!damage 5 ?vstunned
Over the Crowd{crowd}|3|aoe|!damage 2 ?vcrowd
Private Show{boss}|3|cm|!damage 5 ?vboss
Mop Up{cull}|2|boss|+cull 5
Shell Casings{exp}|2|crowd|+expose 5
Second Volley{echo}|1|more|+echo 1; !damage -36
Aftershock{after}|2|poi|+aftershock 24
Warm Hands{ward}|2|exp|*kill sip 3
Cheap Seats{cost}|3|spd|%cost -9
Practised{lvl}|2|cost|%damage 14
Opening Night{fresh}|2|lvl|!damage 6 ?fresh
Ooh{ooh}|2|crowd|*pack swell 8`,
limelight: `
Brighter{p}|4|-|+a_limelight 2
Blinding{b}|1|p|+a_limelight 12; %life -6
Good Side{c}|3|-|%crit 11
Profile{d}|2|c|+critmulti 9
Follow Me{m}|2|-|%movespeed 4
Star Billing{s}|3|p|!damage 4 ?vboss
Small Parts{t}|2|s|%damage 11
Warm Up There{f}|2|c|%damage 9 fire; +ignite 4
Moonlight{g}|2|c|%damage 9 cold; +freeze 3
Arc Lamp{a}|2|c|%damage 9 light; +shock 5
Blackout{v}|2|c|%damage 9 void; +poison 6
Steady Hands{h}|2|m|%speed 3
Quick Cue{k}|2|h|%cdr 5
Costume{w}|3|m|%life 3
Greasepaint{e}|2|w|+res_all 3
House Lights{l}|2|w|%recovery 7
Supporting Cast{n}|2|t|%damage 12 minion
Critics{o}|2|s|+pen 3
Hold It{q}|2|e|!damage 3 ?still
The Long Shadow{z}|1|b|%aoe 12; %cost 14`,
};
