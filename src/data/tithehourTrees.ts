import './tithehour.ts';
export const TithehourTrees: Record<string, string> = {
  tithehourskill0: `
Matins Opening{n00}|3|-|%damage 9
Matins Lesson{n01}|3|n00|%speed 4
Matins Tools{n02}|3|n00|%crit 15
Matins Angle{n03}|3|n01|%cost -4
Matins Wide Cut{n04}|3|n01|+critmulti 8
Matins Price{n05}|1|n03|!damage 18; %speed -9
Matins Short Way{n06}|3|n02|%speed 5; %cost 4
Matins Deep Cut{n07}|3|n02|%crit 22; %damage -5
Matins Proof{n08}|3|n06|%damage 8 fire
Matins Return{n09}|3|n07|+critmulti 6
Matins Signature{n010}|1|n09|!damage 17; %cost 21
Market Opening{n10}|3|-|%aoe 6
Market Lesson{n11}|3|n10|%speed 3
Market Tools{n12}|3|n10|%damage 7 fire
Market Angle{n13}|3|n11|%aoe 7
Market Wide Cut{n14}|3|n11|+tw_tithehourtrace 5
Market Price{n15}|1|n13|%aoe 30; !damage -9
Market Short Way{n16}|3|n12|%cost -6
Market Deep Cut{n17}|3|n12|%crit 16
Market Proof{n18}|3|n16|%speed 3
Market Return{n19}|3|n17|%damage 10
Market Signature{n110}|1|n19|!damage 16; %aoe -20
Supper Opening{n20}|3|-|+tw_arc_tithehour0 5
Supper Lesson{n21}|3|n20|%crit 12
Supper Tools{n22}|3|n20|%speed 3
Supper Angle{n23}|3|n21|%damage 8
Supper Wide Cut{n24}|3|n21|+tw_arc_tithehour2 6
Supper Price{n25}|1|n23|+tw_arc_tithehour0 25; %cost 18
Supper Short Way{n26}|3|n22|%cost -4
Supper Deep Cut{n27}|3|n22|+tw_arc_tithehour3 6
Supper Proof{n28}|3|n26|%damage 10
Supper Return{n29}|3|n27|%speed 3
Supper Signature{n210}|1|n29|+tw_arc_tithehour3 23; %crit -20
Chime Precision{edge0}|1|n04|+critmulti 18; %speed -4
`,
  tithehourskill1: `
Cockcrow Opening{n00}|3|-|%damage 9
Cockcrow Lesson{n01}|3|n00|%speed 4
Cockcrow Tools{n02}|3|n00|%crit 15
Cockcrow Angle{n03}|3|n01|%cost -4
Cockcrow Wide Cut{n04}|3|n01|+critmulti 8
Cockcrow Price{n05}|1|n03|!damage 18; %speed -9
Cockcrow Short Way{n06}|3|n02|%speed 5; %cost 4
Cockcrow Deep Cut{n07}|3|n02|%crit 22; %damage -5
Cockcrow Proof{n08}|3|n06|%damage 8 fire
Cockcrow Return{n09}|3|n07|+critmulti 6
Cockcrow Signature{n010}|1|n09|!damage 17; %cost 21
Noon Opening{n10}|3|-|%aoe 6
Noon Lesson{n11}|3|n10|%speed 3
Noon Tools{n12}|3|n10|%damage 7 fire
Noon Angle{n13}|3|n11|%aoe 7
Noon Wide Cut{n14}|3|n11|+tw_tithehourtrace 5
Noon Price{n15}|1|n13|%aoe 30; !damage -9
Noon Short Way{n16}|3|n12|%cost -6
Noon Deep Cut{n17}|3|n12|%crit 16
Noon Proof{n18}|3|n16|%speed 3
Noon Return{n19}|3|n17|%damage 10
Noon Signature{n110}|1|n19|!damage 16; %aoe -20
Closing Opening{n20}|3|-|+tw_arc_tithehour1 5
Closing Lesson{n21}|3|n20|%crit 12
Closing Tools{n22}|3|n20|%speed 3
Closing Angle{n23}|3|n21|%damage 8
Closing Wide Cut{n24}|3|n21|+tw_arc_tithehour2 6
Closing Price{n25}|1|n23|+tw_arc_tithehour1 25; %cost 18
Closing Short Way{n26}|3|n22|%cost -4
Closing Deep Cut{n27}|3|n22|+tw_arc_tithehour3 6
Closing Proof{n28}|3|n26|%damage 10
Closing Return{n29}|3|n27|%speed 3
Closing Signature{n210}|1|n29|+tw_arc_tithehour3 23; %crit -20
Chime Precision{edge0}|1|n04|+critmulti 18; %speed -4
`,
  tithehourskill2: `
Breakfast Opening{n00}|3|-|%life 3
Breakfast Lesson{n01}|3|n00|%armour 9
Breakfast Tools{n02}|3|n00|%evasion 8
Breakfast Angle{n03}|3|n01|+res_all 2
Breakfast Wide Cut{n04}|3|n01|%ward 8
Breakfast Price{n05}|1|n03|%life 6; %damage -8
Siesta Opening{n10}|3|-|%speed 2
Siesta Lesson{n11}|3|n10|%damage 5
Siesta Tools{n12}|3|n10|%crit 10
Siesta Angle{n13}|3|n11|%aoe 4
Siesta Wide Cut{n14}|3|n11|+critmulti 4
Siesta Price{n15}|1|n13|%speed 7; %movespeed -4
Curfew Opening{n20}|3|-|%damage 6 fire
Curfew Lesson{n21}|3|n20|%cdr 3
Curfew Tools{n22}|3|n20|%minionspeed 3
Curfew Angle{n23}|3|n21|%minionlife 6
Curfew Wide Cut{n24}|3|n21|%movespeed 2
Curfew Price{n25}|1|n23|+a_tithehour0 1; %cost 5
Chime Discipline{edge0}|1|n04|%cost -7; %speed -3
Chime Resolve{edge1}|1|n14|+critmulti 14; %crit -10
Chime Rhythm{edge2}|1|n24|%speed 7; %cost 8
`,
};
