/** Trees of the skills that came with The Long Game. Same notation as spec5.ts */
import './cards.ts';
export const NEWER22: Record<string, string> = {
dealhand: `
Crisp Edges{dmg}|2|-|*crit gash 19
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
Quick Shuffle{spd}|2|dmg|*kill hasten 6
Paper Cut{crit}|2|sm|*crit again 19
Deep Paper Cut{cm}|2|crit|*sixth stick 18
Long Table{aoe}|2|bu|*far boomer 9
Burnt Corners{fire}|1|dmg|+conv_phys_fire 100; +ignite 25
Ash{fire2}|2|fire|*burn scald 11
Cold Hands{cold}|1|dmg|+conv_phys_cold 100; +freeze 14
Numb Fingers{cold2}|2|cold|*froz nova 12
Static Cling{light}|1|dmg|+conv_phys_light 100; +shock 20
Sparks{light2}|2|light|*shk arc 11
Red Suit{bl}|4|dmg|+bleed 9; %damage 5
Redder Suit{bl2}|2|bl|*bld gash 12
Big Party{crowd}|2|aoe|+w_many 4
Heads Up{boss}|2|cm|+w_lone 9
Knock Out{cull}|2|boss|+cull 5
Reads You{exp}|2|crowd|+expose 5
Next Player{kill}|2|crowd|*kill quick .25
Free Drinks{sip}|2|exp|*kill sip 3
Small Blind{cost}|2|spd|+w_free 20
Old Deck{lvl}|1|cost|+lucky 50; !damage -4
Fresh Deck{fresh}|2|lvl|*fresh blades 9
Tips{leech}|2|dmg|*third mend 2
House Rules Apply{ev}|2|dmg|%evasion 9`,
cardhouse: `
Good Stock{dmg}|2|-|*wall stun 0.6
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
Steady Hand{spd}|2|dmg|*still hasten 6
Keystone Card{crit}|2|f|*crit spikes 13
Pulled From the Middle{cm}|2|crit|+w_heart 10
Big Garden{aoe}|2|wd|+w_rim 17
Fire Hazard{fire}|1|dmg|+conv_void_fire 100; +ignite 25
Nothing Left{fire2}|2|fire|*burn scald 11
House of Ice{cold}|1|dmg|+conv_void_cold 100; +freeze 14
Icicles{cold2}|2|cold|*froz nova 12
Lightning Rod{light}|1|dmg|+conv_void_light 100; +shock 20
Bad Wiring{light2}|2|light|*shk arc 11
Haunted{vd}|2|dmg|*kill shade 8
Settling Cracks{exp}|2|vd|+expose 5
Falling Roof{st}|2|wd|+stunhit 22; *stn star 28
Dust Cloud{st2}|2|st|*pack mist 8
Full House{crowd}|2|aoe|*pack quake 16
Show Flat{boss}|2|cm|*rare double 20
Eviction{cull}|2|boss|+cull 5
Rebuild{kill}|2|crowd|*kill quick .25
Housewarming{sip}|2|exp|*kill sip 3
Low Rent{cost}|2|spd|+w_free 20
Listed Building{lvl}|2|cost|+w_late 6
New Build{fresh}|2|lvl|*fresh swell 13
Rental Income{leech}|2|dmg|*sixth shield 5
Thick Walls{w}|2|dmg|%ward 9`,
pokerface: `
Nothing to See{p}|4|-|+a_poker 1.5
Dead Eyes{b}|1|p|+a_poker 12; %movespeed -4
Tinted Glasses{ev}|2|-|+dodge 2
High Collar{ar}|2|-|*calm brace 8
Bluffed the Reaper{l}|2|-|*desp mend 2
Deep Breath{r}|2|l|*calm mend 2
Slow Sip{m}|2|l|*rest sip 4
Hat Brim{w}|2|ev|*rest shield 5
Long Night{res}|2|w|*calm shield 5
Quick Fold{s}|2|p|*other quick 0.4
Next Hand{cd}|2|s|*third swell 21
Reads the Room{c}|2|p|*full mark 8
Goes for the Throat{cm}|2|c|*full stick 19
Hot Streak{f}|2|s|*crit scald 27 fire
Cold Read{co}|2|s|*rest numb 16 cold
Flash of Teeth{li}|2|s|*full jolt 11 light
Empty Look{vo}|2|s|*calm mist 10 void
Hand on the Knife{ph}|2|s|*full gash 24 phys
Side Door{mv}|2|ev|*rest hasten 16
Knows Who to Watch{bo}|1|b|*rare bare 13`,
};
