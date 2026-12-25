/** Trees of the skills that came with The Long Game. Same notation as spec5.ts */
import './cards.ts';
export const NEWER22: Record<string, string> = {
dealhand: `
Crisp Edges{dmg}|5|-|%damage 12 attack
A Sixth Card{n}|2|-|+tw_dnum 1; !damage -5
From the Bottom of the Deck{n2}|1|n|+tw_dnum 3; !damage -17
The River{ls}|3|-|+tw_dlast 25
Ace Up the Sleeve{ls2}|1|ls|+tw_dlast 110; %speed -6
Marked for Life{sm}|3|ls|+tw_dsame 4
Only One at the Table{sm2}|1|sm|+tw_dsame 13; !damage -8
Boomerang Deal{bk}|3|n|+tw_dback 14
All of Them Back{bk2}|1|bk|+tw_dback 38; !damage -6
Exploding Ace{bu}|3|ls|+tw_dburst 26
Whole House{bu2}|1|bu|+tw_dburst 80; !damage -6
Second Dealer{two}|1|n2|+extra 1; !damage -34
Quick Shuffle{spd}|4|dmg|%speed 6 attack
Paper Cut{crit}|4|sm|%crit 20
Deep Paper Cut{cm}|3|crit|+critmulti 12
Long Table{aoe}|3|bu|%aoe 10
Burnt Corners{fire}|1|dmg|+conv_phys_fire 100; +ignite 25
Ash{fire2}|2|fire|*burn scald 11
Cold Hands{cold}|1|dmg|+conv_phys_cold 100; +freeze 14
Numb Fingers{cold2}|2|cold|*froz nova 12
Static Cling{light}|1|dmg|+conv_phys_light 100; +shock 20
Sparks{light2}|2|light|*shk arc 11
Red Suit{bl}|4|dmg|+bleed 9; %damage 5
Redder Suit{bl2}|2|bl|*bld gash 12
Big Party{crowd}|3|aoe|!damage 2 ?vcrowd
Heads Up{boss}|3|cm|!damage 5 ?vboss
Knock Out{cull}|2|boss|+cull 5
Reads You{exp}|2|crowd|+expose 5
Next Player{kill}|2|crowd|*kill quick .25
Free Drinks{sip}|2|exp|*kill sip 3
Small Blind{cost}|3|spd|%cost -9
Old Deck{lvl}|2|cost|%damage 14
Fresh Deck{fresh}|2|lvl|!damage 6 ?fresh
Tips{leech}|2|dmg|+leech .4
House Rules Apply{ev}|3|dmg|%evasion 6`,
cardhouse: `
Good Stock{dmg}|5|-|%damage 12 spell
One More Storey{h}|2|-|+tw_hmore 1
Penthouse{h2}|1|h|+tw_hmore 3; !damage -6
Bad Foundations{f}|3|-|+tw_hfall 10
Who Opened the Window{f2}|1|f|+tw_hfall 38; %speed -7
Loose Leaves{lf}|3|f|+tw_hleaf 7
Autumn{lf2}|1|lf|+tw_hleaf 24; !damage -7
Terraced House{tw}|2|h|+tw_htwo 18
Semi-Detached{tw2}|1|tw|+tw_htwo 50; !damage -9
Wider Than It Is Tall{wd}|3|f|+tw_hwide 9
City Block{two}|1|h2|+extra 1; !damage -33
Steady Hand{spd}|4|dmg|%speed 6 spell
Keystone Card{crit}|4|f|%crit 20
Pulled From the Middle{cm}|3|crit|+critmulti 12
Big Garden{aoe}|3|wd|%aoe 10
Fire Hazard{fire}|1|dmg|+conv_void_fire 100; +ignite 25
Nothing Left{fire2}|2|fire|*burn scald 11
House of Ice{cold}|1|dmg|+conv_void_cold 100; +freeze 14
Icicles{cold2}|2|cold|*froz nova 12
Lightning Rod{light}|1|dmg|+conv_void_light 100; +shock 20
Bad Wiring{light2}|2|light|*shk arc 11
Haunted{vd}|4|dmg|%damage 14 void
Settling Cracks{exp}|2|vd|+expose 5
Falling Roof{st}|3|wd|+stunhit 22
Dust Cloud{st2}|2|st|%damage 14 spell
Full House{crowd}|3|aoe|!damage 2 ?vcrowd
Show Flat{boss}|3|cm|!damage 5 ?vboss
Eviction{cull}|2|boss|+cull 5
Rebuild{kill}|2|crowd|*kill quick .25
Housewarming{sip}|2|exp|*kill sip 3
Low Rent{cost}|3|spd|%cost -9
Listed Building{lvl}|2|cost|%damage 14
New Build{fresh}|2|lvl|!damage 6 ?fresh
Rental Income{leech}|2|dmg|+leech .4
Thick Walls{w}|3|dmg|%ward 6`,
pokerface: `
Nothing to See{p}|4|-|+a_poker 1.5
Dead Eyes{b}|1|p|+a_poker 12; %movespeed -4
Tinted Glasses{ev}|3|-|%evasion 9
High Collar{ar}|3|-|%armour 9
Bluffed the Reaper{l}|3|-|%life 3
Deep Breath{r}|2|l|+regen 6
Slow Sip{m}|2|l|%manaregen 9
Hat Brim{w}|2|ev|%ward 8
Long Night{res}|2|w|+res_all 2
Quick Fold{s}|4|p|%speed 2
Next Hand{cd}|2|s|%cdr 3
Reads the Room{c}|2|p|%crit 9
Goes for the Throat{cm}|2|c|+critmulti 6
Hot Streak{f}|2|s|%damage 7 fire
Cold Read{co}|2|s|%damage 7 cold
Flash of Teeth{li}|2|s|%damage 7 light
Empty Look{vo}|2|s|%damage 7 void
Hand on the Knife{ph}|2|s|%damage 7 phys
Side Door{mv}|2|ev|%movespeed 2
Knows Who to Watch{bo}|1|b|!damage 5 ?vboss`,
};
