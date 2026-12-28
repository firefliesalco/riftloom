/** Trees of the skills that came with The Long Moult. Same notation as spec5.ts */
export const NEWER16: Record<string, string> = {
mothlantern: `
Good Oil{dmg}|2|-|*burn double 10
Restless{fl}|4|-|+tw_flit 9
Whole Swarm{wi}|2|fl|+tw_wings 1; !damage -14
Cloud of Wings{wi2}|1|wi|+tw_wings 2; !damage -26
Dusty{du}|3|wi|+tw_dust 14
Thick With Dust{du2}|1|du|+tw_dust 34; %speed -8
Two Lanterns{two}|1|wi2|+extra 1; !damage -22
Long Wick{dur}|2|dmg|*rest swell 20
Burnt Out{wk}|2|dur|+tw_wick 80
Last Light{wk2}|1|wk|+tw_wick 220; %duration -16
Lit Quickly{spd}|2|fl|*other hasten 10
Bright Eyes{crit}|2|fl|*crit jolt 9
Feelers{cm}|2|crit|*sixth stick 18
Singed Wings{fire}|1|dmg|+conv_light_fire 100; +ignite 25
Smoulder{fire2}|2|fire|*burn scald 11
Winter Moths{cold}|1|dmg|+conv_light_cold 100; +freeze 14
Rime on Wings{cold2}|2|cold|*froz nova 12
Death's-Head{void}|1|dmg|+conv_light_void 100; +poison 25
Grave Dust{void2}|2|void|*pois mist 11
Static{shk}|4|dmg|+shock 9; %damage 5
Crackling{shk2}|2|shk|*shk arc 11
Many Lamps{crowd}|2|du|+w_tie 20
One Lamp{boss}|2|cm|*rare arc 14
Snuffed{cull}|2|boss|+cull 5
Seen Clearly{exp}|2|crowd|+expose 5
Drawn On{kill}|2|crowd|*kill quick .25
Nectar{sip}|2|exp|*kill sip 3
Cheap Oil{cost}|2|spd|*brim swell 13
Trimmed{lvl}|2|cost|+w_fifth 25
First Dark{fresh}|2|lvl|*fresh bolts 7
Proboscis{leech}|2|dmg|*shk mend 2
Fine Glass{pen}|2|cm|*sixth bare 8
Pure Light{lt}|2|dmg|*shk star 9
Even Flame{ev}|2|lt|*still nova 12`,
castskin: `
Tough Hide{dmg}|2|-|*near quake 13
Room to Grow{aoe}|2|-|+w_rim 17
Stretched Tight{ti}|3|aoe|+tw_tight 4
Fit to Burst{ti2}|1|ti|+tw_tight 13; !damage -10
Splinters{fly}|3|aoe|+tw_flay 1
Shards of Self{fly2}|1|fly|+tw_flay 4; !damage -10
Twice Shed{two}|1|ti2|+tw_twoskin 1; !damage -30
Always Growing{spd}|2|-|*kill hasten 6
Growing Pains{spd2}|1|spd|+w_leap 40
Seams{crit}|2|spd|*crit gash 19
Split Down the Back{cm}|2|crit|+w_heart 10
Fever Skin{fire}|1|spd|+conv_phys_fire 100; +ignite 25
Peeling{fire2}|2|fire|*burn scald 11
Cold Skin{cold}|1|spd|+conv_phys_cold 100; +freeze 14
Frostbite{cold2}|2|cold|*froz blades 12
Grave Skin{void}|1|spd|+conv_phys_void 100; +poison 25
Corpse Gas{void2}|2|void|*pois mist 11
Sharp Edges{bld}|4|dmg|+bleed 7; %damage 5
Raw{bld2}|2|bld|*bld gash 12
Full House{crowd}|2|fly|*pack draw 4
Private Audience{boss}|2|cm|+w_lone 9
Husks{cull}|2|boss|+cull 5
Laid Bare{exp}|2|crowd|+expose 5
Next Size Up{kill}|2|crowd|*kill quick .25
Eat the Old One{sip}|2|exp|*kill sip 3
Shoved Off{stun}|2|aoe|+stunhit 22; *stn draw 4
Bowled Over{stun2}|2|stun|*stn double 33
Nothing Wasted{cost}|2|spd|+w_free 20
Practised{lvl}|2|cost|+w_late 6
Fresh{fresh}|2|lvl|*fresh brace 8
Fed{leech}|2|dmg|*pack mend 2
Hooks{pen}|2|cm|*third stick 21
Chitin{ph}|2|dmg|*sixth bare 8
Good as New{gn}|2|ti|*hurt spikes 19`,
swarmmind: `
One Mind{p}|4|-|+a_gather 2
Many Mouths{b}|1|p|+a_gather 10; %life -5
Hum{m}|2|-|*sixth sip 4
Wingbeat{s}|2|p|*kill hasten 8
In Turns{cd}|2|s|*pack quick 0.4
Sparks{li}|2|p|*sixth arc 18 light
Frost{co}|2|p|*pack numb 16 cold
Flames{fi}|2|li|*pack scald 32 fire
Rot{vo}|2|co|*sixth venom 2 void
Jaws{ph}|2|li|*sixth gash 29 phys
Compound Eyes{c}|2|s|*crit bolts 10
Mandibles{cm}|2|c|*weak double 26
Six Legs{mv}|2|m|*move bolts 11
Royal Jelly{l}|2|-|*kill mend 2
Carapace{ar}|2|l|*hurt grit 25
Never Where It Was{ev}|2|l|*hurt bolts 14
Waxed{w}|2|l|*pack shield 5
Honeycomb{r}|2|l|*pois mend 2
Hive Walls{res}|2|ar|*kill brace 8
The Queen{x}|1|b|+echosummon 8`,
};
