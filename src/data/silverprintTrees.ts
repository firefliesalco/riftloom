import './silverprint.ts';
export const SilverprintTrees: Record<string, string> = {
  silverprintskill0: `
Amber Opening{n00}|3|-|%damage 9
Amber Lesson{n01}|3|n00|%speed 4
Amber Tools{n02}|3|n00|%crit 15
Amber Angle{n03}|3|n01|%cost -4
Amber Wide Cut{n04}|3|n01|+critmulti 8
Amber Price{n05}|1|n03|!damage 18; %speed -9
Amber Short Way{n06}|3|n02|%speed 5; %cost 4
Amber Deep Cut{n07}|3|n02|%crit 22; %damage -5
Amber Proof{n08}|3|n06|%damage 8 void
Amber Return{n09}|3|n07|+critmulti 6
Amber Signature{n010}|1|n09|!damage 17; %cost 21
Umber Opening{n10}|3|-|%aoe 6
Umber Lesson{n11}|3|n10|%speed 3
Umber Tools{n12}|3|n10|%damage 7 void
Umber Angle{n13}|3|n11|%aoe 7
Umber Wide Cut{n14}|3|n11|+tw_silverprinttrace 5
Umber Price{n15}|1|n13|%aoe 30; !damage -9
Umber Short Way{n16}|3|n12|%cost -6
Umber Deep Cut{n17}|3|n12|%crit 16
Umber Proof{n18}|3|n16|%speed 3
Umber Return{n19}|3|n17|%damage 10
Umber Signature{n110}|1|n19|!damage 16; %aoe -20
Jade Opening{n20}|3|-|+tw_arc_silverprint0 5
Jade Lesson{n21}|3|n20|%crit 12
Jade Tools{n22}|3|n20|%speed 3
Jade Angle{n23}|3|n21|%damage 8
Jade Wide Cut{n24}|3|n21|+tw_arc_silverprint2 6
Jade Price{n25}|1|n23|+tw_arc_silverprint0 25; %cost 18
Jade Short Way{n26}|3|n22|%cost -4
Jade Deep Cut{n27}|3|n22|+tw_arc_silverprint3 6
Jade Proof{n28}|3|n26|%damage 10
Jade Return{n29}|3|n27|%speed 3
Jade Signature{n210}|1|n29|+tw_arc_silverprint3 23; %crit -20
Aperture Precision{edge0}|1|n04|+critmulti 18; %speed -4
`,
  silverprintskill1: `
Azure Opening{n00}|3|-|%damage 9
Azure Lesson{n01}|3|n00|%speed 4
Azure Tools{n02}|3|n00|%crit 15
Azure Angle{n03}|3|n01|%cost -4
Azure Wide Cut{n04}|3|n01|+critmulti 8
Azure Price{n05}|1|n03|!damage 18; %speed -9
Azure Short Way{n06}|3|n02|%speed 5; %cost 4
Azure Deep Cut{n07}|3|n02|%crit 22; %damage -5
Azure Proof{n08}|3|n06|%damage 8 void
Azure Return{n09}|3|n07|+critmulti 6
Azure Signature{n010}|1|n09|!damage 17; %cost 21
Pearl Opening{n10}|3|-|%aoe 6
Pearl Lesson{n11}|3|n10|%speed 3
Pearl Tools{n12}|3|n10|%damage 7 void
Pearl Angle{n13}|3|n11|%aoe 7
Pearl Wide Cut{n14}|3|n11|+tw_silverprinttrace 5
Pearl Price{n15}|1|n13|%aoe 30; !damage -9
Pearl Short Way{n16}|3|n12|%cost -6
Pearl Deep Cut{n17}|3|n12|%crit 16
Pearl Proof{n18}|3|n16|%speed 3
Pearl Return{n19}|3|n17|%damage 10
Pearl Signature{n110}|1|n19|!damage 16; %aoe -20
Ivory Opening{n20}|3|-|+tw_arc_silverprint1 5
Ivory Lesson{n21}|3|n20|%crit 12
Ivory Tools{n22}|3|n20|%speed 3
Ivory Angle{n23}|3|n21|%damage 8
Ivory Wide Cut{n24}|3|n21|+tw_arc_silverprint2 6
Ivory Price{n25}|1|n23|+tw_arc_silverprint1 25; %cost 18
Ivory Short Way{n26}|3|n22|%cost -4
Ivory Deep Cut{n27}|3|n22|+tw_arc_silverprint3 6
Ivory Proof{n28}|3|n26|%damage 10
Ivory Return{n29}|3|n27|%speed 3
Ivory Signature{n210}|1|n29|+tw_arc_silverprint3 23; %crit -20
Aperture Precision{edge0}|1|n04|+critmulti 18; %speed -4
`,
  silverprintskill2: `
Violet Opening{n00}|3|-|%life 3
Violet Lesson{n01}|3|n00|%armour 9
Violet Tools{n02}|3|n00|%evasion 8
Violet Angle{n03}|3|n01|+res_all 2
Violet Wide Cut{n04}|3|n01|%ward 8
Violet Price{n05}|1|n03|%life 6; %damage -8
Cyan Opening{n10}|3|-|%speed 2
Cyan Lesson{n11}|3|n10|%damage 5
Cyan Tools{n12}|3|n10|%crit 10
Cyan Angle{n13}|3|n11|%aoe 4
Cyan Wide Cut{n14}|3|n11|+critmulti 4
Cyan Price{n15}|1|n13|%speed 7; %movespeed -4
Rose Opening{n20}|3|-|%damage 6 void
Rose Lesson{n21}|3|n20|%cdr 3
Rose Tools{n22}|3|n20|%minionspeed 3
Rose Angle{n23}|3|n21|%minionlife 6
Rose Wide Cut{n24}|3|n21|%movespeed 2
Rose Price{n25}|1|n23|+a_silverprint0 1; %cost 5
Aperture Discipline{edge0}|1|n04|%cost -7; %speed -3
Aperture Resolve{edge1}|1|n14|+critmulti 14; %crit -10
Aperture Rhythm{edge2}|1|n24|%speed 7; %cost 8
`,
};
