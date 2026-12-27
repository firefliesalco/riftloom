import './undertow.ts';
export const UndertowTrees: Record<string, string> = {
  undertowskill0: `
Jetty Opening{n00}|3|-|%damage 9
Jetty Lesson{n01}|3|n00|%speed 4
Jetty Tools{n02}|3|n00|%crit 15
Jetty Angle{n03}|3|n01|%cost -4
Jetty Wide Cut{n04}|3|n01|+critmulti 8
Jetty Price{n05}|1|n03|!damage 18; %speed -9
Jetty Short Way{n06}|3|n02|%speed 5; %cost 4
Jetty Deep Cut{n07}|3|n02|%crit 22; %damage -5
Jetty Proof{n08}|3|n06|%damage 8 light
Jetty Return{n09}|3|n07|+critmulti 6
Jetty Signature{n010}|1|n09|!damage 17; %cost 21
Mooring Opening{n10}|3|-|%aoe 6
Mooring Lesson{n11}|3|n10|%speed 3
Mooring Tools{n12}|3|n10|%damage 7 light
Mooring Angle{n13}|3|n11|%aoe 7
Mooring Wide Cut{n14}|3|n11|+tw_undertowtrace 5
Mooring Price{n15}|1|n13|%aoe 30; !damage -9
Mooring Short Way{n16}|3|n12|%cost -6
Mooring Deep Cut{n17}|3|n12|%crit 16
Mooring Proof{n18}|3|n16|%speed 3
Mooring Return{n19}|3|n17|%damage 10
Mooring Signature{n110}|1|n19|!damage 16; %aoe -20
Slipway Opening{n20}|3|-|+tw_arc_undertow0 5
Slipway Lesson{n21}|3|n20|%crit 12
Slipway Tools{n22}|3|n20|%speed 3
Slipway Angle{n23}|3|n21|%damage 8
Slipway Wide Cut{n24}|3|n21|+tw_arc_undertow2 6
Slipway Price{n25}|1|n23|+tw_arc_undertow0 25; %cost 18
Slipway Short Way{n26}|3|n22|%cost -4
Slipway Deep Cut{n27}|3|n22|+tw_arc_undertow3 6
Slipway Proof{n28}|3|n26|%damage 10
Slipway Return{n29}|3|n27|%speed 3
Slipway Signature{n210}|1|n29|+tw_arc_undertow3 23; %crit -20
Mooring Precision{edge0}|1|n04|+critmulti 18; %speed -4
`,
  undertowskill1: `
Bilge Opening{n00}|3|-|%damage 9
Bilge Lesson{n01}|3|n00|%speed 4
Bilge Tools{n02}|3|n00|%crit 15
Bilge Angle{n03}|3|n01|%cost -4
Bilge Wide Cut{n04}|3|n01|+critmulti 8
Bilge Price{n05}|1|n03|!damage 18; %speed -9
Bilge Short Way{n06}|3|n02|%speed 5; %cost 4
Bilge Deep Cut{n07}|3|n02|%crit 22; %damage -5
Bilge Proof{n08}|3|n06|%damage 8 light
Bilge Return{n09}|3|n07|+critmulti 6
Bilge Signature{n010}|1|n09|!damage 17; %cost 21
Towpath Opening{n10}|3|-|%aoe 6
Towpath Lesson{n11}|3|n10|%speed 3
Towpath Tools{n12}|3|n10|%damage 7 light
Towpath Angle{n13}|3|n11|%aoe 7
Towpath Wide Cut{n14}|3|n11|+tw_undertowtrace 5
Towpath Price{n15}|1|n13|%aoe 30; !damage -9
Towpath Short Way{n16}|3|n12|%cost -6
Towpath Deep Cut{n17}|3|n12|%crit 16
Towpath Proof{n18}|3|n16|%speed 3
Towpath Return{n19}|3|n17|%damage 10
Towpath Signature{n110}|1|n19|!damage 16; %aoe -20
Buoy Opening{n20}|3|-|+tw_arc_undertow1 5
Buoy Lesson{n21}|3|n20|%crit 12
Buoy Tools{n22}|3|n20|%speed 3
Buoy Angle{n23}|3|n21|%damage 8
Buoy Wide Cut{n24}|3|n21|+tw_arc_undertow2 6
Buoy Price{n25}|1|n23|+tw_arc_undertow1 25; %cost 18
Buoy Short Way{n26}|3|n22|%cost -4
Buoy Deep Cut{n27}|3|n22|+tw_arc_undertow3 6
Buoy Proof{n28}|3|n26|%damage 10
Buoy Return{n29}|3|n27|%speed 3
Buoy Signature{n210}|1|n29|+tw_arc_undertow3 23; %crit -20
Mooring Precision{edge0}|1|n04|+critmulti 18; %speed -4
`,
  undertowskill2: `
Shingle Opening{n00}|3|-|%life 3
Shingle Lesson{n01}|3|n00|%armour 9
Shingle Tools{n02}|3|n00|%evasion 8
Shingle Angle{n03}|3|n01|+res_all 2
Shingle Wide Cut{n04}|3|n01|%ward 8
Shingle Price{n05}|1|n03|%life 6; %damage -8
Weir Opening{n10}|3|-|%speed 2
Weir Lesson{n11}|3|n10|%damage 5
Weir Tools{n12}|3|n10|%crit 10
Weir Angle{n13}|3|n11|%aoe 4
Weir Wide Cut{n14}|3|n11|+critmulti 4
Weir Price{n15}|1|n13|%speed 7; %movespeed -4
Channel Opening{n20}|3|-|%damage 6 light
Channel Lesson{n21}|3|n20|%cdr 3
Channel Tools{n22}|3|n20|%minionspeed 3
Channel Angle{n23}|3|n21|%minionlife 6
Channel Wide Cut{n24}|3|n21|%movespeed 2
Channel Price{n25}|1|n23|+a_undertow0 1; %cost 5
Mooring Discipline{edge0}|1|n04|%cost -7; %speed -3
Mooring Resolve{edge1}|1|n14|+critmulti 14; %crit -10
Mooring Rhythm{edge2}|1|n24|%speed 7; %cost 8
`,
};
