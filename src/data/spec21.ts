/** Trees of the skills that came with The Golden Seam. Same notation as spec5.ts */
export const NEWER17: Record<string, string> = {
brokenurn: `
Heavy Clay{dmg}|2|-|*wall quake 23
More Pieces{sh}|4|-|+tw_usherd 1
Gone to Pieces{sh2}|1|sh|+tw_usherd 5; !damage -16
Homesick{bk}|3|sh|+tw_uback 10
All of It Back{bk2}|1|bk|+tw_uback 34; %speed -8
Never Learns{ag}|2|bk|+tw_uagain 45
Whole for a Moment{ag2}|1|ag|+tw_uagain 130; !damage -10
A Second Urn{two}|1|sh2|+extra 1; !damage -34
Wide Throw{aoe}|2|-|+w_rim 17
Quick Wheel{spd}|2|sh|*other hasten 10
Sharp Rims{crit}|2|sh|*crit gash 19
Keen as Glass{cm}|2|crit|+w_heart 10
Hot from the Kiln{fire}|1|dmg|+conv_phys_fire 100; +ignite 25
Embers in the Clay{fire2}|2|fire|*burn scald 11
Left in the Snow{cold}|1|dmg|+conv_phys_cold 100; +freeze 14
Frost Cracks{cold2}|2|cold|*froz blades 12
Burial Urn{void}|1|dmg|+conv_phys_void 100; +poison 25
What Was in It{void2}|2|void|*pois mist 11
Splinters{bld}|4|dmg|+bleed 7; %damage 5
Under the Skin{bld2}|2|bld|*bld gash 12
Whole Shelf{crowd}|2|aoe|+w_many 4
Aimed at One{boss}|2|cm|+w_lone 9
Swept Up{cull}|2|boss|+cull 5
Bare Clay{exp}|2|crowd|+expose 5
One Less{kill}|2|crowd|*kill quick .25
What It Held{sip}|2|exp|*kill sip 3
Dropped from High{stun}|2|aoe|+stunhit 22; *stn blades 15
Flat on the Floor{stun2}|2|stun|*stn stick 30
Cheap Ware{cost}|2|spd|+w_free 20
Thrown Before{lvl}|2|cost|+w_fifth 25
First of the Set{fresh}|2|lvl|*fresh leave 3
Porous{leech}|2|dmg|*bld shield 5
Thin Walls{pen}|2|cm|*sixth bare 8
Stoneware{ph}|2|dmg|*third trap 19`,
mosaic: `
Fine Tesserae{dmg}|2|-|*chl double 10
Room for More{mx}|3|-|+tw_mmax 1
Whole Floor{mx2}|1|mx|+tw_mmax 3; !damage -14
Finished Picture{fu}|3|mx|+tw_mfull 9
Masterpiece{fu2}|1|fu|+tw_mfull 26; %speed -6
Large Tiles{big}|3|-|+tw_mwide 7
Flagstones{big2}|1|big|+tw_mwide 22; !damage -8
Good Mortar{dur}|2|mx|*rest leave 3
Laid in Pairs{two}|1|mx2|+tw_mpair 1; !damage -18
Quick Hands{spd}|2|dmg|*pack hasten 8
Glints{crit}|2|big|*crit bolts 6
Cut Edges{cm}|2|crit|*froz spikes 7
Hearth Tiles{fire}|1|dmg|+conv_cold_fire 100; +ignite 25
Underfloor Fire{fire2}|2|fire|*burn scald 11
Copper Wire{light}|1|dmg|+conv_cold_light 100; +shock 20
Live Floor{light2}|2|light|*shk arc 11
Black Tiles{void}|1|dmg|+conv_cold_void 100; +poison 25
Something Under It{void2}|2|void|*pois mist 11
Icy Floor{frz}|4|dmg|+freeze 5; %damage 5
Black Ice{frz2}|2|frz|*froz nova 12
Ballroom{crowd}|2|big|*pack numb 16
Private Chapel{boss}|2|cm|*rare mark 7
Swept Clean{cull}|2|boss|+cull 5
Bare Stone{exp}|2|crowd|+expose 5
Next Tile{kill}|2|crowd|*kill quick .25
Holy Water{sip}|2|exp|*kill sip 3
Nothing to Spare{cost}|2|spd|+w_free 20
By Heart{lvl}|2|cost|*sixth star 17
Foundation Stone{fresh}|2|lvl|*full stick 15
Thirsty Grout{leech}|2|dmg|*froz mend 2
Sharp Corners{pen}|2|cm|*sick bare 8
Winter Garden{co}|2|dmg|*still frz 0.6
Trodden Smooth{sm}|2|co|*move swell 13
Loose Tile{st}|2|big|+stunhit 20; *stn frz 0.6`,
joinery: `
Gold Dust{p}|4|-|+a_join 1
Thick Gold{b}|1|p|+a_join 5; %life -5
Steady Hand{m}|2|-|*tied sip 4
No Time to Dry{s}|2|p|*tied hasten 16
Order of Work{cd}|2|s|*rare quick 0.4
Hot Gold{fi}|2|p|*tied scald 96 fire
Cold Gold{co}|2|p|*tied numb 16 cold
Bright Gold{li}|2|fi|*tied arc 66 light
Dark Gold{vo}|2|co|*tied wither 35 void
Gold and Iron{ph}|2|fi|*tied gash 96 phys
Fine Brush{c}|2|s|*crit tie 14
Finer Brush{cm}|2|c|*tied double 91
Round the Bench{mv}|2|m|*move tie 19
Sound Joints{l}|2|-|*tied mend 2
Backing Plate{ar}|2|l|*hurt brace 8
Light Touch{ev}|2|l|+dodge 2
Clear Glaze{w}|2|l|*crit shield 5
Closing Up{r}|2|l|*rest mend 2
Fired Hard{res}|2|ar|*tied shield 5
Signed Below{x}|1|b|+w_tie 20`,
};
