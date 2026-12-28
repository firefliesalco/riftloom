/** Trees of the skills that had shared one pattern: every point here belongs to its skill. Same notation as spec5.ts */
import './lines.ts';
export const REMADE: Record<string, string> = {
lastskill0: `
Second Ring{trace}|3|-|+tw_lasttrace 9
Hem to Hem{rim}|2|trace|+w_rim 17
Three Rings{casc}|1|rim|+cascade 1; !damage -12
Drawing Pins{pin}|2|rim|*wall stick 26
Good Cloth{costly}|2|trace|+tw_arc_last0 9
Bespoke{besp}|1|costly|%cost 60; +tw_arc_last0 30
Four Threads{thr}|2|costly|+tw_arc_last2 9
Spun Glass{spin}|2|-|*third blades 10
Weather Vane{vane}|2|spin|*move boomer 10
Turned by the Wind{wind}|1|vane|+pull 3
Frost on the Sails{frz}|2|spin|*pack numb 16
Still Air{still}|1|frz|*still frz 0.6
Snapped Stick{snap}|2|frz|*froz spikes 7
Cold Snap{shat}|2|snap|+shatter 25
Fairground{fair}|2|-|+w_many 4
Round Again{again}|1|fair|+w_same 13; %speed -12
Two for a Penny{two}|2|fair|*other hasten 10
Prize Goldfish{prize}|2|two|*rare star 17
Paper Scraps{scrap}|2|again|*kill leave 3
Loose Leaves{leaf}|2|scrap|*frg nova 37
Pinwheel Galaxy{gal}|1|vane|+tw_blades 3; !damage -10
Painted Red{red}|1|snap|+conv_cold_fire 100; +ignite 25
Painted Yellow{yel}|1|snap|+conv_cold_light 100; +shock 25
Shell of Air{shell}|2|thr|+w_shell 5
Child's Hands{child}|2|two|*full nova 13
Breathless{breath}|2|wind|*near quick 0.4
Needlework{ndl}|2|pin|*crit stick 15
Hand-Me-Down{hmd}|2|child|*kill hasten 6
Eye of the Wind{eye}|2|wind|+w_heart 10
Cold Hands{colh}|2|snap|*chl double 10
Last Turn{lst}|1|again|*third again 46
Tangled{tang}|2|costly|+w_tie 20
Ice on the Rail{rail}|2|frz|*rest spikes 25
Night Fair{nite}|1|red|+conv_cold_void 100; +poison 25`,
lastskill1: `
Back Through{trace}|3|-|+tw_lasttrace 9
Double Stitch{twice}|1|trace|+w_back 60
Lockstitch{lock}|2|twice|+w_tie 20
Loose Thread{loose}|2|trace|*wall trap 24
Pulled Hem{pull}|2|loose|+pull 2
Quick Needle{quick}|2|-|+tw_arc_last1 9
Running Stitch{run}|2|quick|+w_rush 4
Overlocker{over}|1|run|%speed 30; !damage -14; *sixth stick 33
Pinking Shears{pink}|2|run|*crit blades 8
Buttonhole{butt}|2|quick|+w_heart 10
Bias Cut{bias}|1|butt|+tw_spiral 1
Cold Iron{iron}|2|-|*chl double 10
Frozen Seam{froz}|2|iron|*froz bolts 6
Ripped Open{rip}|1|froz|+shatter 35
Snowed Under{snow}|2|iron|*pack numb 16
Fray{fray}|2|snow|*sixth gash 22
Second Fitting{late}|2|pink|+w_late 6
Moth Holes{moth}|2|fray|*kill leave 3
Darned{darn}|2|moth|*frg mend 2
Black Thread{black}|1|froz|+conv_cold_void 100; +poison 25
Hot Needle{hot}|1|froz|+conv_cold_fire 100; +ignite 25
Wide Seam{wide}|1|bias|+extra 1; !damage -18
Off the Peg{peg}|2|darn|*brim again 21
Alterations{alt}|2|late|*other swell 20
Dropped Stitch{drop}|2|loose|*weak nova 16
Embroidery{embr}|2|rip|*emb double 60
Thimble{thim}|2|butt|*hurt brace 6
Pattern Cut{patt}|1|over|+w_same 13; %speed -10
Seam Allowance{allo}|2|lock|*tied bare 5
Cross-Stitch{crs}|2|run|*far lance 13
Hemmed In{hemm}|2|pull|*near shove 4
Silver Thread{silv}|1|black|+conv_cold_light 100; +shock 25
Tailor's Chalk{chal}|2|quick|*full mark 7
Winter Coat{coat}|2|snow|*still shield 4`,
undertowskill0: `
Second Current{trace}|3|-|+tw_undertowtrace 9
Rip Tide{pull}|2|trace|+pull 2
Drag Under{drag}|2|pull|*pack rift 11
Whirlpool{stop}|1|drag|%projspeed -70; %aoe 25; +w_heart 20
Long Water{long}|2|trace|+tw_arc_undertow0 9
Swim Parallel{par}|1|long|+proj 1; !damage -18
Wide Mouth{wide}|2|long|+tw_arc_undertow2 9
Live Wire{wire}|2|-|*shk arc 7
Static on the Water{stat}|2|wire|*sixth jolt 10
Eel{eel}|1|stat|+tw_link 60
Bad Conductor{cond}|2|wire|*pack tie 21
Salt Bridge{salt}|2|cond|*shk mind 23
Undertow{under}|2|-|*other draw 4
Out of Your Depth{depth}|2|under|*far numb 16
Lost at Sea{lost}|1|depth|+tw_follow 1; !damage -8
Flotsam{flot}|2|under|*kill leave 3
Jetsam{jet}|2|flot|*frg spikes 37
Breaking Up{det}|1|jet|+tw_detonate 90
Cold Current{cold}|1|stat|+conv_light_cold 100; +freeze 15
Night Swim{night}|1|stat|+conv_light_void 100; +poison 25
Lifebelt{belt}|2|depth|*near shield 5
Red Flag{flag}|2|salt|*rare bare 8
Second Wave{wave}|2|det|*rest swell 20
Beachcomber{beach}|2|wave|*weak nova 16
Riptide{rip}|2|pull|*run numb 16
Buoy{buoy}|2|belt|*still swell 11
High Voltage{volt}|2|stat|*crit bolts 6
Shipping Lane{lane}|1|par|*third boomer 30
Whirl and Whorl{whor}|1|stop|*rest quake 40
Messages in Bottles{bott}|2|flot|*wall leave 3
Conductor{duct}|2|cond|*tied nova 10
Moon Pull{moon}|2|flag|+w_late 6
Tide Table{tabl}|2|wave|*third hasten 10
Storm Drain{drai}|2|beach|*kill sip 2`,
undertowskill1: `
Far Bank{trace}|3|-|+tw_undertowtrace 9
Both Banks{leap}|1|trace|+w_leap 40
Mark Twain{mark}|2|trace|*rare mark 7
Plumb Line{plumb}|2|mark|+w_heart 10
Dead Centre{dead}|1|plumb|%aoe -40; !damage 26; *lone stun 0.6
Light Lead{light}|2|-|+tw_arc_undertow1 9
Nothing on the Line{free}|2|light|+w_free 20
By Hand{hand}|1|free|%cost -60; !damage -10; *third again 46
Wide Sounding{wide}|2|light|+tw_arc_undertow2 9
Ripples{rip}|2|wide|+w_rim 17
Ring After Ring{ring}|1|rip|+cascade 1; !damage -10
Struck Bottom{bot}|2|-|*full quake 13
Silt{silt}|2|bot|+ground 1.5
Stirred Up{stir}|1|silt|+groundburst 60
Sparks Below{sparks}|2|bot|*shk star 9
Depth Charge{charge}|2|sparks|*kill trap 12
Second Weight{two}|1|charge|+extra 1; !damage -20
Long Drop{late}|2|dead|+w_late 6
Full Fathom{fath}|2|stir|*chl double 10
Cold Lead{cold}|1|sparks|+conv_light_cold 100; +freeze 15
Hot Lead{hot}|1|sparks|+conv_light_fire 100; +ignite 25
Hauled Up{haul}|2|late|*pack draw 4
Taking Soundings{take}|2|hand|*other hasten 10
Lost Weight{lost}|2|haul|*crit stick 15
Sinker{sink}|2|plumb|*sick stun 0.6
Taut Line{taut}|2|mark|+w_tie 20
Old Charts{char}|2|take|*rest mark 8
Mud and Stars{muds}|2|silt|*wall spikes 21
Live Lead{live}|2|sparks|*shk arc 7
Shallows{shal}|2|wide|*near nova 15
Second Opinion{seco}|1|ring|+w_same 13; %speed -10
Cast Again{cast}|2|haul|*kill quick .2
Weigh Anchor{anch}|2|late|+w_lone 9
Drowned Lead{drow}|1|cold|+conv_light_void 100; +poison 25`,
marrowskill0: `
Loose Teeth{trace}|3|-|+tw_marrowtrace 9
Wisdom Teeth{wis}|2|trace|*sixth stick 18
All of Them{all}|1|wis|+extra 2; !damage -16
Bare Gums{two}|2|trace|+tw_arc_marrow0 9
Clean Jaw{clean}|1|two|+tw_arc_marrow0 26; %cost 30
Slow Chew{slow}|2|-|+tw_arc_marrow3 9
Molar{mol}|1|slow|%speed -25; !damage 16; +w_late 9
Grinding{grind}|2|mol|*stn double 33
Lockjaw{lock}|2|slow|*pack stun 0.6
Headbutt{head}|2|lock|*near shove 4
Canines{can}|2|-|+tw_arc_marrow2 9
Bite Marks{bite}|2|can|*crit gash 19
Root Canal{root}|1|bite|+twicecrit 18; !damage -5
Bleeding Gums{gum}|2|bite|*bld nova 8
Bone Meal{meal}|2|lock|*kill grit 25
Ground Down{ground}|2|grind|+ground 1.5
Broken Crown{crown}|2|gum|*wall quake 23
Echoing Skull{echo}|1|crown|+aftershock 40; !damage -8
Gold Teeth{gold}|2|wis|*rare again 22
Marrow{mar}|2|meal|*bld mend 2
Rotten{rot}|1|root|+conv_phys_void 100; +poison 30
Filled With Lead{lead}|1|root|+conv_phys_fire 100; +ignite 30
Four at a Time{four}|2|head|+w_many 4
Underbite{under}|1|four|+w_back 60
Milk Teeth{milk}|2|two|*full gash 19
Tooth and Nail{nail}|2|can|*near double 14
Cavity{cavi}|2|clean|+w_heart 10
Open Wide{open}|2|slow|+w_rim 17
Crumbs{crum}|2|meal|*kill leave 3
Biting Cold{cold}|1|lead|+conv_phys_cold 100; +freeze 15
Dentures{dent}|2|gold|*third blades 10
Toothache{ache}|2|lock|*stn linger 1.5
Second Helping{help}|2|grind|*rest swell 20
Fragile Smile{smil}|2|crown|*frg quake 24`,
marrowskill1: `
Second Needle{trace}|3|-|+tw_marrowtrace 9
Nerve{nerve}|2|trace|*crit jolt 9
Every Nerve{every}|1|nerve|+tw_rehit 1; !damage -12
Vertebrae{chain}|2|-|+chain 1
Full Spine{full}|1|chain|+chain 4; !damage -20
Linked{link}|2|chain|+tw_arc_marrow1 9
Slipped Disc{slip}|2|link|*wall stun 0.6
Lumbar{slow}|2|-|+tw_arc_marrow3 9
Local Anaesthetic{num}|2|slow|*lone numb 16
Bedside Manner{bed}|1|num|%speed -25; !damage 26; +w_lone 20
Fine Point{fine}|2|trace|+tw_arc_marrow2 9
Tapped{tap}|2|fine|*crit gash 19
Tapped Dry{dry}|1|tap|+blood 1; !damage 14
Fluid{fluid}|2|tap|*bld mend 2
Shivers{shiv}|2|nerve|+tw_grow 9
Pins and Needles{pins}|2|slip|*sixth stick 18
Reflexes{ref}|2|num|*hurt lance 19
Knee Jerk{knee}|1|ref|*near again 33
Tied Up{tie}|2|full|+w_tie 20
Relapse{rel}|2|fluid|+w_late 6
Bone Conduction{bone}|1|shiv|+conv_phys_light 100; +shock 30
Cold Hands{cold}|1|shiv|+conv_phys_cold 100; +freeze 15
Splinters{spl}|2|pins|*emb double 60
Next, Please{next}|2|rel|*kill hasten 6
Sciatica{scia}|2|chain|*far arc 9
Stitch in the Side{stit}|2|shiv|*run gash 19
Spinal Tap{spin}|2|dry|*kill mend 2
Whiplash{whip}|2|link|+w_leap 33
House Call{call}|2|bed|+w_heart 10
Second Diagnosis{diag}|2|nerve|*sick bare 6
Bone Chips{chip}|2|spl|*crit leave 3
Triage{tria}|2|rel|*weak double 15
Infection{infe}|1|cold|+conv_phys_void 100; +poison 30
Charts and Graphs{graf}|2|next|*rare mark 7`,
silverprintskill0: `
Mirror Wave{trace}|3|-|+tw_silverprinttrace 9
Mirror Image{back}|1|trace|+w_back 60
Triple Exposure{same}|1|back|+w_same 13; %speed -14
Good Film{costly}|2|trace|+tw_arc_silverprint0 9
Large Format{large}|1|costly|%cost 80; +extra 1
Odd Prints{odd}|2|costly|+tw_arc_silverprint3 9
Contact Sheet{sheet}|2|odd|+w_many 4
Dark Room{dark}|2|-|+w_shine 10
Red Light{red}|2|dark|*glw hasten 9
Developer{dev}|2|dark|+w_late 6
Stop Bath{stop}|2|dev|*sixth numb 16
Fixer{fix}|1|stop|*rare stun 0.6
Ghosts{ghost}|2|-|*kill shade 8
Moved During Exposure{mov}|2|ghost|*run double 19
Blur{blur}|1|mov|+dodge 5
Long Exposure{long}|2|ghost|*still swell 11
Double Vision{dbl}|2|long|*third again 26
Lens Flare{flare}|2|sheet|*far lance 13
Hex Print{hex}|2|fix|*hexd wither 22
Sunlit{sun}|1|dbl|+conv_void_light 100; +shock 30
Cyanotype{cya}|1|dbl|+conv_void_cold 100; +freeze 15
Torn Prints{torn}|2|flare|*wall leave 3
Burned In{burn}|2|torn|*frg spikes 37
Negative Space{neg}|2|hex|+w_rim 17
Negatives{nega}|2|large|*crit wither 14
Flash Powder{flas}|2|red|*fresh nova 20
Album{albu}|2|sheet|*other swell 20
Retouched{reto}|2|dev|*weak double 15
Silver Tray{tray}|2|fix|+w_tie 20
Say Cheese{chee}|2|odd|*full mark 7
Subject Too Close{clos}|2|flare|*near shove 4
Old Film{film}|1|cya|+conv_void_fire 100; +ignite 30
Crowd Scene{crow}|2|neg|*pack infect 2
Second Roll{roll}|2|dbl|*brim hasten 7`,
silverprintskill1: `
Dark Centre{trace}|3|-|+tw_silverprinttrace 9
The Rim Is Lit{rim}|2|trace|+w_rim 17
Pinhole{pin}|1|rim|%aoe 45; !damage -10; *wall double 51
Inside the Box{in}|2|trace|*near rift 9
Shutter{shut}|2|-|+tw_arc_silverprint1 9
Burst Mode{burst}|1|shut|%speed 30; !damage -14; +w_fifth 30
Sharp Shutter{sharp}|2|shut|+w_rush 4
Odd One Out{odd}|2|sharp|+tw_arc_silverprint3 9
Upside Down{turn}|1|-|+w_turn 14
Four Plates{four}|2|turn|*sick double 24
Inverted{inv}|2|turn|*other shove 4
Projection{proj}|2|inv|*pack lance 15
Magic Lantern{lan}|1|proj|+cascade 1; !damage -8
Curtain{cur}|2|in|*near brace 8
Behind the Curtain{beh}|2|cur|*calm swell 12
Silver Dust{dust}|2|four|*third leave 3
Halide{hal}|2|dust|+fragmix 14
Print to Order{ord}|2|odd|*rare again 22
Focal Point{foc}|2|pin|*lone mark 8
Shades of Grey{grey}|2|beh|*kill shade 8
Whitewashed{white}|1|four|+conv_void_light 100; +shock 30
Overexposed{overx}|2|ord|*full jolt 9
Souvenir{souv}|2|lan|+w_shell 5
Fade{fade}|2|grey|*hexd hexon 2
Dust on the Lens{lens}|2|dust|*frg nova 37
Aperture{aper}|2|rim|+w_heart 10
Tripod{trip}|2|beh|*still brace 8
Wide Angle{angl}|2|pin|*pack numb 16
Double Take{take}|2|burst|+w_same 7
Red-Eye{redi}|1|white|+conv_void_fire 100; +ignite 30
Unflattering{unfl}|2|foc|*weak star 17
Developed Overnight{over}|2|in|+w_late 6
Blind Spot{blin}|2|proj|*sixth mist 9
Strip of Four{strip}|2|souv|*third blades 10`,
tithehourskill0: `
Second Payment{trace}|3|-|+tw_tithehourtrace 9
With Interest{late}|2|trace|+w_late 6
Compound Interest{comp}|1|late|*sixth quake 29; !damage 6
Final Notice{final}|2|late|*weak star 17
Prompt Payer{fast}|2|-|+tw_arc_tithehour0 9
Before the Bell{bell}|1|fast|%speed 40; !damage -16
In Instalments{inst}|2|bell|+w_fifth 25
First in Line{first}|2|fast|+tw_arc_tithehour2 9
Priority{prio}|2|first|*fresh swell 13
Old Debts{old}|2|-|+tw_arc_tithehour3 9
Written in Ash{ash}|2|old|+ground 1.5
Called In{call}|1|ash|+groundburst 60
Bailiffs{bail}|2|old|*rare mark 7
Seizure{seize}|2|bail|*pack draw 4
Two Collectors{two}|1|seize|+extra 1; !damage -20
Hot Coin{coin}|2|ash|*burn double 10
Loose Change{change}|2|coin|*kill leave 3
Everybody Owes{all}|2|two|+w_leap 33
In Person{pers}|2|prio|+w_heart 10
Bankrupt{bank}|2|change|*kill bolts 6
Struck by Hand{hand}|1|coin|+conv_fire_phys 100; +bleed 30
Bad Blood{bad}|1|coin|+conv_fire_void 100; +poison 30
Rebate{reb}|2|inst|*third sip 4
Written Off{off}|2|final|+w_over 60
Overdue{overd}|2|final|*sick wither 22
Receipts{rece}|2|reb|*sixth leave 2
Collector's Rounds{roun}|2|seize|*far star 14
Broken Seal{seal}|2|bail|*crit bare 7
Payment in Kind{kind}|2|hand|*burn gash 14
Grace Period{grac}|2|first|*rest swell 20
Tolled Twice{twic}|1|comp|+echo 1; !damage -32
Fine Print{fine}|2|pers|+w_lone 9
Ledger Dust{ledg}|2|ash|*frg scald 43
Frozen Assets{asse}|1|bad|+conv_fire_cold 100; +freeze 15`,
tithehourskill1: `
Crossing Hands{trace}|3|-|+tw_tithehourtrace 9
Midnight{mid}|1|trace|+tw_detonate 100
Minute to Midnight{min}|2|mid|*weak quake 16
Hour Hand{hour}|2|trace|+w_rim 17
Second Place{sec}|2|-|+tw_arc_tithehour1 9
Late Again{late}|2|sec|*rest swell 20
Overtime{over}|1|late|%duration 50; !damage -10; *third again 46
Long Hours{long}|2|late|%duration 14; +ground 1
Pocket Watch{foll}|1|sec|+tw_follow 1; !damage -8
On My Desk{desk}|2|foll|*near scald 21
Red Pencil{pen}|2|-|*burn double 10
Crossed Out{cross}|2|pen|*crit lance 13
Paper Fire{paper}|2|pen|*kill pool 6
Ashes{ash}|2|paper|*pack leave 3
Burnt Drafts{draft}|2|ash|*frg stick 43
Two Deadlines{two}|1|hour|+proj 1; !damage -18
Same Day{same}|2|two|+w_tie 20
Extension{ext}|2|over|*burn linger 1.5
Stop the Clock{stop}|1|cross|*rare stun 0.6
Cold Sweat{cold}|1|cross|+conv_fire_cold 100; +freeze 15
Lights Out{dark}|1|cross|+conv_fire_void 100; +poison 30
Panic{panic}|2|desk|*hurt hasten 10
Handed In{hand}|2|min|*kill mind 23
Peer Review{peer}|2|same|*sixth bare 8
Crunch Time{crun}|2|sec|*brim hasten 7
Reminder{remi}|2|hour|*third mark 8
Shredder{shre}|2|draft|*sixth blades 14
Paper Trail{trai}|2|paper|*run leave 2
Final Draft{fina}|2|min|*rare swell 16
Ink Runs{inkr}|2|pen|*sick wither 22
Tied Hands{tied}|2|same|*tied double 14
Coffee Break{coff}|2|desk|*rest sip 6
Bell at Noon{noon}|2|hand|*kill nova 11
Lightning Deadline{ligh}|1|dark|+conv_fire_light 100; +shock 30`,
vesperbell: `
Overtones{over}|2|-|+w_rim 17
Double Peal{peal}|1|over|+echo 1; !damage -30
Change Ringing{ring}|2|peal|*other hasten 10
Carillon{car}|1|ring|+w_turn 14
Copper Arc{arc}|2|-|+shock 18; +shockblast 2
Lightning Rod{rod}|2|arc|*shk star 9
Storm Warning{storm}|2|rod|*pack jolt 10
Tolling Knell{knell}|1|arc|+conv_light_void 50; +cull 6
Funeral Peal{fun}|2|knell|*kill shade 8
Reverberation{after}|2|over|+aftershock 14
Never Quite Stops{same}|1|after|+w_same 13; %speed -12
Quiet Before{seal}|1|after|+seals 1; !damage -6
Hush{hush}|2|seal|*still swell 11
Evensong{even}|2|-|*calm shield 5
Choir Loft{loft}|2|even|*calm star 14
Clapper{clap}|2|loft|*near stun 0.6
Cracked Rim{crack}|2|clap|*sixth stick 18
Bell Ropes{rope}|2|ring|+w_tie 20
Pull Together{pull}|2|rope|*tied draw 4
Bronze Dust{dust}|2|crack|*kill leave 3
Tuning{tune}|2|storm|*full bare 7
Great Bourdon{bour}|1|hush|%speed -30; !damage 26; *third quake 33
Hand Bells{hand}|1|same|%aoe -30; %speed 25; +w_rush 5
Frost on Bronze{cold}|1|knell|+conv_light_cold 100; +freeze 15
Last Bell{last}|2|fun|*weak nova 16
Echo Chamber{cham}|2|after|*wall double 25
Matins{mati}|2|loft|*fresh swell 13
Tuning Fork{fork}|2|tune|*crit arc 9
Silver Tongue{tong}|2|clap|+w_heart 10
Ringers Below{belo}|2|rope|*kill hasten 6
Tower in a Storm{towe}|2|storm|*shk bolts 6
Late Service{serv}|2|even|+w_late 6
Answering Tower{answ}|1|car|+w_leap 60; !damage -6
Deaf Bell{deaf}|2|crack|*stn wither 22
Ember Bell{embe}|1|cold|+conv_light_fire 100; +ignite 30`,
clapperstrike: `
Cracked Bell{crack}|2|-|+aftershock 14
Split From Top to Bottom{split}|1|crack|+extra 2; !damage -20
Hot Pour{forge}|1|crack|+conv_phys_fire 60; +ignite 30
Thunder Tongue{thun}|1|crack|+conv_phys_light 60; +shock 30
Off the Yoke{yoke}|2|-|*third shove 4
Swing Through{swing}|2|yoke|*move swell 13
Full Circle{circ}|1|swing|+w_back 60
Rung Twice{twice}|1|yoke|+echo 1; !damage -32
Head Ringing{head}|2|-|+stunhit 20; *full stun 0.6
Deafened{deaf}|2|head|*stn double 33
Broken Guard{guard}|2|deaf|*stn bare 8
Silence After{quell}|1|guard|*stn wither 22; +cull 5
Iron Filings{iron}|2|deaf|*kill leave 3
Magnetised{mag}|2|iron|*frg draw 4
Struck Square{heart}|2|split|+w_heart 10
Cast in One Piece{one}|1|heart|%speed -30; !damage 24; +w_fifth 40
Church Mouse{mouse}|2|swing|*full gash 19
Congregation{cong}|2|head|+w_many 4
Answering Bell{ans}|2|cong|*pack again 22
Foundry Heat{heat}|2|forge|*burn quake 8
Spark Off Iron{spark}|2|thun|*shk stick 9
Heavy Rope{rope}|2|guard|*rare tie 21
Bell Ringer's Arm{arm}|2|circ|*near brace 8
Aftertone{late}|2|twice|+w_late 6
Bronze Splinters{spli}|2|crack|*crit spikes 13
Cold Forge{cold}|1|thun|+conv_phys_cold 100; +freeze 15
Peal{peal}|2|yoke|*third nova 18
Belfry{belf}|2|arm|*still quake 16
Bell Jar{jar}|2|mouse|+w_tie 20
Whole Weight{whol}|2|one|*weak double 15
Ground Tremor{trem}|2|heat|+ground 1.5
Hammer Song{song}|2|late|*sixth hasten 6
Bystanders{byst}|2|cong|+w_rim 17
Second Swing{swin}|2|circ|*kill again 22`,
tideline: `
Foam{foam}|2|-|*chl pool 6
Double Surge{surge}|1|foam|+echo 1; !damage -30
Seventh Wave{sev}|2|surge|*sixth nova 15
Undertow{under}|2|foam|+pull 2
Dragged Out{drag}|2|under|*pack rift 11
Frozen Surf{frost}|2|-|+freeze 7; +shatter 12
Pack Ice{pack}|2|frost|*froz spikes 7
Icebreaker{brk}|1|pack|*froz double 17; *froz quake 14
Sea Fret{fret}|2|frost|*pack numb 16
Abyssal{abyss}|1|frost|+conv_cold_void 60; +poison 28
Things Washed Up{wash}|2|abyss|*kill mist 6
Slack Water{slack}|2|-|*rest swell 20
High Water{high}|1|slack|+extra 1; !damage -14
Both Shores{back}|1|high|+w_back 60
Pebbles{peb}|2|slack|*wall leave 3
Shingle{shing}|2|peb|*frg stick 43
Salt Spray{spray}|2|fret|*crit bolts 6
Sting{sting}|2|spray|*crit bare 7
Low Tide{low}|2|back|*brim hasten 7
Spring Tide{spr}|1|low|%cost 60; +w_same 25
Castaway{cast}|2|drag|+w_lone 9
Driftwood{drift}|2|shing|+w_shell 5
Lighthouse{house}|2|sting|*far lance 13
St Elmo{elmo}|1|abyss|+conv_cold_light 100; +shock 30
Ebb{ebb}|2|sev|+w_late 6
Breaker{brea}|2|sev|*far shove 4
Tidal Memory{memo}|2|slack|+w_many 4
Crosscurrent{cros}|1|back|+w_turn 14
Ice Floe{floe}|2|pack|*chl stick 15
Smuggler's Cove{cove}|2|house|*wall trap 24
Sea Glass{glas}|2|peb|*third leave 3
Kelp{kelp}|2|under|+w_tie 20
Storm Petrel{petr}|2|elmo|*shk arc 7
Beach Fire{fire}|1|abyss|+conv_cold_fire 100; +ignite 30
Neap Tide{neap}|2|low|*dry sip 4`,
meridianarc: `
Brass Fittings{pin}|2|-|*wall stick 26
Twin Needles{twin}|1|pin|+proj 2; !damage -20
Set Square{square}|1|twin|+split 3; !damage -10
Long Sight{sight}|2|-|+farshot 18
Horizon Line{hor}|2|sight|*far lance 13
Here Be Monsters{here}|2|hor|*far mark 6
Pole Star{star}|1|sight|+conv_void_cold 55; +homing 1
Northern Lights{north}|2|star|*chl arc 7
Forked Road{forked}|1|pin|+fork 1; !damage -6
Round Trip{ret}|1|forked|+ret 1; !damage -10
Circumnavigation{circ}|1|ret|+ring 1; +proj 2; !damage -12
Fixed Point{fix}|2|-|+embed 9
Triangulation{tri}|2|fix|+embedpack 4
Off the Map{off}|1|tri|+embedjump 1; +embedfrag 1
Sealed Orders{hold}|2|fix|+hold 14
Drawn Bearing{bear}|1|hold|+holdself 1; !damage -5
Meridian Lines{lines}|2|north|*pack tie 21
Compass Rose{rose}|2|circ|*third star 19
Magnetic{mag}|1|rose|+frag 1; +fraggather 3
Survey Marks{surv}|2|off|*emb bare 8
Dead Reckoning{dead}|2|here|*rare again 22
Doldrums{dol}|2|bear|*rest swell 20
Trade Winds{trade}|2|square|*move hasten 7
Sun Line{sun}|1|star|+conv_void_fire 100; +ignite 30
Landfall{land}|2|trade|*kill nova 11
Plotting Pins{plot}|2|tri|*emb arc 40
True North{true}|2|star|+w_lone 9
Lee Shore{lee}|2|here|*wall numb 16
Uncharted{unch}|2|surv|*full wither 22
Sextant{sext}|2|sight|*crit star 14
Second Voyage{voya}|2|ret|*third again 23
Ink of the Deep{inkd}|2|lines|*chl mist 9
Ship's Log{log}|2|land|*kill mind 23
Flat Calm{flat}|2|dol|*calm swell 12
Storm Line{stor}|1|sun|+conv_void_light 100; +shock 30`,
moltenseal: `
Wax Drips{drip}|2|-|*third leave 3
Double Seal{double}|1|drip|+echo 1; !damage -32
Read Aloud{read}|2|double|*sixth jolt 10
Burning Letters{cinder}|2|-|+ignite 15; +igniteblast 2
Whole Archive{arch}|2|cinder|*burn pool 6
Book Burning{book}|1|arch|+groundburst 70; +ground 1
Black Wax{black}|1|cinder|+conv_fire_void 60; +poison 30
Poison Pen{penp}|2|black|*pois wither 22
Branded{brand}|2|-|+expose 4
Royal Seal{royal}|1|brand|*rare stun 0.6; +cull 5
Signed{sign}|2|royal|*rare mark 7
In Triplicate{trip}|2|brand|+w_fifth 25
Sealed Shut{shut}|2|trip|*pack tie 21
Return to Sender{ret}|2|sign|+w_leap 33
Slow to Set{late}|2|read|+w_late 6
Set Hard{hard}|2|late|*stn quake 27
Great Seal{great}|1|shut|%speed -30; !damage 24; +w_heart 14
Small Seals{small}|1|double|%aoe -35; %speed 30; +w_rush 5
Ribbon{rib}|2|drip|*frg nova 37
Mixed Wax{mix}|1|rib|+fragmix 30
Wax Tablet{tab}|2|hard|*still swell 11
Letter Opener{open}|2|ret|*crit gash 19
Burnt Fingers{fing}|2|arch|*burn mend 2
Cold Wax{cold}|1|black|+conv_fire_cold 100; +freeze 15
Express{expr}|2|small|*other hasten 10
Sealing Knife{knif}|2|open|*crit double 12
Hot Off the Press{pres}|2|cinder|*fresh pool 15
Footnotes{foot}|2|rib|*kill leave 3
Postscript{post}|2|late|+aftershock 14
Coat of Arms{arms}|2|great|*rare brace 9
Registered Mail{regi}|2|ret|*far mark 6
Watermark{wate}|2|cold|*chl nova 9
Wet Signature{wets}|2|sign|*full scald 25
Stamped Out{stam}|2|shut|*tied quake 13
Bad News{badn}|2|penp|*weak infect 2`,
waxeffigy: `
Whole Household{host}|2|-|+minions 1; !damage -7 minion
Crowded House{crowd}|1|host|+minions 3; !damage -24 minion
Family Portrait{fam}|1|host|+minions -2; !damage 45 minion
Dripping{melt}|2|-|+minionexplode 16
Remoulded{again}|1|melt|+echosummon 12
Puddles{pud}|2|melt|*kill pool 6
Tallow{tallow}|1|-|+ignite 30; +prolif 2
Wick{wick}|2|tallow|*burn double 10 minion
Burning at Both Ends{both}|1|wick|%minionspeed 35; %minionlife -35
Guttering{gutt}|2|wick|*burn nova 8
Death Mask{mask}|2|again|*rare bare 8
Good Likeness{like}|2|fam|+minionyou 12
Sealed Lips{lips}|2|mask|*rare stun 0.6
Warm Hands{warm}|2|tallow|*burn mend 2
Hot Wax{hot}|2|pud|*sixth scald 25
Fingerprints{print}|2|hot|*sixth stick 18
Hollow Inside{holl}|2|crowd|*sixth venom 2
Pins{pins}|2|like|*weak gash 23
Doll's House{doll}|2|print|+w_tie 20
Cold Wax{cold}|1|gutt|+conv_fire_cold 100; +freeze 20
Black Candle{black}|1|gutt|+conv_fire_void 100; +poison 40
Drippings{drip}|2|holl|*kill leave 3
Candle Clock{clock}|2|both|+w_late 6
Vigil{vigil}|2|warm|*kill brace 8
Tallow Smoke{smok}|2|warm|*burn mist 7
Second Mould{moul}|2|again|+echosummon 6
Votive{voti}|2|vigil|*still swell 11
Uncanny{unca}|2|like|*near numb 16
Soft Edges{soft}|2|melt|*kill nova 11
Whole Face{face}|2|mask|*full bare 7
House of Cards{card}|2|doll|*tied gash 14
Wax Wings{wing}|1|both|+conv_fire_light 100; +shock 30
Burned Fingers{fing}|2|hot|*crit scald 22
Drawing Straws{stra}|2|holl|*other again 21`,
lastskill2: `
Chalk Lines{chalk}|2|-|*wall stick 34
Pattern Paper{pat}|2|chalk|*other swell 32
Cut to Fit{cut}|2|pat|+w_swift 13
One Size{one}|1|cut|%speed 14; !damage -6; +w_free 14
Pins in the Mouth{pins}|2|-|*crit stick 19
Thimble{thim}|2|pins|*hurt brace 8
Padded Shoulders{pad}|2|thim|+block 3
Selvage{self}|1|pad|*hurt spikes 96
Running Repair{rep}|2|-|*rest shield 5
Good Lining{lin}|2|rep|*calm sip 4
Warm Coat{coat}|1|lin|*hurt shield 9
Loose Threads{loose}|2|cut|*kill quick 0.4
Tacking{tack}|2|loose|+w_tie 20
Finished Hem{hem}|2|tack|*tied bare 13
Tailor's Dummies{dum}|2|pat|*kill shade 8
Best Suit{suit}|1|one|+a_last0 1
Cold Pins{cold}|2|coat|*pack numb 16
Lucky Button{butt}|2|suit|*third again 35
Cloth Dust{dust}|2|dum|*chl mist 14
Seam Ripper{ripp}|2|tack|*weak gash 29`,
undertowskill2: `
Held Breath{held}|2|-|*rest swell 32
Longer Than You Think{longer}|2|held|*calm hasten 8
Surface{surf}|1|longer|*rest nova 80
Bubbles{bub}|2|-|*third bolts 11
Bright Bubbles{bri}|2|bub|*shk nova 10
Burst{burst}|2|bri|*sixth jolt 13
Undelivered Mail{mail}|2|-|*far spite 21
Dead Letters{dead}|2|mail|*kill leave 3
Wet Ink{ink}|2|dead|*frg double 61
Postmark{mark}|1|ink|+fragmix 14
Pressure{press}|2|held|*near numb 16
The Bends{bends}|2|press|*stn wither 35
Diving Bell{bell}|2|press|*hurt brace 8
Air Line{line}|1|bell|+mindover 10
Free River{riv}|2|longer|+w_free 16
Deep Pockets{pock}|1|riv|+a_undertow0 1
Safety Stop{stop}|2|bends|*near shield 5
Night Post{post}|2|mark|*hexd wither 35
Whirl of Letters{whir}|2|stop|*far draw 4
Ship's Bell{ship}|2|mark|*third stun 0.6`,
marrowskill2: `
Borrowed Rib{rib}|2|-|*near spikes 16
Spare Parts{spare}|2|rib|*kill grit 25
Better Joints{joint}|2|spare|*move hasten 10
Double Jointed{dbl}|1|joint|+dodge 5
Heartbeat{beat}|2|-|*third nova 22
Skipped Beat{skip}|2|beat|*sixth stun 0.6
Racing Heart{race}|2|beat|+w_rush 3
Heart in the Mouth{mouth}|1|race|*desp again 64
Thick Blood{blood}|2|-|*bld mend 2
Transfusion{trans}|2|blood|+w_shell 5
Cold Blood{coldb}|2|blood|*bld numb 16
Bone Splinters{spl}|2|rib|*wall stick 34
Growing Pains{grow}|2|spl|*emb gash 96
Somebody Else's Hands{hands}|1|joint|+minionyou 14
Second Wind{wind}|2|trans|*desp mend 2
Slow Pulse{slow}|1|skip|+a_marrow0 1
Pacemaker{pace}|2|slow|+w_late 5
Funny Bone{funn}|2|dbl|*hurt shove 4
Bone Broth{brot}|2|coldb|*rest mend 2
Phantom Limb{limb}|2|pace|*other shade 8`,
silverprintskill2: `
Dark Room{dark}|2|-|+w_shine 8
Negatives{neg}|2|dark|*glw hasten 11
Kept Too Long{kept}|1|neg|*glw again 40
Fruit Bowl{fruit}|2|-|*third leave 3
Overripe{ripe}|2|fruit|*frg venom 2
Wasps{wasp}|2|ripe|*pois bolts 10
Sitting Very Still{still}|2|-|*still swell 14
Head Clamp{clamp}|2|still|*still brace 8
Do Not Breathe{breath}|1|clamp|*still star 80
Missing Persons{miss}|2|dark|*kill shade 8
Empty Frame{frame}|2|miss|*lone double 27
Lone Sitter{lone}|2|frame|+w_lone 9
Silvering{silv}|2|neg|*crit shield 5
Sharp Focus{focus}|1|silv|+a_silverprint0 1
Retouched{ret}|2|silv|*crit bare 10
Vignette{vig}|2|breath|*near rift 11
Undeveloped{unde}|2|focus|*glw swell 19
Second Sitter{seco}|2|lone|+w_tie 16
Wine Glass{wine}|2|wasp|*sick infect 2
Afterimage{afte}|2|kept|*other mist 14`,
tithehourskill2: `
Hours in the Bank{bank}|2|-|*rest swell 32
Ready Money{ready}|2|bank|*other quick 0.4
Time and a Half{half}|1|ready|*third again 64
Tax Collector{tax}|2|-|*rare mark 10
Paid in Kind{kind}|2|tax|*kill sip 4
Audit{audit}|2|tax|*full bare 10
Late Fees{late}|2|audit|+w_late 5
Midday Heat{noon}|2|-|*burn pool 10
Long Afternoon{long}|2|noon|*burn linger 1.35
Siesta{siesta}|2|long|*calm mend 2
Evening Shift{even}|1|siesta|*calm star 50
Small Hours{small}|2|bank|*weak double 26
Overdraft{over}|1|small|+blood 1; !damage 9
Sundial{dial}|2|noon|*still scald 24
Clocking In{clock}|2|ready|*fresh fury 22
Golden Hour{gold}|1|late|+a_tithehour0 1
Compound{comp}|2|gold|+w_many 3
Hourglass Sand{sand}|2|dial|*kill leave 3
Interest-Free{free}|2|over|+w_free 16
Rush Hour{rush}|2|clock|+w_rush 3`,
};
