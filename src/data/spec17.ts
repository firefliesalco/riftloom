/** Trees of the skills that came with the Pale Fever. Same notation as spec5.ts */
export const NEWER13: Record<string, string> = {
vitriol: `
Bitter Draught{dmg}|5|-|%damage 12 spell
Wide Splash{aoe}|4|-|%aoe 11
Keeps Working{dur}|4|dmg|%duration 10
Never Dries{dur2}|2|dur|%duration 16; %speed -4
Rolling Boil{brew}|3|dur|+tw_brew 14
Explosive Mixture{brew2}|1|brew|+tw_brew 50; %cost 20
High Dose{str}|4|dmg|+tw_strong 14
Lethal Dose{str2}|1|str|+tw_strong 60; !damage -12
Alchemy{cmp}|3|str|+tw_cmp 14
Again, Again{rel}|2|cmp|+tw_rel 14
Two Flasks{two}|1|aoe|+extra 1; !damage -36
Whole Shelf{two2}|1|two|+extra 1; !damage -28
Quick Throw{spd}|5|-|%speed 6 spell
Butterfingers{spd2}|2|spd|%speed 5; %cost 8
Concentrate{crit}|4|spd|%damage 8 dot
Distilled{cm}|3|crit|%damage 11 void
Greek Fire{fire}|1|spd|+conv_void_fire 100; +ignite 25
Slow Match{fire2}|2|fire|*burn scald 11
Freezing Salts{cold}|1|spd|+conv_void_cold 100; +freeze 14
Frosted Glass{cold2}|2|cold|*froz nova 12
Leyden Jar{light}|1|spd|+conv_void_light 100; +shock 25
Discharge{light2}|2|light|*shk arc 11
Nightshade{poi}|4|dmg|+poison 14; %damage 5
Fumes{poi2}|2|poi|*pois mist 11
Many Patients{crowd}|3|aoe|!damage 2 ?vcrowd
House Call{boss}|3|cm|!damage 5 ?vboss
Written Off{cull}|2|boss|+cull 5
Corrosive{exp}|2|crowd|+expose 5
Discharged{kill}|2|crowd|*kill quick .25
Side Effects{ward}|2|exp|*kill sip 3
Watered Down{cost}|3|spd|%cost -9
Old Recipe{lvl}|2|cost|%damage 14
First Symptoms{fresh}|2|lvl|!damage 6 ?fresh
Bedside Manner{leech}|2|dmg|+leech .4`,
bloodletting: `
Sharp Steel{dmg}|5|-|%damage 12 attack
Practised Hand{spd}|5|-|%speed 6 attack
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
Artery{crit}|4|spd|%crit 20
Between the Ribs{cm}|3|crit|+critmulti 12
Hot Iron{fire}|1|spd|+conv_phys_fire 100; +ignite 25
Cauterised{fire2}|2|fire|*burn scald 11
Cold Steel{cold}|1|spd|+conv_phys_cold 100; +freeze 14
Numb{cold2}|2|cold|*froz blades 12
Galvanism{light}|1|spd|+conv_phys_light 100; +shock 25
Twitching{light2}|2|light|*shk arc 11
Wide Swing{aoe}|3|dmg|%aoe 14
Ward Round{crowd}|3|aoe|!damage 2 ?vcrowd
Surgery{boss}|3|cm|!damage 5 ?vboss
Mercy{cull}|2|boss|+cull 5
Alchemist's Knife{cmp}|3|bld|+tw_cmp 14; +poison 8
Recurring{rel}|2|cmp|+tw_rel 14; +poison 6
Opened Up{exp}|2|crowd|+expose 5
Next Patient{kill}|2|crowd|*kill quick .25
Smelling Salts{sip}|2|exp|*kill sip 3
Hold Still{stun}|3|aoe|+stunhit 26
Strapped Down{stun2}|2|stun|!damage 5 ?vstunned
Clean Cut{cost}|3|spd|%cost -9
Long Training{lvl}|2|cost|%damage 14
First Incision{fresh}|2|lvl|!damage 6 ?fresh`,
crisis: `
Rising Heat{p}|4|-|+a_crisis .8
Fever Pitch{b}|1|p|+a_crisis 3.5; %life -5
Slow Poison{d}|4|p|%damage 7 dot
Lasting{du}|2|d|%duration 5
All of It{al}|3|d|%damage 6
Shivers{ch}|3|-|%chilleff 6
Cold Sweat{ch2}|2|ch|%damage 6 cold
Jitters{sh}|3|-|%shockeff 6
Fits{sh2}|2|sh|%damage 6 light
Flushed{fi}|2|al|%damage 7 fire
Black Bile{vo}|2|al|%damage 7 void
Restless{s}|3|sh|%speed 2
Pacing{m}|2|s|%movespeed 4
Bed Rest{l}|3|-|%life 3
Thick Blanket{ar}|2|l|%armour 9
Out of Reach{ev}|2|l|%evasion 9
Prayers{w}|2|l|%ward 7
Broth{r}|2|l|+regen 5
Immunity{res}|2|ar|+res_all 2
Final Stage{x}|1|b|!damage 5 ?vboss`,
};
