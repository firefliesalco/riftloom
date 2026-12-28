/** Trees of the skills that came with the Pale Fever. Same notation as spec5.ts */
export const NEWER13: Record<string, string> = {
vitriol: `
Bitter Draught{dmg}|2|-|*sick wither 22
Wide Splash{aoe}|2|-|*pack pool 9
Keeps Working{dur}|2|dmg|*sick linger 1.5
Never Dries{dur2}|2|dur|*rest leave 3
Rolling Boil{brew}|3|dur|+tw_brew 14
Explosive Mixture{brew2}|1|brew|+tw_brew 50; %cost 20
High Dose{str}|4|dmg|+tw_strong 14
Lethal Dose{str2}|1|str|+tw_strong 60; !damage -12
Alchemy{cmp}|3|str|+tw_cmp 14
Again, Again{rel}|2|cmp|+tw_rel 14
Two Flasks{two}|1|aoe|+extra 1; !damage -36
Whole Shelf{two2}|1|two|+extra 1; !damage -28
Quick Throw{spd}|2|-|*other hasten 10
Butterfingers{spd2}|1|spd|!damage -10; +w_leap 40
Concentrate{crit}|2|spd|*sixth venom 2
Distilled{cm}|2|crit|*sick double 24
Greek Fire{fire}|1|spd|+conv_void_fire 100; +ignite 25
Slow Match{fire2}|2|fire|*burn scald 11
Freezing Salts{cold}|1|spd|+conv_void_cold 100; +freeze 14
Frosted Glass{cold2}|2|cold|*froz nova 12
Leyden Jar{light}|1|spd|+conv_void_light 100; +shock 25
Discharge{light2}|2|light|*shk arc 11
Nightshade{poi}|4|dmg|+poison 14; %damage 5
Fumes{poi2}|2|poi|*pois mist 11
Many Patients{crowd}|2|aoe|*pack infect 2
House Call{boss}|2|cm|*rare bare 8
Written Off{cull}|2|boss|+cull 5
Corrosive{exp}|2|crowd|+expose 5
Discharged{kill}|2|crowd|*kill quick .25
Side Effects{ward}|2|exp|*kill sip 3
Watered Down{cost}|2|spd|*third sip 4
Old Recipe{lvl}|2|cost|+w_fifth 25
First Symptoms{fresh}|2|lvl|*full scald 21
Bedside Manner{leech}|2|dmg|*sick mend 2`,
bloodletting: `
Sharp Steel{dmg}|2|-|*bld double 10
Practised Hand{spd}|2|-|+w_rush 4
One More Cut{cuts}|2|dmg|+tw_cuts 1; !damage -12
Many More Cuts{cuts2}|1|cuts|+tw_cuts 2; !damage -26
Where It Hurts{let}|4|dmg|+tw_let 2.5
Diagnosis{let2}|1|let|+tw_let 12; %speed -8
Drained{suck}|3|let|+tw_suck .15
Full Basin{suck2}|1|suck|+tw_suck .5; %damage -10
Deep Cuts{bld}|4|dmg|+bleed 14; %damage 5
Spurting{bld2}|2|bld|*bld gash 12
Dirty Blade{poi}|4|spd|+poison 14; %damage 5
Festering{poi2}|2|poi|*pois gash 11
Artery{crit}|2|spd|*crit gash 19
Between the Ribs{cm}|2|crit|+w_fifth 25
Hot Iron{fire}|1|spd|+conv_phys_fire 100; +ignite 25
Cauterised{fire2}|2|fire|*burn scald 11
Cold Steel{cold}|1|spd|+conv_phys_cold 100; +freeze 14
Numb{cold2}|2|cold|*froz blades 12
Galvanism{light}|1|spd|+conv_phys_light 100; +shock 25
Twitching{light2}|2|light|*shk arc 11
Wide Swing{aoe}|2|dmg|*pack blades 9
Ward Round{crowd}|2|aoe|*kill infect 2
Surgery{boss}|2|cm|*lone mark 8
Mercy{cull}|2|boss|+cull 5
Alchemist's Knife{cmp}|3|bld|+tw_cmp 14; +poison 8
Recurring{rel}|2|cmp|+tw_rel 14; +poison 6
Opened Up{exp}|2|crowd|+expose 5
Next Patient{kill}|2|crowd|*kill quick .25
Smelling Salts{sip}|2|exp|*kill sip 3
Hold Still{stun}|2|aoe|+stunhit 26; *stn gash 37
Strapped Down{stun2}|2|stun|*stn wither 22
Clean Cut{cost}|2|spd|+w_free 20
Long Training{lvl}|2|cost|*sick bare 8
First Incision{fresh}|2|lvl|*full stick 15`,
crisis: `
Rising Heat{p}|4|-|+a_crisis .8
Fever Pitch{b}|1|p|+a_crisis 3.5; %life -5
Slow Poison{d}|2|p|*sick wither 35
Lasting{du}|2|d|*sick linger 1.5
All of It{al}|2|d|*sick swell 21
Shivers{ch}|2|-|*chl frz 0.6
Cold Sweat{ch2}|2|ch|*froz spikes 10 cold
Jitters{sh}|2|-|*shk hasten 8
Fits{sh2}|2|sh|*shk stun 0.6 light
Flushed{fi}|2|al|*burn infect 2 fire
Black Bile{vo}|2|al|*pois mist 10 void
Restless{s}|2|sh|*sick hasten 11
Pacing{m}|2|s|*sick quick 0.4
Bed Rest{l}|2|-|*rest mend 2
Thick Blanket{ar}|2|l|*hurt brace 8
Out of Reach{ev}|2|l|*hurt shove 4
Prayers{w}|2|l|*desp shield 5
Broth{r}|2|l|*sick mend 2
Immunity{res}|2|ar|*sick brace 8
Final Stage{x}|1|b|*weak wither 35`,
};
