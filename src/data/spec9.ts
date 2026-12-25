/** Trees of the skills that came with the Pale Menagerie. Same notation as spec5.ts */
export const NEWER5: Record<string, string> = {
kites: `
Hooked Beaks{dmg}|5|-|%damage 12 minion
One More on the Wind{more}|3|-|+minions 1; !damage -8 minion
Dark With Wings{dark}|1|more|+minions 3; !damage -24 minion
Steeper Dives{height}|4|-|+tw_height 14
From the Sun{sun}|1|height|+tw_height 60; %minionspeed -15
Quick to Climb{spd}|5|-|%minionspeed 8
Carrion Sense{carr}|3|spd|+tw_carrion 15
Glut{glut}|1|carr|+tw_carrion 40; !damage -8 minion
Loose Feathers{feath}|3|more|+tw_feathers 1
Moulting{moult}|1|feath|+tw_feathers 4; !damage -10 minion
Hollow Bones{life}|4|-|%minionlife 16
Wide Wings{aoe}|3|height|%aoe 12
Sharp Eyes{crit}|4|spd|%crit 20
Between the Ribs{cm}|3|crit|+critmulti 12
Red Beaks{bld}|3|dmg|+bleed 14
Vein Openers{vein}|2|bld|*bld gash 12
Angrier{fer}|3|dmg|+fergain 25
Never Sated{fmax}|2|fer|+fermax 12
Storm Kites{light}|1|spd|+conv_phys_light 100; +shock 20
Lightning on the Wing{arc}|2|light|*shk arc 11
Ember Kites{fire}|1|spd|+conv_phys_fire 100; +ignite 25
Falling Ash{ash}|2|fire|*burn star 11
Night Kites{void}|1|spd|+conv_phys_void 100; +poison 30
Rot on the Wind{rot}|2|void|*pois mist 10
Snow Kites{cold}|1|spd|+conv_phys_cold 100; +freeze 12
Sleet{sleet}|2|cold|*froz blades 11
Peck Out{cull}|2|bld|+cull 5
Bigger Game{boss}|3|height|!damage 5 minion ?vboss
Mobbing{mob}|3|more|!damage 3 minion ?vcrowd
Shadow Overhead{low}|2|life|!damage 6 minion ?vlow
Share the Scraps{leech}|2|glut|+leech .5
Cheap to Keep{cost}|2|life|%cost -12
Weak Points{exp}|2|aoe|+expose 5
Old Birds{old}|2|life|+ferhold 1
Long Memory{mem}|2|fmax|!damage 5 minion ?vbleeding
Roost{roost}|2|cost|+minionyou 12
Together{tog}|2|mob|+packhunt 9`,
antlerburst: `
Harder Tines{dmg}|5|-|%damage 12 phys
Another Tine{tine}|3|-|+tw_tines 1; !damage -3
Royal{royal}|1|tine|+tw_tines 4; !damage -14
Full Crown{ring}|1|royal|+tw_crownall 1; +tw_tines 2; !damage -8
Forking{branch}|2|tine|+tw_branch 1; !damage -4
Longer Reach{aoe}|4|-|%aoe 13
Points{pts}|4|-|+tw_points 20
Run Through{run}|1|pts|+tw_points 80; %aoe -15
Second Growth{velvet}|3|-|+tw_velvet 16
Velvet{vel2}|1|velvet|+tw_velvet 45; %speed -10
Quick Season{spd}|5|-|%speed 6
Snagged{snag}|3|branch|+tw_snag 14
Thicket{thick}|1|snag|+tw_snag 40; !damage -10
Held Fast{held}|2|snag|!damage 7 ?vstunned
Blood on the Bark{bld}|4|dmg|+bleed 12; %damage 9 bleed
Rut{rut}|2|bld|*bld spikes 12
Keen Ends{crit}|4|spd|%crit 20
Through the Heart{cm}|3|crit|+critmulti 12
Shed{shed}|2|cm|*crit spikes 11
Green Wood{ward}|3|velvet|*hurt shield 3
Sap{leech}|2|bld|+leech .4
Old Stag{boss}|3|pts|!damage 5 ?vboss
Clearing{crowd}|3|branch|!damage 2 ?vcrowd
Last Leaf{cull}|2|held|+cull 5
Burning Bush{fire}|1|spd|+conv_phys_fire 100; +ignite 25
Wildfire{wild}|2|fire|+prolif 1.4
Hoarfrost{cold}|1|spd|+conv_phys_cold 100; +freeze 12
Cracking Ice{crack}|2|cold|*froz nova 12
Lightning Tree{light}|1|spd|+conv_phys_light 100; +shock 20
Sky to Root{sky}|2|light|*shk star 12
Dead Wood{void}|1|spd|+conv_phys_void 100; +poison 32
Mould{mould}|2|void|*pois rift 8
Barkbite{exp}|2|dmg|+expose 5
Easy Growth{cost}|3|spd|%cost -9; *kill sip 1
Third Spring{third}|2|vel2|*third nova 11`,
bloodscent: `
Stronger Scent{p}|4|-|+a_scent 3
Taste for It{t}|1|p|+a_scent 12; %life -6
Kennel Fed{md}|3|-|%damage 11 minion
Lean and Fast{ms}|3|md|%minionspeed 6
Riled{fer}|3|md|+fergain 14
Blood Up{fmax}|2|fer|+fermax 8
Thick Fur{ml}|3|-|%minionlife 11
Open Wounds{bl}|3|p|+bleed 7
Red Trail{bd}|2|bl|%damage 14 bleed
Finish It{cull}|2|p|+cull 3
One of the Pack{you}|2|md|+minionyou 12
Track by Night{ev}|3|ml|%evasion 10
Winter Coat{res}|2|ml|+res_all 4
Lick Clean{lk}|2|cull|+lifekill 1.5
Bite Deep{cr}|3|bl|%crit 13
Jugular{cm}|2|cr|+critmulti 9
Long Chase{mv}|2|ev|%movespeed 3
Cornered{cor}|2|cull|!damage 5 ?vlow
Many Mouths{mn}|1|fmax|+minions 1; %mana -10
Heel{heel}|2|you|!damage 4 minion`,
};
