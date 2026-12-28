/** Trees of the skills that came with The Lodgers. Same notation as spec5.ts */
export const NEWER20: Record<string, string> = {
slammingdoors: `
Solid Oak{dmg}|2|-|*wall quake 23
Double Doors{wd}|3|-|+tw_dwide 9
Ballroom{wd2}|1|wd|+tw_dwide 32; !damage -7
Mind Your Fingers{hd}|3|-|+tw_dhard 9
Hinges Up{hd2}|1|hd|+tw_dhard 34; %aoe -10
Bad Draught{ag}|1|wd|+tw_dagain 1
Every Door in the House{ag2}|1|ag|+tw_dagain 1; !damage -10
Revolving Door{rv}|3|ag|+tw_drevolve 28
Round Again{rv2}|1|rv|+tw_drevolve 90; !damage -8
Two Houses{two}|1|wd2|+extra 1; !damage -33
Oiled{spd}|2|dmg|*other hasten 10
Splinters{crit}|2|hd|*crit bolts 6
Doornail{cm}|2|crit|*stn stick 30
Wide Frame{aoe}|2|rv|+w_rim 17
Fire Door{fire}|1|dmg|+conv_phys_fire 100; +ignite 25
Smoke Under It{fire2}|2|fire|*burn scald 11
Ice House{cold}|1|dmg|+conv_phys_cold 100; +freeze 14
Frozen Shut{cold2}|2|cold|*froz nova 12
Cellar Door{void}|1|dmg|+conv_phys_void 100; +poison 25
Something Down There{void2}|2|void|*pois mist 11
Caught in It{bl}|4|dmg|+bleed 9; %damage 5
Red Carpet{bl2}|2|bl|*bld gash 12
Crowded Hall{crowd}|2|aoe|*pack tie 21
Guest of Honour{boss}|2|cm|+w_lone 9
Last Exit{cull}|2|boss|+cull 5
Weak Panels{exp}|2|crowd|+expose 5
Next, Please{kill}|2|crowd|*kill quick .25
Housewarming{sip}|2|exp|*kill sip 3
Heavy Iron{stun}|2|hd2|+stunhit 22; *stn trap 28
Off Its Hinges{stun2}|2|stun|*stn blades 15
Left Ajar{cost}|2|spd|+w_free 20
Old House{lvl}|2|cost|*third shade 9
First Visitor{fresh}|2|lvl|*full stun 0.6
Toll{leech}|2|dmg|*pack mend 2`,
poltergeist: `
Unfinished Business{dmg}|2|-|*hexd wither 22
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
Longer Haunting{dur}|2|gh|*rest swell 20
Swift Hands{spd}|2|dmg|*sixth hasten 8
Sharp Corners{crit}|2|pn|*crit gash 19
The Good Knives{cm}|2|crit|*crit stick 15
Large Rooms{aoe}|2|pn|*far draw 4
Burning Drapes{fire}|1|dmg|+conv_void_fire 100; +ignite 25
Embers in the Rug{fire2}|2|fire|*burn scald 11
Cold Spot{cold}|1|dmg|+conv_void_cold 100; +freeze 14
Breath on the Mirror{cold2}|2|cold|*froz nova 12
Flickering Lights{light}|1|dmg|+conv_void_light 100; +shock 20
Bad Wiring{light2}|2|light|*shk arc 11
Mould{poi}|4|dmg|+poison 9; %damage 5
It Spreads{poi2}|2|poi|*pois mist 11
Full House{crowd}|2|aoe|*wall nova 22
The Heir{boss}|2|cm|*rare mark 7
Come and Join Us{cull}|2|boss|+cull 5
Gone Pale{exp}|2|crowd|+expose 5
One More for the Attic{kill}|2|crowd|*kill quick .25
Seance{cost}|2|spd|*brim shade 8
Very Old Ghost{lvl}|2|cost|+w_fifth 25
First Night{fresh}|2|lvl|*fresh rift 10
Cold Hands{leech}|2|dmg|*chl mend 2`,
houserules: `
My House{p}|4|-|+a_home 1
My Rules{b}|1|p|+a_home 7; %movespeed -4
Good Locks{ar}|2|-|*still brace 8
Bars on the Windows{ar2}|2|ar|+block 2
Curtains{ev}|2|ar|*hurt shove 4
Night Light{w}|2|-|+wicks 1
Warm Kitchen{l}|2|-|*still mend 2
Something on the Stove{r}|2|l|*calm mend 2
Pantry{m}|2|l|*still sip 4
Umbrella Stand{res}|2|w|*still shield 5
Familiar Ground{s}|2|p|*still hasten 8
Knows Every Step{cd}|2|s|*still quick 0.4
Kitchen Knives{c}|2|p|*near blades 10
By Heart{cm}|2|c|*third swell 21
Fireplace{fi}|2|p|*still pool 10 fire
Ice Box{co}|2|p|*near frz 0.6 cold
Fuse Box{li}|2|fi|*near arc 16 light
Under the Bed{vo}|2|co|*near mist 10 void
Rolling Pin{ph}|2|fi|*near shove 4 phys
Uninvited{x}|1|b|*full stun 0.6`,
};
