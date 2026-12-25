/** Trees of the skills that came with The Final Draft. Same notation as spec5.ts */
import './lines.ts';
export const NEWER23: Record<string, string> = {
chainletter: `
Good Paper{dmg}|5|-|%damage 12 spell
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
Express Post{spd}|4|dmg|%speed 6 spell
Sharp Edges{crit}|4|g|%crit 20
Wax Seal{cm}|3|crit|+critmulti 12
Wide Round{aoe}|3|b|%aoe 10
Burn After Reading{fire}|1|dmg|+conv_cold_fire 100; +ignite 25
Ashes to Ashes{fire2}|2|fire|*burn scald 11
Telegram{light}|1|dmg|+conv_cold_light 100; +shock 20
Stop. Stop{light2}|2|light|*shk arc 11
Black Border{void}|1|dmg|+conv_cold_void 100; +expose 8
Condolences{void2}|2|void|%damage 14
Cold Regards{chill}|3|dmg|+freeze 9
Colder Regards{chill2}|2|chill|*froz nova 12
To All Residents{crowd}|3|n|!damage 2 ?vcrowd
To Be Opened Personally{boss}|3|r|!damage 5 ?vboss
Return to Sender{exp}|2|boss|+expose 5
Paper Knife{cull}|2|cm|+cull 5
Prompt Reply{kill}|2|crowd|*kill quick .25
Kind Words{sip}|2|chill|*kill sip 3
Postage Paid{cost}|3|spd|%cost -9
Old Address Book{lvl}|2|cost|%damage 14
New Year Greetings{fresh}|2|lvl|!damage 6 ?fresh
Warm Letter{ward}|3|dmg|%ward 6
Registered{leech}|2|ward|+leech .4`,
strikethrough: `
Firm Hand{dmg}|5|-|%damage 12 attack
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
Quick Hand{spd}|4|dmg|%speed 6 attack
Sharp Pencil{crit}|4|x|%crit 20
Sharper Pencil{cm}|3|crit|+critmulti 12
Broad Nib{aoe}|3|l|%aoe 10
Burning Issue{fire}|1|dmg|+conv_phys_fire 100; +ignite 25
Hot Topic{fire2}|2|fire|*burn scald 11
Cold Facts{cold}|1|dmg|+conv_phys_cold 100; +freeze 14
Frozen Smile{cold2}|2|cold|*froz nova 12
Bright Idea{light}|1|dmg|+conv_phys_light 100; +shock 20
Another Bright Idea{light2}|2|light|*shk arc 11
Paper Cuts{bl}|4|dmg|+bleed 9; %damage 5
Deep Paper Cuts{bl2}|2|bl|*bld gash 12
Whole Paragraph{crowd}|3|aoe|!damage 2 ?vcrowd
One Word in Particular{boss}|3|cm|!damage 5 ?vboss
Deleted{cull}|2|boss|+cull 5
Weak Argument{exp}|2|crowd|+expose 5
Next Page{kill}|2|crowd|*kill quick .25
Coffee Break{sip}|2|exp|*kill sip 3
Cheap Ink{cost}|3|spd|%cost -9
Old Hand{lvl}|2|cost|%damage 14
Blank Sheet{fresh}|2|lvl|!damage 6 ?fresh
Red Marks{leech}|2|dmg|+leech .4
Thick Folder{arm}|3|dmg|%armour 6`,
alliteration: `
Softly Spoken{a}|4|-|+a_allit .3
Terribly Tidy{a2}|1|a|+a_allit 2; %movespeed -4
Perfectly Polite{p}|3|-|%ward 8
Fairly Fast{f}|4|a|%speed 2
Calm and Collected{c}|2|f|%cdr 3
Mostly Mindful{m}|2|p|%manaregen 9
Life and Limb{l}|3|p|%life 3
Really Rather Restful{r}|2|l|+regen 6
Evidently Elusive{e}|3|p|%evasion 9
Always Armoured{ar}|3|p|%armour 9
Rather Resistant{rs}|2|e|+res_all 2
Keenly Kept{k}|2|a|%crit 9
Sharply Said{s}|3|k|+critmulti 6
Big and Bold{b}|3|a|%damage 6
Wildly Wide{w}|2|b|%aoe 5
Dearly Departed{d}|2|b|%damage 7 dot
Many Mumbling Minions{mi}|2|b|%damage 7 minion
Small Spending{sp}|3|c|%manaregen 8
Well Worn{ww}|2|l|%ward 7
Gently Going{g}|2|f|%movespeed 3`,
};
