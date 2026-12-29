import { treasureStrung } from './puppetContent.ts';
import {treasureTithehour} from "../data/tithehourContent.ts";
import {treasureSilverprint} from "../data/silverprintContent.ts";
import {treasureMarrow} from "../data/marrowContent.ts";
import {treasureUndertow} from "../data/undertowContent.ts";
import {treasureLast} from "../data/lastContent.ts";
import { EXT } from '../leagues/index.ts'; import { ECHO_DEFS, ECHO_KINDS } from '../sim/echoes.ts'; import '../sim/echoes2.ts'; import '../sim/myths.ts'; import { AURAS } from '../sim/chase.ts'; import '../sim/bonds.ts'; import '../sim/turns.ts'; import '../sim/glass.ts';
import './skills.ts'; import { M } from '../core/stats.ts';
import type { EqSlot, Slot } from './items.ts';
export interface Unique { id: string; name: string; base: string; lvl: number; mods: string; lore: string; w: number; boss?: string; /** 0 Unique, 1 Fabled, 2 Mythic */ g: 0 | 1 | 2; /** Rift Tier and Peril it needs before it can drop */ tier?: number; peril?: number; /** the lines it may carry besides its own, and the chance of a third. A copy remembers its own in Item.var, joined by + */ pool?: { id: string; mods: string; /** the group or suit it belongs to */ g?: string }[]; third?: number; /** how many it draws, two unless said otherwise */ lines?: number; /** it draws one from every group instead */ each?: boolean }
export const UNIQUES: Record<string, Unique> = {};
/** base = family_attr ; the tier is picked from level */
export const U = (id: string, name: string, base: string, lvl: number, w: number, mods: string, lore: string, boss?: string) => { M(mods); if (UNIQUES[id]) throw new Error('two Uniques called ' + id); UNIQUES[id] = { id, name, base, lvl, w, mods, lore, boss, g: 0 }; };
const F = (id: string, name: string, base: string, lvl: number, w: number, mods: string, lore: string) => { U(id, name, base, lvl, w, mods, lore); UNIQUES[id].g = 1; };
const Y = (id: string, name: string, base: string, lvl: number, tier: number, peril: number, w: number, mods: string, lore: string) => { U(id, name, base, lvl, w, mods, lore); Object.assign(UNIQUES[id], { g: 2, tier, peril }); };
// weapons
U('cinderchoir', 'Cinderchoir', 'staff_int', 12, 100, 'inc damage 60~100 fire; flat ignite 30; flat igniteblast 8~14; flat prolif 2', 'It hums when something nearby is about to burn.');
U('forkedtongue', 'Forked Tongue', 'wand_int', 10, 100, 'inc damage 50~80 light; flat chain 2~3 spell; more damage -10~0; flat zap 10~20', 'Every truth it tells splits in two.');
U('widowsong', 'Widowsong', 'bow_dex', 14, 100, 'inc wdmg 90~140; flat poison 40~60; flat poisoncloud 2~4; inc damage 30~50 poison', 'Strung with the silk of something that loved its children.');
U('hailmaker', 'Hailmaker', 'bow_dex', 30, 80, 'inc wdmg 110~160; flat conv_phys_cold 100; flat split 3~4 projectile; flat shatter 60', 'Winter fits in a quiver, if you fold it.');
U('gallowsglass', 'Gallowsglass', 'greatsword_str', 26, 80, 'inc wdmg 130~190; flat bleed 50; flat bleedburst 8~14; flat leech 0.6~1', 'It drinks. You merely carry it from table to table.');
U('kingmaker', 'The Last Argument', 'mace_str', 34, 70, 'inc wdmg 150~210; flat aftershock 50~80; inc aoe 20~35; more speed -12', 'Nobody has ever replied to it.');
U('nightneedle', 'Nightneedle', 'dagger_int', 28, 80, 'inc wdmg 100~150; inc crit 60~100; flat twicecrit 12~20; flat insightcrit 20', 'It finds the gap between heartbeats.');
U('boneconductor', "Conductor's Femur", 'wand_int', 22, 80, 'inc damage 60~90 minion; flat minions 2~3; flat minionexplode 25~45; inc minionlife -20', 'The orchestra is always dying to meet you.');
U('starwound', 'Starwound', 'staff_int', 46, 55, 'inc damage 120~170 spell; flat cascade 1 area; flat tw_embers 3 area; inc cost 25', 'The sky remembers where it was cut.', 'pyrelord');
U('emptyhand', 'Emptyhand', 'sword_dex', 38, 60, 'inc wdmg 120~170; inc wspeed 18~28; flat conv_phys_void 50; flat voidmark 12', 'The blade is an absence that learned to cut.', 'hollowking');
U('thunderjaw', 'Thunderjaw', 'axe_str', 20, 85, 'inc wdmg 90~130; flat added_light 12~30 attack; flat stormcall 15~25; flat shock 25', 'The storm bit something it could not swallow.');
U('oathkeeper', 'Worldroot', 'mace_str', 58, 40, 'inc wdmg 180~240; flat extra 3 slam; flat griton 15; more damage 3~5 ?pergrit', 'Pull it from the earth and the earth comes too.', 'rootmother');
// offhand
U('lanternshield', 'Lantern of the Drowned', 'shield_str', 24, 80, 'inc armour 60~100; flat block 6~10; flat frostpulse 2.4; flat res_cold 25~40', 'Hold it up. Something will answer.');
U('seventhpage', 'The Seventh Page', 'focus_int', 30, 75, 'inc damage 50~80 spell; flat echo 1 spell; more damage -18~-10 spell; inc cost 20', 'Read it once. It will read itself again.');
U('brokenhourglass', 'Broken Hourglass', 'focus_int', 40, 60, 'inc duration 50~80; inc damage 50~80 dot; more damage 10~18 dot; inc speed -8', 'The sand falls up now.');
U('quiverthorns', 'Quiver of Regret', 'quiver_dex', 26, 80, 'flat ret 1 projectile; flat pierce 1~2 projectile; inc damage 35~60 projectile', 'You always want them back.');
// helm
U('crownofembers', 'Crown of the Pyre', 'helm_str', 32, 75, 'flat conv_phys_fire 40; inc damage 40~60 fire; flat firetrail 2~3; flat res_cold -20', 'Coronations here were brief.');
U('thirdeye', 'Third Eye, Closed', 'helm_int', 36, 65, 'inc crit 60~90; flat critlife 40~60; flat dotcrit 1; flat ward 40~70', 'It opens for the slowly dying.');
U('packlord', 'Packlord Skull', 'helm_dex', 28, 75, 'flat minions 1~2; inc minionspeed 15~25; more damage 2~3 minion ?perminion', 'The alpha never left.');
U('mindlock', 'Cage of Thought', 'helm_int', 50, 45, 'inc mana 30~50; flat mindover 25~35; inc damage 6~9 ?permana', 'Thoughts go in.', 'seer');
// body
U('hundredstitches', 'Hundred Stitches', 'body_str', 30, 75, 'inc life 14~20; flat phoenix 40; flat regenpct 1~2; flat res_all 10~16', 'Someone kept insisting he was fine.');
U('stormmantle', 'Mantle of Low Skies', 'body_dex', 34, 70, 'inc evasion 80~120; flat stormcall 15~25; inc damage 4~7 light ?perevasion; flat dodge 6~10', 'Rain follows it indoors.');
U('hollowrobe', 'Vestment of the Hollow', 'body_int', 42, 55, 'inc ward 60~90; inc damage 5~8 spell ?perward; flat life -60; flat res_void 20~30', 'Tailored for no one. Fits perfectly.');
U('spiderweave', 'Loomspider Silk', 'body_int', 62, 25, 'flat supports 1; inc ward 40~60; flat res_all 12~18', 'One more thread. There is always one more thread.', 'loom');
U('gravecoat', 'Gravekeeper Coat', 'body_dex', 48, 50, 'flat echosummon 15~25; inc evasion 70~100; inc damage 40~60 minion; flat minionexplode 20', 'The pockets are full of names.', 'hollowking');
// gloves
U('gamblers', "Gambler's Knuckles", 'gloves_dex', 18, 90, 'flat lucky 60~100; inc speed 8~12; flat life 20~50', 'He never lost. He simply stopped.');
U('redhands', 'Red Hands', 'gloves_str', 24, 80, 'flat bleed 30~40; more damage 20~30 bleed; inc speed 1~2 ?near', 'They do not wash.');
U('frostbitten', 'Frostbitten Grips', 'gloves_int', 26, 80, 'flat gain_phys_cold 20~30; flat gain_fire_cold 15~25; flat freeze 12~18; flat shatter 60~100', 'Lose a finger. Gain a season.');
U('sparkfingers', 'Livewire Wraps', 'gloves_int', 34, 65, 'flat zap 20~30; inc shockeff 30~50; flat shockblast 3~4', 'Do not shake hands.');
// boots
U('wanderer', "Wanderer's Debt", 'boots_dex', 16, 90, 'inc movespeed 25~35; inc damage 25~40 ?moving; flat dodge 4~6', 'He walked until the road owed him.');
U('embersteps', 'Embersteps', 'boots_str', 22, 85, 'inc movespeed 18~26; flat firetrail 3~4; inc damage 40~60 ignite', 'Never look back. It is all on fire.');
U('riftwalkers', 'Riftwalkers', 'boots_int', 44, 55, 'inc movespeed 20~28; inc cdr 25~40; flat tw_clone 200 movement; flat voidmark 16', 'One foot in each world. Mind the gap.');
// belt
U('hangmans', "Hangman's Cinch", 'belt_str', 20, 90, 'flat life 50~80; flat cull 8~12; inc damage 30~50 ?vlow', 'It fits everyone eventually.');
U('chargebelt', 'Threefold Cord', 'belt_int', 40, 55, 'flat chargeall 40~60; flat maxfury 1; flat maxinsight 1; flat maxgrit 1', 'Not easily broken.');
U('plaguebelt', 'Quarantine', 'belt_int', 32, 70, 'flat spread 2~3; inc damage 30~50 dot; more damage 1~1.5 ?vperpoison', 'Tie it tight. Tell no one.');
// amulet
U('heartofstorm', 'Heart of the Storm', 'amulet_int', 36, 60, 'inc damage 35~55 light; flat gain_light_cold 15~25; flat stormcall 20~30; flat res_light 20~30', 'Still beating.');
U('eyeofneedle', 'Eye of the Needle', 'amulet_dex', 28, 70, 'flat pierce 2; flat tw_grow 10~16 projectile; inc projspeed 20~30', 'Camels need not apply.');
U('voidpearl', 'Pearl of Nothing', 'amulet_int', 52, 40, 'flat gain_phys_void 15~22; flat gain_fire_void 15~22; flat gain_cold_void 15~22; flat gain_light_void 15~22', 'Look closely. No, closer than that.', 'loom');
U('bloodprice', 'Bloodprice', 'amulet_str', 34, 65, 'flat blood 1; more damage 14~22; more damage 12~20 ?lowlife; flat leech 0.6~1', 'You may pay in instalments.');
U('unity', 'Unity of Threads', 'amulet_int', 66, 18, 'flat level 2; inc auraeff 15~25; flat spirit 30~50', 'Every thread is the same thread.', 'loom');
// rings
U('twinflame', 'Twinflame', 'ring_str', 16, 90, 'inc damage 25~40 fire; flat proj 1 projectile; more damage -8~-4', 'It was one ring, once.');
U('ouroboros', 'Ouroboros', 'ring_void', 42, 55, 'flat chain 1; flat fork 1; inc damage 20~35 projectile', 'It ends where you are standing.');
U('hexring', 'Spite', 'ring_void', 30, 70, 'flat hexmax 1; inc hexeff 15~25; flat hexblast 6~10', 'Wear it on the hand you point with.');
U('coldcomfort', 'Cold Comfort', 'ring_dex', 26, 75, 'more damage 12~18 ?vchilled; inc chilleff 25~40; flat res_cold 20~30', 'Better than none.');
U('kinslayer', 'Kinslayer', 'ring_str', 38, 60, 'more damage 14~22 ?vboss; flat furykill 12~20; flat life 25~45', 'There was only one name on the inside.');
U('surgeband', 'Runaway Pulse', 'ring_int', 34, 65, 'flat surgekill 12; inc damage 30~50 ?surge; inc movespeed 5~10', 'Faster. Faster. Fas');
// built around single skills
U('ironregret', "Farrier's Regret", 'wand_int', 30, 65, 'inc damage 60~90 fire; flat extra 2 sk:kindlebrand; flat tw_kindle 12~20 sk:kindlebrand; flat tw_leapblast 80~140 sk:kindlebrand', 'He only ever meant to mark the horses.');
U('gardener', "The Gardener's Hands", 'gloves_int', 27, 70, 'flat tw_regrow 30~45; flat tw_marrow 2~4; flat extra 1 sk:gravebloom; flat echosummon 8~14', 'Everything he planted came up. That was the trouble.');
U('commonwound', 'The Common Wound', 'amulet_int', 40, 50, 'flat tw_share 25~40; flat extra 2 sk:soultether; flat tw_reknit 3; inc damage 30~50 void', 'What happens to one of us happens to all of us.');
U('cathedral', 'Cathedral Shard', 'focus_int', 38, 55, 'flat tw_facets 2; flat extra 1 sk:riftprism; flat tw_lens 10~25; inc damage 40~60 projectile', 'The window broke. The light did not notice.');
U('homesick', 'Homesick', 'axe_str', 24, 75, 'inc wdmg 110~150; flat tw_catch 160~260; flat chain 2 sk:duskglaive; flat tw_hover .3~.5', 'However far it goes, it is thinking of you.');
U('hoarsethroat', 'The Hoarse Throat', 'helm_str', 36, 60, 'inc armour 50~80; flat tw_uses 2; flat tw_oath 15~30; inc cdr 20~35 sk:oathcry', 'He shouted at the sea until it answered.');
U('tamethunder', 'Tame Thunder', 'amulet_int', 44, 50, 'flat tw_follow 1 orb; flat tw_detonate 180~280 orb; inc duration 30~50 orb; flat shock 15~25', 'It comes when called. It comes when not called, too.');
U('sumofparts', 'The Sum of Its Parts', 'body_str', 42, 50, 'flat tw_golem 55~80 minion; flat minions 1~2; inc life 8~12; inc damage 30~50 minion', 'Many hands. One fist.');
U('tidewheel', 'Tidewheel', 'staff_int', 36, 60, 'inc damage 90~130 cold; flat tw_spiral 3 sk:rimewave; flat tw_icewall 90~150 sk:rimewave; flat freeze 10~16', 'The sea turns. It has to turn on something.');
U('gravityswell', 'The Long Fall', 'ring_void', 48, 45, 'flat extra 1 sk:eventhorizon; flat tw_travel 1 sk:eventhorizon; flat tw_devour .4~.7 sk:eventhorizon; inc damage 25~40 dot', 'You have been falling the whole time.');
U('starmap', "Astronomer's Error", 'helm_int', 45, 50, 'flat extra 2 sk:starfall; more damage -14~-6 sk:starfall; flat tw_embers 3 sk:starfall; inc aoe 15~25 fire', 'One of those was not a star.');
// what Bosses are known by: their own tricks
U('gallowreach', "The Gallowhand's Reach", 'gloves_str', 10, 60, 'flat noose 2~4; inc damage 2~4 ?near; inc armour 40~70', 'Nobody was ever too far away for him.', 'warden');
U('secondgrave', 'The Second Grave', 'body_str', 24, 60, 'flat phoenix 45; flat echosummon 10~16; inc damage 30~50 ?lowlife; inc life 6~10', 'The first one did not hold him.', 'hollowking');
U('caldera', 'Caldera', 'amulet_str', 37, 60, 'flat ground 2~3 area; inc damage 35~55 fire; inc aoe 10~18', 'Set in gold, which had to be poured around it.', 'pyrelord');
U('choirglass', 'Glass from the Choir', 'ring_dex', 50, 60, 'flat frostpulse 2~3; flat gain_phys_cold 10~16; more damage 10~16 ?vfrozen', 'Tap it and somebody answers.', 'seer');
U('quieteye', 'The Quiet Eye', 'helm_dex', 64, 60, 'flat eyestorm 2~4; inc damage 40~60 light; inc evasion 60~90', 'All around it, weather.', 'stormherald');
U('sevenwicks', 'Seven Wicks', 'focus_int', 66, 60, 'flat wicks 5~7; more damage 3~4 ?percandle; inc ward 40~60', 'He counted them every night. He counted them again.', 'tallow');
U('undertread', "The Under-King's Tread", 'boots_str', 68, 60, 'flat erupt 180~280; inc cdr 25~40 movement; inc movespeed 15~22', 'There is a road beneath the road.', 'marrow');
U('ninefoldclutch', 'Ninefold Clutch', 'amulet_int', 70, 60, 'flat clutch 18~28; inc damage 30~50 void; flat pierce 1 projectile', 'She will know if one is missing.', 'ninefold');
U('emptyplate', 'The Empty Plate', 'ring_str', 72, 60, 'more damage 4~6 ?starved; flat cull 5~8; flat leech .3~.5', 'Licked clean, and still held out.', 'hunger');
// for the Still
U('alewife', "Alewife's Girdle", 'belt_str', 26, 80, 'flat bf_charge 40~70; more damage 6~12 ?brew; inc life 12~22', 'Nine hooks, nine bottles, and never a drop for the asking.');
U('lastcall', 'Last Call', 'boots_dex', 40, 80, 'inc movespeed 20~30; flat bf_dur 25~45; more speed 8~13 ?brew', 'Run while it lasts.');
U('glazier', "The Glazier's Grudge", 'gloves_dex', 46, 70, 'flat bf_ring 60~110; inc crit 30~50; inc damage 30~50 ?brew', 'He always throws the empties.');
U('sobriety', 'Sobriety', 'helm_int', 52, 60, 'flat bf_clean 1; flat bf_pow -15~-5; inc ward 40~70', 'All of the evening, none of the morning.');
U('stillborn', 'The Copper Heart', 'body_int', 60, 60, 'flat bf_pow 22~38; inc ward 60~90; flat bf_charge -25~-15', 'Something is always coming to the boil in there.');
// pinnacle foes
U('secondself', 'Second Self', 'amulet_dex', 70, 40, 'flat mirage 25~40; flat echo 1; more damage -18~-10', 'It is a very good likeness. It thinks so too.', 'mirror');
U('glassheart', 'Heart of Glass', 'body_dex', 70, 40, 'inc evasion 90~130; flat dodge 10~16; more damage 25~35 ?fulllife; more taken 8', 'Beautiful, until.', 'mirror');
U('borrowedface', 'The Borrowed Face', 'helm_int', 70, 40, 'inc ward 60~90; flat level 2; flat insightcrit 20; flat chargeall 15~25', 'You recognise the eyes last.', 'mirror');
U('selvedge', 'Selvedge', 'ring_int', 70, 40, 'flat voidmark 7; flat gain_fire_void 12~18; flat gain_cold_void 12~18; flat gain_light_void 12~18; flat gain_phys_void 12~18', 'The edge that keeps the cloth from ending.', 'seam');
U('needle', "Unpicker's Needle", 'dagger_int', 70, 40, 'inc wdmg 130~180; inc crit 70~110; flat pen 12~18; flat twicecrit 15~25', 'Everything comes apart along a line.', 'seam');
U('undertow', 'Undertow', 'gloves_int', 70, 40, 'flat pull 3; flat explode 15~25; more aoe 15~25; inc ward 40~60', 'Hold out your hand. Let them come.', 'seam');
U('frayedcrown', 'Frayed Crown', 'helm_str', 70, 40, 'inc armour 70~110; flat supports 1; more taken 8', 'It was a hundred threads once.', 'spectrum');
U('threeply', 'Three-Ply Cord', 'belt_str', 70, 40, 'flat ailany 1; flat ignite 15~25; flat freeze 10~15; flat shock 15~25; more damage 7~11 ?vailing', 'Fire over ice over thunder, and pull tight.', 'spectrum');
U('loomsend', "Loom's End", 'staff_int', 70, 40, 'inc damage 150~210 spell; flat chain 2; flat cascade 1 area; more speed -12', 'What the last thread was tied to.', 'spectrum');
U('fairweight', 'Fair Weight', 'amulet_str', 70, 40, 'more damage 20~30; flat nocrit 1; flat level 2; inc life 10~16', 'Exactly what it seems. Nothing else in the world is.', 'assayer');
U('grainbygrain', 'Grain by Grain', 'gloves_dex', 70, 40, 'more speed 18~26; more damage -10~-5; flat burst 18~28; inc evasion 60~90', 'He did not notice the hill until he was under it.', 'assayer');
U('thumbscale', 'Thumb on the Scale', 'ring_str', 70, 40, 'flat lucky 40~60; flat cull 6~9; inc rarity 20~35', 'Everyone knew. It weighed the same regardless.', 'assayer');
U('lastcensus', 'The Last Census', 'helm_int', 70, 40, 'flat minions 2~3; more damage 3~5 ?perminion; more damage -15; inc ward 50~80', 'Counted twice. The second number was larger.', 'host');
U('openground', 'Open Ground', 'boots_str', 70, 40, 'inc movespeed 25~35; flat explode 12~20; flat explodepow 3~5; inc armour 60~90', 'Nowhere to lie down, so nobody does.', 'host');
U('mournerbell', "Mourner's Handbell", 'focus_int', 70, 40, 'flat killcast 12~20; flat spread 2; more damage 14~22 dot; inc duration 25~40', 'Rung once for each. Her arm never tired.', 'host');
U('rootless', 'Rootless Heart', 'jewel_int', 70, 60, 'flat rootless 1', 'It never asked where it was planted.', 'whole');
U('longargument', 'The Patient Siege', 'body_str', 70, 60, 'flat u_weary 5~8; inc life 10~15; inc armour 90~130; flat regenpct 1~1.6', 'He won. Nobody else was left who remembered what the wall was for.', 'whole');
U('fivecolours', 'All the Colours There Were', 'ring_int', 70, 60, 'flat u_prism 9~13; flat gain_phys_fire 10; flat gain_fire_void 10; flat gain_light_cold 10; flat res_all 8~12', 'There were five. People have been arguing about the names ever since.', 'whole');
U('singleminded', 'Single-Minded', 'gloves_str', 45, 70, 'flat u_solo 11~15; inc speed 8~12', 'One thing at a time. One thing, all of the time.');
U('heldbreath', 'Everything Thrown at Her', 'boots_str', 40, 70, 'flat u_store 130~190; inc life 6~10; inc movespeed 20~28; inc cdr 10~16 movement', 'She kept it all. She was only waiting to be somewhere else.');
// jewels
U('jw_crown', 'Heart of Embers', 'jewel_str', 30, 40, 'flat igniteblast 4~7; inc damage 15~25 fire', 'Warm to the touch, and then not merely warm.');
U('jw_web', 'Unsnapped Thread', 'jewel_dex', 40, 30, 'flat chain 1 chaining; flat pierce 1 projectile', 'Still taut.');
U('jw_mind', 'Quiet Mind', 'jewel_int', 40, 30, 'inc cdr 12~18; inc damage 25~40 trigger', 'It thinks for you.');
U('jw_grave', 'Name on a Stone', 'jewel_int', 35, 35, 'flat minions 1; inc damage 15~25 minion', 'It might be yours.');

U('lodestar', 'Lodestar', 'jewel_dex', 32, 85, 'flat lodestar 1', 'Two of them were found a mile apart, each pointing at the other.');
U('kinstone', 'Kinstone', 'jewel_str', 40, 85, 'flat kinstone 1', 'Break it, and both halves grow.');

// ------------------------------------------------------------------ Fabled: rare from level 45 on. Each one is a reason to build something
F('sharedfever', 'Gift of the Pesthouse', 'gloves_int', 58, 50, 'flat u_self 9~13; flat ignite 20; flat shock 20; flat poison 20; inc duration 20~30', 'She never caught anything she did not mean to pass on.');
F('slowteeth', 'The Slow Teeth', 'amulet_dex', 62, 50, 'flat u_dothit 1; more damage 28~38 dot; inc duration 18~28; flat res_all 8~12', 'It does not bite. It has simply never let go.');
F('bottomless', 'The Bottomless Cask', 'belt_int', 70, 60, 'flat bf_over 1; flat bf_dur -30~-15; inc ward 50~80; more damage 10~16 ?brew', 'Nobody has seen the end of it. Several have tried.');
F('nocturne', 'Nocturne of Arrows', 'bow_dex', 60, 50, 'inc wdmg 170~230; flat proj 2 projectile; flat homing 1 projectile; flat souls 1', 'Played once, at the end of every war.');
F('tithe', 'The Red Tithe', 'sword_dex', 56, 50, 'inc wdmg 160~220; flat bleed 100; flat twicecrit 14~22; flat critlife 40~60', 'One drop in ten was all he asked. He asked often.');
F('sunkenbell', 'The Sunken Bell', 'mace_str', 64, 50, 'inc wdmg 180~250; flat aftershock 100; flat cascade 1 slam; more damage 25~40 ?vstunned', 'It still rings, for those already under.');
F('harvestmoon', 'Harvest Moon', 'axe_str', 58, 50, 'inc wdmg 170~230; flat cull 12~16; flat explode 30~45; flat furykill 25', 'Low, red, and very near.');
F('hollowbaton', 'The Hollow Baton', 'wand_int', 57, 50, 'inc damage 90~130 minion; flat minions 3~4; inc minionspeed 25~40; flat level 2 minion', 'He raised it, and the graves came in on the beat.');
F('absolutezero', 'Absolute Zero', 'staff_int', 66, 50, 'inc damage 130~180 cold; flat freeze 20~30; flat shatter 100; more damage 30~45 ?vfrozen', 'There is a place where even the Loom holds still.');
F('longevening', 'Cowl of the Long Evening', 'helm_int', 55, 50, 'more damage 18~28 dot; inc duration 40~60; flat spread 2; inc ward 50~80', 'The sun has been going down for as long as anyone remembers.');
F('opendoors', 'Coat of Open Doors', 'body_dex', 63, 40, 'flat supports 1; flat dodge 8~12; inc evasion 80~120', 'Every pocket leads somewhere.');
F('irontestament', 'The Iron Testament', 'body_str', 60, 45, 'inc armour 80~120; flat armourele 30~45; more damage 3~5 ?perarmour; flat maxres 2', 'I stood. That is the whole of it.');
F('quickening', 'The Quickening', 'gloves_dex', 54, 50, 'inc cdr 30~50; inc damage 60~90 trigger; more damage 16~24 trigger; flat surgekill 6', 'Between the thought and the deed there used to be a gap.');
F('tenthousand', 'Ten Thousand Steps', 'boots_dex', 52, 50, 'inc movespeed 30~40; more damage 14~22 ?landed; inc cdr 30~50 movement; flat tw_clone 150 movement', 'He counted them, and then he counted them back.');
F('fullcircle', 'Full Circle', 'belt_int', 60, 45, 'flat maxfury 2; flat maxinsight 2; flat maxgrit 2; more damage 1.5~2.5 ?perfury; flat furykill 15; flat insightcrit 15', 'Where the end was tied to the beginning.');
F('idolmaker', 'The Idolmaker', 'ring_int', 55, 45, 'flat totemmax 2; flat totemyou 25~40; inc speed 15~25 totem', 'He carved them until one of them blinked.');
F('allweather', 'All Weathers', 'amulet_dex', 65, 45, 'flat ailany 1; flat ignite 25~40; flat shock 25~40; flat freeze 12~18; inc shockeff 30~50; inc chilleff 30~50', 'Sun, hail and thunder, on the same afternoon.');
F('blackpsalter', 'The Black Psalter', 'focus_int', 62, 45, 'flat hexmax 2; inc hexeff 30~45; flat hexhit 100; more damage 12~18 ?vhexed', 'Every page is a name. Yours is near the back.');
F('doorkeeper', 'The Doorkeeper', 'shield_str', 58, 45, 'flat block 10~14; flat spellblock 20~30; flat thorns 300~500; more damage 20~30 ?shield', 'Nobody gets past. That includes you.');
F('jw_spire', 'Splinter of the Spire', 'jewel_int', 60, 25, 'flat level 1; inc damage 20~30', 'It hums the note the world was tuned to.');
F('jw_choir', 'The Second Heartbeat', 'jewel_str', 58, 25, 'inc auraeff 12~18; flat spirit 15~25', 'You will notice it only when it stops.');
for (const id of ['spiderweave', 'voidpearl', 'unity', 'secondself', 'glassheart', 'borrowedface', 'selvedge', 'needle', 'undertow', 'frayedcrown', 'threeply', 'loomsend', 'ouroboros']) UNIQUES[id].g = 1; UNIQUES.ouroboros.lvl = 48;
// ------------------------------------------------------------------ Glasswrought
U('crackedsaint', 'The Cracked Saint', 'body_int', 24, 70, 'flat u_crackle 3~5; inc ward 40~70; flat life 30~60', 'He was hollow, and there was light in him, and both came out.');
U('leadlight', 'Leadlight', 'amulet_int', 38, 60, 'flat u_lead 7~11; flat res_all 12~18; inc damage 25~40', 'The picture is in the glass. The strength is in what holds it.');
U('turnedglass', 'The Turned Glass', 'belt_int', 34, 60, 'flat u_turn 12~8; inc cdr 8~14; flat life 40~70', 'Nobody has ever seen who turns it.');
U('heldlight', 'Vessel of Held Light', 'helm_int', 30, 65, 'flat u_wardglass 220~360; inc ward 60~90; flat freeze 8~14', 'Do not drop it. Do not let them drop you.');
F('monocle', "The Glazier's Monocle", 'amulet_dex', 52, 35, 'flat u_mount 1; inc crit 40~70; flat attrs 15~25', 'With one eye he saw the work. With the other, everything that was wrong with it.');
U('unbrokenhand', 'Her Unbroken Hand', 'gloves_int', 40, 60, 'flat x_third_gghost 14~22; inc speed 8~12; flat ward 40~80', 'She kept it folded in her lap, so that nobody would shake it.', 'vitrine');
U('culletcrown', 'Crown of Cullet', 'helm_dex', 44, 55, 'flat u_hues 7~11; inc evasion 60~90; flat res_all 10~15', 'Every piece of it was thrown away once.', 'vitrine');
U('blowpipe', 'The Blowpipe', 'staff_int', 68, 50, 'flat u_flawless 1; inc damage 140~190 spell; inc speed 10~16; flat level 1', 'He breathed into the fire, and the fire breathed back.', 'glazier');
U('furnaceheart', 'Heart of the Furnace', 'ring_int', 68, 50, 'flat u_pure 35~55; inc damage 40~60; flat res_fire 25~35', 'It has never been allowed to go out.', 'glazier');
U('masterpiece', 'The Masterpiece', 'greatsword_str', 70, 45, 'inc wdmg 170~220; flat x_crit_gpane 40~65; inc crit 40~60; flat u_temper 18~26', 'It took forty years and it will last for one good swing. Then another. Then another.', 'glazier');
// ---- the Pale Menagerie
U('twoleashes', 'Two Leashes', 'belt_str', 46, 45, 'flat u_heel 1; inc damage 20~35 minion; flat life 40~70', 'They do not like each other. That is rather the point.');
U('alphapelt', 'Pelt of the Alpha', 'body_dex', 28, 65, 'flat u_alphas 4~7; inc evasion 50~80; inc minionlife 20~35', 'He wore it the way they had: as if it had never belonged to anyone else.');
U('muzzle', 'The Muzzle', 'helm_str', 36, 60, 'flat u_muzzle 4~6; inc life 8~14; flat res_all 8~14', 'It was fitted to the beast, and then it was fitted to him, and nobody could say which was quieter.');
U('bonewhistle', 'Whistle of Knucklebone', 'amulet_int', 32, 60, 'flat u_whistle 7~5; inc damage 35~55 minion; inc minionspeed 10~18', 'You will not hear it. They will.');
U('crook', "The Shepherd's Crook", 'staff_int', 40, 55, 'flat u_tame 2~4; flat fermax 20~35; inc damage 90~130 minion; flat level 1 minion', 'Count them in the evening. Count what is left of the wolves in the morning.');
U('longleash', 'The Long Leash', 'ring_dex', 48, 55, 'flat u_vigor 2~3; inc movespeed 6~10; flat attrs 12~20', 'Nobody has ever found the other end of it.', 'orrin');
U('orrinspurs', "Orrin's Spurs", 'boots_str', 50, 55, 'flat u_stampede 170~260; inc movespeed 18~26; flat life 50~80', 'He never needed to look behind him to know that they were there.', 'orrin');
U('hartcrown', 'Crown of the White Hart', 'helm_dex', 68, 50, 'flat u_crown 260~380; inc damage 40~60; inc crit 40~60', 'It is heavier than it looks, and it was never meant to be worn standing still.', 'whitehart');
U('whitehide', 'The White Hide', 'body_int', 70, 48, 'flat u_shape 45~65; inc ward 90~130; flat res_all 10~16', 'There are two of you in it.', 'whitehart');
U('hartsblood', 'Hartsblood', 'amulet_dex', 69, 48, 'flat u_blood 40~60; inc life 10~15; inc damage 30~45', 'One drop in the water, and every hound in the valley sat down.', 'whitehart');
// ---- the Masquerade
U('prompter', "The Prompter's Ring", 'ring_int', 30, 58, 'flat u_prompt 50~90; inc cdr 8~14; inc mana 12~20', 'Nobody has ever seen her face. Everybody knows her voice.');
U('methodactor', 'Method', 'helm_int', 52, 46, 'flat u_method 3; inc ward 60~90; flat res_all 10~16', 'After the third week we stopped using his real name.');
U('stuntdouble', 'The Stunt Double', 'body_dex', 38, 52, 'flat u_stead 35~50; inc life 8~13; inc evasion 90~140', 'She has died four hundred times. She is very good at it.');
U('repertoire', 'A Full Repertoire', 'amulet_int', 34, 56, 'flat u_repertoire 22~36; inc speed 5~9; inc mana 10~16', 'Comedies on Tuesdays.');
U('trapdoorboots', 'Mind the Trapdoor', 'boots_dex', 33, 58, 'flat u_trapdoor 160~260; inc movespeed 20~28; flat life 30~50', 'It is the third board from the left. It is always the third board from the left.');
U('ovation', 'Standing Ovation', 'gloves_dex', 40, 54, 'flat u_ovation 2~3.5; inc speed 7~11; flat critmulti 15~25', 'You can feel it through the floor.');
U('fourthwall', 'The Fourth Wall', 'staff_int', 54, 50, 'flat u_fourth 70~110; inc damage 80~120 spell; inc speed 8~14 spell', 'It was never there. That was the whole trick.', 'orsolya');
U('castofone', 'A Cast of One', 'amulet_dex', 50, 50, 'flat u_cast 22~36; inc crit 40~60; flat life 40~60', 'She curtsies to herself, and somebody else curtsies back.', 'orsolya');
U('newseason', 'The New Season', 'belt_int', 69, 46, 'flat u_season 16~11; inc life 9~13; inc cdr 10~16', 'Everything must go back exactly where it was.', 'fullhouse');
U('lastbow', 'The Last Bow', 'ring_dex', 70, 46, 'flat u_bow 260~420; inc damage 25~40; inc aoe 10~16', 'He stayed bent over for so long that they brought the lights down on him.', 'fullhouse');
// ---- the Old War
U('bearer', "The Bearer's Helm", 'helm_str', 46, 46, 'flat u_banners 1; inc life 6~10; inc armour 60~90', 'Somebody has to carry it. Somebody always does.');
U('brokenline', 'Where the Line Broke', 'gloves_str', 32, 60, 'flat u_domino 30~50; flat stunhit 60~100; inc damage 20~35 attack', 'One man turned round to look.');
U('longboots', 'Nine Hundred Miles', 'boots_str', 28, 62, 'flat u_march 5~8; inc movespeed 18~26; flat life 30~55', 'He could tell you about every one of them.');
U('stillfighting', 'Still Fighting', 'amulet_str', 40, 52, 'flat u_longfight 3~5; inc life 8~12; inc speed 5~9', 'Nobody remembers over what.');
U('refusal', 'The Refusal', 'shield_str', 38, 55, 'flat u_shove 18~30; flat block 6~10; inc armour 80~130', 'It is not really a shield. It is more of an answer.');
U('slowsiege', 'The Slow Siege', 'ring_int', 36, 56, 'flat u_dotpoise 60~100; inc damage 25~40 dot; inc duration 8~14', 'First the food. Then the water. Then the door, from the inside.');
U('lastorder', 'The Last Order', 'greatsword_str', 50, 52, 'flat u_lastorder 5~3.5; inc damage 90~130; flat stunhit 60~100', 'It has not been countermanded.', 'corvane');
U('epaulettes', 'Epaulettes of a Dead Man', 'body_str', 44, 54, 'more damage 16~24 ?vstunned; flat stunhit 80~130; inc life 12~18', 'They saluted the coat.', 'corvane');
U('unsigned', 'The Unsigned Treaty', 'belt_str', 68, 48, 'flat u_unsigned 14~20; flat stunhit 50~90; inc life 10~14', 'There is a line at the bottom for your name.', 'armistice');
U('noquarter', 'No Quarter', 'ring_str', 69, 46, 'flat u_quarter 18~26; inc damage 30~45; flat attrs 12~20', 'It was the only thing both sides ever agreed on.', 'armistice');
U('bottled', 'Message in a Bottle', 'belt_int', 31, 58, 'flat u_bottle 9~6; inc mana 12~20; inc recovery 12~20', 'It says: do not come. It is in your own hand.');
U('figurehead', 'The Figurehead', 'helm_str', 36, 54, 'flat u_figure 20~32; inc life 7~11; inc armour 60~100', 'She has seen everything that was ever in front of the ship.');
U('reefplate', 'Reefplate', 'body_str', 44, 52, 'flat u_reefs 2.4~3.6; inc life 8~12; inc armour 80~120', 'There was a breastplate in there once.');
U('krakenink', 'Vial of Ink', 'amulet_dex', 40, 52, 'flat u_ink 24~16; inc evasion 40~60; inc movespeed 6~10', 'Break in case of teeth.');
U('ninetails', 'Cat of Nine', 'gloves_dex', 38, 56, 'flat u_lash 26~42; inc speed 7~11; flat bleed 12~20', 'The ninth tail is the one they remember.');
U('shipsledger', 'The Ship\'s Ledger', 'ring_str', 33, 56, 'flat u_grudge2 22~36; flat life 30~50; inc damage 14~22', 'Everything owed, in a neat hand.');
U('spyglass', 'Vane\'s Spyglass', 'amulet_int', 53, 50, 'flat u_spyglass 80~140; inc crit 40~60; flat life 40~60', 'He saw it coming. He had plenty of time.', 'vane');
U('mutineer', 'The Mutineer', 'greatsword_str', 55, 50, 'inc wdmg 130~190; flat u_mutiny 70~110; inc speed 8~14', 'Everyone signed it. In a circle, so that nobody signed it first.', 'vane');
U('thekeel', 'The Keel', 'staff_int', 71, 46, 'inc damage 90~130; flat u_keel 260~380; inc speed 10~16', 'All of the ship hangs on it, and all of the sea hangs under it.', 'keelqueen');
U('undertowcrown', 'Crown of the Undertow', 'helm_int', 70, 46, 'flat u_undertow 5~8; inc ward 70~110; inc life 8~12', 'You will come to her. Everything does.', 'keelqueen');
U('slackwater', 'Slack Water', 'boots_dex', 69, 48, 'flat u_tide 34~48; inc movespeed 24~32; flat life 40~60', 'There is a moment between the two when nothing in the world is moving.', 'keelqueen');
U('drownedheart', 'Her Drowned Heart', 'amulet_dex', 72, 34, 'flat u_heart2 1; inc life 9~13; inc damage 30~45; flat res_all 10~16', 'It still beats, twice a day.', 'keelqueen');
// The Stopped Clock
U('stopwatch', 'The Stopwatch', 'ring_dex', 34, 56, 'flat u_halt 11~7; inc damage 14~22; inc speed 4~7', 'It works. It has simply been told to wait.');
U('yesterlocket', 'Locket of an Hour Ago', 'amulet_str', 40, 52, 'flat u_rewind 60~40; flat life 40~60; inc recovery 12~20', 'There is a picture in it, of you, opening it.');
U('windinggloves', 'Winding Gloves', 'gloves_int', 36, 56, 'flat u_wound 35~60; inc cdr 6~10; inc ward 50~80', 'Never past the click. That is the whole art of it.');
U('sixthwheel', 'The Sixth Wheel', 'belt_str', 44, 50, 'flat u_train 1; flat attrs 15~25; inc life 6~9', 'Every one of his colleagues said that it would never fit.');
U('loosetooth', 'Loose Tooth', 'ring_str', 38, 54, 'flat u_cog 22~34; inc damage 14~22; flat life 30~50', 'One of them is always a little further along than it should be.');
U('ticktock', 'Tick and Tock', 'boots_int', 30, 56, 'flat u_tock 45~65; inc movespeed 16~24; inc mana 12~20', 'Left. Right. Left. It is only walking if you do not count.');
U('onemorehour', 'One More Hour', 'body_int', 46, 50, 'flat u_minute 4~6; inc ward 80~120; inc life 6~9', 'Nobody remembers who said that they should be going.');
U('vergesescapement', "Verge's Escapement", 'staff_int', 56, 50, 'inc damage 90~130; flat u_verge 25~40; inc speed 8~14', 'He lets it go, and catches it. He lets it go, and catches it.', 'verge');
U('sparemoment', 'A Spare Moment', 'ring_int', 54, 50, 'flat u_spare 2; inc damage 16~26; inc cdr 8~12', 'He was saving it for something.', 'verge');
U('thirteenchimes', 'Thirteen', 'amulet_int', 70, 46, 'flat u_thirteen 900~1400; inc speed 6~10; flat critmulti 30~45', 'Count again.', 'thirteenth');
U('borrowedtime', 'Borrowed Time', 'body_dex', 71, 46, 'flat u_borrowed 4~2.5; inc life 10~15; inc evasion 90~130', 'It was offered at no interest. He should have asked what they meant by that.', 'thirteenth');
U('lasthour', 'The Last Hour', 'boots_str', 69, 46, 'flat u_lasthour 45~30; inc movespeed 22~30; flat life 50~80', 'When the time came it asked whether you had a moment.', 'thirteenth');
// The Cold Forge
U('longtongs', 'Long Tongs', 'gloves_str', 32, 56, 'flat u_tongs 18~28; flat ignite 15~25; flat added_fire 20~40', 'The trick is to be holding the other end.');
U('smithsapron', "Smith's Apron", 'body_str', 42, 52, 'flat u_apron 18~26; inc armour 80~120; flat res_fire 25~40', 'Eleven burns, and not one of them hers.');
U('strucksparks', 'Struck Sparks', 'ring_str', 36, 54, 'flat u_anvil 180~280; flat life 40~60; inc damage 12~20', 'Hit it again. Go on.');
U('hollowcrucible', 'The Hollow Crucible', 'focus_int', 46, 50, 'flat u_crucible 70~110; inc damage 50~70 fire; inc ward 40~60', 'It is empty. It has never been allowed to stay that way.');
U('oldbellows', 'Old Bellows', 'belt_int', 40, 52, 'flat u_bellows 26~38; inc life 6~9; inc manaregen 25~40', 'In. And out. It is the only thing in here that is still breathing.');
U('fivemetals', 'Ring of Five Metals', 'ring_void', 50, 48, 'flat u_alloyed 4~6; flat res_all 12~18', 'Each of the Five gave one. None of them would say why.');
U('journeymansboots', "Journeyman's Boots", 'boots_dex', 38, 54, 'flat u_journey 9~14; inc movespeed 20~28; flat dex 25~40', 'Three years and a day. He is still going.');
U('ninefingers', 'Ninefingers', 'mace_str', 60, 50, 'inc wdmg 180~240; flat u_nine 350~500; flat stunhit 30~50', 'She named it after the first thing it ever hit.', 'berthe');
U('guildseal', 'The Guild Seal', 'amulet_str', 58, 50, 'flat u_master 25~40; flat attrs 20~30; inc life 5~8', 'Nobody is left who could tell you that you are not a member.', 'berthe');
U('mouldofyou', 'Mould of Yourself', 'amulet_dex', 72, 46, 'flat u_mould 32~45; inc speed 5~9; flat life 40~60', 'You cannot remember standing still for it.', 'firstcast');
U('moltenheart', 'Molten Heart', 'body_str', 73, 46, 'flat u_molten 28~40; inc life 12~17; flat regen 40~70', 'They looked for the place where it would have gone. It was already full.', 'firstcast');
U('weightofit', 'The Weight of It', 'helm_str', 71, 46, 'flat u_weight 30~44; inc aoe 12~18; inc armour 90~130', 'Somebody has to.', 'firstcast');
U('boundarystones', 'Boundary Stones', 'boots_str', 34, 54, 'flat u_boundary 22~34; inc movespeed 16~24; flat life 40~60', 'This far.');
U('newshoes', 'Shoes for New Ground', 'boots_dex', 40, 52, 'flat u_newground 18~28; inc movespeed 20~28; inc evasion 60~90', 'Nobody has ever walked here before. You can tell, because it is still clean.');
U('inkwell', 'The Overturned Inkwell', 'focus_int', 44, 50, 'flat u_inkwell 60~95; inc damage 40~60 void; inc ward 40~60', 'It was full this morning.');
U('scaleruler', 'Ruler of Two Scales', 'wand_int', 48, 50, 'inc damage 80~120 spell; flat u_scale 22~34; inc speed 6~10', 'One side is for the king and one is for people who have to walk there.');
U('lastplace', 'The Last Place on the Map', 'helm_int', 46, 50, 'flat u_lastplace 32~46; inc ward 50~70; inc mana 12~20', 'It gets warmer the longer you stay.');
U('sixseals', 'Ring of Six Seals', 'ring_void', 50, 46, 'flat u_survivor 3.5~5; flat res_all 10~16', 'Six people swore to it. Not one of them had read it.');
U('plumbline', 'Plumb Line', 'amulet_dex', 58, 50, 'flat u_plumb 34~50; flat critmulti 25~40; flat dex 25~40', 'Straight down, then straight ahead. Marl never had to think about anything else.', 'marl');
U('marchwarden', 'The Marchwarden', 'shield_str', 60, 50, 'flat u_marchland 26~38; inc armour 120~170; flat block 6~10', 'There is always a wall. If there is no wall, build one.', 'marl');
U('thequill', 'The Quill', 'staff_int', 74, 46, 'inc damage 120~170 spell; flat u_quill 180~270; inc speed 8~14', 'It has never once been lifted from the page.', 'blankhand');
U('firstdraft', 'First Draft', 'gloves_int', 72, 46, 'flat u_draft 55~75; inc speed 6~10; inc ward 60~90', 'Throw it away. It was only there to make room for the other one.', 'blankhand');
U('rubbedout', 'What Was Rubbed Out', 'ring_int', 73, 46, 'flat u_erase 9~14; inc damage 22~34; inc mana 12~20', 'If you hold the paper to the light you can still see them.', 'blankhand');
U('treatyoftwo', 'Treaty of Two Lands', 'amulet_int', 74, 44, 'flat u_second 60~100; flat attrs 20~30; inc life 6~9', 'Signed twice, in different inks, by somebody with the same name.', 'blankhand');
U('plaguemask', 'Mask of the Carrier', 'helm_dex', 36, 52, 'flat u_carrier 12~19; inc evasion 60~90; flat life 40~60', 'She never had so much as a cough.');
U('apothecary', "Apothecary's Girdle", 'belt_int', 40, 52, 'flat u_tolerance 3~4; flat life 60~90; inc mana 10~16', 'One gets used to it. That is the trouble.');
U('fivesigns', 'The Five Signs', 'ring_int', 52, 46, 'flat u_fivefold 45~68; inc damage 20~34 dot', 'With four of them there is still hope.');
U('unwashed', 'Unwashed Hands', 'gloves_dex', 42, 52, 'flat u_contact 28~44; inc speed 6~10; inc evasion 40~70', 'He laughed when they told him.');
U('panacea', 'Panacea', 'amulet_str', 44, 50, 'flat u_panacea 7~12; inc life 6~9; flat str 20~35', 'Cures everything. Nobody has ever needed it twice.');
U('inheritance', 'Inheritance', 'staff_int', 50, 48, 'inc damage 90~130 spell; flat u_heir 70~110; inc damage 20~35 dot', 'It was all he had, and he left it to everyone.');
U('firstsign', 'The First Sign', 'boots_int', 46, 50, 'flat u_firstsign 18~27; inc movespeed 18~26; inc ward 50~70', 'A little tired, that is all.');
U('vailsbeak', "Vail's Beak", 'helm_int', 60, 50, 'flat u_beak 14~21; inc ward 60~90; flat res_all 8~14', 'Filled with herbs, so that he would not have to smell what he was doing.', 'vail');
U('secondopinion', 'The Second Opinion', 'gloves_int', 61, 50, 'flat u_relay 26~38; inc speed 7~11; inc crit 30~50', 'It was the same, but it came from somebody else.', 'vail');
U('mothertincture', 'Mother Tincture', 'amulet_int', 74, 46, 'flat u_mother 45~70; inc damage 20~32; inc mana 10~16', 'All the others are only water that has met it.', 'palefever');
U('lastdose', 'The Last Dose', 'ring_void', 73, 46, 'flat u_dose 24~38; flat res_all 10~15', 'He asked for it by name.', 'palefever');
U('nightsweat', 'Night Sweat', 'body_dex', 75, 46, 'flat u_sweat 2.4~3.6; inc evasion 110~150; inc life 8~12', 'The sheets were changed four times. It did not help the sheets.', 'palefever');
U('tuningfork', "The Tuner's Hammer", 'mace_str', 38, 50, 'flat u_fork 75~110; inc damage 90~130 phys; inc speed 8~14 attack', 'Everything has a Note. Some things need to be asked twice.');
U('eartrumpet', 'Wax and Wool', 'helm_str', 48, 48, 'flat u_deaf 5~7; inc armour 80~120; flat life 50~80', 'He was the only one of them who came home.');
U('fermata', 'Fermata', 'ring_dex', 40, 50, 'flat u_fermata 40~60; inc crit 20~35; flat dex 20~35', 'Hold it. Hold it. Hold it.');
U('twolefthands', 'Two Left Hands', 'gloves_str', 54, 46, 'flat u_canon 40~60; inc armour 60~90; inc speed 5~9', 'One of them was always a little late.');
U('danceshoes', 'The Red Shoes', 'boots_dex', 44, 50, 'flat u_waltz 24~36; inc movespeed 20~28; inc evasion 50~80', 'She has not sat down since.');
U('breviary', 'The Small Breviary', 'focus_int', 46, 50, 'flat u_refrain 130~190; inc damage 40~70 spell; inc ward 50~80', 'Only the first page has been read. Often.');
U('metre', "Conductor's Sash", 'belt_int', 42, 50, 'flat u_tempo 18~28; flat ward 40~70; inc cdr 6~10', 'He never raised his voice. He raised his hand.');
U('tholesbaton', "Thole's Baton", 'wand_int', 61, 50, 'flat u_baton 30~44; inc damage 80~120 spell; inc speed 10~16 spell', 'Down. Left. Right. Up.', 'thole');
U('stiffcollar', 'The Stiff Collar', 'body_int', 62, 50, 'flat u_breath .7~1.1; inc ward 100~140; flat res_all 8~14', 'It helps with the high ones.', 'thole');
U('voxhumana', 'Vox Humana', 'amulet_int', 74, 46, 'flat u_vox 60~90; inc damage 20~32; flat int 25~40', 'The stop was labelled in red. Nobody had ever pulled it.', 'organ');
U('silentkey', 'The Silent Key', 'ring_int', 73, 46, 'flat u_rest 14~22; inc damage 14~24; flat res_all 8~12', 'It is the one your finger looks for.', 'organ');
U('lastchord', 'The Last Chord', 'body_str', 75, 46, 'flat u_hymn 45~65; inc armour 110~150; inc life 8~12', 'And then all of them, together, once.', 'organ');
U('redcolumn', 'The Red Column', 'amulet_dex', 42, 50, 'flat u_owing 26~38; inc crit 20~34; flat dex 20~35', 'She only ever looked at the other one.');
U('paidinfull', 'Paid in Full', 'ring_str', 40, 50, 'flat u_even 12~18; flat life 40~65; flat res_all 6~10', 'He had it made into a ring, and he sleeps very well.');
U('handtomouth', 'Hand to Mouth', 'belt_str', 38, 52, 'flat u_hand 34~50; flat life 40~70; inc movespeed 5~9', 'Enough for today. Enough for today. Enough for today.');
U('oncredit', 'The Long Coat', 'body_dex', 50, 48, 'flat u_postpone 32~46; inc evasion 90~130; flat life 50~80', 'It has a pocket for everything he meant to do.');
U('doorstep', 'Doorstep', 'boots_str', 44, 50, 'flat u_seize 90~140; inc movespeed 20~28; inc armour 50~80', 'One foot in it is enough.');
U('splitstick', 'The Split Stick', 'axe_str', 52, 48, 'flat u_split 62~82; inc damage 90~130 phys; inc speed 8~14 attack', 'One half for him and one half for you, and they have to fit.');
U('blindauction', 'Blind Auction', 'helm_int', 54, 46, 'flat u_auction 38~54; inc ward 60~90; flat int 20~35', 'Going once.');
U('grangeswarrant', "Grange's Warrant", 'shield_str', 63, 50, 'flat u_warrant 26~38; inc armour 100~140; flat block 5~8', 'It has your name on it. It has had several.', 'grange');
U('repossessor', 'The Repossessor', 'gloves_dex', 62, 50, 'flat u_repo .3~.6; inc speed 6~10; inc evasion 60~90', 'They still fit whoever wore them last.', 'grange');
U('finaldemand', 'Final Demand', 'amulet_int', 76, 46, 'flat u_demand 20~30; inc damage 18~30; flat int 25~40', 'It is red, and it is not a request.', 'creditor');
U('bottomlesspurse', 'The Bottomless Purse', 'belt_str', 74, 46, 'flat u_purse 25~45; inc life 6~10; flat res_all 8~12', 'Do not put your whole arm in.', 'creditor');
U('whomitconcerns', 'To Whom It May Concern', 'ring_void', 75, 46, 'flat u_concern 34~50; inc damage 14~24; inc crit 20~35', 'He read it, and looked over his shoulder.', 'creditor');
U('skindeep', 'Skin-Deep', 'body_int', 46, 50, 'flat u_skindeep 14~22; inc ward 70~110; flat life 40~70', 'It fits perfectly. It has started to fit a little too well.');
U('restorersring', "The Restorer's Ring", 'ring_str', 40, 52, 'flat u_seamup 24~40; flat res_all 6~10; flat life 25~40', 'She wore it while she worked. It is mostly gold by now.');
U('extrachair', 'An Extra Chair', 'belt_str', 55, 48, 'flat u_third 1; flat life 45~70; inc armour 40~70', 'We always lay for one more. You would be surprised.');
U('starhelm', 'Crown of the Milky Way', 'helm_int', 60, 48, 'flat u_dusk 3; inc ward 60~90; flat mana 30~50', 'Take it off indoors.');
U('polestar', 'The Pole Star', 'amulet_dex', 58, 48, 'flat u_pole 1; inc damage 12~20; flat res_all 6~10', 'Everything else goes round it. It has never once been smug about that.');
U('threewishes', 'Three Wishes', 'ring_dex', 48, 52, 'flat u_wish 4~6; flat life 30~50; inc crit 14~24', 'It was only ever one star. You wished three times.');
U('barefootroof', 'Barefoot on the Roof', 'boots_dex', 46, 52, 'flat u_roof .5~1; inc movespeed 20~28; inc evasion 50~80', 'The tiles were still warm. You could hear them downstairs, looking for you.');
U('lampgloves', 'The Lamplighter\'s Gloves', 'gloves_int', 44, 52, 'flat u_lamp 24~36; inc ward 40~70; inc speed 4~7', 'One street at a time.');
U('longtelescope', 'The Long Telescope', 'staff_int', 52, 50, 'flat u_scope 3~5; inc damage 110~150 spell; inc crit 30~50', 'You can see your own back in it, if the sky is clear.');
U('polarnight', 'Polar Night', 'bow_dex', 54, 50, 'flat u_night 9~6; inc wdmg 120~160; inc wspeed 8~14', 'It is dark for half the year. You get used to it. Then the sun comes up and you have to get used to that.');
U('retrogradering', 'Retrograde', 'ring_int', 67, 50, 'flat u_retro 25~40; flat mana 30~50; inc damage 14~24', 'For three weeks it goes the other way. Do not sign anything.', 'ursel');
U('robefixed', 'Robe of the Fixed Stars', 'body_int', 67, 50, 'flat u_fixed 1.5~2.4; inc ward 100~140; flat life 40~60', 'She sewed them on herself. Every one is in the right place.', 'ursel');
U('eyesadjusted', 'Eyes Adjusted', 'helm_dex', 79, 46, 'flat u_adjust 7~10; inc evasion 100~140; flat critmulti 18~28', 'Wait. Now look again.', 'firstdark');
U('emptyspace', 'Empty Space', 'axe_str', 79, 46, 'flat u_between 5~7; inc wdmg 170~230; flat pen 6~10', 'Most of everything is this.', 'firstdark');
U('nightblanket', 'A Blanket of Night', 'shield_str', 78, 46, 'flat u_blanket 40~60; inc armour 120~160; flat life 60~90', 'Pull it up to your chin.', 'firstdark');
U('chimneyhat', 'Chimney Hat', 'helm_str', 45, 52, 'flat u_chimney 25~35; flat life 50~80; inc armour 60~90', 'Smoke goes up. Everything else comes down.');
U('houseslippers', 'House Slippers', 'boots_int', 47, 52, 'flat u_slippers 22~32; inc ward 60~90; inc movespeed 8~14', 'There is a hole in the left one. It is where you belong.');
U('moverhands', 'Hands of a Mover', 'gloves_str', 50, 50, 'flat u_mover 45~65; flat life 40~60; inc speed 5~9', 'To me. To me. To you. Mind the paint.');
U('stringofkeys', 'A String of Keys', 'belt_int', 58, 48, 'flat u_keys 40~60; inc ward 50~80; flat res_all 6~10', 'One of them opens nothing. You are not going to throw it away.');
U('landing', 'The Third Landing', 'ring_str', 56, 50, 'flat u_landing 3~4.5; flat life 40~60; inc damage 10~18', 'You can hear all of them from here.');
U('doorknocker', 'The Doorknocker', 'mace_str', 54, 50, 'flat u_knock 45~65; inc wdmg 130~170; inc aoe 10~16', 'It is brass, and shaped like somebody you know.');
U('underthemat', 'Under the Mat', 'amulet_int', 52, 50, 'flat u_step 260~360; inc damage 12~20; flat mana 30~50', 'Twelve steps to the cellar. Twelve, every single time but once.');
U('manylocks', 'Coat of Many Locks', 'body_str', 68, 50, 'flat u_locks 14~20; inc armour 110~150; flat life 70~100', 'He sleeps in it. Nobody has asked him why.', 'landlord');
U('rentcollector', 'The Rent Collector', 'wand_int', 68, 50, 'flat u_rent 280~380; inc damage 90~130 spell; inc aoe 12~18', 'It is not about the money.', 'landlord');
U('windowcandle', 'A Candle in the Window', 'focus_int', 79, 46, 'flat u_candle 28~40; inc damage 60~90 spell; inc ward 80~110', 'Somebody left it there so that you could find your way back. It has been burning for quite some time.', 'hungryhouse');
U('loadbearing', 'Load-Bearing', 'body_dex', 79, 46, 'flat u_bearing 6~9; inc evasion 110~150; flat life 70~100', 'Please do not remove.', 'hungryhouse');
U('atticshoes', 'Shoes From the Attic', 'boots_str', 78, 46, 'flat a_threshold 30~42; inc movespeed 20~28; inc armour 100~140', 'They were by the door when you moved in. They are always by the door.', 'hungryhouse');
U('brasswhistle', 'Brass Whistle', 'amulet_dex', 48, 50, 'flat u_brasswhistle 9~6; inc speed 6~10; inc movespeed 6~10', 'Three short, one long: stand clear.');
U('dealerscuffs', "Dealer's Cuffs", 'gloves_int', 49, 50, 'flat u_cuffs 8~14; inc ward 60~90; inc speed 5~8', 'There is nothing up there. Look. Look at the other hand.');
U('proofcap', "The Proofreader's Cap", 'helm_int', 50, 50, 'flat u_proof 24~34; inc ward 70~100; inc cdr 4~7', 'Reads everything twice. Finds it every time.');
U('inkygloves', 'Ink-Stained Gloves', 'gloves_dex', 48, 50, 'flat u_inky 5~7; inc evasion 60~90; inc speed 5~8', 'It does not come off. It has begun to spread.');
U('dictionary', 'The Pocket Dictionary', 'focus_int', 53, 50, 'flat u_dict 4~6; inc ward 60~90; inc damage 25~40 spell', 'From Aardvark to Zymurgy. There is a page missing. You cannot say which.');
U('oxford', 'The Oxford Comma', 'amulet_dex', 55, 50, 'flat u_comma 38~52; flat life 40~60; inc speed 5~8', 'For your parents, a dragon, and God.');
U('bookworm', 'The Bookworm', 'belt_str', 49, 50, 'flat u_worm 14~20; flat life 60~90; flat res_all 6~10', 'Has eaten its way through better heroes.');
U('betweenlines', 'Between the Lines', 'boots_dex', 52, 50, 'flat u_betwixt 22~30; inc evasion 60~90; inc movespeed 20~28', 'It is what you do not say that counts.');
U('letteropener', 'The Letter Opener', 'dagger_int', 54, 50, 'flat u_opener 70~100; inc damage 60~90 spell; inc crit 40~60', 'Dear Sir or Madam.');
U('redpencil', 'The Red Pencil', 'wand_int', 70, 50, 'flat u_redpen 45~65; inc damage 90~120 spell; inc speed 8~12', 'It has never once been used to write anything.', 'editor');
U('rejection', 'Letter of Rejection', 'shield_str', 70, 50, 'flat u_reject 50~75; inc armour 110~150; flat life 60~90', 'We regret to inform you.', 'editor');
U('postscript', 'The Postscript', 'helm_dex', 81, 46, 'flat u_postscript 10~18; inc evasion 110~150; flat life 50~80', 'P.S. It was me all along. P.P.S. Look behind you.', 'fullstop');
U('unabridged', 'The Unabridged', 'body_int', 82, 44, 'flat u_every 42~58; inc ward 130~170; flat res_all 8~12', 'Nine hundred pages, and an appendix about whales.', 'fullstop');
U('unsaid', 'The Unsaid', 'ring_dex', 81, 46, 'flat u_unsaid 24~32; flat life 40~60; inc damage 14~22', 'There was one more thing.', 'fullstop');
U('queenofcups', 'Queen of Cups', 'amulet_int', 52, 50, 'flat u_queen 45~65; flat life 40~60; inc damage 14~22', 'She has had several, and is only getting sharper.');
U('knavesignet', 'Signet of the Knave', 'ring_str', 47, 50, 'flat u_knave 5~7; flat life 30~50; inc damage 10~18', 'Third in line for everything.');
U('sleeve', 'Bottomless Sleeve', 'belt_int', 50, 50, 'flat u_sleeve 45~65; inc ward 40~60; inc manaregen 20~35', 'Two aces, a dove, and somebody’s watch.');
U('walkaway', 'Walk-Away Shoes', 'boots_int', 51, 50, 'flat u_walkaway 7~10; inc ward 60~90; inc movespeed 18~26', 'Know when to.');
U('blankstare', 'The Blank Stare', 'helm_dex', 54, 50, 'flat u_stare 480~680; inc evasion 60~90; inc crit 20~30', 'It is not looking at you. It is not not looking at you.');
U('loadeddie', 'The Loaded Die', 'dagger_int', 53, 50, 'flat u_die 180~260; inc damage 60~90 spell; inc crit 40~60', 'Six. Six. Six. One. Oh dear.');
U('suitofsuits', 'Suit of Suits', 'body_dex', 70, 50, 'flat u_suits 22~30; inc evasion 110~150; flat life 50~80', 'Tailored from all four of them.', 'dealer');
U('longodds', 'The Long Odds', 'bow_dex', 70, 50, 'flat u_odds 1000~1400; inc wdmg 120~160; inc speed 8~14', 'Forty to one. Somebody has to be the one.', 'dealer');
U('fifthcrown', 'Crown of the Fifth Ace', 'helm_int', 81, 46, 'flat u_fifthace 10~16; inc ward 110~150; inc cdr 6~10', 'It fits whoever is holding it.', 'fifthace');
U('houseedge', "The House's Edge", 'ring_int', 81, 46, 'flat u_edge 72~88; inc damage 14~22; flat res_all 8~12', 'You may win. You may not win much.', 'fifthace');
U('lastcard', 'The Last Card', 'staff_int', 82, 44, 'flat u_lastcard 36~52; inc damage 90~130 spell; inc crit 40~60', 'You have been holding it this whole time.', 'fifthace');
U('pointslever', 'The Points Lever', 'greatsword_str', 55, 50, 'flat u_points 90~130; inc wdmg 130~170; inc speed 8~14', 'Left for the coast. Right for everywhere else.');
U('holepunch', 'Gloves of the Night Inspector', 'gloves_dex', 52, 50, 'flat u_holepunch 80~120; inc evasion 60~90; inc crit 24~36', 'He punched one hole too many, and the train went through it.');
U('railspikes', 'Track Layers', 'boots_dex', 50, 50, 'flat u_railspikes 100~140; inc evasion 60~90; inc movespeed 18~26', 'Wherever you go, something will be able to follow.');
U('nightlantern', 'Lantern of the Last Carriage', 'focus_int', 57, 50, 'flat u_lantern 22~32; inc damage 40~60 spell; inc ward 50~80', 'As long as you can see it, nothing has come loose.');
U('unclaimed', 'Unclaimed Luggage', 'belt_str', 53, 50, 'flat u_luggage 2~3; flat life 60~90; inc armour 40~60', 'Eight pieces. None of them ticks, as far as you have listened.');
U('couplingchain', 'The Coupling Chain', 'ring_dex', 56, 50, 'flat u_coupling 18~26; inc damage 10~18; inc speed 4~7', 'It holds two things together that would rather not be.');
U('conductorcoat', "Conductor's Greatcoat", 'body_int', 69, 50, 'flat u_conduct 5~7; inc ward 110~150; inc speed 6~10', 'Everybody on board? Everybody. On board.', 'crull');
U('timetable', 'The Timetable', 'staff_int', 69, 50, 'flat u_timetable 320~440; inc damage 90~130 spell; inc cdr 10~16', 'It has never been wrong. The world has, once or twice.', 'crull');
U('firebox', 'Firebox of Number Nine', 'body_str', 80, 46, 'flat u_firebox 60~85; inc armour 110~150; flat life 70~100', 'Close the door. No, from the outside.', 'numbernine');
U('deadman', "Dead Man's Grip", 'gloves_str', 80, 46, 'flat u_deadman 3~4.5; inc speed 8~12; inc armour 100~140', 'It has not let go since the accident.', 'numbernine');
U('lastticket', 'The Last Ticket', 'ring_int', 81, 44, 'flat u_lastticket 55~80; inc damage 14~22; flat res_all 8~12', 'Any train. Any line. One way.', 'numbernine');
U('badblood', 'Bad Blood', 'ring_int', 50, 50, 'flat u_hate 15~30; flat mana 30~50; inc damage 10~18', 'It is thicker than wine, and there is more of it.');
U('napkinring', 'Napkin Ring', 'ring_dex', 38, 54, 'flat u_napkin 4~7; flat life 30~50; inc speed 4~7', 'Wipe your hands.');
U('carvingfork', 'Carving Fork', 'dagger_int', 48, 50, 'flat u_prongs 70~110; inc wdmg 110~150; inc crit 30~50', 'It holds the thing still while you think.');
U('fashionablylate', 'Fashionably Late', 'boots_int', 44, 52, 'flat u_late 24~36; inc movespeed 20~28; inc ward 50~80', 'The door was opened. The music stopped. It was perfect.');
U('longgrace', 'A Long Grace', 'amulet_int', 46, 52, 'flat u_grace 18~28; flat res_all 8~14; inc ward 20~35', 'For what we are about to receive.');
U('soupladle', 'The Soup Ladle', 'mace_str', 47, 50, 'flat u_ladle 180~260; inc wdmg 120~160; inc aoe 8~14', 'There is plenty for everyone.');
U('royalcup', 'The Royal Cup', 'focus_int', 66, 50, 'flat u_taster 30~45; inc damage 20~35 void; inc ward 60~90', 'He drank from it first. Every day for thirty years.', 'taster');
U('firstbite', 'First Bite', 'gloves_dex', 66, 50, 'flat u_firstbite 26~38; inc speed 6~10; inc evasion 60~90', 'It is the one that tells you.', 'taster');
U('headoftable', 'The Head of the Table', 'helm_int', 78, 46, 'flat u_head 15~30; inc ward 100~140; flat mana 40~60', 'It is only a chair. Everybody looks at it.', 'toastmaster');
U('hostscarver', 'The Good Knife', 'sword_dex', 78, 46, 'flat u_carver 34~50; inc wdmg 160~220; inc wspeed 8~14', 'It comes out twice a year. Nobody has asked what happened the second time.', 'toastmaster');
U('afteryou', 'After You', 'body_dex', 77, 46, 'flat u_afteryou 6~9; inc evasion 120~160; flat life 50~80', 'No, I insist.', 'toastmaster');
U('familychina', 'Family China', 'amulet_str', 52, 48, 'flat u_heirs 1; flat life 40~65; inc damage 14~24', 'For best. Nobody can remember when that was.');
U('crazedgloves', 'Crazed Gloves', 'gloves_int', 42, 52, 'flat u_crazed 90~140; inc speed 6~10; inc ward 40~70', 'It is what one calls a glaze with very fine cracks in it.');
U('bullinshop', 'Bull in the Shop', 'boots_str', 45, 50, 'flat u_bull 3~5; inc movespeed 20~28; inc armour 60~90', 'You break it.');
U('lastcup', 'The Last Cup of the Set', 'helm_int', 48, 50, 'flat u_lastcup 13~20; inc ward 60~100; flat mana 30~50', 'There were six. It gets all the attention now.');
U('kilnapron', 'Kiln Apron', 'body_str', 50, 50, 'flat u_kiln 5~8; flat ignite 20~35; inc armour 80~120; flat res_fire 25~35', 'It has never once been washed.');
U('pottersrib', "The Potter's Rib", 'wand_int', 54, 48, 'flat u_rib 50~80; inc damage 80~120 spell; inc speed 8~14 spell', 'Three turns to find the shape, and one to keep it.');
U('ownhands', 'Her Own Two Hands', 'gloves_str', 65, 50, 'flat u_hands 4~6; inc armour 90~130; flat life 45~70', 'Steady to the last. It was her eyes that went.', 'restorer');
U('varnish', 'A Thin Coat of Varnish', 'ring_dex', 64, 50, 'flat u_varnish 18~28; flat dex 20~35; inc crit 20~35', 'It keeps the weather out. For a while.', 'restorer');
U('faultlessplate', 'Without a Mark', 'body_int', 77, 46, 'flat u_faultless 24~34; inc ward 110~150; flat ward 60~90', 'It has been worn in every war there was. By somebody very careful.', 'faultless');
U('onebadvein', 'The Fault', 'helm_dex', 76, 46, 'flat u_flaw 24~36; inc evasion 100~140; inc crit 25~40', 'It had one. It kept it very quiet.', 'faultless');
U('goldvein', 'Vein of Gold', 'greatsword_str', 77, 46, 'flat u_onevein 34~50; inc wdmg 170~230; inc wspeed 8~14', 'Where it was broken it is stronger. So they went on breaking it.', 'faultless');
U('softhour', 'The Soft Hour', 'ring_int', 38, 52, 'flat u_softhour 34~50; flat mana 30~50; inc damage 12~22', 'There is one, after every change, when anything could still happen.');
U('sixjoints', 'Six Joints', 'gloves_str', 48, 50, 'flat u_joints 5~8; inc armour 60~90; flat life 40~65', 'You will get used to the extra ones.');
U('drawinglamp', 'The Lamp That Draws', 'amulet_int', 44, 50, 'flat u_drawing 24~36; inc damage 16~28; flat int 20~35', 'Do not hold it near your face.');
U('oldskin', 'Yesterday\'s Skin', 'boots_dex', 50, 48, 'flat u_oldskin 50~70; inc movespeed 20~28; inc evasion 60~90', 'It still walks a little way behind.');
U('spinneret', 'Spinneret', 'gloves_int', 52, 48, 'flat u_spun 30~44; inc speed 6~10; inc ward 40~70', 'A mile and a half of it, all in one piece.');
U('mayfly', 'Mayfly', 'dagger_int', 54, 48, 'flat u_mayfly 44~62; inc damage 80~120; inc crit 40~60', 'Born this morning. Has plans for tonight.');
U('wingmantle', 'Lepida\'s Mantle', 'body_dex', 64, 50, 'flat u_wingdust 5~8; inc evasion 100~140; inc movespeed 6~10', 'It leaves a little of itself on everybody it meets.', 'lepida');
U('falseeyes', 'False Eyes', 'helm_dex', 63, 50, 'flat u_falseeyes 14~20; inc evasion 80~120; flat res_all 8~12', 'They follow you round the room. They are not hers.', 'lepida');
U('everything', 'Everything at Once', 'staff_int', 77, 46, 'flat u_everything 1; inc damage 110~150 spell; inc speed 10~16 spell; more damage 6~12', 'Egg, worm, coffin, wings. It could not see why one would have to wait.', 'instar');
U('emptychrysalis', 'The Empty Chrysalis', 'amulet_dex', 75, 46, 'flat u_empty 8~14; inc damage 18~30; flat attrs 15~25', 'Whoever lived here has moved out, and left the door open.', 'instar');
U('seventeenth', 'The Seventeenth Year', 'ring_int', 76, 46, 'flat u_years 40~56; inc cdr 6~10; inc crit 20~35', 'It counts. You will not hear it count.', 'instar');
// ---- Fragments, Embedding, Holding: sim/fragments.ts
U('cinderpurse', 'The Cinder Purse', 'belt_int', 28, 55, 'flat u_pocket 3~5; flat frag 1; flat life 40~70', 'It has a hole in it. That is how they found her, in the end.');
U('allsorts', 'Glazier\'s Allsorts', 'amulet_int', 46, 50, 'flat u_kinds 12~20; flat frag 1; flat fragmax 6', 'He broke one of everything, to see.');
U('pincushion', 'The Pincushion', 'quiver_dex', 40, 52, 'flat u_pins 4~6; flat embed 10~18; inc damage 40~70 projectile', 'You may have your arrows back when he is done with them.');
U('heldtongue', 'The Held Tongue', 'gloves_int', 50, 50, 'flat u_brief 12~20; flat hold 15~25; inc ward 40~70', 'She counted to three. Nobody had told them it would be three.');
U('butlersbell', 'The Butler’s Bell', 'amulet_int', 30, 50, 'flat u_livery 25~45; inc cdr 8~14; inc mana 15~25', 'It has never been rung twice.');
U('eveningcoat', 'The Evening Coat', 'body_int', 44, 50, 'flat u_afterlight 4~6; flat u_glow 1~2; inc ward 60~100', 'Still warm from whoever wore it last.');
U('cobblersknot', 'The Cobbler’s Knot', 'gloves_dex', 34, 52, 'flat u_bindings 14~24; flat w_tie 12~20; inc evasion 50~90', 'It was meant for one pair of shoes.');
// ---- the Long Eclipse
U('longnight', 'The Long Night', 'helm_int', 34, 60, 'flat u_ripecast 3~5; inc hexeff 20~35; inc ward 50~80', 'He kept the shutters closed for a year, and when he opened them it had not helped.');
U('catching', 'It Is Catching', 'focus_int', 42, 50, 'flat u_hexspread 1; inc hexeff 15~28; inc damage 40~65 void', 'You only have to look at it.');
U('elevenfifty', 'Ten Minutes to Midnight', 'belt_int', 36, 60, 'flat u_midnight 45~70; inc duration 12~20; flat life 40~70', 'It has said so for three hundred years. One of these days it will be right.');
U('sunpin', 'The Pin That Held the Sun', 'amulet_int', 44, 50, 'flat u_sunhang 6~4; inc damage 30~50 void; flat attrs 10~18', 'They still look for the hole.');
U('ledgerdark', 'What You Are Owed', 'body_str', 40, 55, 'flat u_owed 3~5; inc life 14~20; inc armour 60~100', 'Every blow is written down. He reads them back to you.');
U('umbralband', 'Ring of the Unlit', 'ring_int', 30, 65, 'inc damage 25~40 void; flat poison 15~25; flat wardkill 2~3', 'It fits every finger, and warms none.', 'ilhane');
U('shadeveil', "Ilhane's Veil", 'body_int', 52, 50, 'flat u_nolight 45~70; inc ward 70~110; flat hexmax 1', 'She wore it to every funeral. There were a great many funerals.', 'ilhane');
U('eclipticcrown', 'Ecliptic', 'helm_str', 70, 46, 'flat u_eclipsed 7~10; inc life 10~15; flat res_all 12~20', 'It has no front.', 'unlit');
U('lastlight', 'The Last Light', 'staff_int', 71, 44, 'flat extra 1 area; inc damage 120~170; flat level 1; more damage -12~-8', 'It is out. You are only seeing where it was.', 'unlit');
U('penumbra', 'Half of the Sun', 'gloves_int', 69, 48, 'inc speed 12~18; inc damage 40~60 dot; more damage 10~16 ?vhexed', 'The other half is on the hand that you cannot see.', 'unlit');
U('unsun', 'Nothing Where the Sun Was', 'body_int', 76, 26, 'flat u_unsun 300~420; more damage 12~18 void; inc ward 100~140; flat res_light -30~-20', 'Put it on in the dark. There is nothing to see either way.', 'unlit'); UNIQUES.unsun.g = 1;
// ------------------------------------------------------------------ Mythic: found only in Rifts. Each bends one system of the game, so it suits any build that has invested in it. What they do is written in sim/myths.ts
Y('vintage', 'The First Vintage', 'amulet_int', 80, 14, 0, 40, 'flat bf_more 1; flat bf_pow 15~30; more damage 10~18 ?brew; inc damage 40~70', 'Pressed before there was anyone to drink it.');
Y('thousandth', 'The Thousandth Voice', 'helm_int', 75, 3, 0, 60, 'flat m_echo 40~60; inc ward 60~90; flat res_all 15~20', 'Nine hundred and ninety-nine agreed. This one remembers why they should not have.');
Y('firstword', 'The First Word', 'body_str', 75, 3, 0, 60, 'flat m_word 40~60; inc life 14~20; flat res_all 15~20', 'It was carved before there was anything to carve it on.');
Y('weavershands', 'Hands of the Weaver', 'gloves_int', 76, 4, 0, 50, 'flat m_thread 2~4; inc ward 60~90; inc speed 8~12', 'They were never cut off. They simply went on working.');
Y('spoilsoftheslain', 'Spoils of the Slain', 'belt_str', 75, 3, 0, 60, 'flat m_spoils 20~30; flat life 90~130; flat str 40~60', 'Every buckle used to belong to somebody.');
Y('pilgrimsend', "Pilgrim's End", 'amulet_int', 76, 4, 0, 50, 'flat m_shrine 6~9; flat attrs 30~45; inc duration 15~25', 'There was no shrine at the top. So he became one.');
Y('otherhand', 'The Other Hand', 'ring_dex', 77, 5, 0, 45, 'flat m_twin 130~170; flat res_all 10~15', 'Whatever the right one has done, the left one did too.');
Y('crownedheart', 'The Crowned Heart', 'amulet_str', 80, 8, 0, 45, 'flat m_asc 70~100; flat attrs 30~45; flat spirit 20~30', 'You were always going to be this.');
Y('wholecloth', 'The Whole Cloth', 'shield_str', 78, 6, 0, 40, 'flat m_cloth 40~60; flat block 8~12; inc armour 80~120', 'Hold it to the light and there are no seams at all.');
Y('oldestname', 'The Oldest Name', 'greatsword_str', 80, 8, 0, 35, 'inc wdmg 220~280; flat m_wake 60~90; flat critmulti 30~50', 'It had one before metal did.');
Y('unrepentant', 'Unrepentant', 'jewel_str', 76, 4, 0, 40, 'flat m_key 50~75; inc damage 25~40', 'Ask it what it gave up. It will not know what you mean.');
Y('hungryknot', 'The Hungry Knot', 'jewel_int', 80, 8, 0, 35, 'flat m_notables 3~4', 'Put it down anywhere. It will find something.');
Y('laststep', 'The Last Step', 'boots_dex', 78, 6, 0, 45, 'inc movespeed 40~50; flat m_speed 4~6; flat dodge 6~10', 'It lands before you decide to take it.');
Y('motherofall', 'Mother of All', 'body_dex', 82, 10, 0, 40, 'flat m_pack 40~60; flat minions 2; inc minionlife 50~80; inc evasion 80~120', 'She would do anything for you. She has.');
Y('onearrow', 'The Only Arrow', 'quiver_dex', 82, 10, 0, 35, 'flat m_one 55~75; inc damage 80~120 projectile; flat pierce 3 projectile', 'What would you do with a second?');
Y('neverlettinggo', 'Hands That Never Let Go', 'gloves_dex', 84, 12, 3, 40, 'flat m_forever 15~25; inc damage 60~90 dot; flat life 80~120', 'It has been years. They are still holding on.');
Y('thetruth', 'Unmaker', 'staff_int', 86, 14, 4, 35, 'inc damage 240~310 spell; flat m_lowres 10~18; flat cascade 1 area', 'It finds the thread that holds you together. It is always the same one.');
Y('onewithin', 'The One Within', 'wand_int', 86, 14, 4, 35, 'inc damage 170~230 spell; flat m_splice 60~90; inc cdr 20~30', 'Open it, and there is another. Open that.');
Y('edgeofall', 'The Edge of Everything', 'belt_int', 88, 16, 6, 30, 'flat m_peril 4~6; flat ward 120~180; flat res_all 15~25', 'Most people stop well before this. You can see their footprints.');

/** only the Unburied Host carries this one, see hostMyth in data/treasure.ts. It always holds two of the lines below, now and then three */
Y('tenhundred', 'Ten Hundred Dead', 'belt_str', 80, 0, 0, 0, 'flat m_rampage 1000; inc life 12~18; flat res_all 15~20', 'A thousand notches, and no room for one more. He stopped cutting them. He did not stop.');
Object.assign(UNIQUES.tenhundred, { boss: 'host', third: .05, pool: [
  { id: 'dmg', mods: 'more damage 2~3 ?ramp100' }, { id: 'spd', mods: 'more speed 1~1.6 ?ramp100' }, { id: 'crit', mods: 'flat critmulti 5~8 ?ramp100' }, { id: 'aoe', mods: 'inc aoe 3~4.5 ?ramp100' }, { id: 'pen', mods: 'flat pen 1.5~2.2 ?ramp100' }, { id: 'hide', mods: 'more taken -1~-1.6 ?ramp100' }] });
for (const p of UNIQUES.tenhundred.pool!) M(p.mods);

// ------------------------------------------------------------------ echoes: legendary powers, extractable and imprintable. What they do is written in sim/echoes.ts
export interface Echo { id: string; name: string; slots: Slot[]; mods: string; lvl: number; icon: string; w: number; tags: string[]; kind: string }
export const ECHOES: Record<string, Echo> = {}; export { ECHO_KINDS };
const OFF: Slot[] = ['weapon', 'gloves', 'amulet', 'ring'], DEFS: Slot[] = ['helm', 'body', 'boots', 'offhand', 'belt'], ANY: Slot[] = [...OFF, ...DEFS]; const PLACES = { off: OFF, def: DEFS, any: ANY };
for (const e of ECHO_DEFS) { M(e.mods); ECHOES[e.id] = { id: e.id, name: e.name, slots: PLACES[e.sl], lvl: e.lvl, w: e.w, icon: e.icon, mods: e.mods, tags: e.tags.split(' '), kind: e.kind }; }

// ---- the Mythic of every other Convergence. Its own lines are always there. The rest are drawn from its pool, so copies differ. What the laws do is written in sim/chase.ts
export const C = (boss: string, id: string, name: string, base: string, mods: string, lore: string, pool: string, o: { lines?: number; third?: number; each?: boolean } = {}) => { Y(id, name, base, 80, 0, 0, 0, mods, lore); const P = pool.split('\n').map(q => q.trim()).filter(Boolean).map(q => { const [k, m, g] = q.split('|').map(z => z.trim()); if (M(m).length !== 1) throw new Error('one Modifier to a line: ' + q); return { id: k, mods: m, ...(g ? { g } : {}) }; }); if (new Set(P.map(p => p.id)).size !== P.length) throw new Error('two lines called alike on ' + name); Object.assign(UNIQUES[id], { boss, third: .05, pool: P, ...o }); };
C('mirror', 'bothsides', 'Both Sides of the Glass', 'helm_dex', 'inc evasion 110~150; flat attrs 20~35', 'He asked which of them was the reflection. Neither would say.', `
  edge | flat mir_edge 45~70
  iron | flat mir_iron 45~70
  smoke | flat mir_smoke 45~70
  veil | flat mir_veil 45~70
  stride | flat mir_stride 30~45
  linger | flat mir_linger 150~220
  haste | flat mir_haste 150~220
  reach | flat mir_reach 100~150
  flesh | flat mir_flesh 120~180
  kin | flat mir_kin 60~90`);
C('seam', 'wearingthehole', 'Wearing the Hole', 'body_int', 'flat conv_phys_void 100; flat conv_light_void 100; flat conv_cold_void 100; flat conv_fire_void 100; inc ward 110~150', 'It does up at the front. Do not look down while you do it.', `
  dmg | more damage 16~24 void
  full | more damage 40~60 void ?vfull
  pen | flat pen 12~18
  ward | more damage 1~1.5 void ?perward
  hex | more damage 20~28 void ?vhexed
  crit | flat critmulti 50~75
  aoe | inc aoe 35~50
  pois | flat poison 60~90
  leech | flat leech 1~1.6
  res | flat res_void 40~55`);
C('spectrum', 'threeofonemind', 'Three of One Mind', 'amulet_int', 'flat m_three 24~34; flat ignite 20~30; flat freeze 15~20; flat shock 20~30', 'They have not agreed on anything since. They did not need to.', `
  f1 | more damage 14~20 ?vignited | fire
  f2 | flat igniteblast 10~15 | fire
  f3 | inc ailspeed 25~38 | fire
  f4 | inc damage 90~130 fire | fire
  c1 | more damage 18~26 ?vchilled | cold
  c2 | flat shatter 60~90 | cold
  c3 | inc chilleff 60~90 | cold
  c4 | inc damage 90~130 cold | cold
  l1 | more damage 14~20 ?vshocked | light
  l2 | flat zap 30~45 | light
  l3 | inc shockeff 60~90 | light
  l4 | inc damage 90~130 light | light`, { each: true });
C('assayer', 'theevenhand', 'The Even Hand', 'gloves_str', 'flat m_even 20~40; inc armour 110~150', 'She put a feather in one pan and a king in the other, and waited for the king to say something.', `
  sdmg | more damage 1~1.5 ?perstr
  sarm | inc armour 7~10 ?perstr
  slife | inc life 1~1.5 ?perstr
  dspd | more speed .7~1 ?perdex
  dcrit | flat critmulti 4~6 ?perdex
  deva | inc evasion 7~10 ?perdex
  ipen | flat pen .9~1.3 ?perint
  iward | inc ward 6~9 ?perint
  iaoe | inc aoe 2~3 ?perint`);
C('glazier', 'tenthousandwindows', 'Ten Thousand Windows', 'bow_dex', 'inc wdmg 240~300; flat m_shards 9~13; flat pierce 2 projectile', 'Every arrow that went through one came out of all of them.', `
  chain | flat chain 2 projectile
  fork | flat fork 1 projectile
  split | flat split 4 projectile
  ret | flat ret 1 projectile
  home | flat homing 1 projectile
  proj | flat proj 2 projectile
  far | flat farshot 40~60
  near | flat pointblank 40~60
  spd | inc speed 18~26 attack
  crit | flat critmulti 50~75 projectile`);
C('whitehart', 'whitherthehart', 'Whither the Hart', 'belt_int', 'flat m_herd 60~85; inc minionlife 60~90; inc life 8~12', 'Nobody drove them. One went, and then all of them had always been going there.', `
  num | flat minions 2
  dmg | more damage 16~24 minion
  spd | inc minionspeed 28~40
  crit | flat critmulti 60~90 minion
  boom | flat minionexplode 25~40
  aoe | inc aoe 40~60 minion
  hide | more taken -1~-1.5 ?perminion
  you | flat minionyou 50~75
  boss | more damage 20~30 minion ?vboss`);
C('armistice', 'standingorders', 'Standing Orders', 'helm_str', 'flat m_orders 3; inc armour 110~150; flat life 60~90', 'The war is over. Nobody has countermanded them.', `
  fdmg | more damage 5~7.5 ?perfury
  fspd | more speed 3~4.5 ?perfury
  faoe | inc aoe 9~13 ?perfury
  icrit | flat critmulti 15~22 ?perinsight
  ipen | flat pen 3.5~5 ?perinsight
  icdr | inc cdr 6~9 ?perinsight
  ghide | more taken -2.5~-3.6 ?pergrit
  gregen | flat regenpct .5~.8 ?pergrit
  gblock | flat block 3.5~5 ?pergrit
  mfury | flat maxfury 2
  mins | flat maxinsight 2
  mgrit | flat maxgrit 2`);
C('fullhouse', 'theentirecompany', 'The Entire Company', 'body_dex', 'flat m_cast 2; inc evasion 110~150; inc cdr 12~18', 'Eleven roles, one pair of boots, and nobody in the stalls who noticed.', `
  dmg | more damage 3.5~5 ?perskill
  spd | more speed 2.4~3.5 ?perskill
  crit | flat critmulti 11~16 ?perskill
  aoe | inc aoe 6~9 ?perskill
  hide | more taken -1.6~-2.4 ?perskill
  move | inc movespeed 5~7 ?perskill
  pen | flat pen 2.6~3.8 ?perskill
  lead | flat headstart 24~36
  cross | flat crossfire 7~10`);
C('thirteenth', 'theunwoundhour', 'The Unwound Hour', 'focus_int', 'flat m_hour 6~9; inc ward 90~130', 'He kept it in a drawer for when he would need it. He needed it at a quarter past.', `
  cdr | inc cdr 28~40
  hold | flat stockpile 1
  wind | flat windup 9~13
  start | flat headstart 30~45
  dur | inc duration 40~60
  aoe | inc aoe 35~50
  lvl | flat level 1
  crit | inc crit 90~130
  fresh | more damage 30~44 ?fresh`);
C('firstcast', 'thefirsthammer', 'The First Hammer', 'mace_str', 'inc wdmg 240~300; flat m_mould 36~52', 'Every other hammer remembers being struck by it.', `
  after | flat aftershock 35~50
  casc | flat cascade 1 area
  aoe | inc aoe 35~50 melee
  slam | more damage 18~26 slam
  break | more damage 24~34 ?vstunned
  poise | flat stunhit 90~130
  fire | flat gain_phys_fire 22~32
  bleed | flat bleedburst 12~18
  crit | flat critmulti 50~75 melee
  spd | inc speed 14~20 melee`);
C('palefever', 'patientnothing', 'Patient Nothing', 'amulet_dex', 'flat m_ailing 7~10; flat dotcrit 1', 'No name, no address, no next of kin. No change.', `
  pois | flat poison 60~90
  bleed | flat bleed 60~90
  ign | flat ignite 60~90
  rate | inc ailspeed 25~38
  dmg | more damage 14~20 dot
  crit | flat critlife 35~50
  spread | flat spread 3
  stack | more damage 5~7.5 ?vailing
  dur | inc duration 40~60
  hide | more taken -9~-13`);
C('creditor', 'whatitcost', 'What It Cost', 'wand_int', 'inc damage 180~240 spell; flat m_price 5~7; inc cost 60~90', 'It does not say what it cost. It asks whether you are quite sure.', `
  pool | more damage 1.6~2.4 ?permana
  mana | inc mana 40~60
  regen | inc manaregen 90~130
  full | more damage 18~26 ?fullmana
  low | more damage 26~38 ?lowmana
  skin | flat mindover 22~32
  drink | flat manaleech .8~1.2
  crit | flat critmulti 50~75 spell
  lvl | flat level 1 spell
  spd | inc speed 18~26 spell`);
C('instar', 'nothingtogrowinto', 'Nothing Left to Grow Into', 'body_str', 'flat m_skin 22~32; inc life 16~24; inc armour 90~130', 'It split down the back one last time, and there was only more of it.', `
  dmg | more damage 1.2~1.8 ?perlife
  crit | flat critmulti 4~6 ?perlife
  aoe | inc aoe 2~3 ?perlife
  pen | flat pen .8~1.2 ?perlife
  thorn | flat thorns 260~380
  regen | flat regenpct 2~3
  rec | inc recovery 40~60
  hide | more taken -10~-14 ?ward
  wreg | inc wardregen 90~130
  res | flat maxres 3~5`);
C('faultless', 'notonemark', 'Not One Mark', 'sword_dex', 'inc wdmg 230~290; flat m_flawless 28~40; inc crit 90~130', 'He looked for one until his eyes went. Then he used his thumb.', `
  multi | flat critmulti 60~90
  twice | flat twicecrit 14~20
  recent | more speed 12~17 ?crit
  sky | flat stormcall 30~45
  ins | flat insightcrit 35~50
  perins | flat critmulti 16~24 ?perinsight
  pen | flat pen 12~18
  leech | flat leech 1~1.6
  boss | more damage 20~30 ?vboss
  whole | more damage 18~26 ?fulllife`);
C('toastmaster', 'halffullhalfempty', 'Half Full, Half Empty', 'belt_str', 'flat m_halves 30~50; inc life 10~15', 'To your very good health! To what is left of it!', `
  ldmg | more damage 16~24 ?lowlife
  lspd | more speed 11~16 ?lowlife
  lleech | flat leech 1~1.6 ?lowlife
  lhide | more taken -9~-13 ?lowlife
  fcrit | flat critmulti 50~75 ?fulllife
  faoe | inc aoe 35~50 ?fulllife
  fpen | flat pen 12~18 ?fulllife
  fcdr | inc cdr 26~38 ?fulllife
  fres | flat maxres 3~5 ?fulllife`);
C('hungryhouse', 'thedoor', 'The Door', 'shield_str', 'flat m_door 90~130; flat block 12~18; inc armour 110~150', 'It was only ever on this side of the house.', `
  arm | more damage 1.8~2.7 ?perarmour
  dmg | more damage 16~24 ?shield
  still | more damage 26~38 ?still
  shut | more taken -14~-20 ?still
  thorn | flat thorns 280~400
  grit | flat grithit 40~60
  ele | flat armourele 25~38
  sup | flat spellblock 20~28
  life | flat lifehit 14~22
  aoe | inc aoe 35~50`);
C('numbernine', 'doesnotstop', 'Does Not Stop Here', 'boots_dex', 'inc movespeed 24~32; flat m_onward 10~16; inc evasion 100~140', 'He had his bag in one hand and his hat in the other, and he was still smiling when it went by.', `
  dmg | more damage 16~24 ?moving
  spd | more speed 11~16 ?moving
  crit | inc crit 100~150 ?moving
  aoe | inc aoe 35~50 ?moving
  hide | more taken -8~-12 ?moving
  regen | flat regenpct 1.6~2.4 ?moving
  dodge | flat dodge 10~15 ?moving
  land | more damage 30~44 ?landed
  trail | flat firetrail 4~6`);
C('fifthace', 'uphissleeve', 'Up His Sleeve', 'gloves_int', 'flat m_suit 18~26; inc ward 90~130', 'There were four in the pack, one in his hand, and one more where his hand had been.', `
  b1 | more damage 6~9 attack | Blades
  b2 | inc speed 10~14 attack | Blades
  b3 | flat critmulti 22~32 attack | Blades
  b4 | inc damage 60~90 attack | Blades
  b5 | flat bleed 30~45 attack | Blades
  e1 | more damage 6~9 spell | Embers
  e2 | inc speed 10~14 spell | Embers
  e3 | flat critmulti 22~32 spell | Embers
  e4 | inc damage 60~90 spell | Embers
  e5 | inc cdr 11~16 | Embers
  o1 | more damage 6~9 minion | Bones
  o2 | inc minionspeed 12~17 | Bones
  o3 | inc minionlife 45~65 | Bones
  o4 | inc damage 60~90 minion | Bones
  o5 | flat minionexplode 12~18 | Bones
  r1 | inc life 7~10 | Roots
  r2 | flat res_all 10~14 | Roots
  r3 | flat regenpct .7~1 | Roots
  r4 | more taken -3~-4.5 | Roots
  r5 | flat dodge 4~6 | Roots`, { lines: 4 });
C('fullstop', 'thelastword', 'The Last Word', 'helm_int', 'flat m_verdict 9~13; flat hexmax 1; inc ward 110~150', 'It is not a long one. Everybody agrees with it.', `
  dmg | more damage 16~24 ?vhexed
  eff | inc hexeff 35~50
  max | flat hexmax 1
  hit | flat hexhit 30~45
  boom | flat hexblast 12~18
  dot | more damage 14~20 dot
  shred | flat expose 14~20
  low | more damage 28~40 ?vlow
  dur | inc duration 40~60`);
/** Between them these two have a line for every Aura. A line does nothing until its Aura is active */
C('firstdark', 'thefirsteye', 'The First Eye', 'jewel_int', 'flat spirit 12~18', 'Before there was anything to look at, it was already open.', `
  emberheart | flat pen 13~19 ?au_emberheart
  rimeveil | flat cull 8~12 ?au_rimeveil
  stormpulse | more speed 11~16 ?au_stormpulse
  gravewhisper | flat explode 24~34 ?au_gravewhisper
  warbanner | more damage 16~23 ?au_warbanner
  exactitude | flat critmulti 50~75 ?au_exactitude
  bloodpact | flat leech 1.2~1.8 ?au_bloodpact
  packbond | more damage 20~28 minion ?au_packbond
  hourkeeper | inc cdr 26~38 ?au_hourkeeper
  stormcrown | flat stormcall 30~45 ?au_stormcrown
  limelight | flat twicecrit 15~22 ?au_limelight
  metronome | inc speed 26~38 ?au_metronome
  whiteheat | more damage 18~26 dot ?au_whiteheat
  alliteration | flat mirage 16~24 ?au_alliteration
  syzygy | inc crit 110~160 ?au_syzygy
  swarmmind | inc aoe 38~55 ?au_swarmmind
  pitch | flat lucky 45~65 ?au_pitch
  crisis | inc ailspeed 28~40 ?au_crisis
  drumbeat | flat aftershock 28~40 ?au_drumbeat
  survey | flat proj 2 ?au_survey
  nightfall | flat burst 28~40 ?au_nightfall
  bloodscent | inc minionspeed 28~40 ?au_bloodscent`);
C('organ', 'everystop', 'Every Stop Pulled Out', 'amulet_str', 'flat spirit 22~32; flat attrs 20~30', 'The last page asks for a silence, held for as long as anyone can bear, and then all of it.', `
  bastion | more taken -10~-14 ?au_bastion
  wardlight | more ward 28~40 ?au_wardlight
  thornmantle | more armour 45~65 ?au_thornmantle
  gluttony | more life 11~16 ?au_gluttony
  galewind | inc movespeed 24~34 ?au_galewind
  procession | flat igniteblast 10~15 ?au_procession
  mirrorveil | flat dodge 13~18 ?au_mirrorveil
  deepwells | flat mindover 24~34 ?au_deepwells
  gallery | more damage 15~22 ?au_gallery
  sharedtorment | flat expose 16~24 ?au_sharedtorment
  pokerface | flat spellblock 24~34 ?au_pokerface
  nightshift | flat regenpct 2.2~3.2 ?au_nightshift
  houserules | flat block 15~22 ?au_houserules
  manners | more evasion 45~65 ?au_manners
  joinery | inc recovery 45~65 ?au_joinery
  usury | inc cost -35~-50 ?au_usury
  lastskill2 | more damage 11~15 ?au_lastskill2
  undertowskill2 | more damage 11~15 ?au_undertowskill2
  marrowskill2 | more damage 11~15 ?au_marrowskill2
  silverprintskill2 | more damage 11~15 ?au_silverprintskill2
  tithehourskill2 | more damage 11~15 ?au_tithehourskill2
  looseends | flat w_tie 14~20 ?au_looseends
  panehalo | inc wardregen 100~150 ?au_panehalo`);
{ const got = [...UNIQUES.thefirsteye.pool!, ...UNIQUES.everystop.pool!].map(p => p.id); for (const a of AURAS) if (got.filter(q => q === a).length !== 1) throw new Error('an Aura without a line of its own: ' + a); }
EXT.registerUniques({ Z: U, mr: F, Ar: Y, Ce: UNIQUES });
C('bellfounder', 'lastpeal', 'The Last Peal', 'mace_str', 'flat x_stn_nova 45~65; flat stunhit 60~90', 'It was cast to be heard once. They have been listening ever since.', `
  toll | flat x_third_quake 38~52
  peal | flat x_sixth_nova 32~44
  carry | flat x_far_spite 40~56
  clapper | flat x_crit_stun .5~.8
  overtone | flat x_shk_arc 26~38
  hush | flat x_rest_swell 45~65
  crack | flat x_rare_bare 9~14
  rope | flat x_hurt_quick .5~.8
  knell | flat x_kill_star 24~34
  crowd | flat x_pack_draw 4~6`);
C('saltwarden', 'lowesttide', 'The Lowest Tide', 'boots_dex', 'flat x_move_rift 26~38; inc movespeed 24~32; inc evasion 90~130', 'Further out than anybody had walked. The ship was there, and the bell, and the table still laid.', `
  crust | flat x_chl_spikes 26~36
  brine | flat x_sick_wither 18~26
  undertow | flat x_run_draw 4~6
  mirage | flat x_far_gghost 30~42
  thirst | flat x_dry_sip 9~14
  glare | flat x_crit_gray 20~28
  bone | flat x_weak_lance 28~40
  tracks | flat x_move_hasten 12~17
  shelter | flat x_calm_shield 7~11
  storm | flat x_third_jolt 14~20`);
C('waxarchivist', 'everynameinwax', 'Every Name in Wax', 'focus_int', 'flat x_burn_linger 1.5~2.2; flat x_kill_shade 26~38; inc ward 110~150', 'Press a thumb to the page and it presses back.', `
  drip | flat x_burn_pool 16~24
  wick | flat x_brim_scald 40~56
  seal | flat x_rare_mark 10~15
  copy | flat x_third_again 45~60
  thumb | flat x_near_double 26~36
  melt | flat x_sick_infect 3~4
  index | flat x_other_mind 55~75
  shelf | flat x_still_trap 34~48
  smoke | flat x_burn_mist 16~24
  cooling | flat x_calm_brace 11~16`);

treasureLast(U,C);

























treasureUndertow(U,C);

























treasureMarrow(U,C);

























treasureSilverprint(U,C);

























treasureTithehour(U,C);
treasureStrung(U, C);
























