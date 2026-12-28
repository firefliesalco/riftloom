/** Trees of the skills that came with the leagues. Same notation as spec5.ts */
export const NEWER4: Record<string, string> = {
burningglass: `
Clean Lens{dmg}|2|-|*full scald 21
Steady Point{heat}|4|-|+tw_heat 4
Slow Burn{slow}|1|heat|+tw_heat 16; !damage -14
White Point{hot}|3|heat|+tw_hot 12
Second Lens{two}|2|-|+extra 1; !damage -30
Row of Windows{row}|1|two|+extra 2; !damage -32; %cost 40
Quick Focus{spd}|2|-|*other hasten 10
Warm Glass{keep}|3|heat|+tw_focus 14
Never Cools{never}|1|keep|+tw_focus 30; %duration 20
Wide Point{aoe}|2|-|*pack pool 9
Flare{flare}|3|keep|+tw_glare 90
Sunspot{sun}|1|flare|+tw_glare 260; !damage -10
Long Noon{dur}|2|spd|*still swell 11
Kindling{ign}|4|dmg|+ignite 11; %damage 8 ignite
Dry Grass{prol}|2|ign|+prolif 1.3
Scorch Mark{scald}|2|ign|*burn scald 10
Burnt Field{grd}|2|aoe|+ground 1.4
Smoulder{dot}|2|grd|*burn wither 22
Bright Edge{crit}|2|spd|*crit star 14
Pinhole{cm}|2|crit|*lone double 21
Spark in the Eye{eye}|2|cm|*crit double 10
Under the Glass{boss}|2|hot|*rare mark 7
Specimen{spec}|2|boss|*rare bare 6
Ant Hill{crowd}|2|aoe|*kill bolts 6
Finish It{cull}|2|boss|+cull 5
Cold Light{cold}|1|spd|+conv_fire_cold 100; +freeze 12
Frosted{frost}|2|cold|*froz nova 12
Storm Lens{light}|1|spd|+conv_fire_light 100; +shock 20
Leap of Light{leap}|2|light|*shk arc 11
Black Sun{void}|1|spd|+conv_fire_void 100; +poison 30
Eclipse{ecl}|2|void|*pois rift 8
Peeling Paint{exp}|2|dmg|+expose 5
Every Sixth Ray{sixth}|2|flare|*sixth star 11
Shade of a Hat{hat}|3|dur|*still shield 3
Squint{squint}|2|hat|*hurt numb 14
Easy Hanging{cost}|3|spd|%cost -9; *kill sip 1
First Light{first}|2|slow|*fresh swell 10`,
splinterblow: `
Heavy Hand{dmg}|2|-|*stn double 33
More Splinters{splin}|4|-|+tw_splin 1; !damage -2
Matchwood{match}|1|splin|+tw_splin 5; !damage -12
Long Splinters{sd}|4|splin|+tw_splindmg 11
Quick Hands{spd}|2|-|*near hasten 7
Overkill{over}|3|-|+tw_overkill 25
Bursting Point{burst}|1|over|+tw_overkill 90; !damage -8
Nobody Behind{thru}|4|-|+tw_through 12
Duel{duel}|1|thru|+tw_through 45; +tw_splin -2
Every Way{ring}|1|match|+ring 1; +tw_splin 3; !damage -12
Straight Grain{prc}|2|sd|+pierce 1
Ricochet{chain}|2|prc|+chain 1; !damage -6
Forked Grain{fork}|1|prc|+fork 1; !damage -6
They Come Back{ret}|1|chain|+ret 1; !damage -10
Seeking Splinters{seek}|1|sd|+homing 1; !damage -8
Wide Break{aoe}|2|splin|*pack nova 15
Aftershock{after}|2|aoe|+aftershock 26
Open Wound{bld}|4|dmg|+bleed 12; %damage 9 bleed
Red Splinters{red}|2|bld|*bld spikes 12
Sap{leech}|2|dmg|*near mend 2
Bark Skin{bark}|3|leech|*hurt brace 6
Keen Grain{crit}|2|spd|*crit stick 15
Heart Splinter{cm}|2|crit|*kill stick 13
Through the Eye{eye}|2|cm|*crit gash 11
Ringing Blow{stun}|2|dmg|+stunhit 30; *stn bolts 12
Knock Down{top}|2|stun|*stn quake 27
Timber{boss}|2|thru|+w_lone 9
Last Stroke{cull}|2|boss|+cull 5
Burning Splinters{fire}|1|spd|+conv_phys_fire 100; +ignite 25
Tinder{tin}|2|fire|*burn quake 12
Icicles{cold}|1|spd|+conv_phys_cold 100; +freeze 12
Snap Freeze{snap}|2|cold|*froz blades 11
Lightning Rod{light}|1|spd|+conv_phys_light 100; +shock 20
Struck Tree{tree}|2|light|*shk star 12
Rotten Wood{void}|1|spd|+conv_phys_void 100; +poison 32
Spores{spore}|2|void|*pois mist 10
Follow Through{ft}|2|spd|*kill hasten 9
Easy Swing{cost}|3|spd|%cost -9; *kill sip 1
Splitting Wedge{exp}|2|bld|+expose 5`,
panehalo: `
Sharper Panes{p}|3|-|+a_panes 14
Thick Glass{ward}|2|-|*hurt shield 5
Cold Frame{res}|2|-|*hurt numb 16
Shop Window{win}|1|p|+a_panes 60; %life -7
Draught{eva}|2|res|*hurt shove 4
Rime on the Sill{rime}|2|p|+freeze 5; %chilleff 8
Snowed In{snow}|2|rime|*froz double 13
Glazing Bars{bar}|3|ward|+spellblock 3
Double Glazing{dbl}|2|bar|+block 3
Looking Out{out}|2|win|*far lance 16
Shards Underfoot{foot}|2|win|*hurt spikes 21
Sun Through It{sun}|2|out|*calm lance 16
Clear View{cr}|2|eva|*crit blades 10
Glint{gl}|2|cr|*froz bolts 10
Warm Room{warm}|2|dbl|*still mend 2
Lamp in the Window{lamp}|2|warm|*calm star 18
Stained{stain}|2|sun|*hurt jolt 6
Broken Again{brk}|2|foot|*hurt nova 24
House of Glass{house}|1|lamp|%ward 24; !movespeed -5
Tap on the Pane{tap}|2|gl|*crit numb 4`,
};
