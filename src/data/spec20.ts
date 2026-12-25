/** Trees of the skills that came with The Long Moult. Same notation as spec5.ts */
export const NEWER16: Record<string, string> = {
mothlantern: `
Good Oil{dmg}|5|-|%damage 12 spell
Restless{fl}|4|-|+tw_flit 9
Whole Swarm{wi}|2|fl|+tw_wings 1; !damage -14
Cloud of Wings{wi2}|1|wi|+tw_wings 2; !damage -26
Dusty{du}|3|wi|+tw_dust 14
Thick With Dust{du2}|1|du|+tw_dust 34; %speed -8
Two Lanterns{two}|1|wi2|+extra 1; !damage -22
Long Wick{dur}|4|dmg|%duration 13
Burnt Out{wk}|2|dur|+tw_wick 80
Last Light{wk2}|1|wk|+tw_wick 220; %duration -16
Lit Quickly{spd}|3|fl|%speed 7 spell
Bright Eyes{crit}|4|fl|%crit 20
Feelers{cm}|3|crit|+critmulti 12
Singed Wings{fire}|1|dmg|+conv_light_fire 100; +ignite 25
Smoulder{fire2}|2|fire|*burn scald 11
Winter Moths{cold}|1|dmg|+conv_light_cold 100; +freeze 14
Rime on Wings{cold2}|2|cold|*froz nova 12
Death's-Head{void}|1|dmg|+conv_light_void 100; +poison 25
Grave Dust{void2}|2|void|*pois mist 11
Static{shk}|4|dmg|+shock 9; %damage 5
Crackling{shk2}|2|shk|*shk arc 11
Many Lamps{crowd}|3|du|!damage 2 ?vcrowd
One Lamp{boss}|3|cm|!damage 5 ?vboss
Snuffed{cull}|2|boss|+cull 5
Seen Clearly{exp}|2|crowd|+expose 5
Drawn On{kill}|2|crowd|*kill quick .25
Nectar{sip}|2|exp|*kill sip 3
Cheap Oil{cost}|3|spd|%cost -9
Trimmed{lvl}|2|cost|%damage 14
First Dark{fresh}|2|lvl|!damage 6 ?fresh
Proboscis{leech}|2|dmg|+leech .4
Fine Glass{pen}|3|cm|+pen 3
Pure Light{lt}|3|dmg|%damage 8 light
Even Flame{ev}|2|lt|!damage 4; %cost 6`,
castskin: `
Tough Hide{dmg}|5|-|%damage 12 spell
Room to Grow{aoe}|4|-|%aoe 11
Stretched Tight{ti}|3|aoe|+tw_tight 4
Fit to Burst{ti2}|1|ti|+tw_tight 13; !damage -10
Splinters{fly}|3|aoe|+tw_flay 1
Shards of Self{fly2}|1|fly|+tw_flay 4; !damage -10
Twice Shed{two}|1|ti2|+tw_twoskin 1; !damage -30
Always Growing{spd}|4|-|%speed 6 spell
Growing Pains{spd2}|2|spd|%speed 5; %cost 8
Seams{crit}|4|spd|%crit 20
Split Down the Back{cm}|3|crit|+critmulti 12
Fever Skin{fire}|1|spd|+conv_phys_fire 100; +ignite 25
Peeling{fire2}|2|fire|*burn scald 11
Cold Skin{cold}|1|spd|+conv_phys_cold 100; +freeze 14
Frostbite{cold2}|2|cold|*froz blades 12
Grave Skin{void}|1|spd|+conv_phys_void 100; +poison 25
Corpse Gas{void2}|2|void|*pois mist 11
Sharp Edges{bld}|4|dmg|+bleed 7; %damage 5
Raw{bld2}|2|bld|*bld gash 12
Full House{crowd}|3|fly|!damage 2 ?vcrowd
Private Audience{boss}|3|cm|!damage 5 ?vboss
Husks{cull}|2|boss|+cull 5
Laid Bare{exp}|2|crowd|+expose 5
Next Size Up{kill}|2|crowd|*kill quick .25
Eat the Old One{sip}|2|exp|*kill sip 3
Shoved Off{stun}|3|aoe|+stunhit 22
Bowled Over{stun2}|2|stun|%damage 14 spell
Nothing Wasted{cost}|3|spd|%cost -9
Practised{lvl}|2|cost|%damage 14
Fresh{fresh}|2|lvl|!damage 6 ?fresh
Fed{leech}|2|dmg|+leech .4
Hooks{pen}|3|cm|+pen 3
Chitin{ph}|3|dmg|%damage 8 phys
Good as New{gn}|2|ti|!damage 4; %cost 6`,
swarmmind: `
One Mind{p}|4|-|+a_gather 2
Many Mouths{b}|1|p|+a_gather 10; %life -5
Hum{m}|3|-|%manaregen 9
Wingbeat{s}|4|p|%speed 2
In Turns{cd}|2|s|%cdr 3
Sparks{li}|2|p|%damage 7 light
Frost{co}|2|p|%damage 7 cold
Flames{fi}|2|li|%damage 7 fire
Rot{vo}|2|co|%damage 7 void
Jaws{ph}|2|li|%damage 7 phys
Compound Eyes{c}|3|s|%crit 9
Mandibles{cm}|2|c|+critmulti 6
Six Legs{mv}|2|m|%movespeed 4
Royal Jelly{l}|3|-|%life 3
Carapace{ar}|2|l|%armour 9
Never Where It Was{ev}|2|l|%evasion 9
Waxed{w}|2|l|%ward 7
Honeycomb{r}|2|l|+regen 5
Hive Walls{res}|2|ar|+res_all 2
The Queen{x}|1|b|!damage 5 ?vboss`,
};
