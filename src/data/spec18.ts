/** Trees of the skills that came with the Unfinished Hymn. Same notation as spec5.ts */
export const NEWER14: Record<string, string> = {
resonance: `
Tempered Steel{dmg}|5|-|%damage 12 spell
Wide Waves{aoe}|4|-|%aoe 11
Rings On{dur}|4|dmg|%duration 10
Never Quite Silent{dur2}|2|dur|%duration 16; %speed -4
Quicker Beat{ring}|3|dur|+tw_ring 9
Double Time{ring2}|1|ring|+tw_ring 34; %cost 20
Sympathy{sym}|4|aoe|+tw_sym 4
In Unison{sym2}|1|sym|+tw_sym 16; !damage -8
One More Fork{fk}|1|sym|+tw_forks 1
A Whole Case{fk2}|1|fk|+tw_forks 2; !damage -14
Struck Twice{two}|1|fk|+extra 1; !damage -36
Quick Hands{spd}|5|-|%speed 6 spell
In a Hurry{spd2}|2|spd|%speed 5; %cost 8
High Pitch{crit}|4|spd|%crit 20
Shattering{cm}|3|crit|+critmulti 12
Red Hot Tines{fire}|1|spd|+conv_light_fire 100; +ignite 25
Scorched Floor{fire2}|2|fire|*burn scald 11
Cold Steel{cold}|1|spd|+conv_light_cold 100; +freeze 14
Brittle Air{cold2}|2|cold|*froz nova 12
Black Tines{void}|1|spd|+conv_light_void 100; +poison 25
Bad Air{void2}|2|void|*pois mist 11
Charged{sh}|4|dmg|+shock 14; %damage 5
Jumping Sparks{sh2}|2|sh|*shk arc 11
Full House{crowd}|3|aoe|!damage 2 ?vcrowd
Private Recital{boss}|3|cm|!damage 5 ?vboss
Final Note{cull}|2|boss|+cull 5
Loosened{exp}|2|crowd|+expose 5
Encore{kill}|2|crowd|*kill quick .25
Applause{ward}|2|exp|*kill sip 3
Light Touch{cost}|3|spd|%cost -9
Good Ear{lvl}|2|cost|%damage 14
Opening Bars{fresh}|2|lvl|!damage 6 ?fresh
Felt in the Teeth{stun}|3|aoe|+stunhit 22
Steadying{leech}|2|dmg|+leech .4`,
arpeggio: `
Clear Tone{dmg}|5|-|%damage 12 spell
Nimble Fingers{spd}|5|-|%speed 6 spell
One More Note{nt}|2|spd|+tw_notes 1; !damage -7
The Whole Scale{nt2}|1|nt|+tw_notes 2; !damage -14
Rising{up}|4|dmg|+tw_up 2.5
Crescendo{up2}|1|up|+tw_up 12; %speed -8
Top Note{hi}|3|up|+tw_high 20
Held{hi2}|1|hi|+tw_high 90; !damage -10
Ringing Out{ro}|3|nt|+tw_ringout 9
Open Strings{ro2}|1|ro|+tw_ringout 28; %cost 20
Biting Cold{frz}|4|dmg|+freeze 7; %damage 5
Snap{frz2}|2|frz|*froz blades 12
Piercing{crit}|4|spd|%crit 20
Shrill{cm}|3|crit|+critmulti 12
Warm Tone{fire}|1|spd|+conv_cold_fire 100; +ignite 25
Burning Ears{fire2}|2|fire|*burn scald 11
Bright Tone{light}|1|spd|+conv_cold_light 100; +shock 25
Feedback{light2}|2|light|*shk arc 11
Minor Key{void}|1|spd|+conv_cold_void 100; +poison 25
Sour Note{void2}|2|void|*pois mist 11
Full House{crowd}|3|ro|!damage 2 ?vcrowd
Private Recital{boss}|3|cm|!damage 5 ?vboss
Final Note{cull}|2|boss|+cull 5
Loosened{exp}|2|crowd|+expose 5
Encore{kill}|2|crowd|*kill quick .25
Applause{sip}|2|exp|*kill sip 3
Numb Fingers{ch}|3|frz|%chilleff 12
Slowly Now{ch2}|2|ch|!damage 5 ?vchilled
Light Touch{cost}|3|spd|%cost -9
Good Ear{lvl}|2|cost|%damage 14
Opening Bars{fresh}|2|lvl|!damage 6 ?fresh
Breathing{leech}|2|dmg|+leech .4
Resonant Body{pen}|3|cm|+pen 3
Practice{prac}|3|dmg|%damage 8 cold`,
pitch: `
In Tune{p}|4|-|+a_pitch 1.5
Presto{b}|1|p|+a_pitch 7; %life -5
Clear Head{m}|3|-|%manaregen 9
Steady Hand{s}|4|p|%speed 2
Metronome{cd}|2|s|%cdr 3
Bright{li}|2|p|%damage 7 light
Glassy{co}|2|p|%damage 7 cold
Warm{fi}|2|li|%damage 7 fire
Hollow{vo}|2|co|%damage 7 void
Struck{ph}|2|li|%damage 7 phys
Sharp{c}|3|s|%crit 9
Sharper{cm}|2|c|+critmulti 6
On Tiptoe{mv}|2|m|%movespeed 4
Deep Breath{l}|3|-|%life 3
Stiff Collar{ar}|2|l|%armour 9
Light Feet{ev}|2|l|%evasion 9
Choir Robe{w}|2|l|%ward 7
Honeyed Tea{r}|2|l|+regen 5
Absolute{res}|2|ar|+res_all 2
Grand Finale{x}|1|b|!damage 5 ?vboss`,
};
