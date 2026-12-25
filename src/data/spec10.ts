/** Trees of the skills that came with the Long Eclipse. Same notation as spec5.ts */
export const NEWER6: Record<string, string> = {
blacksun: `
Denser Dark{dmg}|5|-|%damage 12 void
Second Sun{two}|1|dmg|+extra 1; !damage -30
Wider Shadow{aoe}|4|-|%aoe 12
Feast{feast}|4|-|+tw_sunfeast 3
Gluttony{gorge}|2|feast|+tw_gorge 3
Never Full{full}|1|gorge|+tw_prey 1; !damage -15
Early Dusk{hast}|3|-|+tw_hasten 10
Snuffed{snuff}|1|hast|+tw_hasten 30; !damage -12
Gravity{drag}|3|aoe|+tw_drag 40
Event{event}|1|drag|+tw_drag 160; %aoe -12
Heart of It{core}|4|dmg|+tw_core 18
Pinprick{pin}|1|core|+tw_core 80; %aoe -18
Splinters of Night{shard}|3|gorge|+tw_shards 3
Shatterdark{shat}|1|shard|+tw_shards 9; !damage -8
Afterimage{again}|3|feast|+tw_again 16
Second Dusk{again2}|1|again|+tw_again 45; %cost 20
Quick Nightfall{spd}|5|-|%speed 6
Keen Dark{crit}|4|spd|%crit 20
Black Edge{cm}|3|crit|+critmulti 12
Blight{poi}|4|dmg|+poison 14
Rotting Light{rot}|2|poi|*pois mist 10
Longer Night{poi2}|3|poi|%damage 12 poison
Red Sun{fire}|1|spd|+conv_void_fire 100; +ignite 25
Sunspot{spot}|2|fire|*burn star 11
White Sun{light}|1|spd|+conv_void_light 100; +shock 20
Flare{flare}|2|light|*shk arc 11
Pale Sun{cold}|1|spd|+conv_void_cold 100; +freeze 12
Frost Ring{ring}|2|cold|*froz nova 12
Old Giants{boss}|3|core|!damage 5 ?vboss
Many Below{crowd}|3|drag|!damage 2 ?vcrowd
Hexlight{hex}|3|poi2|!damage 5 ?vhexed
Last Glimmer{cull}|2|cm|+cull 5
Thin the Veil{exp}|2|aoe|+expose 5
Drink It In{leech}|2|feast|+leech .4
Lightless Shell{ward}|2|leech|*hurt shield 3
Cheap Dark{cost}|3|spd|%cost -9`,
dusk: `
Deeper Dusk{h}|4|-|%hexeff 7
Long Evening{d}|3|-|%duration 12
Wide Evening{a}|3|-|%aoe 12
Quick to Fall{r}|2|h|%hexeff 6; %cdr 6
Nightborn{n}|2|h|%damage 14 void
Half Light{l}|2|r|!damage 4 ?vhexed
Poison Hour{p}|3|n|+poison 8
Sunk Cost{c}|2|a|%cost -14
Creeping{cr}|2|d|%damage 12 dot
Weak Knees{e}|2|l|+expose 5
Final Hour{f}|2|l|+cull 4
Keen Dusk{k}|3|n|%crit 13
Cut Deep{m}|2|k|+critmulti 9
Third Evening{t}|1|c|%hexeff 22; %duration -25
Curfew{u}|1|a|%aoe 40; %hexeff -8
Patience{w}|2|cr|%hexeff 6; %duration 8
Shelter{s}|3|c|%ward 9
Dregs{g}|2|s|+wardkill 1.5`,
nightfall: `
Darker{p}|4|-|+a_dark 2
Blackout{b}|1|p|+a_dark 9; %life -6
Void Fed{v}|3|-|%damage 11 void
Seep{s}|3|v|+poison 8
Fester{f}|2|s|%damage 13 poison
Hexwoven{h}|3|p|%hexeff 6
Hexfeast{x}|2|h|!damage 4 ?vhexed
Unseen{e}|3|-|%evasion 11
Slip Away{m}|2|e|%movespeed 3
Shroud{w}|3|e|%ward 10
Quiet{q}|2|w|+res_all 4
Close In{n}|2|b|!damage 5 ?vnear
Snuff Out{c}|2|x|+cull 3
Cold Hands{k}|3|v|%crit 13
Deep Cuts{d}|2|k|+critmulti 9
Drink Deep{l}|2|q|+wardkill 1.4
Linger{t}|2|f|%duration 8
Wide Dark{a}|2|n|%aoe 7
Stillness{i}|2|m|!damage 4 ?still
Starless{o}|1|a|%damage 30 void; +res_light -10`,
};
