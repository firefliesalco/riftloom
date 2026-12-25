/** Trees of the skills that came with The Lodgers. Same notation as spec5.ts */
export const NEWER20: Record<string, string> = {
slammingdoors: `
Solid Oak{dmg}|5|-|%damage 12 spell
Double Doors{wd}|3|-|+tw_dwide 9
Ballroom{wd2}|1|wd|+tw_dwide 32; !damage -7
Mind Your Fingers{hd}|3|-|+tw_dhard 9
Hinges Up{hd2}|1|hd|+tw_dhard 34; %aoe -10
Bad Draught{ag}|1|wd|+tw_dagain 1
Every Door in the House{ag2}|1|ag|+tw_dagain 1; !damage -10
Revolving Door{rv}|3|ag|+tw_drevolve 28
Round Again{rv2}|1|rv|+tw_drevolve 90; !damage -8
Two Houses{two}|1|wd2|+extra 1; !damage -33
Oiled{spd}|4|dmg|%speed 6 spell
Splinters{crit}|4|hd|%crit 20
Doornail{cm}|3|crit|+critmulti 12
Wide Frame{aoe}|3|rv|%aoe 10
Fire Door{fire}|1|dmg|+conv_phys_fire 100; +ignite 25
Smoke Under It{fire2}|2|fire|*burn scald 11
Ice House{cold}|1|dmg|+conv_phys_cold 100; +freeze 14
Frozen Shut{cold2}|2|cold|*froz nova 12
Cellar Door{void}|1|dmg|+conv_phys_void 100; +poison 25
Something Down There{void2}|2|void|*pois mist 11
Caught in It{bl}|4|dmg|+bleed 9; %damage 5
Red Carpet{bl2}|2|bl|*bld gash 12
Crowded Hall{crowd}|3|aoe|!damage 2 ?vcrowd
Guest of Honour{boss}|3|cm|!damage 5 ?vboss
Last Exit{cull}|2|boss|+cull 5
Weak Panels{exp}|2|crowd|+expose 5
Next, Please{kill}|2|crowd|*kill quick .25
Housewarming{sip}|2|exp|*kill sip 3
Heavy Iron{stun}|3|hd2|+stunhit 22
Off Its Hinges{stun2}|2|stun|%damage 14 spell
Left Ajar{cost}|3|spd|%cost -9
Old House{lvl}|2|cost|%damage 14
First Visitor{fresh}|2|lvl|!damage 6 ?fresh
Toll{leech}|2|dmg|+leech .4`,
poltergeist: `
Unfinished Business{dmg}|5|-|%damage 12 spell
Restless{pf}|3|-|+tw_pfast 8
Truly Furious{pf2}|1|pf|+tw_pfast 30; !damage -9
Another Dead Uncle{gh}|1|pf|+tw_pghost 1
The Whole Family{gh2}|1|gh|+tw_pghost 2; !damage -22
Family Dinner{pp}|3|gh|+tw_pparty 6
They Agree for Once{pp2}|1|pp|+tw_pparty 20; %speed -6
Upright Piano{pn}|3|-|+tw_ppiano 60
Concert Grand{pn2}|1|pn|+tw_ppiano 200; !damage -7
Whole Dinner Service{pr}|1|dmg|+proj 1; !damage -20
Straight Through{pi}|2|pr|+pierce 1
Off the Mantelpiece{ch}|2|pr|+chain 1
Boomerang Chair{ret}|1|ch|+ret 1; !damage -14
It Knows Where You Are{hom}|1|pi|+homing 1; !damage -5
Longer Haunting{dur}|3|gh|%duration 12
Swift Hands{spd}|4|dmg|%speed 6 spell
Sharp Corners{crit}|4|pn|%crit 20
The Good Knives{cm}|3|crit|+critmulti 12
Large Rooms{aoe}|3|pn|%aoe 10
Burning Drapes{fire}|1|dmg|+conv_void_fire 100; +ignite 25
Embers in the Rug{fire2}|2|fire|*burn scald 11
Cold Spot{cold}|1|dmg|+conv_void_cold 100; +freeze 14
Breath on the Mirror{cold2}|2|cold|*froz nova 12
Flickering Lights{light}|1|dmg|+conv_void_light 100; +shock 20
Bad Wiring{light2}|2|light|*shk arc 11
Mould{poi}|4|dmg|+poison 9; %damage 5
It Spreads{poi2}|2|poi|*pois mist 11
Full House{crowd}|3|aoe|!damage 2 ?vcrowd
The Heir{boss}|3|cm|!damage 5 ?vboss
Come and Join Us{cull}|2|boss|+cull 5
Gone Pale{exp}|2|crowd|+expose 5
One More for the Attic{kill}|2|crowd|*kill quick .25
Seance{cost}|3|spd|%cost -9
Very Old Ghost{lvl}|2|cost|%damage 14
First Night{fresh}|2|lvl|!damage 6 ?fresh
Cold Hands{leech}|2|dmg|+leech .4`,
houserules: `
My House{p}|4|-|+a_home 1
My Rules{b}|1|p|+a_home 7; %movespeed -4
Good Locks{ar}|3|-|%armour 9
Bars on the Windows{ar2}|2|ar|+block 2
Curtains{ev}|2|ar|%evasion 9
Night Light{w}|3|-|%ward 8
Warm Kitchen{l}|3|-|%life 3
Something on the Stove{r}|2|l|+regen 6
Pantry{m}|2|l|%manaregen 9
Umbrella Stand{res}|2|w|+res_all 2
Familiar Ground{s}|4|p|%speed 2
Knows Every Step{cd}|2|s|%cdr 3
Kitchen Knives{c}|2|p|%crit 9
By Heart{cm}|2|c|+critmulti 6
Fireplace{fi}|2|p|%damage 7 fire
Ice Box{co}|2|p|%damage 7 cold
Fuse Box{li}|2|fi|%damage 7 light
Under the Bed{vo}|2|co|%damage 7 void
Rolling Pin{ph}|2|fi|%damage 7 phys
Uninvited{x}|1|b|!damage 5 ?vboss`,
};
