/** Trees of The Other End, and Creeping Rot's. Same notation as spec5.ts. No point only raises a number: scripts/trees.test.ts */
export const STRUNG: Record<string, string> = {
creepingrot: `
Ripening{ripe}|3|-|+rt_ripe 4
Fruiting Bodies{fruit}|1|ripe|+rt_fruit 75
Windfall{seed}|2|fruit|+rt_seed 1
Underfoot{tread}|1|seed|+rt_tread 28
Restless Fruit{fester}|1|fruit|+tw_fester 28
Harvest{reap}|1|ripe|+rt_reap 55
Second Sowing{sow}|1|reap|+w_same 45
Thornwort{thorn}|2|ripe|+rt_thorn 24
Layer on Layer{stack}|2|-|+rt_stack 1; !damage -24
Leaden Limbs{crawl}|2|stack|+rt_crawl 2.5
Two Sickbeds{leap}|1|stack|+w_leap 60
Shared Symptoms{bare}|2|crawl|+expose 6
Accursed{hex}|1|bare|+hexhit 40
It Is Going Round{cough}|2|-|+rt_cough 1; !damage -4
Contagious{sp}|3|cough|+spread 1
Carried on the Wind{far}|2|sp|+rt_far 1
Epidemic{vir}|3|cough|+tw_virulence 3
Patient Zero{zero}|1|vir|+rt_zero 9
One Bloodstream{net}|1|vir|+rt_net 18
Quarantine{quar}|1|-|+rt_quar 55
Mercy{cull}|2|quar|+cull 6
Isolation Ward{iso}|1|quar|%aoe -50; !damage 20
Spores{spore}|2|-|+rt_spore 2.5
Bad Ground{bog}|1|spore|+rt_bog 4
Ripe Bodies{expl}|2|spore|+explode 22
Toxin{pois}|2|bog|+poison 35
Foul Air{cloud}|2|pois|+poisoncloud 1.5
Rise Again{host}|2|-|+rt_host 18
Carriers{carry}|2|host|+rt_carry 9
Plague Bearers{bear}|1|carry|+minionexplode 40
Grave Company{comp}|2|host|+w_order 14
Fever{fire}|1|-|+conv_void_fire 100; +ignite 60; +prolif 2
Fever Break{brk}|1|fire|+igniteblast 9
Cold Rot{cold}|1|fire|+conv_void_cold 100; +freeze 18; +shatter 40
Saint's Fire{light}|1|fire|+conv_void_light 100; +shock 45; +shockblast 3
Flesh Rot{phys}|1|cold|+conv_void_phys 100; +bleed 60; +bleedburst 8`,
catscradle: `
Sixth Strand{str}|3|-|+tw_pupstrand 1; !damage -4
Harp{harp}|1|str|+tw_pupstrand 4; !damage -14; %cost 25
Soldier's Bed{bed}|2|str|*lone double 26
Candles{cand}|2|bed|*third scald 34; +ignite 20
Manger{mang}|2|cand|*burn pool 9
Diamonds{diam}|2|bed|*crit blades 10
Cat's Eye{eye}|2|diam|+w_heart 11
Fish in a Dish{fish}|2|eye|*near draw 3
Draw It Tight{tight}|3|-|+tw_pupdraw 16
Garrotte{garr}|1|tight|+tw_pupdraw 60; !damage -8; %cost 30
All Together Now{all}|2|tight|*pack rift 12
Shrinking Room{room}|2|all|*wall nova 24
Whoever Is Left{left}|2|garr|*weak cull 5
Leave It Up{stay}|2|-|+tw_pupstay .6
Washing Line{wash}|2|stay|+tw_pupstay .5; *run jolt 8
Cobweb{cob}|1|wash|+tw_pupstay 2; !damage -12
Dew on the Web{dew}|2|cob|+conv_void_cold 50; *chl numb 14
Tripwire{trip}|2|wash|*run stun .3
Somebody Walked In{walk}|2|trip|*fresh trap 26
Passed From Hand to Hand{hand}|3|-|+w_tie 6
Tangle{tang}|2|hand|*tied tie 26
One Pull{pull}|2|tang|*tied draw 3
All of Them Feel It{feel}|1|pull|+w_tie 24; !damage -10
Loose Thread{loose}|2|hand|*kill leave 1
Unpicking{unp}|2|loose|*frg wither 7
Knotted Wool{wool}|2|loose|+fragburst 12
Red String{red}|1|unp|+conv_void_phys 100; +bleed 30
What It Was Tied To{what}|2|red|*bld arc 13
Two Players{two}|1|harp|+extra 1; !damage -32
Taking Turns{turns}|2|two|*other again 24
Quick Fingers{quick}|2|str|+w_swift 12
Without Looking{without}|2|quick|*still swell 16
The Trick of It{trick}|2|without|*glw mind 30
Pins at the Corners{pins}|2|eye|*far stick 20
Broken Fingernail{nail}|2|pins|*emb gash 22
Again, Slower{again}|2|turns|+w_same 9`,
shears: `
Pinking Edge{pink}|3|-|*third blades 9
Zigzag{zig}|2|pink|*sixth lance 18
Bias Cut{bias}|2|zig|+w_rim 13
Snip Snip{snip}|3|-|+tw_puptwice 26
Hedge Trimmer{hedge}|1|snip|+tw_puptwice 80; !damage -10; %cost 25
Never Run With Them{run}|2|snip|*move hasten 8
Rush Job{rush}|2|run|+w_rush 4
Overlap{over}|3|-|+tw_pupmid 8
Both Sides at Once{both}|1|over|+tw_pupmid 40; !aoe -20
Dead Centre{dead}|2|over|+w_lone 10
Right Through{right}|2|dead|*lone gash 26
Whetstone{whet}|2|right|*full mark 9
Cut the Cord{cord}|3|-|+tw_pupcut 22
Clean Cut{clean}|1|cord|+tw_pupcut 90; *tied stun .4
Loose Again{again}|2|cord|*kill tie 24
Reef Knot{reef}|1|again|+tw_pupwhole 1; +w_tie 8
Frayed on Purpose{fray}|2|again|*tied leave 1
Sweepings{sweep}|2|fray|*frg pop 11
Lint{lint}|2|sweep|+fragmix 14
Offcuts{off}|2|fray|+frag 1; +fragwalk 9
Tailor's Tacks{tack}|2|dead|*crit stick 24
Pin Cushion{cush}|2|tack|*emb double 26
Pull Them All Out{pout}|1|cush|*rare wither 22; %cost 15
Hot Iron{iron}|1|rush|+conv_phys_fire 100; +ignite 28
Scorch Mark{scor}|2|iron|*burn quake 19
Steam{steam}|2|scor|*burn mist 11
Cold Steel{cold}|1|bias|+conv_phys_cold 100; +freeze 12
Ice Scissors{ice}|2|cold|*froz bolts 7
Static Cling{stat}|1|hedge|+conv_phys_light 100; +shock 26
Nylon{nyl}|2|stat|*shk arc 14
Measured Twice{meas}|2|whet|*rest swell 30
Cut Once{once}|1|meas|!damage 45; %speed -22
Seamstress{seam}|2|run|*other shield 4
Thimble{thim}|2|seam|*hurt brace 7
Dressmaker's Chalk{chalk}|2|whet|*weak bare 9
Ribbons{rib}|2|zig|+w_fifth 26`,
looseends: `
Everything Dangles{dang}|2|-|*third tie 18
Something to Hold On To{hold}|2|dang|*tied mend 2
Tied Down{down}|1|hold|+a_ends 2; !taken 5
Pocket Lint{lint}|2|-|*kill leave 2
Lucky Find{find}|2|lint|*frg quick .2
Moth Holes{moth}|2|find|*frg venom 2
Threadbare{bare}|1|moth|+fragmix 30; !damage -4
Splinters{spl}|2|-|*crit stick 24
Working Their Way Out{out}|2|spl|*emb star 20
Do Not Pick At It{pick}|2|out|*emb linger 1
Buttons{but}|2|dang|*rare mark 9
Button Eyes{eyes}|2|but|*rare jolt 9
Hem{hem}|2|hold|*hurt shield 5
Tucked In{tuck}|2|hem|*calm mend 2
A Stitch in Time{stit}|1|find|*rest quick 1.2
Saves Nine{nine}|2|stit|+w_free 18
Unravelled{unr}|2|pick|*sick infect 2
End of the Reel{reel}|1|eyes|+w_late 9; !cost 12
Tassels{tas}|2|lint|*pack blades 9
Spare Button{spare}|2|tuck|*desp brace 9`,
};
