/** Trees of the skills that came with the Stopped Clock. Same notation as spec5.ts */
export const NEWER10: Record<string, string> = {
pendulum: `
Heavier Bob{dmg}|2|-|+w_heart 10
Longer Swing{len}|2|-|+w_rim 17
Perpetual Motion{more}|4|dmg|+tw_swings 1; !damage -7
Unwound{more2}|1|more|+tw_swings 6; !damage -26
The Last Stroke{last}|4|dmg|+tw_laststroke 22
Midnight{last2}|1|last|+tw_laststroke 160; +tw_swings -1
Crosswise{cross}|1|len|+tw_crosswise 1; !damage -12
Twin Clock{two}|1|dmg|+extra 1; !damage -36
Quickened{spd}|2|-|*pack hasten 8
Short Chain{spd2}|1|spd|%aoe -25; %speed 22
Honed Edge{crit}|2|spd|*crit gash 19
The Pit{cm}|2|crit|*lone double 21
Deep Cut{bld}|4|dmg|+bleed 14; %damage 5
Open Artery{bld2}|2|bld|*bld gash 12
White-Hot Blade{fire}|1|spd|+conv_phys_fire 100; +ignite 25
Smoulder{fire2}|2|fire|*burn scald 10
Frozen Bob{cold}|1|spd|+conv_phys_cold 100; +freeze 14
Rime{cold2}|2|cold|*froz nova 12
Shadow of the Bob{void}|1|spd|+conv_phys_void 100; !damage 6 ?lowlife
Swept Aside{knock}|2|len|+stunhit 26; *stn again 37
All Hands Down{poi}|2|knock|*stn blades 15
Among the Crowd{crowd}|2|len|*pack bare 8
Appointed Hour{boss}|2|cm|+w_late 6
Time's Up{cull}|2|boss|+cull 5
Worn Thin{exp}|2|crowd|+expose 5
Minutes Gained{kill}|2|crowd|*kill quick .25
A Little Longer{ward}|2|exp|*kill sip 3
Feather Escapement{cost}|2|spd|+w_free 20
Practised Hand{lvl}|2|cost|*sixth lance 15
Fresh Wound{fresh}|2|lvl|*full gash 19
Tremor{after}|2|poi|+aftershock 24
Keep Still{still}|2|two|*still swell 11
Borrowed Weight{echo}|1|spd2|+echo 1; !damage -36
Toothed Edge{tooth}|1|more|+tw_cog 1`,
secondhand: `
Sharper Hand{dmg}|2|-|*shk double 10
Longer Hand{len}|2|-|+w_rim 17
Full Dial{full}|1|len|+tw_dial 5; !damage -10
Fine Division{more}|3|dmg|+tw_dial 1; !damage -5
Minute Hand{two}|1|dmg|+tw_hands 1; !damage -30
Sixty Beats{spd}|2|-|+w_rush 4
Overclocked{spd2}|1|spd|%speed 25; !damage -10; *third quick 0.4
Needle Point{crit}|2|spd|*crit jolt 9
On the Dot{cm}|2|crit|+w_fifth 25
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
Knocked Loose{poi}|2|len|+stunhit 26; *stn quick 0.4
Stopped Short{poi2}|2|poi|*stn lance 26
A Full Room{crowd}|2|more|*pack arc 14
The Appointment{boss}|2|cm|*rare mark 7
Last Second{cull}|2|boss|+cull 5
Scratched Glass{exp}|2|crowd|+expose 5
Found Time{kill}|2|crowd|*kill quick .25
Drink to It{ward}|2|exp|*kill sip 3
Bloodstone{leech}|2|dmg|*near mend 2
Light Movement{cost}|2|spd|*brim swell 13
Years of Practice{lvl}|2|cost|+w_late 6
Now{fresh}|2|lvl|*fresh hasten 8
Swept Along{move}|2|spd2|*move blades 8
Aftertick{after}|2|poi2|+aftershock 24
Toothed Hand{tooth}|1|more|+tw_cog 1`,
metronome: `
Louder{p}|4|-|+a_metronome 5
Fortissimo{b}|1|p|+a_metronome 22; %mana -8
Tempo{s}|2|-|*third hasten 11
Presto{s2}|2|s|+w_swift 13
Downbeat{d}|2|p|*third nova 22
Steady Hand{c}|2|d|*still swell 14
Accent{m}|2|c|*sixth double 26
Rests{r}|2|-|*rest quick 0.4
Long Rest{r2}|2|r|*rest star 70
Breath Marks{l}|2|r|*third mend 2
Slow Movement{w}|2|l|*third shield 5
Pulse{h}|2|l|*sixth mend 2
Cheaper Strings{sp}|2|-|*third sip 4
Ensemble{mi}|2|d|*sixth blades 11 minion
Percussion{po}|2|s2|*sixth stun 0.6
Allegro{mv}|2|s|*move swell 21
Muted{ev}|2|w|*third brace 8
Wooden Case{ar}|2|w|*hurt grit 25
Overtones{ar2}|2|mi|*sixth arc 18
Coda{fin}|1|b|*rare again 51`,
};
