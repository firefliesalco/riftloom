/** Trees of the skills that came with The Golden Seam. Same notation as spec5.ts */
export const NEWER17: Record<string, string> = {
brokenurn: `
Heavy Clay{dmg}|5|-|%damage 12 spell
More Pieces{sh}|4|-|+tw_usherd 1
Gone to Pieces{sh2}|1|sh|+tw_usherd 5; !damage -16
Homesick{bk}|3|sh|+tw_uback 10
All of It Back{bk2}|1|bk|+tw_uback 34; %speed -8
Never Learns{ag}|2|bk|+tw_uagain 45
Whole for a Moment{ag2}|1|ag|+tw_uagain 130; !damage -10
A Second Urn{two}|1|sh2|+extra 1; !damage -34
Wide Throw{aoe}|4|-|%aoe 10
Quick Wheel{spd}|4|sh|%speed 7 spell
Sharp Rims{crit}|4|sh|%crit 20
Keen as Glass{cm}|3|crit|+critmulti 12
Hot from the Kiln{fire}|1|dmg|+conv_phys_fire 100; +ignite 25
Embers in the Clay{fire2}|2|fire|*burn scald 11
Left in the Snow{cold}|1|dmg|+conv_phys_cold 100; +freeze 14
Frost Cracks{cold2}|2|cold|*froz blades 12
Burial Urn{void}|1|dmg|+conv_phys_void 100; +poison 25
What Was in It{void2}|2|void|*pois mist 11
Splinters{bld}|4|dmg|+bleed 7; %damage 5
Under the Skin{bld2}|2|bld|*bld gash 12
Whole Shelf{crowd}|3|aoe|!damage 2 ?vcrowd
Aimed at One{boss}|3|cm|!damage 5 ?vboss
Swept Up{cull}|2|boss|+cull 5
Bare Clay{exp}|2|crowd|+expose 5
One Less{kill}|2|crowd|*kill quick .25
What It Held{sip}|2|exp|*kill sip 3
Dropped from High{stun}|3|aoe|+stunhit 22
Flat on the Floor{stun2}|2|stun|%damage 14 spell
Cheap Ware{cost}|3|spd|%cost -9
Thrown Before{lvl}|2|cost|%damage 14
First of the Set{fresh}|2|lvl|!damage 6 ?fresh
Porous{leech}|2|dmg|+leech .4
Thin Walls{pen}|3|cm|+pen 3
Stoneware{ph}|3|dmg|%damage 8 phys`,
mosaic: `
Fine Tesserae{dmg}|5|-|%damage 12 spell
Room for More{mx}|3|-|+tw_mmax 1
Whole Floor{mx2}|1|mx|+tw_mmax 3; !damage -14
Finished Picture{fu}|3|mx|+tw_mfull 9
Masterpiece{fu2}|1|fu|+tw_mfull 26; %speed -6
Large Tiles{big}|3|-|+tw_mwide 7
Flagstones{big2}|1|big|+tw_mwide 22; !damage -8
Good Mortar{dur}|3|mx|%duration 14
Laid in Pairs{two}|1|mx2|+tw_mpair 1; !damage -18
Quick Hands{spd}|4|dmg|%speed 7 spell
Glints{crit}|4|big|%crit 20
Cut Edges{cm}|3|crit|+critmulti 12
Hearth Tiles{fire}|1|dmg|+conv_cold_fire 100; +ignite 25
Underfloor Fire{fire2}|2|fire|*burn scald 11
Copper Wire{light}|1|dmg|+conv_cold_light 100; +shock 20
Live Floor{light2}|2|light|*shk arc 11
Black Tiles{void}|1|dmg|+conv_cold_void 100; +poison 25
Something Under It{void2}|2|void|*pois mist 11
Icy Floor{frz}|4|dmg|+freeze 5; %damage 5
Black Ice{frz2}|2|frz|*froz nova 12
Ballroom{crowd}|3|big|!damage 2 ?vcrowd
Private Chapel{boss}|3|cm|!damage 5 ?vboss
Swept Clean{cull}|2|boss|+cull 5
Bare Stone{exp}|2|crowd|+expose 5
Next Tile{kill}|2|crowd|*kill quick .25
Holy Water{sip}|2|exp|*kill sip 3
Nothing to Spare{cost}|3|spd|%cost -9
By Heart{lvl}|2|cost|%damage 14
Foundation Stone{fresh}|2|lvl|!damage 6 ?fresh
Thirsty Grout{leech}|2|dmg|+leech .4
Sharp Corners{pen}|3|cm|+pen 3
Winter Garden{co}|3|dmg|%damage 8 cold
Trodden Smooth{sm}|2|co|!damage 4; %cost 6
Loose Tile{st}|2|big|+stunhit 20`,
joinery: `
Gold Dust{p}|4|-|+a_join 1
Thick Gold{b}|1|p|+a_join 5; %life -5
Steady Hand{m}|3|-|%manaregen 9
No Time to Dry{s}|4|p|%speed 2
Order of Work{cd}|2|s|%cdr 3
Hot Gold{fi}|2|p|%damage 7 fire
Cold Gold{co}|2|p|%damage 7 cold
Bright Gold{li}|2|fi|%damage 7 light
Dark Gold{vo}|2|co|%damage 7 void
Gold and Iron{ph}|2|fi|%damage 7 phys
Fine Brush{c}|3|s|%crit 9
Finer Brush{cm}|2|c|+critmulti 6
Round the Bench{mv}|2|m|%movespeed 4
Sound Joints{l}|3|-|%life 3
Backing Plate{ar}|2|l|%armour 9
Light Touch{ev}|2|l|%evasion 9
Clear Glaze{w}|2|l|%ward 7
Closing Up{r}|2|l|+regen 5
Fired Hard{res}|2|ar|+res_all 2
Signed Below{x}|1|b|!damage 5 ?vboss`,
};
