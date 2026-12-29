import { knotStrung } from './puppetContent.ts';
import {knotTithehour} from "../data/tithehourContent.ts";
import {knotSilverprint} from "../data/silverprintContent.ts";
import {knotMarrow} from "../data/marrowContent.ts";
import {knotUndertow} from "../data/undertowContent.ts";
import {knotLast} from "../data/lastContent.ts";
import type { Col } from './supports.ts'; import { BONDS } from './bonds.ts'; import { PAIRS } from './knotpairs.ts';
/** ORIGINAL SYSTEM: Threads care about their neighbours. Two same-coloured Threads side by side harmonise,
 *  and specific ordered pairs tie a named Knot with its own power. */
export interface Knot { id: string; name: string; seq: string[]; mods: string; desc: string }
export const HARMONY: Record<Col, { name: string; mods: string }> = {
  r: { name: 'Crimson Harmony', mods: 'more damage 6' }, g: { name: 'Viridian Harmony', mods: 'more speed 5; inc projspeed 8' }, b: { name: 'Cobalt Harmony', mods: 'inc aoe 9; inc cdr 6; inc cost -6' }, w: { name: 'Pale Harmony', mods: 'more damage 5; more speed 3' },
};
export const KNOTS: Knot[] = [];
export const K = (id: string, name: string, seq: string, mods: string, desc: string) => { KNOTS.push({ id, name, seq: seq.split('>'), mods, desc }); };
K('hydra', 'Hydra Knot', 'volley>forking', 'flat x_third_blades 16; flat x_kill_bolts 8', 'Cut one, get two.');
K('prism', 'Kaleidoscope Knot', 'shatterglass>ricochet', 'flat x_crit_arc 18; flat x_lone_gpane 25', 'Shards that bounce.');
K('comet', 'Comet Knot', 'longshot>homecoming', 'flat x_far_star 21; flat x_near_boomer 14', 'The return trip counts too.');
K('hive', 'Hive Knot', 'hungering>volley', 'flat x_lone_bolts 11; flat x_pack_mend 3', 'Too many teeth to count.');
K('sun', 'Sunburst Knot', 'ringvolley>shatterglass', 'flat x_pack_gpane 24; flat x_sixth_nova 35', 'A flower made of violence.');
K('pyro', 'Pyroclasm Knot', 'wildfire>corpsebloom', 'flat x_burn_trap 13; flat x_kill_scald 27', 'Fire looks for company.');
K('winter', 'Endless Winter Knot', 'hypothermia>deepfreeze', 'flat x_froz_gpane 11; flat x_chl_wither 24', 'It does not end. That is the point.');
K('storm', 'Stormfront Knot', 'overcharge>sparkarc', 'flat x_shk_arc 11; flat x_crit_star 21', 'The air tastes of coins.');
K('plague', 'Black Harvest Knot', 'venom>contagion', 'flat x_pois_infect 3; flat x_kill_mist 9', 'What was sown.');
K('blood', 'Slaughterhouse Knot', 'openveins>executioner', 'flat x_bld_cull 9; flat x_weak_gash 34', 'Hooks on the ceiling.');
K('resound', 'Resounding Knot', 'twincast>cascading', 'flat x_third_quake 28; flat x_pack_again 33', 'Again, and also over there.');
K('quake', 'Tectonic Knot', 'aftershocks>focal', 'flat x_stn_double 50; flat x_lone_quake 25', 'Pressure, then release.');
K('gravity', 'Gravity Knot', 'undertow>widening', 'flat x_pack_draw 5; flat x_run_nova 21', 'Everything arrives at once.');
K('mirror', 'Mirror Knot', 'mirage>multistrike', 'flat x_third_gghost 49; flat x_move_double 28', 'Which one is the reflection?');
K('host', 'Hollow Host Knot', 'legion>deathpact', 'flat x_kill_shade 9; flat x_pack_trap 25', 'They were always going to die.');
K('wolf', 'Wolf Knot', 'feralbond>minionforce', 'flat x_near_antler 24; flat x_sixth_hasten 10', 'Run with it.');
K('eye', "Needle's Eye Knot", 'critthread>critdmg', 'flat x_crit_double 25; flat x_full_mark 9', 'Thread it.');
K('coin', 'Double or Nothing Knot', 'gambler>critthread', 'flat x_sixth_swell 20; flat x_crit_shade 10', 'Heads. Heads. Heads.');
K('idol', 'Pantheon Knot', 'totem>twincast', 'flat x_still_again 25; flat x_third_trap 29', 'A quorum.');
K('dead', "Deadman's Knot", 'killcast>corpsebloom', 'flat x_kill_trap 18; flat x_pack_star 25', 'Dominoes.');
K('loop', 'Feedback Knot', 'critcast>insight', 'flat x_crit_mind 35; flat x_brim_again 31', 'Thought begets thought.');
K('spite', 'Spite Knot', 'hurtcast>leeching', 'flat x_hurt_mend 3; flat x_desp_spite 38', 'Try that again.');
K('trans', 'Philosopher Knot', 'unbound>elefocus', 'flat x_sick_nova 27; flat x_brim_infect 3', 'A contradiction, tied neatly.');
K('needle', 'Lancet Knot', 'needlepoint>swiftstring', 'flat x_far_lance 19; flat x_run_quick 0.4', 'In one side, out the other, on to Tuesday.');
K('flood', 'Floodgate Knot', 'pentfury>surgeflow', 'flat x_rest_jolt 14; flat x_brim_swell 19', 'Hold. Hold. Hold. Now.');
K('ash', 'Ashen Road Knot', 'scorched>lingering', 'flat x_still_pool 10; flat x_burn_linger 2', 'You can see where you have been.');
/* ---- the Knots written by hand go both ways: a cue of the first with an act that answers the second, and the other way round. x_<trigger>_<effect> is a Knack, from sim/knacks.ts. The mods are read when a
 *  skill is worked out, not here, because those words are only known once the simulation is loaded. scripts/knots.test.ts reads and plays them all */
// Glasswrought
K('stained', 'Stained Glass Knot', 'panework>hoarglaze', 'flat x_crit_gpane 20; flat x_chl_gglaze 13', 'Lead holds it together. For now.');
K('twoway', 'Two-Way Mirror Knot', 'mirage>secondsight', 'flat x_third_gghost 38; flat x_crit_blades 11', 'Somebody is standing on the other side.');
// The Pale Menagerie
K('hounds', 'Hue and Cry Knot', 'feralbond>goad', 'flat x_near_hasten 10; flat x_sixth_antler 43', 'All of them at once, and downhill.');
K('antlers', 'Rutting Knot', 'pointout>barbedtine', 'flat x_rare_antler 29; flat x_bld_mark 9', 'The biggest one there. Of course.');
// The Long Eclipse
K('totality', 'Totality Knot', 'nightbead>hangdark', 'flat x_sixth_sun 20; flat x_pack_draw 5', 'Do look directly at it.');
K('vesper', 'Vesper Knot', 'duskreap>cursebite', 'flat x_hexd_cull 9; flat x_weak_double 31', 'Said quietly, at the end of the day, about somebody.');
K('longnight', 'Long Night Knot', 'widening>patience', 'flat x_third_hexon 3; flat x_brim_numb 20', 'It reaches everybody. It only has to wait.');
// The Old War
K('ram', 'Battering Ram Knot', 'concussive>siegebreaker', 'flat x_pack_quake 24; flat x_stn_nova 38', 'Knock first. Then do not knock.');
K('flank', 'Flanking Knot', 'forcedmarch>gapfinder', 'flat x_move_lance 21; flat x_lone_stun 0.7', 'All night on foot, and there it is: the side nobody watches.');
// The Masquerade
K('curtain', 'Curtain Call Knot', 'coldopen>encore', 'flat x_fresh_again 32; flat x_sixth_double 45', 'They clapped before it had begun.');
K('wings', 'Costume Knot', 'quickchange>runningstitch', 'flat x_move_blades 13; flat x_run_hasten 10', 'Sewn into it, on the way to the stage.');
// The Drowned Fleet
K('drowning', 'Drowning Knot', 'undertow>soaking', 'flat x_pack_rift 16; flat x_chl_draw 5', 'Do not swim against it. Do not swim.');
K('wreckers', "Wreckers' Knot", 'deadweight>salvage', 'flat x_stn_trap 42; flat x_kill_draw 5', 'A lantern on the rocks, and patience.');
// The Stopped Clock
K('escapement', 'Escapement Knot', 'overwound>longcount', 'flat x_sixth_quick 0.4; flat x_rest_quake 70', 'Tick is the easy part.');
K('pendulum', 'Counterpoise Knot', 'gearing>slowhand', 'flat x_third_quake 28; flat x_move_swell 19', 'It takes its time going out. It does not take its time coming back.');
// The Cold Forge
K('smithy', 'Smithy Knot', 'sparks>stamp', 'flat x_sixth_spikes 35; flat x_stn_bolts 18', 'Ring, ring, ring, clang.');
K('drophammer', 'Drop Hammer Knot', 'heavyhead>aftershocks', 'flat x_rare_stun 0.7; flat x_third_spikes 27', 'You feel it in the next village.');
// The Blank Country
K('cairn', 'Cairn Knot', 'landmark>largescale', 'flat x_still_nova 17; flat x_pack_spikes 23', 'Everybody who passes adds a stone.');
K('smuggler', "Smuggler's Knot", 'shortcut>trespass', 'flat x_move_swell 19; flat x_full_gghost 27', 'Over the wall, through the garden, and nobody saw.');
// The Pale Fever
K('epidemic', 'Epidemic Knot', 'impurity>compounding', 'flat x_sixth_infect 3; flat x_sick_venom 3', 'One of them coughs.');
K('relapsing', 'Relapsing Fever Knot', 'relapse>contagion', 'flat x_weak_wither 24; flat x_kill_infect 3', 'Everybody has had it. Everybody has it.');
// The Unfinished Hymn
K('counterpoint', 'Counterpoint Knot', 'staccato>duet', 'flat x_other_arc 43; flat x_sixth_mind 35', 'Two tunes that do not listen to each other, and fit.');
K('cadenza', 'Cadenza Knot', 'accompaniment>solo', 'flat x_other_lance 46; flat x_lone_gghost 34', 'The orchestra puts down its bows. Then it does not.');
// What Is Owed
K('usury', 'Loan Shark Knot', 'downpayment>instalments', 'flat x_third_double 35; flat x_full_linger 2', 'He was very friendly the first time.');
K('boom', 'Boom and Bust Knot', 'jointstock>balloon', 'flat x_pack_nova 23; flat x_rest_sun 70', 'It can only go up, said everybody who was in it.');
// The Long Moult
K('chrysalis', 'Chrysalis Knot', 'cocooned>metamorphosis', 'flat x_calm_antler 24; flat x_sixth_shield 5', 'It is not asleep in there. It is deciding.');
K('ommatidia', 'Thousand Eyes Knot', 'antennae>compoundeye', 'flat x_crit_mark 9; flat x_other_bolts 21', 'Once it has seen you, all of it has seen you.');
// The Golden Seam
K('kintsugi', 'Kintsugi Knot', 'hairline>secondfiring', 'flat x_crit_scald 31; flat x_sick_gpane 29', 'Broken here, and here. Gold runs in both.');
K('potter', "Potter's Knot", 'samemould>handmade', 'flat x_sixth_gpane 36; flat x_third_blades 16', 'Every one the same, except for the thumb.');
// The Long Table
K('revenge', 'Best Served Knot', 'colddish>aftertaste', 'flat x_rest_linger 2; flat x_weak_spite 31', 'He asked for the recipe. She said he would know it soon enough.');
K('glutton', "Glutton's Knot", 'secondhelping>leeching', 'flat x_sixth_mend 3; flat x_near_again 28', 'And will there be pudding?');
// The Falling Sky
K('perigee', 'Perigee Knot', 'guidingstar>conjunction', 'flat x_third_star 29; flat x_other_sun 61', 'As close as it comes. A little closer.');
K('meteor', 'Meteor Knot', 'redshift>parallax', 'flat x_far_star 21; flat x_run_boomer 15', 'It looked much smaller from over there.');
// The Lodgers
K('keyhole', 'Keyhole Knot', 'thinwalls>backtothewall', 'flat x_wall_lance 33; flat x_crit_arc 18', 'A narrow view, but a very good one.');
K('porter', "Night Porter's Knot", 'quiethours>sparekey', 'flat x_brim_swell 19; flat x_calm_quick 0.4', 'He heard nothing, saw nobody, and has every key.');
// The Night Train
K('timetable', 'Timetable Knot', 'returnticket>onthedot', 'flat x_third_quick 0.4; flat x_run_boomer 15', 'There and back, to the minute.');
K('runaway', 'Runaway Knot', 'deadmanshandle>sidings', 'flat x_move_spikes 21; flat x_wall_hasten 10', 'Nobody has let go. Nobody is holding it either.');
// The Long Game
K('pokerface', 'Poker Face Knot', 'bluff>allin', 'flat x_other_double 60; flat x_third_star 29', 'Not one muscle.');
K('roller', 'High Roller Knot', 'gambler>sidebet', 'flat x_sixth_mark 10; flat x_rare_swell 20', 'And another hundred says I am right about that, too.');
K('burncard', 'Burn Card Knot', 'cutthedeck>executioner', 'flat x_weak_cull 9; flat x_kill_blades 10', 'The first one off the top goes out. It is only a custom.');
// The Final Draft
K('palimpsest', 'Palimpsest Knot', 'footnotes>margins', 'flat x_third_lance 27; flat x_pack_mark 10', 'Somebody has written over it, and somebody over them.');
K('stream', 'Stream of Consciousness Knot', 'italics>runon', 'flat x_move_again 31; flat x_sixth_blades 20', 'and one thing leads to another and that leads to');

knotLast(K);
knotUndertow(K);
knotMarrow(K);
knotSilverprint(K);
knotTithehour(K);
knotStrung(K);
/* ---- the rest: the first Thread says when, the second says what. See data/bonds.ts; scripts/mkknots.ts chose the pairs, about a tenth of all Threads for each */
for (const l of PAIRS.trim().split('\n')) { const [id, x, v] = l.split(' '), [a, b] = id.split('>'); if (BONDS[a] && BONDS[b]) KNOTS.push({ id, name: `${BONDS[a].a} ${BONDS[b].b} Knot`, seq: [a, b], mods: `flat x_${x} ${v}`, desc: '' }); }
const AT = new Map(KNOTS.map(k => [k.seq.join('>'), k])); const WITH = new Map<string, Knot[]>(); for (const k of KNOTS) for (const t of k.seq) WITH.set(t, [...(WITH.get(t) || []), k]);
/** the Knot these two tie in this order */ export const knotAt = (a: string | null | undefined, b: string | null | undefined) => a && b ? AT.get(a + '>' + b) : undefined;
/** every Knot this Thread is in */ export const knotsWith = (t: string): Knot[] => WITH.get(t) || [];
export function knotsOf(sup: (string | null)[]): Knot[] { const out: Knot[] = []; for (let i = 0; i + 1 < sup.length; i++) { const k = knotAt(sup[i], sup[i + 1]); if (k && !out.includes(k)) out.push(k); } return out; }
