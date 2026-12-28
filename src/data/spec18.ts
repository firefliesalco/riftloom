/** Trees of the skills that came with the Unfinished Hymn. Same notation as spec5.ts */
export const NEWER14: Record<string, string> = {
resonance: `
Tempered Steel{dmg}|2|-|*stn double 33
Wide Waves{aoe}|2|-|*pack nova 15
Rings On{dur}|2|dmg|*rest swell 20
Never Quite Silent{dur2}|2|dur|*still leave 3
Quicker Beat{ring}|3|dur|+tw_ring 9
Double Time{ring2}|1|ring|+tw_ring 34; %cost 20
Sympathy{sym}|4|aoe|+tw_sym 4
In Unison{sym2}|1|sym|+tw_sym 16; !damage -8
One More Fork{fk}|1|sym|+tw_forks 1
A Whole Case{fk2}|1|fk|+tw_forks 2; !damage -14
Struck Twice{two}|1|fk|+extra 1; !damage -36
Quick Hands{spd}|2|-|*other hasten 10
In a Hurry{spd2}|1|spd|!damage -10; %speed 20; *third quick 0.4
High Pitch{crit}|2|spd|*crit jolt 9
Shattering{cm}|2|crit|*froz stick 9
Red Hot Tines{fire}|1|spd|+conv_light_fire 100; +ignite 25
Scorched Floor{fire2}|2|fire|*burn scald 11
Cold Steel{cold}|1|spd|+conv_light_cold 100; +freeze 14
Brittle Air{cold2}|2|cold|*froz nova 12
Black Tines{void}|1|spd|+conv_light_void 100; +poison 25
Bad Air{void2}|2|void|*pois mist 11
Charged{sh}|4|dmg|+shock 14; %damage 5
Jumping Sparks{sh2}|2|sh|*shk arc 11
Full House{crowd}|2|aoe|+w_tie 20
Private Recital{boss}|2|cm|*rare bare 8
Final Note{cull}|2|boss|+cull 5
Loosened{exp}|2|crowd|+expose 5
Encore{kill}|2|crowd|*kill quick .25
Applause{ward}|2|exp|*kill sip 3
Light Touch{cost}|2|spd|*calm sip 4
Good Ear{lvl}|2|cost|+w_fifth 25
Opening Bars{fresh}|2|lvl|*fresh stun 0.6
Felt in the Teeth{stun}|2|aoe|+stunhit 22; *stn arc 24
Steadying{leech}|2|dmg|*still shield 5`,
arpeggio: `
Clear Tone{dmg}|2|-|*chl double 10
Nimble Fingers{spd}|2|-|+w_rush 4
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
Piercing{crit}|2|spd|*crit lance 13
Shrill{cm}|2|crit|*froz stick 9
Warm Tone{fire}|1|spd|+conv_cold_fire 100; +ignite 25
Burning Ears{fire2}|2|fire|*burn scald 11
Bright Tone{light}|1|spd|+conv_cold_light 100; +shock 25
Feedback{light2}|2|light|*shk arc 11
Minor Key{void}|1|spd|+conv_cold_void 100; +poison 25
Sour Note{void2}|2|void|*pois mist 11
Full House{crowd}|2|ro|+w_many 4
Private Recital{boss}|2|cm|+w_lone 9
Final Note{cull}|2|boss|+cull 5
Loosened{exp}|2|crowd|+expose 5
Encore{kill}|2|crowd|*kill quick .25
Applause{sip}|2|exp|*kill sip 3
Numb Fingers{ch}|2|frz|*pack numb 16
Slowly Now{ch2}|2|ch|*chl frz 0.6
Light Touch{cost}|2|spd|+w_free 20
Good Ear{lvl}|2|cost|*sixth star 17
Opening Bars{fresh}|2|lvl|*fresh hasten 8
Breathing{leech}|2|dmg|*third shield 5
Resonant Body{pen}|2|cm|*wall bare 8
Practice{prac}|2|dmg|+w_late 6`,
pitch: `
In Tune{p}|4|-|+a_pitch 1.5
Presto{b}|1|p|+a_pitch 7; %life -5
Clear Head{m}|2|-|*third sip 4
Steady Hand{s}|2|p|*third hasten 11
Metronome{cd}|2|s|*other quick 0.4
Bright{li}|2|p|*crit arc 16 light
Glassy{co}|2|p|*froz nova 10 cold
Warm{fi}|2|li|*burn bolts 10 fire
Hollow{vo}|2|co|*hexd rift 11 void
Struck{ph}|2|li|*stn quake 34 phys
Sharp{c}|2|s|*crit bare 10
Sharper{cm}|2|c|*sixth lance 19
On Tiptoe{mv}|2|m|*move star 24
Deep Breath{l}|2|-|*third mend 2
Stiff Collar{ar}|2|l|*hurt brace 8
Light Feet{ev}|2|l|*hurt nova 30
Choir Robe{w}|2|l|*crit shield 5
Honeyed Tea{r}|2|l|*calm mend 2
Absolute{res}|2|ar|*other shield 5
Grand Finale{x}|1|b|*third again 59`,
};
