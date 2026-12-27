import './marrow.ts';
export const MarrowTrees: Record<string, string> = {
  marrowskill0: `
Beak Opening{n00}|3|-|%damage 9
Beak Lesson{n01}|3|n00|%speed 4
Beak Tools{n02}|3|n00|%crit 15
Beak Angle{n03}|3|n01|%cost -4
Beak Wide Cut{n04}|3|n01|+critmulti 8
Beak Price{n05}|1|n03|!damage 18; %speed -9
Beak Short Way{n06}|3|n02|%speed 5; %cost 4
Beak Deep Cut{n07}|3|n02|%crit 22; %damage -5
Beak Proof{n08}|3|n06|%damage 8 phys
Beak Return{n09}|3|n07|+critmulti 6
Beak Signature{n010}|1|n09|!damage 17; %cost 21
Wishbone Opening{n10}|3|-|%aoe 6
Wishbone Lesson{n11}|3|n10|%speed 3
Wishbone Tools{n12}|3|n10|%damage 7 phys
Wishbone Angle{n13}|3|n11|%aoe 7
Wishbone Wide Cut{n14}|3|n11|+tw_marrowtrace 5
Wishbone Price{n15}|1|n13|%aoe 30; !damage -9
Wishbone Short Way{n16}|3|n12|%cost -6
Wishbone Deep Cut{n17}|3|n12|%crit 16
Wishbone Proof{n18}|3|n16|%speed 3
Wishbone Return{n19}|3|n17|%damage 10
Wishbone Signature{n110}|1|n19|!damage 16; %aoe -20
Fin Opening{n20}|3|-|+tw_arc_marrow0 5
Fin Lesson{n21}|3|n20|%crit 12
Fin Tools{n22}|3|n20|%speed 3
Fin Angle{n23}|3|n21|%damage 8
Fin Wide Cut{n24}|3|n21|+tw_arc_marrow2 6
Fin Price{n25}|1|n23|+tw_arc_marrow0 25; %cost 18
Fin Short Way{n26}|3|n22|%cost -4
Fin Deep Cut{n27}|3|n22|+tw_arc_marrow3 6
Fin Proof{n28}|3|n26|%damage 10
Fin Return{n29}|3|n27|%speed 3
Fin Signature{n210}|1|n29|+tw_arc_marrow3 23; %crit -20
Ligament Precision{edge0}|1|n04|+critmulti 18; %speed -4
`,
  marrowskill1: `
Tusk Opening{n00}|3|-|%damage 9
Tusk Lesson{n01}|3|n00|%speed 4
Tusk Tools{n02}|3|n00|%crit 15
Tusk Angle{n03}|3|n01|%cost -4
Tusk Wide Cut{n04}|3|n01|+critmulti 8
Tusk Price{n05}|1|n03|!damage 18; %speed -9
Tusk Short Way{n06}|3|n02|%speed 5; %cost 4
Tusk Deep Cut{n07}|3|n02|%crit 22; %damage -5
Tusk Proof{n08}|3|n06|%damage 8 phys
Tusk Return{n09}|3|n07|+critmulti 6
Tusk Signature{n010}|1|n09|!damage 17; %cost 21
Scapula Opening{n10}|3|-|%aoe 6
Scapula Lesson{n11}|3|n10|%speed 3
Scapula Tools{n12}|3|n10|%damage 7 phys
Scapula Angle{n13}|3|n11|%aoe 7
Scapula Wide Cut{n14}|3|n11|+tw_marrowtrace 5
Scapula Price{n15}|1|n13|%aoe 30; !damage -9
Scapula Short Way{n16}|3|n12|%cost -6
Scapula Deep Cut{n17}|3|n12|%crit 16
Scapula Proof{n18}|3|n16|%speed 3
Scapula Return{n19}|3|n17|%damage 10
Scapula Signature{n110}|1|n19|!damage 16; %aoe -20
Barb Opening{n20}|3|-|+tw_arc_marrow1 5
Barb Lesson{n21}|3|n20|%crit 12
Barb Tools{n22}|3|n20|%speed 3
Barb Angle{n23}|3|n21|%damage 8
Barb Wide Cut{n24}|3|n21|+tw_arc_marrow2 6
Barb Price{n25}|1|n23|+tw_arc_marrow1 25; %cost 18
Barb Short Way{n26}|3|n22|%cost -4
Barb Deep Cut{n27}|3|n22|+tw_arc_marrow3 6
Barb Proof{n28}|3|n26|%damage 10
Barb Return{n29}|3|n27|%speed 3
Barb Signature{n210}|1|n29|+tw_arc_marrow3 23; %crit -20
Ligament Precision{edge0}|1|n04|+critmulti 18; %speed -4
`,
  marrowskill2: `
Mandible Opening{n00}|3|-|%life 3
Mandible Lesson{n01}|3|n00|%armour 9
Mandible Tools{n02}|3|n00|%evasion 8
Mandible Angle{n03}|3|n01|+res_all 2
Mandible Wide Cut{n04}|3|n01|%ward 8
Mandible Price{n05}|1|n03|%life 6; %damage -8
Vertebra Opening{n10}|3|-|%speed 2
Vertebra Lesson{n11}|3|n10|%damage 5
Vertebra Tools{n12}|3|n10|%crit 10
Vertebra Angle{n13}|3|n11|%aoe 4
Vertebra Wide Cut{n14}|3|n11|+critmulti 4
Vertebra Price{n15}|1|n13|%speed 7; %movespeed -4
Rattle Opening{n20}|3|-|%damage 6 phys
Rattle Lesson{n21}|3|n20|%cdr 3
Rattle Tools{n22}|3|n20|%minionspeed 3
Rattle Angle{n23}|3|n21|%minionlife 6
Rattle Wide Cut{n24}|3|n21|%movespeed 2
Rattle Price{n25}|1|n23|+a_marrow0 1; %cost 5
Ligament Discipline{edge0}|1|n04|%cost -7; %speed -3
Ligament Resolve{edge1}|1|n14|+critmulti 14; %crit -10
Ligament Rhythm{edge2}|1|n24|%speed 7; %cost 8
`,
};
