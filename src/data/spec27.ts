/** Trees of the skills that came with The Final Draft. Same notation as spec5.ts */
import './lines.ts';
export const NEWER23: Record<string, string> = {
chainletter: `
Good Paper{dmg}|2|-|*chl double 10
Ten Friends{n}|3|-|+tw_lnum 2
Everybody You Know{n2}|1|n|+tw_lnum 6; !damage -7
Growing Urgency{g}|4|-|+tw_lgen 2
Seven Years of Bad Luck{g2}|1|g|+tw_lgen 7; %speed -6
Carbon Copy{cp}|1|n2|+tw_lcopy 1; !damage -5
Final Reminder{r}|2|dmg|+tw_lrem 1
Very Final Reminder{r2}|1|r|+tw_lrem 2; !damage -6
Do Not Break the Chain{b}|3|g|+tw_lcurse 25
It Was Broken{b2}|1|b|+tw_lcurse 80; !damage -5
Second Postman{two}|1|cp|+extra 1; !damage -33
Express Post{spd}|2|dmg|*sixth hasten 8
Sharp Edges{crit}|2|g|*crit lance 13
Wax Seal{cm}|2|crit|*froz stick 9
Wide Round{aoe}|2|b|+w_tie 20
Burn After Reading{fire}|1|dmg|+conv_cold_fire 100; +ignite 25
Ashes to Ashes{fire2}|2|fire|*burn scald 11
Telegram{light}|1|dmg|+conv_cold_light 100; +shock 20
Stop. Stop{light2}|2|light|*shk arc 11
Black Border{void}|1|dmg|+conv_cold_void 100; +expose 8
Condolences{void2}|2|void|*kill leave 3
Cold Regards{chill}|3|dmg|+freeze 9
Colder Regards{chill2}|2|chill|*froz nova 12
To All Residents{crowd}|2|n|+w_many 4
To Be Opened Personally{boss}|2|r|*rare again 22
Return to Sender{exp}|2|boss|+expose 5
Paper Knife{cull}|2|cm|+cull 5
Prompt Reply{kill}|2|crowd|*kill quick .25
Kind Words{sip}|2|chill|*kill sip 3
Postage Paid{cost}|2|spd|*pack sip 4
Old Address Book{lvl}|2|cost|+w_late 6
New Year Greetings{fresh}|2|lvl|*fresh numb 16
Warm Letter{ward}|2|dmg|%ward 8
Registered{leech}|2|ward|*froz mend 2`,
strikethrough: `
Firm Hand{dmg}|2|-|*bld double 10
Crossed Out{x}|4|-|+tw_scross 9
Crossed Out Twice{x2}|1|x|+tw_scross 34; %speed -6
Long Ruler{l}|3|-|+tw_slen 9
Margin to Margin{l2}|1|l|+tw_slen 30; !damage -4
Double Line{m}|1|x2|+tw_smore 1; !damage -21
Nothing Left to Read{m2}|1|m|+tw_smore 1; !damage -17
Underlined{u}|3|l|+tw_sunder 13
Underlined Twice{u2}|1|u|+tw_sunder 38; !damage -7
See Me After Class{r}|3|x|+tw_sred 4
Red Ink{r2}|1|r|+tw_sred 12; !damage -4
Second Reader{two}|1|m2|+extra 1; !damage -34
Quick Hand{spd}|2|dmg|+w_rush 4
Sharp Pencil{crit}|2|x|*crit gash 19
Sharper Pencil{cm}|2|crit|+w_heart 10
Broad Nib{aoe}|1|l|+w_back 60
Burning Issue{fire}|1|dmg|+conv_phys_fire 100; +ignite 25
Hot Topic{fire2}|2|fire|*burn scald 11
Cold Facts{cold}|1|dmg|+conv_phys_cold 100; +freeze 14
Frozen Smile{cold2}|2|cold|*froz nova 12
Bright Idea{light}|1|dmg|+conv_phys_light 100; +shock 20
Another Bright Idea{light2}|2|light|*shk arc 11
Paper Cuts{bl}|4|dmg|+bleed 9; %damage 5
Deep Paper Cuts{bl2}|2|bl|*bld gash 12
Whole Paragraph{crowd}|2|aoe|+w_many 4
One Word in Particular{boss}|2|cm|*lone mark 8
Deleted{cull}|2|boss|+cull 5
Weak Argument{exp}|2|crowd|+expose 5
Next Page{kill}|2|crowd|*kill quick .25
Coffee Break{sip}|2|exp|*kill sip 3
Cheap Ink{cost}|2|spd|*third sip 4
Old Hand{lvl}|2|cost|*sixth lance 15
Blank Sheet{fresh}|2|lvl|*full bare 7
Red Marks{leech}|2|dmg|*bld mend 2
Thick Folder{arm}|2|dmg|%armour 9`,
alliteration: `
Softly Spoken{a}|4|-|+a_allit .3
Terribly Tidy{a2}|1|a|+a_allit 2; %movespeed -4
Perfectly Polite{p}|2|-|*calm shield 5
Fairly Fast{f}|2|a|*fresh hasten 10
Calm and Collected{c}|2|f|*calm quick 0.4
Mostly Mindful{m}|2|p|*other mind 35
Life and Limb{l}|2|p|*desp mend 2
Really Rather Restful{r}|2|l|*rest mend 2
Evidently Elusive{e}|2|p|+dodge 2
Always Armoured{ar}|2|p|*hurt brace 8
Rather Resistant{rs}|2|e|*rest shield 5
Keenly Kept{k}|2|a|*kill mind 18
Sharply Said{s}|2|k|*still spikes 14
Big and Bold{b}|2|a|*brim blades 11
Wildly Wide{w}|2|b|*wall lance 29
Dearly Departed{d}|2|b|*desp double 32
Many Mumbling Minions{mi}|2|b|*sixth mark 10 minion
Small Spending{sp}|2|c|*third sip 4
Well Worn{ww}|2|l|*ward swell 22
Gently Going{g}|2|f|*move grit 25`,
};
