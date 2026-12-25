/** Trees of the skills that came with the Stopped Clock. Same notation as spec5.ts */
export const NEWER10: Record<string, string> = {
pendulum: `
Heavier Bob{dmg}|5|-|%damage 12 spell
Longer Swing{len}|4|-|%aoe 12
Perpetual Motion{more}|4|dmg|+tw_swings 1; !damage -7
Unwound{more2}|1|more|+tw_swings 6; !damage -26
The Last Stroke{last}|4|dmg|+tw_laststroke 22
Midnight{last2}|1|last|+tw_laststroke 160; +tw_swings -1
Crosswise{cross}|1|len|+tw_crosswise 1; !damage -12
Twin Clock{two}|1|dmg|+extra 1; !damage -36
Quickened{spd}|5|-|%speed 6
Short Chain{spd2}|2|spd|%speed 5; %cost 8
Honed Edge{crit}|4|spd|%crit 20
The Pit{cm}|3|crit|+critmulti 12
Deep Cut{bld}|4|dmg|+bleed 14; %damage 5
Open Artery{bld2}|2|bld|*bld gash 12
White-Hot Blade{fire}|1|spd|+conv_phys_fire 100; +ignite 25
Smoulder{fire2}|2|fire|*burn scald 10
Frozen Bob{cold}|1|spd|+conv_phys_cold 100; +freeze 14
Rime{cold2}|2|cold|*froz nova 12
Shadow of the Bob{void}|1|spd|+conv_phys_void 100; !damage 6 ?lowlife
Swept Aside{knock}|2|len|+stunhit 26
All Hands Down{poi}|2|knock|!damage 5 ?vstunned
Among the Crowd{crowd}|3|len|!damage 2 ?vcrowd
Appointed Hour{boss}|3|cm|!damage 5 ?vboss
Time's Up{cull}|2|boss|+cull 5
Worn Thin{exp}|2|crowd|+expose 5
Minutes Gained{kill}|2|crowd|*kill quick .25
A Little Longer{ward}|2|exp|*kill sip 3
Feather Escapement{cost}|3|spd|%cost -9
Practised Hand{lvl}|2|cost|%damage 14
Fresh Wound{fresh}|2|lvl|!damage 6 ?fresh
Tremor{after}|2|poi|+aftershock 24
Keep Still{still}|2|two|!damage 5 ?still
Borrowed Weight{echo}|1|spd2|+echo 1; !damage -36
Toothed Edge{tooth}|1|more|+tw_cog 1`,
secondhand: `
Sharper Hand{dmg}|5|-|%damage 12 attack
Longer Hand{len}|4|-|%aoe 12
Full Dial{full}|1|len|+tw_dial 5; !damage -10
Fine Division{more}|3|dmg|+tw_dial 1; !damage -5
Minute Hand{two}|1|dmg|+tw_hands 1; !damage -30
Sixty Beats{spd}|5|-|%speed 6 attack
Overclocked{spd2}|2|spd|%speed 5; %cost 8
Needle Point{crit}|4|spd|%crit 20
On the Dot{cm}|3|crit|+critmulti 12
Static{shk}|4|dmg|+shock 10; %damage 5
Discharge{shk2}|2|shk|*shk arc 11
Red-Hot Hand{fire}|1|spd|+conv_light_fire 100; +ignite 25
Brand Mark{fire2}|2|fire|*burn scald 10
Frozen Hand{cold}|1|spd|+conv_light_cold 100; +freeze 14
Frost on the Glass{cold2}|2|cold|*froz blades 12
Iron Hand{phys}|1|spd|+conv_light_phys 100; +bleed 25
Filed Edge{phys2}|2|phys|*bld gash 12
Tip of the Hand{tip}|3|len|+tw_tip 25
Close to the Pin{pin}|1|tip|+tw_tip -20; !damage 18
Knocked Loose{poi}|3|len|+stunhit 26
Stopped Short{poi2}|2|poi|!damage 5 ?vstunned
A Full Room{crowd}|3|more|!damage 2 ?vcrowd
The Appointment{boss}|3|cm|!damage 5 ?vboss
Last Second{cull}|2|boss|+cull 5
Scratched Glass{exp}|2|crowd|+expose 5
Found Time{kill}|2|crowd|*kill quick .25
Drink to It{ward}|2|exp|*kill sip 3
Bloodstone{leech}|2|dmg|+leech .4
Light Movement{cost}|3|spd|%cost -9
Years of Practice{lvl}|2|cost|%damage 14
Now{fresh}|2|lvl|!damage 6 ?fresh
Swept Along{move}|2|spd2|!damage 5 ?moving
Aftertick{after}|2|poi2|+aftershock 24
Toothed Hand{tooth}|1|more|+tw_cog 1`,
metronome: `
Louder{p}|4|-|+a_metronome 5
Fortissimo{b}|1|p|+a_metronome 22; %mana -8
Tempo{s}|3|-|%speed 2
Presto{s2}|2|s|%speed 3; %cost 5
Downbeat{d}|4|p|%damage 7
Steady Hand{c}|3|d|%crit 10
Accent{m}|2|c|+critmulti 6
Rests{r}|3|-|%cdr 4
Long Rest{r2}|2|r|%cdr 6; %speed -1
Breath Marks{l}|3|r|%life 2
Slow Movement{w}|2|l|%ward 7
Pulse{h}|2|l|%recovery 7
Cheaper Strings{sp}|2|-|%cost -5
Ensemble{mi}|3|d|%damage 9 minion
Percussion{po}|2|s2|+stunhit 12
Allegro{mv}|2|s|%movespeed 3
Muted{ev}|2|w|%evasion 9
Wooden Case{ar}|2|w|%armour 9
Overtones{ar2}|2|mi|%aoe 4
Coda{fin}|1|b|!damage 5 ?vboss`,
};
