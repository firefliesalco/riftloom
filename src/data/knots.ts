import {knotTithehour} from "../data/tithehourContent.ts";
import {knotSilverprint} from "../data/silverprintContent.ts";
import {knotMarrow} from "../data/marrowContent.ts";
import {knotUndertow} from "../data/undertowContent.ts";
import {knotLast} from "../data/lastContent.ts";
import type { Col } from './supports.ts';
/** ORIGINAL SYSTEM: Threads care about their neighbours. Two same-coloured Threads side by side harmonise,
 *  and specific ordered pairs tie a named Knot with its own power. */
export interface Knot { id: string; name: string; seq: string[]; mods: string; desc: string }
export const HARMONY: Record<Col, { name: string; mods: string }> = {
  r: { name: 'Crimson Harmony', mods: 'more damage 6' }, g: { name: 'Viridian Harmony', mods: 'more speed 5; inc projspeed 8' }, b: { name: 'Cobalt Harmony', mods: 'inc aoe 9; inc cdr 6; inc cost -6' }, w: { name: 'Pale Harmony', mods: 'more damage 5; more speed 3' },
};
export const KNOTS: Knot[] = [];
export const K = (id: string, name: string, seq: string, mods: string, desc: string) => { KNOTS.push({ id, name, seq: seq.split('>'), mods, desc }); };
K('hydra', 'Hydra Knot', 'volley>forking', 'flat fork 1; flat proj 1', 'Cut one, get two.');
K('prism', 'Kaleidoscope Knot', 'shatterglass>ricochet', 'flat split 3; flat chain 1', 'Shards that bounce.');
K('comet', 'Comet Knot', 'longshot>homecoming', 'flat farshot 30; more damage 12 projectile', 'The return trip counts too.');
K('hive', 'Hive Knot', 'hungering>volley', 'flat proj 2; inc projspeed 25', 'Too many teeth to count.');
K('sun', 'Sunburst Knot', 'ringvolley>shatterglass', 'flat split 3; flat burst 12', 'A flower made of violence.');
K('pyro', 'Pyroclasm Knot', 'wildfire>corpsebloom', 'flat igniteblast 8; flat explode 15', 'Fire looks for company.');
K('winter', 'Endless Winter Knot', 'hypothermia>deepfreeze', 'flat shatter 50; flat freeze 15; flat frostpulse 2.4', 'It does not end. That is the point.');
K('storm', 'Stormfront Knot', 'overcharge>sparkarc', 'flat zap 20; flat shockblast 3', 'The air tastes of coins.');
K('plague', 'Black Harvest Knot', 'venom>contagion', 'flat spread 2; flat poisoncloud 2', 'What was sown.');
K('blood', 'Slaughterhouse Knot', 'openveins>executioner', 'flat bleedburst 8; flat cull 5', 'Hooks on the ceiling.');
K('resound', 'Resounding Knot', 'twincast>cascading', 'inc aoe 20; more damage 14 area', 'Again, and also over there.');
K('quake', 'Tectonic Knot', 'aftershocks>focal', 'flat aftershock 40; more damage 10 area', 'Pressure, then release.');
K('gravity', 'Gravity Knot', 'undertow>widening', 'flat pull 3; more damage 14 area', 'Everything arrives at once.');
K('mirror', 'Mirror Knot', 'mirage>multistrike', 'flat mirage 12; more speed 8', 'Which one is the reflection?');
K('host', 'Hollow Host Knot', 'legion>deathpact', 'flat minionexplode 40; flat minions 1; flat echosummon 10', 'They were always going to die.');
K('wolf', 'Wolf Knot', 'feralbond>minionforce', 'inc minionspeed 20; more damage 14 minion', 'Run with it.');
K('eye', "Needle's Eye Knot", 'critthread>critdmg', 'flat twicecrit 12; inc crit 30', 'Thread it.');
K('coin', 'Double or Nothing Knot', 'gambler>critthread', 'flat lucky 80; flat twicecrit 8', 'Heads. Heads. Heads.');
K('idol', 'Pantheon Knot', 'totem>twincast', 'flat totemmax 1; more damage 10', 'A quorum.');
K('dead', "Deadman's Knot", 'killcast>corpsebloom', 'flat explode 25; flat killcast 15', 'Dominoes.');
K('loop', 'Feedback Knot', 'critcast>insight', 'flat critcast 20; flat insightcrit 20', 'Thought begets thought.');
K('spite', 'Spite Knot', 'hurtcast>leeching', 'flat leech 1; more damage 20', 'Try that again.');
K('trans', 'Philosopher Knot', 'unbound>elefocus', 'flat gain_phys_fire 10; flat gain_fire_cold 10; flat gain_cold_light 10; flat gain_light_fire 10', 'A contradiction, tied neatly.');
K('needle', 'Lancet Knot', 'needlepoint>swiftstring', 'flat pierce 3; flat tw_grow 8', 'In one side, out the other, on to Tuesday.');
K('flood', 'Floodgate Knot', 'pentfury>surgeflow', 'flat seals 2; more damage 10', 'Hold. Hold. Hold. Now.');
K('ash', 'Ashen Road Knot', 'scorched>lingering', 'flat ground 2; more damage 18 dot; flat firetrail 2', 'You can see where you have been.');
/* ---- the leagues. Each of these does something the two Threads alone do not: x_<trigger>_<effect> is a Knack, from sim/knacks.ts. The mods are read when a
 *  skill is worked out, not here, because those words are only known once the simulation is loaded. scripts/knots.test.ts reads and plays them all */
// Glasswrought
K('stained', 'Stained Glass Knot', 'panework>hoarglaze', 'flat x_crit_gpane 14; inc aoe 10', 'Lead holds it together. For now.');
K('twoway', 'Two-Way Mirror Knot', 'mirage>secondsight', 'flat mirage 6; flat x_third_gghost 26', 'Somebody is standing on the other side.');
// The Pale Menagerie
K('hounds', 'Hue and Cry Knot', 'feralbond>goad', 'flat fergain 40; more damage 12 minion', 'All of them at once, and downhill.');
K('antlers', 'Rutting Knot', 'pointout>barbedtine', 'flat beastcall 25; flat x_rare_antler 24', 'The biggest one there. Of course.');
// The Long Eclipse
K('totality', 'Totality Knot', 'nightbead>hangdark', 'flat x_sixth_sun 26; flat x_pack_draw 4', 'Do look directly at it.');
K('vesper', 'Vesper Knot', 'duskreap>cursebite', 'flat hexhit 15; more damage 13 ?vhexed', 'Said quietly, at the end of the day, about somebody.');
K('longnight', 'Long Night Knot', 'widening>patience', 'inc hexeff 14; inc aoe 15; inc duration 20', 'It reaches everybody. It only has to wait.');
// The Old War
K('ram', 'Battering Ram Knot', 'concussive>siegebreaker', 'flat stunhit 40; flat x_pack_quake 20', 'Knock first. Then do not knock.');
K('flank', 'Flanking Knot', 'forcedmarch>gapfinder', 'more speed 6; more damage 12 ?vpoise', 'All night on foot, and there it is: the side nobody watches.');
// The Masquerade
K('curtain', 'Curtain Call Knot', 'coldopen>encore', 'flat x_fresh_again 55; flat x_sixth_double 45', 'They clapped before it had begun.');
K('wings', 'Costume Knot', 'quickchange>runningstitch', 'more damage 8 ?moving; flat x_move_hasten 9', 'Sewn into it, on the way to the stage.');
// The Drowned Fleet
K('drowning', 'Drowning Knot', 'undertow>soaking', 'more damage 8; flat x_pack_nova 14; flat x_sixth_draw 3', 'Do not swim against it. Do not swim.');
K('wreckers', "Wreckers' Knot", 'deadweight>salvage', 'flat tw_salv 40; flat x_kill_draw 4', 'A lantern on the rocks, and patience.');
// The Stopped Clock
K('escapement', 'Escapement Knot', 'overwound>longcount', 'flat tw_count 45; flat x_sixth_quick .3', 'Tick is the easy part.');
K('pendulum', 'Counterpoise Knot', 'gearing>slowhand', 'flat tw_cog 1; flat x_third_quake 20', 'It takes its time going out. It does not take its time coming back.');
// The Cold Forge
K('smithy', 'Smithy Knot', 'sparks>stamp', 'flat tw_stamp 40; flat x_sixth_spikes 22', 'Ring, ring, ring, clang.');
K('drophammer', 'Drop Hammer Knot', 'heavyhead>aftershocks', 'flat aftershock 20; flat x_rare_stun .5', 'You feel it in the next village.');
// The Blank Country
K('cairn', 'Cairn Knot', 'landmark>largescale', 'flat tw_landm 5; flat x_still_nova 14', 'Everybody who passes adds a stone.');
K('smuggler', "Smuggler's Knot", 'shortcut>trespass', 'flat tw_tresp 16; flat x_move_swell 14', 'Over the wall, through the garden, and nobody saw.');
// The Pale Fever
K('epidemic', 'Epidemic Knot', 'impurity>compounding', 'flat tw_cmp 25; flat x_sixth_mist 13', 'One of them coughs.');
K('relapsing', 'Relapsing Fever Knot', 'relapse>contagion', 'flat tw_rel 12; flat spread 2; flat x_weak_wither 30', 'Everybody has had it. Everybody has it.');
// The Unfinished Hymn
K('counterpoint', 'Counterpoint Knot', 'staccato>duet', 'flat tw_harm 1.5; flat x_other_arc 28', 'Two tunes that do not listen to each other, and fit.');
K('cadenza', 'Cadenza Knot', 'accompaniment>solo', 'flat tw_accom 12; flat tw_solo 12', 'The orchestra puts down its bows. Then it does not.');
// What Is Owed
K('usury', 'Loan Shark Knot', 'downpayment>instalments', 'flat x_third_double 30; flat x_full_double 18', 'He was very friendly the first time.');
K('boom', 'Boom and Bust Knot', 'jointstock>balloon', 'flat tw_ball 45; flat x_pack_nova 13', 'It can only go up, said everybody who was in it.');
// The Long Moult
K('chrysalis', 'Chrysalis Knot', 'cocooned>metamorphosis', 'flat tw_meta 9; flat x_rare_mark 7', 'It is not asleep in there. It is deciding.');
K('ommatidia', 'Thousand Eyes Knot', 'antennae>compoundeye', 'flat tw_eye 20; flat x_crit_mark 7', 'Once it has seen you, all of it has seen you.');
// The Golden Seam
K('kintsugi', 'Kintsugi Knot', 'hairline>secondfiring', 'flat tw_refire 10; flat x_crit_scald 16', 'Broken here, and here. Gold runs in both.');
K('potter', "Potter's Knot", 'samemould>handmade', 'flat lucky 20; flat x_sixth_gpane 20', 'Every one the same, except for the thumb.');
// The Long Table
K('revenge', 'Best Served Knot', 'colddish>aftertaste', 'flat tw_dish 4; flat x_weak_double 26', 'He asked for the recipe. She said he would know it soon enough.');
K('glutton', "Glutton's Knot", 'secondhelping>leeching', 'flat tw_helping 2; flat leech .8', 'And will there be pudding?');
// The Falling Sky
K('perigee', 'Perigee Knot', 'guidingstar>conjunction', 'flat tw_conj 12; flat x_third_star 15', 'As close as it comes. A little closer.');
K('meteor', 'Meteor Knot', 'redshift>parallax', 'flat x_far_star 11', 'It looked much smaller from over there.');
// The Lodgers
K('keyhole', 'Keyhole Knot', 'thinwalls>backtothewall', 'flat tw_side 12; flat x_crit_lance 12', 'A narrow view, but a very good one.');
K('porter', "Night Porter's Knot", 'quiethours>sparekey', 'flat tw_spare 25; flat x_brim_swell 11', 'He heard nothing, saw nobody, and has every key.');
// The Night Train
K('timetable', 'Timetable Knot', 'returnticket>onthedot', 'flat tw_time 60; flat x_third_quick .2', 'There and back, to the minute.');
K('runaway', 'Runaway Knot', 'deadmanshandle>sidings', 'flat tw_siding 12; flat x_move_spikes 15', 'Nobody has let go. Nobody is holding it either.');
// The Long Game
K('pokerface', 'Poker Face Knot', 'bluff>allin', 'flat tw_allin 4; flat x_other_double 28', 'Not one muscle.');
K('roller', 'High Roller Knot', 'gambler>sidebet', 'flat lucky 30; flat tw_wager 20', 'And another hundred says I am right about that, too.');
K('burncard', 'Burn Card Knot', 'cutthedeck>executioner', 'flat tw_cut 90; flat cull 4', 'The first one off the top goes out. It is only a custom.');
// The Final Draft
K('palimpsest', 'Palimpsest Knot', 'footnotes>margins', 'flat tw_foot 10; flat x_third_lance 13', 'Somebody has written over it, and somebody over them.');
K('stream', 'Stream of Consciousness Knot', 'italics>runon', 'flat tw_runon 1.5; flat x_move_again 17', 'and one thing leads to another and that leads to');
export function knotsOf(sup: (string | null)[]): Knot[] {
  const out: Knot[] = []; for (const k of KNOTS) for (let i = 0; i + k.seq.length <= sup.length; i++) if (k.seq.every((s, j) => sup[i + j] === s)) { out.push(k); break; } return out;
}

knotLast(K);



knotUndertow(K);



knotMarrow(K);



knotSilverprint(K);



knotTithehour(K);


