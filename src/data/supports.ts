import { threadStrung } from './puppetContent.ts';
import {threadTithehour} from "../data/tithehourContent.ts";
import '../sim/tithehourRules.ts';
import {threadSilverprint} from "../data/silverprintContent.ts";
import '../sim/silverprintRules.ts';
import {threadMarrow} from "../data/marrowContent.ts";
import '../sim/marrowRules.ts';
import {threadUndertow} from "../data/undertowContent.ts";
import '../sim/undertowRules.ts';
import {threadLast} from "../data/lastContent.ts";
import '../sim/lastRules.ts';
import './train.ts'; import './cards.ts'; import './lines.ts'; import { M } from '../core/stats.ts';
export type Col = 'r' | 'g' | 'b' | 'w';
export interface SupportDef { id: string; name: string; col: Col; icon: string; mods: string; desc: string; cost: number; need?: string[]; not?: string[]; lvl: number; incompat?: string[] }
export const SUPPORTS: Record<string, SupportDef> = {};
// need: skill must have at least one of these tags
export const P = (id: string, name: string, col: Col, icon: string, lvl: number, cost: number, need: string, mods: string, desc: string, not = '') => { M(mods); SUPPORTS[id] = { id, name, col, icon, lvl, cost, need: need ? need.split(' ') : undefined, not: not ? not.split(' ') : undefined, mods, desc }; };
// ---- projectile
P('volley', 'Volley Thread', 'g', 'volley', 1, 120, 'projectile chaining', 'flat proj 2; more damage -22~-10', 'Two more of everything you throw.');
P('greatervolley', 'Greater Volley', 'g', 'volley2', 24, 145, 'projectile chaining', 'flat proj 4; more damage -36~-24', 'Fill the air.');
P('needlepoint', 'Needlepoint', 'g', 'pierce', 1, 110, 'projectile', 'flat pierce 2~4; inc damage 8~30 projectile', 'Straight through, and on to the next.', 'rain finale deal');
P('ricochet', 'Ricochet', 'g', 'chain', 4, 125, 'projectile chaining', 'flat chain 2; more damage -20~-6', 'One target is never enough.', 'rain finale deal');
P('forking', 'Forking Path', 'g', 'fork', 6, 118, 'projectile', 'flat fork 1; more damage -8~8 projectile', 'Projectiles divide after their first hit.', 'rain finale deal');
P('shatterglass', 'Shatterglass', 'b', 'split', 15, 130, 'projectile', 'flat split 4~6; more damage -20~-8', 'Projectiles break into shards when they end.');
P('homecoming', 'Homecoming', 'g', 'return', 12, 120, 'projectile', 'flat ret 1; more damage -12~0', 'Projectiles come back to you, hitting again on the way for 65% Damage.', 'rain finale deal minion');
P('hungering', 'Hungering Thread', 'b', 'homing', 10, 115, 'projectile', 'flat homing 1; inc projspeed -15~0; more damage 0~12', 'Projectiles bend toward the living.');
P('ringvolley', 'Ring Volley', 'b', 'ring', 14, 125, 'projectile', 'flat ring 1; flat proj 3; more damage -20~-8', 'Fire in every direction at once.');
P('swiftstring', 'Swiftstring', 'g', 'swift', 3, 110, 'projectile', 'inc projspeed 30~60; more damage 8~20 projectile', 'Faster, farther, harder.');
P('longshot', 'Longshot', 'g', 'far', 9, 115, 'projectile', 'flat farshot 25~55', 'Distance sharpens the edge.', 'rain finale deal');
P('pointblank', 'Muzzle Flash', 'r', 'near', 9, 115, 'projectile', 'flat pointblank 25~55', 'Look them in the eye.', 'rain finale deal');
// ---- area
P('widening', 'Widening Gyre', 'b', 'aoe', 1, 115, 'area channel chaining', 'inc aoe 30~70; more damage -8~4 area', 'Everything gets bigger.');
P('focal', 'Focal Point', 'r', 'conc', 5, 125, 'area', 'more aoe -30; more damage 20~42 area', 'Less ground, more grave.');
P('cascading', 'Cascading Weave', 'b', 'cascade', 18, 145, 'area', 'flat cascade 2; more damage -28~-16; more aoe -10', 'The area repeats ahead of and behind the target.', 'dot minion orb channel brand glaive cry halo dash');
P('aftershocks', 'Aftershock Knot', 'r', 'after', 10, 120, 'area slam melee', 'flat aftershock 30~60; inc damage 5~20 area', 'The ground remembers, a moment later.', 'channel halo');
P('scorched', 'Scorched Earth', 'r', 'ground', 11, 115, 'area projectile melee', 'flat ground 2.5~4; inc damage 10~30 dot', 'Leaves elemental ground where the skill lands.', 'halo');
// ---- casting
P('twincast', 'Twincast', 'b', 'echo', 8, 140, 'spell', 'flat echo 1; more damage -18~-6; more speed 15~30', 'Every word spoken twice.', 'channel minion trigger movement hex tether prism cry halo');
P('multistrike', 'Threefold Strike', 'r', 'multi', 16, 150, 'melee bow', 'flat echo 2; more damage -28~-16; more speed 25~40', 'Three blows in the time of one.', 'channel glaive');
P('quickening', 'Quickening', 'b', 'haste', 2, 115, '', 'inc speed 15~35; more speed 5~12', 'Faster hands.', 'minion dash');
P('pentfury', 'Pent Fury', 'b', 'seal', 22, 135, 'spell', 'flat seals 2~4; more damage -14~-2', 'Holds back, then lets go all at once.', 'channel minion movement tether prism cry');
P('surgeflow', 'Overflow', 'b', 'mana', 7, 180, '', 'more damage 18~36; inc cost 40', 'Pour more in, get more out.');
P('frugality', 'Frugality', 'g', 'frugal', 2, 45, '', 'inc damage 10~30; inc manaregen 5~15', 'Waste nothing.');
P('bloodthread', 'Bloodthread', 'r', 'blood', 13, 100, '', 'flat blood 1; more damage 14~30; inc damage 20~60 ?lowlife', 'Skills are paid for in Life.');
// ---- damage
P('addedfire', 'Emberstitch', 'r', 'fire', 1, 115, '', 'flat added_fire 3~40; more damage 6~16 fire; flat ignite 5~15', 'Stitched with coals.', 'dot');
P('addedcold', 'Froststitch', 'g', 'cold', 1, 115, '', 'flat added_cold 3~34; more damage 6~16 cold; flat freeze 3~10', 'Stitched with rime.', 'dot');
P('addedlight', 'Sparkstitch', 'b', 'light', 1, 115, '', 'flat added_light 4~48; more damage 6~16 light; flat shock 5~15', 'Stitched with sparks.', 'dot');
P('addedvoid', 'Voidstitch', 'b', 'void', 5, 115, '', 'flat added_void 3~34; more damage 6~16 void; flat poison 8~20', 'Stitched with nothing at all.', 'dot');
P('brutality', 'Brutality', 'r', 'fist', 8, 120, 'phys attack minion', 'flat physonly 1; more damage 25~48 phys', 'No tricks. No elements.');
P('transfire', 'Pyre Transmute', 'r', 'tofire', 10, 110, '', 'flat conv_phys_fire 100; flat conv_void_fire 100; flat conv_light_fire 100; flat conv_cold_fire 100; more damage 5~15 fire', 'The whole skill becomes Fire.');
P('transcold', 'Rime Transmute', 'g', 'tocold', 10, 110, '', 'flat conv_phys_cold 100; flat conv_void_cold 100; flat conv_light_cold 100; flat conv_fire_cold 100; more damage 5~15 cold', 'The whole skill becomes Cold.');
P('translight', 'Storm Transmute', 'b', 'tolight', 10, 110, '', 'flat conv_phys_light 100; flat conv_void_light 100; flat conv_cold_light 100; flat conv_fire_light 100; more damage 5~15 light', 'The whole skill becomes Lightning.');
P('transvoid', 'Void Transmute', 'b', 'tovoid', 19, 110, '', 'flat conv_phys_void 100; flat conv_cold_void 100; flat conv_fire_void 100; flat conv_light_void 100; more damage 4~12 void', 'The whole skill becomes Void.');
P('elefocus', 'Pure Element', 'b', 'prism', 12, 130, '', 'flat noailment 1; more damage 22~42 ele', 'No burning, no chill, only force.', 'rot');
P('critthread', 'Keen Eye', 'g', 'crit', 5, 120, '', 'inc crit 40~110; flat crit 1~3', 'Look for the seam.', 'dot');
P('critdmg', "Assassin's Weave", 'g', 'critdmg', 12, 125, '', 'flat critmulti 25~65', 'Make the good ones count.', 'dot');
P('penetration', 'Unmaking', 'b', 'pen', 14, 120, '', 'flat pen 12~28', 'Resistance is a habit. Break it.');
P('exposure', 'Bare Threads', 'g', 'expose', 17, 115, '', 'flat expose 8~18; more damage 2~8', 'Strip them, then let everything else in.', 'dot');
P('gambler', "Fate's Coin", 'g', 'coin', 11, 110, '', 'flat lucky 60~140', 'Tails is fine. Heads is spectacular.', 'dot');
P('executioner', 'Executioner', 'r', 'axe', 15, 115, '', 'flat cull 8~14; more damage 10~30 ?vlow', 'Finish it.');
P('opener', 'First Blood', 'g', 'opener', 13, 110, '', 'more damage 25~60 ?vfull', 'Strike before they know.');
P('giantslayer', 'Giantslayer', 'r', 'giant', 20, 120, '', 'more damage 16~36 ?vboss', 'The bigger they are.');
// ---- ailments and damage over time
P('wildfire', 'Wildfire', 'r', 'wildfire', 9, 115, '', 'flat prolif 2.5~4; flat ignite 15~35; inc damage 15~50 ignite', 'Ignites leap to everything nearby.');
P('venom', 'Festering Weave', 'g', 'venom', 6, 115, '', 'flat poison 40~80; more damage 10~30 poison', 'Poison on nearly every hit.');
P('openveins', 'Open Veins', 'r', 'bleed', 6, 115, '', 'flat bleed 40~80; more damage 12~35 bleed', 'Let it run.');
P('swiftrot', 'Swift Affliction', 'g', 'swiftdot', 10, 118, '', 'more damage 15~32 dot; inc duration -20', 'Dying faster is still dying.');
P('lingering', 'Lingering Thread', 'b', 'clock', 4, 110, 'duration dot minion orb', 'inc duration 25~60; more damage 5~15 dot', 'Give it time.');
P('deepfreeze', 'Deep Freeze', 'b', 'freeze', 8, 118, '', 'flat freeze 15~35; flat shatter 35~100; inc chilleff 10~40', 'Frozen enemies burst into shards when slain.');
P('hypothermia', 'Hypothermia', 'g', 'thermo', 13, 115, '', 'more damage 16~36 ?vchilled', 'The cold has already won.');
P('overcharge', 'Overcharge', 'b', 'shock', 8, 115, '', 'flat shock 20~45; inc shockeff 20~60', 'Shocked enemies take far more.');
P('unbound', 'Unbound Ailments', 'w', 'unbound', 26, 125, '', 'flat ailany 1; more damage 10~24 ?vailing', 'Any damage can cause any elemental ailment.');
P('contagion', 'Contagion', 'b', 'contagion', 14, 120, '', 'flat spread 2~4; inc damage 15~45 dot', 'Death is only a change of address.');
// ---- on kill
P('corpsebloom', 'Corpse Bloom', 'r', 'explode', 12, 125, '', 'flat explode 20~45; flat explodepow 0~6', 'Slain enemies explode.');
P('soulharvest', 'Soul Harvest', 'b', 'souls', 21, 130, '', 'flat souls 1~2; more damage -8~4', 'Kills release soul seekers.');
P('sparkarc', 'Livewire', 'b', 'zap', 16, 122, '', 'flat zap 15~35; inc damage 5~25 light', 'Hits arc lightning to nearby enemies.', 'dot');
P('detonate', 'Powder Weave', 'r', 'burst', 17, 122, '', 'flat burst 15~32; inc damage 5~25 area', 'Hits sometimes go off.', 'rot');
// ---- triggers and proxies
P('critcast', 'Cast on Crit', 'b', 'trigger', 20, 110, 'spell', 'flat critcast 25~55; more damage -10~10', 'This skill is no longer cast. It answers when others Crit.', 'channel minion movement aura');
P('hurtcast', 'Retribution', 'r', 'hurt', 18, 100, 'spell', 'flat hurtcast 40~100; more damage 0~25', 'This skill answers every wound.', 'channel minion movement aura');
P('killcast', 'Deathknell', 'b', 'knell', 23, 110, 'spell', 'flat killcast 20~45; more damage -10~10', 'This skill answers every kill.', 'channel minion movement aura');
P('totem', 'Effigy', 'r', 'totem', 15, 160, 'spell attack', 'flat totem 1; more damage -22~-6', 'A totem uses the skill for you.', 'minion movement aura hex halo channel');
P('mirage', 'Mirage', 'g', 'mirage', 25, 125, 'attack spell', 'flat mirage 10~20; more damage -8~4', 'Sometimes there are two of you.', 'minion movement aura hex channel');
P('mines', 'Buried Thread', 'g', 'mine', 19, 120, 'spell bow', 'flat mine 1; more damage 20~45; inc speed 10~25', 'Lay it down. Walk away.', 'minion movement aura hex channel');
// ---- sustain, control and charges
P('leeching', 'Leeching Thread', 'r', 'leech', 4, 110, '', 'flat leech 1~2.4; inc damage 0~15', 'Take it back.', 'dot');
P('undertow', 'Undertow', 'b', 'pull', 11, 110, '', 'flat pull 2~4; inc damage 10~30 area', 'Hits drag enemies together.', 'rot');
P('repulse', 'Repulse', 'r', 'knock', 3, 105, '', 'flat knock 1.5~3; more damage 6~16', 'Personal space.');
P('hexbinder', 'Hexbinder', 'b', 'hexhit', 24, 120, '', 'flat hexhit 15~40; inc hexeff 5~20', 'Your hits carry your Hexes.', 'hex aura');
P('furycharge', 'Fury on Kill', 'g', 'fury', 16, 110, '', 'flat furykill 15~35; inc damage 4~8 ?perfury', 'Momentum has a taste.');
P('insight', 'Insight on Crit', 'b', 'insight', 16, 110, '', 'flat insightcrit 20~45; inc damage 4~8 ?perinsight', 'Every wound teaches.', 'dot');
P('grit', 'Grit on Hit', 'r', 'grit', 16, 110, 'melee slam area', 'flat griton 6~14; inc damage 4~8 ?pergrit', 'Dig in.', 'dot');
P('reverb', 'Impatience', 'g', 'cdr', 9, 110, '', 'inc cdr 20~50; more damage 0~10', 'Again. Again. Again.', 'channel');
P('splash', 'Splinter Strike', 'r', 'splash', 3, 115, 'melee', 'flat splash 40~70; inc aoe 10~30', 'Strikes strike everyone nearby.', 'spin glaive slam');
// ---- minions
P('minionforce', 'Puppeteer', 'r', 'puppet', 2, 120, 'minion', 'more damage 16~38 minion', 'Pull harder.');
P('legion', 'Legion', 'b', 'legion', 8, 140, 'minion', 'flat minions 2~3; more damage -14~-4 minion', 'More bodies.');
P('feralbond', 'Feral Bond', 'g', 'claw', 6, 115, 'minion', 'inc minionspeed 20~50; more damage 4~12 minion', 'Faster claws.');
P('deathpact', 'Death Pact', 'r', 'pact', 13, 110, 'minion', 'flat minionexplode 25~60; more minionlife -30; more damage 5~15 minion', 'Your minions burn fast and end loudly.');
P('ironbones', 'Iron Bones', 'r', 'ironbone', 4, 110, 'minion', 'more minionlife 35~90; inc damage 5~20 minion', 'They will hold.');
P('exemplar', 'Exemplar', 'w', 'star', 28, 130, '', 'flat level 1~3; more damage 4~10', 'Raises the skill itself to a higher level.');

// ---- the second loom: Threads that look at the whole fight
P('heldbreath', 'Held Breath', 'b', 'breath', 14, 120, '', 'flat windup 7~14', 'What is kept waiting comes harder.', 'aura hex halo channel minion trigger cry movement');
P('crossfire', 'Crossing Threads', 'g', 'cross', 18, 125, '', 'flat crossfire 7~14', 'No two notes alike.', 'aura hex halo minion trigger cry movement');
P('gravefeed', 'Grave Tithe', 'r', 'tithe', 19, 118, '', 'flat gravefeed 9~18', 'The dead still have something to give.', 'aura hex halo minion trigger cry movement');
P('stockpile', 'Second Skein', 'b', 'skein', 16, 125, '', 'flat stockpile 1; inc cdr -30~-10', 'Keep one back for when it matters.', 'aura halo trigger');
P('farewell', 'Long Goodbye', 'r', 'goodbye', 17, 122, 'duration', 'flat farewell 60~150; inc duration -20', 'Everything that lasts ends loudly.', 'minion hex halo cry tether movement aura');
P('stillwater', 'Still Water', 'b', 'still', 10, 115, '', 'more damage 16~34 ?still', 'Plant your feet.', 'movement');
P('runningstitch', 'Running Stitch', 'g', 'running', 7, 112, '', 'more damage 12~28 ?moving; inc speed 5~12', 'Never where they aimed.', 'channel');
P('cursebite', 'Cursebite', 'b', 'cursebite', 21, 116, '', 'more damage 18~38 ?vhexed', 'A Hex is an open door.');
P('concussion', 'Concussion', 'r', 'concuss', 12, 118, 'attack slam area', 'flat stunhit 18~42; more damage 14~32 ?vstunned', 'First the bell, then the hammer.', 'dot minion');
P('packhunt', 'Pack Hunt', 'g', 'hunt', 15, 118, 'minion', 'flat packhunt 16~36', 'They go for whatever you wounded.');
P('vanguard', 'Vanguard', 'r', 'van', 18, 116, 'minion', 'more damage 30~70 minion ?vfull; inc minionspeed 5~15', 'The first bite is the deepest.');
P('headstart', 'Running Start', 'g', 'headstart', 11, 110, 'movement', 'flat headstart 25~60', 'Arrive swinging.');

P('panework', 'Panework', 'r', 'pane', 11, 118, '', 'flat x_sixth_gpane 30~64', 'Something is always about to break.', 'aura hex halo minion cry movement dot trigger');
P('secondsight', 'Second Sight', 'g', 'lookglass', 17, 122, '', 'flat x_crit_gghost 14~32', 'You were standing there as well.', 'aura hex halo minion cry movement dot trigger channel');
P('nightbead', 'Bead of Night', 'b', 'bead', 14, 118, '', 'flat x_third_gbead 40~90', 'Small, black, and hungry.', 'aura hex halo minion cry movement trigger channel');
P('hoarglaze', 'Hoarglaze', 'w', 'glaze', 12, 115, '', 'flat x_near_gglaze 30~70', 'Pretty, until somebody drops it.', 'aura hex halo minion cry movement dot trigger');
P('coldopen', 'Cold Open', 'g', 'spotlight', 9, 112, '', 'more damage 24~42 ?fresh', 'Start with the ending. Nobody will leave.', 'aura hex halo');
P('encore', 'Encore', 'b', 'mask', 12, 124, '', 'flat x_sixth_again 60~95', 'They always ask. You always say yes.', 'aura hex halo cry minion movement');
P('quickchange', 'Quick Change', 'g', 'swift', 10, 112, '', 'more damage 16~28 ?moving; inc movespeed 4~8', 'Out one door, in at the other, somebody else.', 'aura hex halo');
P('ensemble', 'Ensemble', 'b', 'legion', 14, 116, '', 'more damage 2~4 ?perminion; more damage 4~7 ?pertotem', 'Nobody carries it alone. That is what the posters say.', 'aura hex halo');
P('concussive', 'Concussive', 'r', 'crack', 10, 116, 'attack area', 'flat stunhit 90~180; inc aoe 5~12', 'Hit them until they stop standing the way they were standing.');
P('siegebreaker', 'Siegebreaker', 'r', 'slam', 14, 122, '', 'more damage 20~40 ?vstunned; flat stunhit 30~60', 'Doors open. So do people.', 'aura hex halo cry movement');
P('gapfinder', 'Gap in the Guard', 'g', 'crit', 13, 118, '', 'more damage 14~30 ?vpoise', 'There is always one. It moves.', 'aura hex halo cry movement');
P('forcedmarch', 'Forced March', 'g', 'swift', 9, 110, 'attack', 'inc speed 14~26; flat stunhit 30~60; inc cost 20~12', 'You will rest when you are dead. Then you will march some more.');
P('hangdark', 'Hanging Dark', 'b', 'corona', 14, 124, '', 'flat x_crit_sun 26~55', 'The light goes first. You go after.', 'aura hex halo minion cry movement dot trigger');
P('patience', 'Patience', 'b', 'hex_slow', 10, 112, 'hex', 'inc hexeff 18~34; inc duration 25~50; inc cdr -15~-10', 'Nothing that matters is quick.');
P('duskreap', 'Dusk Reaping', 'b', 'reap', 16, 120, '', 'more damage 10~20 ?vhexed; flat cull 6~10', 'Hexes are only a way of choosing.', 'aura hex halo cry movement trigger');
P('lightless', 'Lightless', 'w', 'void', 12, 118, '', 'flat conv_phys_void 100; flat conv_fire_void 100; flat conv_cold_void 100; flat conv_light_void 100; more damage 5~15 void', 'All of it, all the way down.', 'aura hex halo cry movement trigger');
P('goad', 'Goad', 'r', 'goad', 8, 116, 'minion', 'flat fergain 50~110; inc damage 6~20 minion', 'Make them angry. Then let go.');
P('oldgrudge', 'Old Grudges', 'g', 'fang', 16, 122, 'minion', 'flat fermax 25~55; flat ferhold 1~3; more damage -8 minion', 'They remember every one of you.');
P('barbedtine', 'Barbed Tine', 'g', 'antler', 10, 118, '', 'flat x_sixth_antler 45~100', 'It goes in easily enough.', 'aura hex halo minion cry movement dot trigger');
P('pointout', 'Point It Out', 'w', 'whistle', 7, 108, '', 'flat beastcall 35~80; inc damage 5~15', 'There. That one.', 'aura hex minion cry movement trigger');
P('soaking', 'Soaking', 'b', 'bubbles', 10, 112, '', 'flat tw_soak 1; inc damage 6~24', 'Nothing dries, down there.', 'aura hex halo minion cry movement trigger');
P('deadweight', 'Dead Weight', 'r', 'anchor', 9, 114, 'melee', 'more damage 16~30 ?vpoise; flat stunhit 20~60', 'Hit it again. It is already leaning.');
P('lowwater', 'Low Water', 'b', 'tide', 11, 104, '', 'more damage 18~32 ?lowmana; inc cost -8~-22', 'When the well is nearly dry, everything is in what is left.', 'aura hex cry movement trigger');
P('salvage', 'Salvage', 'g', 'gem', 8, 108, '', 'flat tw_salv 45~90; inc damage 5~20', 'Anything worth sinking is worth raising.', 'aura hex halo cry movement trigger');
P('overwound', 'Overwound', 'b', 'clock', 12, 116, '', 'flat tw_over 100; inc damage 5~20', 'A quarter turn past where it says stop.', 'aura halo minion trigger movement');
P('longcount', 'Long Count', 'r', 'drum', 11, 114, '', 'flat tw_count 90~160; inc damage 4~16', 'Four to be polite, and one that means it.', 'aura hex halo minion cry movement trigger');
P('slowhand', 'Slow Hand', 'r', 'millstone', 8, 118, '', 'more damage 20~34; inc speed -16~-11', 'There is always time to do it properly.', 'aura hex halo minion trigger movement');
P('gearing', 'Gearing', 'g', 'gear', 13, 108, '', 'flat tw_cog 1; inc damage 8~24', 'Everything you do turns something else.', 'aura halo minion trigger');
P('sparks', 'Sparks', 'g', 'forgespark', 12, 116, '', 'flat tw_sparks 45~80; inc damage 5~20', 'Mind your sleeves.', 'aura hex halo minion trigger movement');
P('stamp', 'Stamp', 'r', 'anvil', 9, 114, '', 'flat tw_stamp 70~120; inc damage 4~18', 'Once more, in the same place.', 'aura hex halo minion trigger movement');
P('trespass', 'Trespass', 'g', 'fence', 11, 116, '', 'flat tw_tresp 34~58; inc damage 4~18', 'They were not here a moment ago.', 'aura hex halo minion trigger movement');
P('compounding', 'Compounding', 'b', 'vial', 12, 116, '', 'flat tw_cmp 45~75; inc damage 5~20', 'Stir until something happens.', 'aura hex halo trigger movement');
P('relapse', 'Relapse', 'g', 'crisis', 16, 116, '', 'flat tw_rel 30~50; inc damage 5~18', 'You had only just got up.', 'aura hex halo trigger movement');
P('impurity', 'Impurity', 'g', 'venom', 9, 116, '', 'flat tw_impure 18~32; inc damage 4~16', 'Nobody washed the glass.', 'aura hex halo trigger movement');
P('quarantine', 'Quarantine', 'r', 'fence', 10, 114, '', 'flat tw_quar 32~52; inc damage 5~15', 'Only healthy people beyond this point.', 'aura hex halo trigger movement');
P('accompaniment', 'Accompaniment', 'b', 'note', 14, 116, '', 'flat tw_accom 30~46; inc damage 5~18', 'Nobody notices it until it stops.', 'aura hex halo trigger movement');
P('solo', 'Solo', 'r', 'spotlight', 12, 116, '', 'flat tw_solo 16~28; inc damage 5~18', 'The others were asked to wait outside.', 'aura hex halo trigger movement');
P('staccato', 'Staccato', 'g', 'metronome', 16, 114, '', 'flat tw_stac 16~28; inc speed 4~10', 'Short. Shorter. Yes.', 'aura hex halo trigger movement');
P('duet', 'Duet', 'b', 'people', 18, 118, '', 'flat tw_harm 5~9; inc damage 4~16', 'One of you has to breathe.', 'aura hex halo trigger movement');
P('instalments', 'Instalments', 'b', 'stave', 15, 116, '', 'flat tw_inst 56~76; inc damage 4~14', 'So much now, and the rest when you least expect it.', 'aura hex halo trigger movement');
P('downpayment', 'Down Payment', 'g', 'coin', 12, 115, '', 'flat tw_down 45~70; inc damage 5~18', 'The first one is always the hardest.', 'aura hex halo trigger movement');
P('balloon', 'Balloon', 'r', 'bubbles', 17, 116, '', 'flat tw_ball 90~140; inc damage 4~16', 'Four small ones and a big one. Always read the end.', 'aura hex halo trigger movement');
P('jointstock', 'Joint Stock', 'b', 'people', 20, 118, '', 'flat tw_joint 7~11; inc damage 4~14', 'Everybody has put something in.', 'aura hex halo trigger movement');
P('cocooned', 'Cocooned', 'b', 'cocoon', 9, 115, '', 'flat tw_cocoon 24~38; inc damage 4~14', 'As long as nobody touches it.', 'aura hex halo trigger movement');
P('hairline', 'Hairline', 'g', 'crack', 10, 115, '', 'flat tw_hair 40~60; inc crit 10~30', 'You will not see it. The next blow will.', 'aura hex halo trigger movement');
P('aftertaste', 'Aftertaste', 'b', 'goblet', 12, 116, '', 'flat tw_after 26~40; inc damage 4~14', 'You will notice it on the stairs.', 'aura hex halo trigger movement');
P('guidingstar', 'Guiding Star', 'b', 'star', 12, 114, '', 'flat tw_guide 3~5; inc damage 4~14', 'Keep it on your left and you will be home by morning.', 'aura hex halo trigger movement');
P('conjunction', 'Conjunction', 'r', 'syzygy', 16, 116, '', 'flat tw_conj 24~36; inc damage 4~14', 'They only meet twice in a lifetime, and you were looking at your feet.', 'aura hex halo trigger movement');
P('parallax', 'Parallax', 'g', 'telescope', 19, 116, '', 'flat tw_para 26~40; inc damage 4~14', 'Close one eye. Now the other. See? It moved.', 'aura hex halo trigger movement minion');
P('redshift', 'Red Shift', 'g', 'comet', 22, 116, '', 'flat tw_shift 22~34; inc damage 4~14', 'Everything is moving away from you. Do not take it personally.', 'aura hex halo trigger movement');
P('sparekey', 'Spare Key', 'b', 'latchkey', 13, 116, '', 'flat tw_spare 70~100; inc damage 4~14', 'Under the third pot. Not the second. The second is for burglars.', 'aura hex halo trigger movement');
P('thinwalls', 'Thin Walls', 'r', 'door', 17, 116, '', 'flat tw_thin 24~36; inc damage 4~14', 'You know everything about them, and have never met.', 'aura hex halo trigger movement');
P('backtothewall', 'Back to the Wall', 'g', 'wall', 20, 116, '', 'flat tw_side 34~50; inc damage 4~14', 'There is a very nice view from here. It is behind you.', 'aura hex halo trigger movement');
P('quiethours', 'Quiet Hours', 'b', 'moon', 23, 114, '', 'flat tw_quiet 45~65; inc damage 4~14', 'From ten until seven. Sundays all day.', 'aura hex halo trigger movement');
P('sidings', 'Sidings', 'r', 'rails', 15, 116, '', 'flat tw_siding 30~44; inc damage 4~14', 'Somebody has to stand over there and wait.', 'aura hex halo trigger movement');
P('bluff', 'Bluff', 'g', 'mask', 12, 112, '', 'flat tw_bluff 70~95; inc damage 4~14', 'You have nothing. They do not know that. Now you have something.', 'aura hex halo trigger movement');
P('allin', 'All In', 'r', 'coins', 19, 118, '', 'flat tw_allin 10~14; inc damage 4~14', 'Everything you have, and the watch.', 'aura hex halo trigger movement');
P('sidebet', 'Side Bet', 'g', 'dice', 16, 114, '', 'flat tw_wager 45~65; inc damage 4~14', 'That big one there. Five seconds. Easy.', 'aura hex halo trigger movement');
P('cutthedeck', 'Cut the Deck', 'b', 'splinter', 14, 114, '', 'flat tw_cut 240~340; inc damage 4~14', 'Exactly in the middle, please.', 'aura hex halo trigger movement');
P('footnotes', 'Footnotes', 'b', 'scroll', 13, 114, '', 'flat tw_foot 26~36; inc damage 4~14', 'See below. Further below. There.', 'aura hex halo trigger movement');
P('italics', 'Italics', 'g', 'quill', 15, 114, '', 'flat tw_ital 7~10; inc damage 4~14', 'It leans forward, and so do you.', 'aura hex halo trigger movement');
P('runon', 'Run-On Sentence', 'r', 'chain', 20, 116, '', 'flat tw_runon 4~6; inc damage 4~14', 'And then, and then, and then, and then, and', 'aura hex halo trigger movement');
P('margins', 'Written in the Margin', 'g', 'crossout', 12, 112, '', 'flat tw_margin 22~30; inc damage 4~14', 'There was not enough room in the middle.', 'aura hex halo trigger movement');
P('returnticket', 'Return Ticket', 'b', 'ticket', 18, 118, '', 'flat tw_return 16~24; inc damage 4~14', 'Valid only on the day of travel. This is the day of travel.', 'aura hex halo trigger movement');
P('onthedot', 'On the Dot', 'g', 'clock', 21, 114, '', 'flat tw_time 120~170; inc damage 4~14', 'Every five seconds, all night long.', 'aura hex halo trigger movement');
P('deadmanshandle', "Dead Man's Handle", 'r', 'haste', 24, 116, '', 'flat tw_dead 26~38; inc damage 4~14', 'Let go, and everything stops.', 'aura hex halo trigger movement');
P('elbowroom', 'Elbow Room', 'g', 'haste', 16, 115, '', 'flat tw_elbow 26~38; inc damage 4~14', 'Nobody sits next to you twice.', 'aura hex halo trigger movement');
P('secondhelping', 'Second Helping', 'r', 'pot', 20, 116, '', 'flat tw_helping 6~9; inc speed 2~6', 'You have hardly touched the first.', 'aura hex halo trigger movement');
P('colddish', 'Cold Dish', 'b', 'fish', 23, 116, '', 'flat tw_dish 14~20; inc damage 4~14', 'They say it is best that way. They say it in a whisper.', 'aura hex halo trigger movement');
P('secondfiring', 'Second Firing', 'b', 'kiln', 14, 116, '', 'flat tw_refire 26~40; inc damage 4~14', 'The first one makes it hard. The second one makes it beautiful.', 'aura hex halo trigger movement');
P('samemould', 'Same Mould', 'r', 'urn', 19, 116, '', 'flat tw_same 24~36; inc damage 4~14', 'A thousand of them, and you could not tell which was the first.', 'aura hex halo trigger movement');
P('handmade', 'Handmade', 'g', 'hands', 22, 116, '', 'flat tw_hand 90~130; inc damage 4~14', 'That is not a fault. That is how you can tell.', 'aura hex halo trigger movement');
P('antennae', 'Antennae', 'g', 'spark', 13, 116, '', 'flat tw_feel 26~40; inc damage 4~14', 'It always knows where the other one is.', 'aura hex halo trigger movement');
P('compoundeye', 'Compound Eye', 'g', 'lookglass', 18, 116, '', 'flat tw_eye 45~70; inc crit 10~30', 'It sees you eleven thousand times. It blinks eleven thousand times.', 'aura hex halo trigger movement');
P('metamorphosis', 'Metamorphosis', 'r', 'cocoon', 21, 117, '', 'flat tw_meta 24~36; inc damage 4~14', 'The first five are what it used to be.', 'aura hex halo trigger movement');
P('landmark', 'Landmark', 'r', 'pillar', 8, 114, '', 'flat tw_landm 11~18; inc damage 5~15', 'You can find it again. So can everybody else.', 'aura hex halo minion trigger movement');
P('shortcut', 'Shortcut', 'b', 'boot', 14, 116, '', 'flat tw_short 18~30; inc damage 5~20', 'It is not on the map for a reason.', 'aura hex halo minion trigger movement');
P('largescale', 'Larger Scale', 'b', 'map', 7, 118, '', 'inc aoe 30~48; more damage -8~-4', 'Everything is further apart than you thought, and there is more of it.', 'aura hex halo minion trigger movement');
P('inlay', 'Inlay', 'b', 'prism', 14, 120, '', 'flat gain_phys_fire 6~10; flat gain_phys_cold 6~10; flat gain_phys_light 6~10', 'Three metals in one groove.', 'aura hex halo trigger movement');
P('heavyhead', 'Heavy Head', 'r', 'hammer', 7, 118, '', 'more damage 18~30; inc crit -70; inc damage 5~15', 'You do not aim it. You let go of it.', 'aura hex halo minion trigger movement');

for (const s of Object.values(SUPPORTS)) if (s.lvl > 5) s.lvl = Math.round(5 + (s.lvl - 5) * 1.9);
threadLast(P);



threadUndertow(P);



threadMarrow(P);



threadSilverprint(P);



threadTithehour(P);
threadStrung(P);


// ---- Fragments, Embedding, Holding: sim/fragments.ts
P('leavings', 'Leavings', 'r', 'splinter', 6, 118, 'attack spell', 'flat frag 1; flat fragpow 20~70; more damage -8~2', 'Nothing you hit stays whole.', 'aura hex halo minion cry dash vortex rot swarm tide');
P('gleaning', 'Gleaning', 'g', 'splinter', 14, 122, 'attack spell', 'flat frag 1; flat fraggather 2~4', 'Every piece is good for one more throw.', 'aura hex halo minion cry dash tether prism vortex rot swarm tide util');
P('flashpoint', 'Flashpoint', 'r', 'burst', 18, 122, 'attack spell', 'flat frag 1; flat fragburst 16~30', 'It only wants asking twice.', 'aura hex halo minion cry dash tether prism vortex rot swarm tide util');
P('setindeep', 'Set in Deep', 'g', 'pierce', 12, 120, 'projectile', 'flat embed 8~22; flat embedpack 1~3', 'Leave it in. It is not finished.', 'rain minion strike prism sentry snipe finale deal haunt silver splinter spear pin');
P('batedbreath', 'Bated Breath', 'b', 'volley2', 22, 124, 'projectile', 'flat hold 16~34; inc aoe 5~20', 'Four times you do nothing. They begin to relax.', 'rain minion strike prism sentry snipe finale deal haunt silver splinter spear pin barrage spray');
P('livery', 'Livery', 'w', 'crown', 14, 112, 'attack spell', 'flat attendpow 25~70; flat x_other_swell 6~14', 'They all wear your colours now.', 'aura hex util');
P('bindweed', 'Bindweed', 'g', 'tether', 12, 118, 'attack spell', 'flat w_tie 14~34; more damage -6~4', 'Pull one, and the whole bed comes up.', 'aura hex halo dash vortex rot swarm tide util');
P('turncoat', 'Turncoat', 'b', 'prism', 18, 122, 'attack spell', 'flat w_turn 12~34; flat x_sick_nova 5~11', 'Whatever they had dressed for, it was not this.', 'aura hex halo minion cry dash vortex rot swarm tide util');
P('longgoodbye', 'Long Goodbye', 'w', 'halo', 10, 108, 'attack spell', 'flat w_glow 1~3; flat w_shine 8~20', 'He had left an hour ago. The room had not noticed.', 'aura hex');

export const SUPPORT_LIST = Object.values(SUPPORTS);
/** a Hex deals no damage of its own, so only Threads that shape the casting do anything for it */
const HEX_THREADS = new Set(['patience', 'stockpile', 'widening', 'lingering', 'quickening', 'reverb', 'exemplar', 'frugality']);
/** every Thread offered for a skill must do something there. scripts/trap.mjs plays them all out to check */
export const fitsSkill = (x: SupportDef, d: { act: string; tags: string[]; cd?: number }) => (x.id !== 'stockpile' || (d.cd || 0) > 0) && (d.act !== 'hex' || HEX_THREADS.has(x.id)) && supportFits(x, d.tags) && !(x.not || []).includes(d.act);
export function supportFits(sup: SupportDef, tags: ReadonlySet<string> | string[]): boolean {
  const has = (t: string) => Array.isArray(tags) ? tags.includes(t) : (tags as ReadonlySet<string>).has(t);
  if (sup.need && !sup.need.some(has)) return false;
  if (sup.not && sup.not.some(has)) return false;
  return true;
}
