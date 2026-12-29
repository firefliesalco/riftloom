import { populateStrung } from './puppetContent.ts';
import {populateTithehour} from "../data/tithehourContent.ts";
import {populateSilverprint} from "../data/silverprintContent.ts";
import {populateMarrow} from "../data/marrowContent.ts";
import {populateUndertow} from "../data/undertowContent.ts";
import {populateLast} from "../data/lastContent.ts";
import { GUESTS } from './feast.ts'; import type { El } from '../core/stats.ts';
export type Shape = 'imp' | 'human' | 'brute' | 'quad' | 'spider' | 'float' | 'blob' | 'bat' | 'worm' | 'golem' | 'tree' | 'robed' | 'spire';
export type AiKind = 'melee' | 'ranged' | 'caster' | 'charger' | 'exploder' | 'summoner' | 'leaper' | 'healer';
export interface MonDef { /** behaviour beyond its AI, see sim/traits.ts */ trait?: 'dome' | 'burrow' | 'spire' | 'candle' | 'egg' | 'sapling' | 'unpick'; /** what it falls apart into, and how many */ into?: [string, number]; note?: string; id: string; name: string; shape: Shape; col: string; col2: string; glow: string; size: number; hp: number; dmg: number; speed: number; rate: number; range: number; ai: AiKind; el: El; armour?: number; res?: Partial<Record<El, number>>; pack: [number, number]; weap?: string }
export const MONS: Record<string, MonDef> = {};
const GUEST_DYE: Record<string, [string, string]> = { voss: ['#4a1a5a', '#e0c0f0'], dray: ['#3a4a3a', '#d8c890'], krone: ['#5a4410', '#fff0c0'], maddock: ['#d8dce4', '#8a2030'], wren: ['#2a4a2a', '#c8b890'], linnet: ['#f0e8d8', '#c09a50'], twins: ['#c85a8a', '#e8f0ff'], grigor: ['#e8e0d0', '#a03a1a'], halloran: ['#1a1a2a', '#e8e8f4'], cinder: ['#a01a1a', '#ffc080'], piet: ['#2a4a7a', '#f0e8c0'], nobody: ['#2a2630', '#5a5468'] };
export const D = (id: string, name: string, shape: Shape, ai: AiKind, el: El, col: string, col2: string, glow: string, size: number, hp: number, dmg: number, speed: number, rate: number, range: number, pack: [number, number], o: Partial<MonDef> = {}) => { MONS[id] = { id, name, shape, ai, el, col, col2, glow, size, hp, dmg, speed, rate, range, pack, ...o }; };
D('husk', 'Shambling Husk', 'human', 'melee', 'phys', '#6d6a55', '#4a3b2e', '#c8d46a', 1, 1, 1, 2.6, 1.1, 1.3, [4, 8]);
D('gnaw', 'Moor Gnawer', 'quad', 'melee', 'phys', '#5a4638', '#2e241f', '#ff5a3c', .85, .65, .75, 5, .85, 1.2, [5, 10]);
D('thornling', 'Thornling', 'imp', 'ranged', 'phys', '#4d6b3a', '#2d3a20', '#b9ff5a', .8, .7, .8, 3, 1.7, 7, [3, 6]);
D('bat', 'Dusk Bat', 'bat', 'melee', 'phys', '#4a3a5a', '#2a2036', '#ff4a6a', .7, .4, .6, 6, .8, 1.1, [6, 12]);
D('skel', 'Restless Bones', 'human', 'melee', 'phys', '#d8cfb4', '#8d8468', '#7ad8ff', .95, .8, .9, 3.2, 1, 1.3, [5, 9], { weap: 'sword' });
D('skelarcher', 'Bone Archer', 'human', 'ranged', 'phys', '#cfc4a4', '#6a5d44', '#7ad8ff', .95, .6, .9, 3, 1.6, 9, [3, 5], { weap: 'bow' });
D('acolyte', 'Hollow Acolyte', 'robed', 'caster', 'void', '#3d2c4e', '#1f1629', '#c06aff', 1, .8, 1.1, 2.6, 2.4, 8, [2, 4], { weap: 'staff', res: { void: 30 } });
D('crypter', 'Tomb Crawler', 'spider', 'leaper', 'phys', '#3b3440', '#1c1820', '#8dff6a', .95, .8, .95, 4.4, 1, 1.4, [4, 8]);
D('brute', 'Grave Brute', 'brute', 'charger', 'phys', '#6b5a50', '#3a2f2a', '#ff8a4a', 1.5, 2.8, 1.9, 2.8, 1.8, 1.9, [1, 3], { armour: 1.5 });
D('emberimp', 'Cinder Imp', 'imp', 'ranged', 'fire', '#8a3420', '#3a1610', '#ff8a2a', .8, .6, .9, 3.8, 1.5, 7, [4, 8], { res: { fire: 40, cold: -15 } });
D('magmahound', 'Magma Hound', 'quad', 'leaper', 'fire', '#4a2018', '#1e0e0a', '#ff6a1a', 1.05, 1, 1.1, 5.2, 1, 1.4, [4, 7], { res: { fire: 40, cold: -15 } });
D('bomber', 'Ashen Bloat', 'blob', 'exploder', 'fire', '#7a4a2a', '#4a2210', '#ffb03a', 1, .7, 2.6, 3.8, 1, 1.2, [3, 6], { res: { fire: 30 } });
D('slaggolem', 'Slag Golem', 'golem', 'melee', 'fire', '#3b302c', '#241a18', '#ff6a1a', 1.7, 3.4, 2, 2.2, 1.7, 2, [1, 2], { armour: 2.2, res: { fire: 50, cold: -20 } });
D('frostling', 'Frostling', 'imp', 'ranged', 'cold', '#7fa9c4', '#3a5a78', '#9ae8ff', .8, .65, .9, 3.4, 1.6, 7.5, [4, 7], { res: { cold: 40, fire: -15 } });
D('icewolf', 'Rime Wolf', 'quad', 'melee', 'cold', '#aac4d4', '#5a7488', '#6adfff', 1, .9, 1, 5.6, .85, 1.3, [5, 9], { res: { cold: 40, fire: -15 } });
D('wraith', 'Pale Wraith', 'float', 'melee', 'cold', '#9ac4d8', '#4a6a88', '#c0f4ff', 1, .8, 1.15, 3.8, 1.1, 1.4, [3, 6], { res: { cold: 50, phys: 30 } });
D('icegolem', 'Glacial Hulk', 'golem', 'charger', 'cold', '#7ea6bd', '#456880', '#8aeaff', 1.7, 3.4, 2, 2.4, 1.8, 2, [1, 2], { armour: 2, res: { cold: 50, fire: -20 } });
D('mirelurk', 'Mire Lurker', 'blob', 'melee', 'void', '#3f5a34', '#22331d', '#8dff4a', 1.1, 1.3, 1, 2.5, 1.2, 1.4, [4, 7], { res: { void: 25 } });
D('leech', 'Bog Wyrm', 'worm', 'ranged', 'void', '#5b4a3a', '#33281e', '#a4ff5a', 1.15, 1, 1.05, 2, 1.9, 8, [2, 5], { res: { void: 25 } });
D('fungoid', 'Rotcap', 'tree', 'exploder', 'void', '#6a4a5a', '#8a3a4a', '#d06aff', .95, .9, 2.4, 3.2, 1, 1.2, [3, 6]);
D('treant', 'Gallows Oak', 'tree', 'melee', 'phys', '#3a2d22', '#2a3a1e', '#aaff5a', 1.9, 3.6, 2, 2, 1.8, 2.2, [1, 2], { armour: 1.8, res: { fire: -30 } });
D('hexer', 'Bog Witch', 'robed', 'healer', 'void', '#2f3d2b', '#1a2418', '#8dff4a', 1, .9, .9, 2.6, 2.6, 8, [1, 2], { weap: 'staff' });
D('stormkin', 'Stormkin', 'float', 'ranged', 'light', '#5a6a9a', '#2a3050', '#ffe95c', .95, .75, 1, 3.6, 1.5, 8, [4, 7], { res: { light: 50 } });
D('riftspawn', 'Riftspawn', 'spider', 'melee', 'void', '#2c1d3e', '#150c20', '#d05aff', 1.05, 1, 1.15, 4.8, .9, 1.4, [5, 9], { res: { void: 40 } });
D('riftknight', 'Unmade Knight', 'human', 'charger', 'void', '#3a3050', '#1c152c', '#c86aff', 1.3, 2.2, 1.7, 3.2, 1.4, 1.7, [2, 4], { armour: 2, weap: 'greatsword', res: { void: 40 } });
D('riftcaller', 'Rift Caller', 'robed', 'summoner', 'void', '#44285a', '#20122c', '#e07aff', 1.15, 1.2, 1.1, 2.6, 2.8, 9, [1, 2], { weap: 'staff', res: { void: 40 } });
D('necro', 'Bone Cantor', 'robed', 'summoner', 'void', '#4a4238', '#28231d', '#7ad8ff', 1.1, 1.1, .9, 2.4, 3, 8, [1, 2], { weap: 'staff' });
D('sow', 'Stitched Sow', 'blob', 'melee', 'phys', '#8a5a4e', '#4a2c2a', '#ff7a5a', 1.35, 2, 1.2, 2.6, 1.3, 1.5, [2, 4], { into: ['gnaw', 3], note: 'Something is sewn up inside. Falls apart into three Moor Gnawers.' });
D('pall', 'Pallbearer', 'brute', 'melee', 'void', '#57506a', '#2c2738', '#9a7aff', 1.4, 2.6, 1.3, 2.4, 1.6, 1.8, [1, 1], { trait: 'dome', armour: 1.4, note: 'Carries a dome that stops 65% of any blow struck from outside it. Kill it first, or step inside.' });
D('cinderpede', 'Cinderpede', 'worm', 'melee', 'fire', '#5a2a1c', '#2c120c', '#ff9a3a', 1.2, 1.3, 1.2, 3, 1.3, 1.6, [3, 5], { trait: 'burrow', res: { fire: 40, cold: -15 }, note: 'Digs under, where nothing reaches it, and erupts at your feet.' });
D('kiln', 'Kiln Idol', 'spire', 'caster', 'fire', '#4a3a34', '#2a1f1b', '#ff7a2a', 1.25, 1.7, 1, 0, 3, 10, [2, 3], { trait: 'spire', armour: 1.5, res: { fire: 60 }, note: 'Never moves. Burns a line across the ground, and a wall of fire joins it to its twins.' });
D('slagmass', 'Slag Mass', 'blob', 'melee', 'fire', '#4e2a1e', '#251410', '#ffa040', 1.5, 2.2, 1.4, 2.3, 1.4, 1.6, [2, 3], { into: ['emberimp', 3], res: { fire: 50, cold: -20 }, note: 'Cracks open into three Cinder Imps.' });
D('rimemaw', 'Rime Maw', 'worm', 'melee', 'cold', '#8fb6cc', '#48708c', '#a8f0ff', 1.3, 1.4, 1.2, 3, 1.3, 1.6, [2, 4], { trait: 'burrow', res: { cold: 45, fire: -15 }, note: 'Swims beneath the snow, where nothing reaches it, and erupts at your feet.' });
D('choirstone', 'Choir Stone', 'spire', 'caster', 'cold', '#8aa8bc', '#4a6a84', '#9ae8ff', 1.25, 1.7, 1, 0, 3, 10, [2, 3], { trait: 'spire', armour: 1.5, res: { cold: 60 }, note: 'Never moves. Its note cuts a line across the ground, and joins it to its twins.' });
D('broodsac', 'Broodsac', 'blob', 'exploder', 'void', '#5e6a3a', '#333c1f', '#b8ff5a', 1.3, 1.6, 1.8, 2.4, 1, 1.3, [2, 3], { into: ['crypter', 4], res: { void: 25 }, note: 'Bursts, and four Tomb Crawlers come out.' });
D('spirelet', 'Storm Spire', 'spire', 'caster', 'light', '#5a6288', '#2b3150', '#ffe95c', 1.35, 1.8, 1, 0, 3, 10, [2, 3], { trait: 'spire', armour: 1.5, res: { light: 60 }, note: 'Never moves. Lightning runs between it and its twins. Do not stand in the way.' });
D('skyguard', 'Skyguard', 'human', 'melee', 'light', '#8088a8', '#3c425e', '#ffe95c', 1.35, 2.4, 1.3, 2.8, 1.4, 1.7, [1, 1], { trait: 'dome', armour: 1.6, weap: 'sword', res: { light: 45 }, note: 'Carries a dome that stops 65% of any blow struck from outside it. Kill it first, or step inside.' });
D('unmade', 'Unmade Mass', 'blob', 'melee', 'void', '#3c2350', '#1b0f28', '#e07aff', 1.5, 2.3, 1.4, 2.6, 1.3, 1.6, [2, 3], { into: ['riftspawn', 3], res: { void: 40 }, note: 'Never finished. Comes apart into three Riftspawn.' });

D('cullet', 'Cullet', 'imp', 'melee', 'light', '#8fd0e0', '#4a7488', '#d8fbff', .8, .7, .9, 5, 1, 1.2, [6, 9], { res: { cold: 20, phys: -20 }, note: 'Broken glass that has learned to run. It climbs out of Kilns.' });
D('paneback', 'Paneback', 'brute', 'melee', 'fire', '#6a4a3c', '#33211c', '#ffb060', 1.35, 2.3, 1.4, 2.7, 1.5, 1.7, [1, 2], { into: ['cullet', 3], armour: 1.2, res: { fire: 40, cold: -20 }, note: 'Carries the sheet it was cooling on. Both come apart, into three Cullets.' });
D('pane', 'Standing Pane', 'spire', 'caster', 'light', '#bfeaf4', '#7fb4c8', '#eaffff', .95, 1, .6, 0, 3, 10, [1, 1], { trait: 'candle', res: { light: 60, phys: -30 }, note: 'Vitrine sends her light through it. Break it and the light has nowhere to turn.' });
D('hart', 'White Hart', 'quad', 'charger', 'light', '#fbf7ec', '#d9c9a0', '#ffe9a8', 1.6, 3, 1.6, 6, 1.6, 2, [1, 1], { note: 'Seen once in a lifetime, and by most people not even then.' });
D('courser', 'Pale Courser', 'quad', 'melee', 'phys', '#d8d2c4', '#7c7466', '#ff7a5a', .95, .8, .95, 6.4, .8, 1.3, [5, 9], { note: "Orrin's hounds. They never bark." });
D('player', 'Strolling Player', 'human', 'melee', 'phys', '#b06a86', '#4a2a44', '#ffd0dc', .95, 1.6, .8, 3.8, 1, 1.3, [5, 7], { weap: 'sword', note: 'Dies beautifully. Has practised.' });
D('chorister', 'Chorister', 'robed', 'caster', 'light', '#d8b8c8', '#5a3a58', '#ffe0ec', 1, 1.6, .8, 2.8, 2.4, 7, [3, 4], { note: 'Tells you what is about to happen, slightly too late.' });
D('fencer', 'Fencer', 'human', 'leaper', 'phys', '#e8d0b0', '#3a2a3a', '#ffd0dc', 1.1, 2.2, 1.05, 4.2, .9, 1.6, [2, 2], { weap: 'sword', note: 'The other one always starts it.' });
D('diva', 'The Diva', 'robed', 'caster', 'void', '#d84a78', '#3a1430', '#ffd0dc', 1.4, 5, 1.15, 3, 1.7, 8, [1, 1], { note: 'Has played everyone you have ever admired.' });
D('tragedian', 'The Tragedian', 'human', 'charger', 'phys', '#c83a5a', '#2a1024', '#ffd0dc', 1.5, 6, 1.2, 3.7, 1.3, 1.9, [1, 1], { weap: 'axe', note: 'In the last act he always wins. He is not used to this.' });
D('deckhand', 'Deckhand', 'human', 'melee', 'cold', '#6a9a94', '#24403e', '#a8fff0', 1, 1.5, .85, 3.7, 1, 1.3, [5, 7], { weap: 'sword', note: 'Still on watch.' });
D('harpooner', 'Harpooner', 'human', 'ranged', 'phys', '#7a9aa0', '#2a3a40', '#c8fff8', 1.08, 1.7, .95, 3, 2.1, 8, [2, 3], { weap: 'spear', note: 'Throws first and pulls second.' });
D('bosun', 'Bosun', 'golem', 'charger', 'phys', '#5a8a8a', '#2a3434', '#a8fff0', 1.5, 5, 1.15, 3.3, 1.5, 2, [1, 1], { note: 'Nobody has told him the ship is gone. Nobody dares.' });
D('siren', 'Siren', 'robed', 'caster', 'void', '#d87ab0', '#3a1a40', '#ffc8ec', 1.15, 3, 1, 2.6, 2, 9, [1, 2], { note: 'It is a very good song. That is all you will remember.' });
D('tentacle', 'Long Arm', 'float', 'caster', 'cold', '#5a4a8a', '#2a1c4a', '#b0a0ff', 1.7, 5, 1.2, .01, 2.4, 9, [1, 1], { note: 'One of a great many.' });
D('warsword', 'Soldier of the Old War', 'human', 'melee', 'phys', '#8a8274', '#4c463c', '#ffe9b0', 1.05, 1.15, 1, 3.3, 1.1, 1.4, [4, 6], { weap: 'sword', note: 'Stands like stone until somebody steps between the lines.' });
D('warbow', 'Archer of the Old War', 'human', 'ranged', 'phys', '#7e786c', '#46423a', '#ffe9b0', 1, .8, .85, 2.9, 1.6, 7.5, [3, 5], { weap: 'bow', note: 'Has been holding the same arrow for a very long time.' });
D('warlord', 'General of the Old War', 'human', 'charger', 'phys', '#a89a78', '#544a36', '#ffe0a0', 1.7, 6, 1.5, 3.5, 1.4, 2, [1, 1], { weap: 'axe', note: 'Carries the Standard of his House, and would rather not give it up.' });
D('herald', 'Herald of the Dark', 'robed', 'caster', 'void', '#1c1626', '#0c0814', '#d9b0ff', 1.55, 5.5, 1.5, 3.2, 1.7, 8, [1, 1], { weap: 'staff', note: 'It has your shadow. It would like the rest.' });
D('candle', 'Tallow Candle', 'spire', 'caster', 'fire', '#d8c8a0', '#a08a5c', '#ffb84a', .8, 1, .6, 0, 3, 10, [1, 1], { trait: 'candle', res: { fire: 60, cold: -20 }, note: 'While it burns, Auld Tallow takes 20% less Damage.' });
D('minuteman', 'Minuteman', 'human', 'melee', 'phys', '#b08a48', '#4a3a20', '#ffe0a0', 1, 1.4, .85, 3.9, 1, 1.4, [5, 7], { weap: 'spear', note: 'Exactly on time. Every time.' });
D('cuckoo', 'Cuckoo', 'float', 'charger', 'light', '#c8a05a', '#5a3c1c', '#fff0b0', .8, .9, .8, 5, 1.3, 1.2, [4, 6], { note: 'It only knows one word, and it has said it forty thousand times.' });
D('regulator', 'Regulator', 'golem', 'melee', 'light', '#9a7a3c', '#3a2c18', '#ffd878', 1.7, 5.5, 1.2, 2.9, 1.6, 2.2, [1, 1], { note: 'Keeps the others from running fast.' });
D('slagman', 'Slagman', 'human', 'melee', 'fire', '#4a3a34', '#241a18', '#ff8a3a', 1.1, 1.7, .95, 3, 1.2, 1.5, [4, 6], { weap: 'mace', note: 'What is left when a smith will not stop working.' });
D('casting', 'Casting', 'golem', 'charger', 'fire', '#6a6470', '#3a3440', '#ffb060', 1.6, 2.6, 1.2, 3.1, 1.5, 2.1, [1, 1], { note: 'It is whatever you made it of.' });
D('tongsman', 'Tongsman', 'brute', 'charger', 'fire', '#7a5a44', '#3a2820', '#ffa050', 1.2, 2, 1.05, 3.6, 1.3, 1.6, [2, 4], { note: 'Holds on. That is the whole of the job.' });
D('blot', 'Blot', 'blob', 'melee', 'void', '#2a2632', '#14121a', '#8a7ab0', .8, .75, .8, 4.2, 1, 1.2, [5, 8], { note: 'Somebody was careless with the ink.' });
D('sketch', 'Sketch', 'human', 'melee', 'phys', '#f0ead8', '#4a4438', '#2a2632', 1, 1.3, .9, 3.9, 1, 1.3, [4, 6], { weap: 'sword', note: 'Three lines and an intention.' });
D('draughtsman', 'Draughtsman', 'robed', 'caster', 'void', '#d8ccb0', '#3a3024', '#e8dcc0', 1.1, 2.4, 1, 2.8, 2, 8, [1, 2], { weap: 'staff', note: 'Draws what it needs as it goes.' });
D('feverish', 'Feverish', 'human', 'melee', 'void', '#a8a890', '#3a3a30', '#e8ff9a', 1, 1.1, .85, 4, 1, 1.3, [4, 6], { note: 'It says it is feeling much better.' });
D('bedleech', 'Leech', 'worm', 'leaper', 'void', '#4a2a38', '#1c0e16', '#ff6a8a', .8, .9, .9, 4.6, 1.1, 1.2, [4, 6], { note: 'Applied to the wrong patient.' });
D('orderly', 'Orderly', 'brute', 'melee', 'phys', '#c8ccb8', '#3a3f34', '#d8f08a', 1.15, 2.6, 1.1, 3, 1, 1.5, [1, 2], { weap: 'mace', note: 'Holds people down for their own good.' });
D('crisis', 'The Crisis', 'golem', 'melee', 'void', '#c8c0a0', '#4a3a34', '#e8ff7a', 1.9, 7, 1.7, 3.1, 1, 2.2, [1, 1], { note: 'The part of an illness after which it is decided.' });
D('hymnvoice', 'Voice', 'float', 'melee', 'void', '#c8d0f0', '#6a78b8', '#ffffff', .95, .8, .8, 4.2, 1, 1.3, [4, 4], { note: 'It has one Note, and it has been saving it.' });
D('sexton', 'Sexton', 'human', 'melee', 'phys', '#4a4658', '#22202c', '#b8c8ff', 1.05, 1.5, 1, 3.4, 1, 1.5, [2, 3], { weap: 'mace', note: 'Rings, digs, and does not sing.' });
D('bellows', 'Bellows', 'brute', 'caster', 'phys', '#8a5a3a', '#3a2416', '#ffd0a0', 1.25, 2.8, 1.1, 2.4, 2, 7, [1, 2], { note: 'It breathes for all the others.' });
D('pipeling', 'Pipeling', 'golem', 'melee', 'light', '#c8b888', '#5a4a30', '#e8f0ff', 1, 1.7, 1, 3.2, 1.1, 1.5, [2, 4], { note: 'Out of tune, and knows it.' });
D('debtor', 'Debtor', 'human', 'melee', 'phys', '#c8a050', '#4a3418', '#ffd878', .95, .8, .8, 3.7, 1, 1.4, [3, 5], { weap: 'dagger', note: 'He has nothing left but the coat, and it is heavy with coins.' });
D('pennyman', 'Pennyman', 'human', 'melee', 'cold', '#6a86a8', '#22303e', '#a8d4ff', .95, .8, .8, 3.7, 1, 1.4, [3, 5], { weap: 'dagger', note: 'Collects what is small enough to be ashamed of.' });
D('clerk', 'Clerk', 'human', 'caster', 'light', '#3c3a4c', '#1c1a26', '#ffe6a8', 1, 1.1, .9, 2.8, 1.8, 7, [2, 3], { note: 'Writes down everything you do. The writing is what hurts.' });
D('bailiff', 'Bailiff', 'brute', 'melee', 'phys', '#4a3a34', '#241a18', '#ff9a6a', 1.25, 2.9, 1.15, 3, 1.2, 1.8, [1, 2], { weap: 'mace', note: 'He takes the door as well, if it is a good one.' });
D('tallyman', 'Tallyman', 'human', 'caster', 'phys', '#2c2836', '#8a6a34', '#ffd878', 1.35, 4, 1.15, 3, 1.6, 7, [1, 1], { note: 'He has never been wrong. He has been disliked.' });
D('grub', 'Grub', 'worm', 'melee', 'phys', '#e8dcc0', '#8a7060', '#ffe0b0', .7, .6, .75, 2.9, 1, 1.3, [4, 6], { note: 'It has never seen anything. It bites until it knows what it is.' });
D('silkworm', 'Silkworm', 'worm', 'caster', 'cold', '#f0ecff', '#8a80b0', '#d8c8ff', .8, .75, .85, 2.4, 1.7, 7, [2, 3], { note: 'It is already spinning. It is not particular about whom.' });
D('hornet', 'Hornet', 'bat', 'melee', 'phys', '#ffb840', '#3a2210', '#ffe060', .85, .65, 1, 5.4, .8, 1.3, [3, 5], { note: 'It is not angry. This is how it flies.' });
D('husker', 'Husker', 'brute', 'melee', 'phys', '#a88a60', '#4a3420', '#ffc880', 1.2, 2.6, 1.1, 2.9, 1.2, 1.7, [1, 2], { note: 'It wears three of its own old skins, one over the other.' });
D('imago', 'Imago', 'float', 'caster', 'light', '#e8d8ff', '#5a3a8a', '#ffd8ff', 1.5, 3.8, 1.1, 3.8, 1.5, 7.5, [1, 1], { note: 'This is what it was all for. It has no mouth. It has only today.' });
D('letter', 'Letter', 'human', 'melee', 'void', '#1c2238', '#a8c8ff', '#a8c8ff', .85, .7, .85, 4, 1, 1.4, [5, 9], { note: 'Means nothing by itself. Is rarely by itself.' });
D('capital', 'Capital Letter', 'brute', 'charger', 'void', '#1c2238', '#e8d8a8', '#a8c8ff', 1.3, 1.9, 1.3, 3.8, 1.5, 2, [1, 1], { note: 'Always goes first, and thinks that this makes it more important.' });
D('commaling', 'Comma', 'worm', 'leaper', 'void', '#1c2238', '#a8c8ff', '#ffb0c0', .6, .5, .75, 5, .9, 1.2, [6, 9], { note: 'A short pause, and then it goes on.' });
D('scribe', 'Scribe', 'robed', 'caster', 'void', '#3a3650', '#e8e0cc', '#a8c8ff', 1.05, 1, 1, 3.1, 1.5, 7.5, [2, 3], { note: 'Gets paid by the word, and it shows.' });
D('numbercard', 'Card', 'human', 'melee', 'phys', '#f0e4cc', '#b8382c', '#ff6a80', .95, .75, .85, 3.7, 1.1, 1.6, [4, 7], { note: 'Two-dimensional, but not about to let that hold it back.' });
D('knave', 'Knave', 'human', 'charger', 'phys', '#7a2434', '#f0e4cc', '#ff6a80', 1.2, 1.7, 1.25, 4.4, 1.5, 1.8, [1, 1], { note: 'Has one eye, and one good idea.' });
D('queenofcards', 'Queen', 'robed', 'caster', 'void', '#4a1c4a', '#f0e4cc', '#ff8ac0', 1.2, 1.6, 1.25, 3, 1.5, 7.5, [1, 1], { note: 'Does not lose. Has people for that.' });
D('kingofcards', 'King', 'brute', 'melee', 'phys', '#6a2028', '#e0b850', '#ffd84a', 1.3, 2.1, 1.35, 3, 1.6, 2, [1, 1], { note: 'Will let you win if you ask nicely. Nobody has.' });
D('croupier', 'Croupier', 'human', 'ranged', 'phys', '#1e1420', '#f0e4cc', '#ff6a80', 1, .8, .95, 3.6, 1.3, 7.5, [2, 4], { note: 'No more bets.' });
D('dicehound', 'Dice Hound', 'quad', 'leaper', 'light', '#e8e0d0', '#30283a', '#ff6a80', .85, .7, .85, 4.9, 1.1, 1.4, [3, 5], { note: 'Comes up six more often than it should.' });
D('passenger', 'Passenger', 'human', 'melee', 'phys', '#4a4a62', '#b8a890', '#ffd890', 1, .8, .9, 3.6, 1.1, 1.6, [4, 6], { note: 'Has been on this train since before you were born, and would like to know who is responsible.' });
D('waiter', 'Dining Car Waiter', 'human', 'ranged', 'phys', '#1c1a24', '#f0e8e0', '#ffd0a0', 1, .75, .9, 3.8, 1.3, 7.5, [3, 5], { note: 'Can carry eleven plates, and throw twelve.' });
D('stoker', 'Stoker', 'brute', 'melee', 'fire', '#3a2a26', '#8a5a40', '#ff8a4a', 1.15, 1.5, 1.2, 3, 1.3, 1.9, [2, 3], { note: 'Paid by the shovel.' });
D('inspector', 'Ticket Inspector', 'human', 'charger', 'phys', '#26304a', '#c8a050', '#ff6a6a', 1.2, 1.6, 1.2, 3.5, 1.6, 1.8, [1, 1], { note: 'You have not got one. He can tell from the way you are holding that sword.' });
D('goat', 'Third-Class Goat', 'quad', 'charger', 'phys', '#6a6258', '#d8d0c0', '#c8e070', .8, .6, .8, 5, 1, 1.3, [5, 7], { note: 'Ate its own ticket. Then it ate yours.' });
D('mourner', 'Mourner', 'robed', 'caster', 'void', '#1e1828', '#6a5a80', '#b080ff', 1, .8, 1, 2.8, 1.5, 7, [2, 4], { note: 'Did not know the deceased.' });
D('lodger', 'Lodger', 'human', 'melee', 'phys', '#6a5848', '#c8b898', '#7fe0b0', 1.12, 1.5, 1.1, 3.7, 1.1, 1.7, [1, 1], { note: 'Pays on time. Asks no questions. Owns one very heavy suitcase.' });
D('housecat', 'House Cat', 'quad', 'melee', 'phys', '#4a4048', '#d8b888', '#ffe080', .5, .3, .6, 6.2, .8, 1.1, [3, 5], { note: 'It does not belong to anybody. It has let several people believe otherwise.' });
D('bailey', 'Rent Man', 'brute', 'melee', 'phys', '#3a4a48', '#8a7a58', '#7fe0b0', 1.2, 1.6, 1.25, 3.1, 1.4, 1.9, [2, 3], { note: 'He only wants what is owed. He is owed everything.' });
D('snuffer', 'Snuffer', 'robed', 'melee', 'void', '#2a2838', '#c0b080', '#a8c0ff', .95, .9, 1, 3.5, 1.1, 1.7, [3, 5], { note: 'It puts out lights. It has started with the large ones.' });
D('gloam', 'Gloam', 'blob', 'melee', 'void', '#1a1a30', '#4a4a78', '#6a7ad0', .85, .75, .95, 3.9, 1, 1.3, [4, 7], { note: 'A piece of the dark between two stars. It misses the rest.' });
D('footman', 'Footman', 'human', 'melee', 'phys', '#5a2a3a', '#e8dcc0', '#ff7a86', .95, .95, 1, 3.6, 1, 1.4, [3, 5], { note: 'He has been told to see you out.' });
D('cupbearer', 'Cupbearer', 'robed', 'caster', 'void', '#3a2440', '#d8c0e0', '#c070ff', .95, .8, .95, 2.8, 2, 7, [1, 2], { note: 'Do not ask for the same again.' });
for (const [k, sh] of [['voss', 'robed'], ['dray', 'human'], ['krone', 'human'], ['maddock', 'human'], ['wren', 'human'], ['linnet', 'robed'], ['twins', 'human'], ['grigor', 'brute'], ['halloran', 'robed'], ['cinder', 'human'], ['piet', 'human'], ['nobody', 'robed']] as const) { const G = GUESTS[k]; D('gs_' + k, G.name, sh, k === 'krone' || k === 'wren' || sh === 'robed' ? 'caster' : 'melee', G.el, GUEST_DYE[k][0], GUEST_DYE[k][1], G.col, k === 'piet' ? .8 : k === 'grigor' ? 1.35 : 1.2, 3, 1.05, 3.2, k === 'krone' || k === 'wren' || sh === 'robed' ? 2 : 1.1, k === 'krone' || k === 'wren' || sh === 'robed' ? 6 : 1.8, [1, 1], { note: G.note }); }
D('figurine', 'Figurine', 'human', 'melee', 'phys', '#f0ece4', '#4a6aa8', '#ffcf5a', .85, .8, .9, 3.4, 1, 1.4, [3, 5], { note: 'Somebody painted a smile on it. It was not asked.' });
D('platehound', 'Platehound', 'quad', 'melee', 'cold', '#e8eef4', '#3a5a9a', '#ffcf5a', .9, .9, 1, 5, 1, 1.4, [2, 4], { note: 'It guards a dinner table. The dinner was some time ago.' });
D('mender', 'Mender', 'robed', 'caster', 'light', '#8a7440', '#f0e0b0', '#ffe08a', .95, 1, .7, 2.3, 2, 6, [1, 2], { note: 'It cannot leave a crack alone. Stop it before it gets there.' });
D('kept', 'What Was Kept', 'golem', 'melee', 'void', '#2a2430', '#e8e0d0', '#ffcf5a', 1.5, 4, 1.15, 2.9, 1.2, 1.9, [1, 1], { note: 'Somebody went to great trouble to keep it in one piece, and in there.' });
D('vessel', 'The Vessel', 'spire', 'melee', 'phys', '#e8e4dc', '#4a6aa8', '#ffcf5a', 1.6, 34, .01, 0, 9, .1, [1, 1], { note: 'It has been broken before. Look how much gold there is on it.' });
D('egg', 'Ninefold Egg', 'blob', 'melee', 'void', '#c9c2d8', '#7a6f94', '#c86aff', .75, 1, .5, 0, 3, 1, [1, 1], { trait: 'egg', note: 'Hatches into three Tomb Crawlers unless it is broken first.' });
D('rootling', 'Rootling', 'tree', 'melee', 'void', '#4a5a2c', '#6aa03a', '#9dff4a', .7, 1, .5, 0, 3, 1, [1, 1], { trait: 'sapling', note: 'Feeds Rootmother Vael for nine seconds, unless it is cut down.' });
export type BossAtk = 'strungdrop' | 'strungline' | 'strunggrip' | 'noose' | 'magma' | 'choir' | 'saplings' | 'eye' | 'unpick' | 'slam' | 'volley' | 'charge' | 'rain' | 'summon' | 'nova' | 'sweep' | 'spiral' | 'ringwave' | 'cage' | 'cross' | 'mirrorcast' | 'shift' | 'candles' | 'dive' | 'eggs' | 'pounce' | 'waves' | 'gather' | 'sunder' | 'panes' | 'pour' | 'hounds' | 'antlers' | 'lightsout' | 'blacksuns' | 'mourn' | 'ranks' | 'siege' | 'limelight' | 'traps' | 'curtains' | 'broadside' | 'maelstrom' | 'reach' | 'hands' | 'recall' | 'strikes' | 'slabs' | 'trough' | 'rivers' | 'mould' | 'grid' | 'chainline' | 'follow' | 'erase' | 'redraw' | 'fumes' | 'lancets' | 'heartbeat' | 'delirium' | 'score' | 'canon' | 'fortissimo' | 'writ' | 'chains' | 'interest' | 'foreclose' | 'dustfall' | 'lampout' | 'instar' | 'crockfall' | 'mosaic' | 'crackle' | 'gatherin' | 'winestream' | 'knifeout' | 'turntable' | 'carve' | 'orrery' | 'reckon' | 'constel' | 'blackout' | 'corridor' | 'chequer' | 'wallsin' | 'floorboards' | 'bossexpress' | 'punchcard' | 'steamjets' | 'junction' | 'dealfan' | 'cardwall' | 'foursuits' | 'redline' | 'dictation' | 'lastarc'|'lastcut'|'lastpress'|'undertowarc'|'undertowcut'|'undertowpress'|'marrowarc'|'marrowcut'|'marrowpress'|'silverprintarc'|'silverprintcut'|'silverprintpress'|'tithehourarc'|'tithehourcut'|'tithehourpress'|'bigdot';
export interface BossDef { id: string; name: string; title: string; shape: Shape; col: string; col2: string; glow: string; size: number; hp: number; dmg: number; speed: number; el: El; atks: BossAtk[]; adds: string; weap?: string; armour?: number; /** met only in Rifts, from this Tier on */ tier?: number; /** two bodies: the id of the other */ pair?: string; /** never picked by itself */ hidden?: boolean; /** a Convergence, opened with Omens and never found in a Rift */ omen?: boolean; note?: string }
export const BOSSES: Record<string, BossDef> = {};
export const BOSS = (id: string, name: string, title: string, shape: Shape, el: El, col: string, col2: string, glow: string, size: number, hp: number, dmg: number, speed: number, atks: BossAtk[], adds: string, weap?: string) => { BOSSES[id] = { id, name, title, shape, el, col, col2, glow, size, hp, dmg, speed, atks, adds, weap, armour: 1.5 }; }; const B = BOSS;
B('warden', 'Orlok Gallowhand', 'Warden of the Moor', 'brute', 'phys', '#5d5348', '#2d2620', '#ffb04a', 2.6, 22, 2, 3, ['slam', 'noose', 'charge', 'summon'], 'gnaw', 'mace');
B('hollowking', 'The Hollow King', 'He Who Was Buried Twice', 'human', 'void', '#4b4560', '#251f33', '#b06aff', 2.5, 28, 2.1, 3.2, ['sweep', 'volley', 'summon', 'nova'], 'skel', 'greatsword');
B('pyrelord', 'Ashkarra', 'Pyrelord of the Cinderwaste', 'golem', 'fire', '#3a2420', '#1d1210', '#ff6a1a', 3, 34, 2.3, 2.8, ['slam', 'magma', 'rain', 'volley', 'nova'], 'emberimp');
B('seer', 'Ysolde the Unthawed', 'Seer of the White Silence', 'robed', 'cold', '#9fc4d8', '#48708c', '#a0f0ff', 2.3, 34, 2.4, 3.2, ['spiral', 'choir', 'rain', 'nova', 'summon'], 'wraith', 'staff');
B('rootmother', 'Rootmother Vael', 'She Who Feeds the Mire', 'tree', 'void', '#3d3324', '#2c4420', '#9dff4a', 3.2, 40, 2.4, 2.4, ['slam', 'saplings', 'rain', 'summon', 'spiral'], 'mirelurk');
B('stormherald', 'Kharun', 'Herald of Low Skies', 'float', 'light', '#4a5a90', '#252c4c', '#ffe95c', 2.6, 40, 2.5, 4, ['charge', 'eye', 'volley', 'nova', 'rain'], 'stormkin');
B('loom', 'The Unwoven', 'What Waits Beneath the Loom', 'spider', 'void', '#2a1838', '#12081a', '#ff5ae0', 3.4, 60, 2.8, 3.6, ['spiral', 'unpick', 'sweep', 'rain', 'summon', 'charge', 'unpick', 'nova'], 'riftspawn');
B('tallow', 'Auld Tallow', 'The Candlewright', 'robed', 'fire', '#c9b98e', '#6e5a38', '#ffb84a', 2.5, 34, 2.3, 2.6, ['candles', 'volley', 'rain', 'ringwave'], 'candle', 'staff');
B('marrow', 'Old Marrow', 'King Under the Bones', 'worm', 'phys', '#d5ccb2', '#7d7358', '#7ad8ff', 3.4, 31, 1.8, 3, ['dive', 'volley', 'dive', 'waves'], 'crypter');
B('ninefold', 'Mother Ninefold', 'She Counts Her Children', 'spider', 'void', '#4a3560', '#221631', '#e07aff', 3, 36, 2.3, 3.6, ['eggs', 'cage', 'spiral', 'charge'], 'crypter');
B('hunger', 'Hunger', 'One of Two', 'quad', 'fire', '#5a2418', '#27100b', '#ff7a2a', 2.5, 21, 2.1, 5, ['pounce', 'sweep', 'volley'], 'magmahound');
B('thirst', 'Thirst', 'One of Two', 'quad', 'cold', '#9fc0d4', '#486e86', '#7ae4ff', 2.5, 21, 2.1, 5, ['volley', 'pounce', 'nova'], 'icewolf');
for (const [id, note] of [['warden', 'Throws a noose and drags in whoever it catches.'], ['hollowking', 'Buried when he falls, he rises once more with a quarter of his Life.'], ['pyrelord', 'Melts the ground. Each pool burns for eight seconds.'], ['seer', 'Raises Choir Stones. The song between them cuts whoever stands in it.'], ['rootmother', 'Grows saplings that heal her until they are cut down.'], ['stormherald', 'Strikes by turns outside and inside the eye of the storm.'], ['loom', 'Unpicks one of your skills, which cannot be used for some seconds.']]) BOSSES[id].note = note;
B('vitrine', 'Vitrine', 'Blown From a Single Breath', 'robed', 'light', '#a8dcec', '#5a7f9c', '#d8f8ff', 2.6, 33, 2.2, 3, ['panes', 'volley', 'cross', 'panes', 'ringwave'], 'cullet', 'staff');
B('orrin', 'Orrin', 'Master of Hounds', 'human', 'phys', '#5c4a3a', '#2c221a', '#ffb07a', 2.5, 34, 2.3, 3.6, ['hounds', 'volley', 'charge', 'hounds', 'summon', 'slam'], 'courser', 'axe');
B('orsolya', 'Madame Orsolya', 'Who Plays Everyone', 'robed', 'void', '#c83a68', '#2a1030', '#ffd0dc', 2.3, 40, 2.2, 3.4, ['limelight', 'traps', 'volley', 'limelight', 'summon', 'traps'], 'player');
B('vane', 'Captain Merrow Vane', 'Who Did Not Go Down With It', 'human', 'phys', '#4a7a80', '#1c2c34', '#a8fff0', 2.3, 41, 2.2, 3.6, ['broadside', 'pounce', 'reach', 'broadside', 'summon', 'slam'], 'deckhand');
B('verge', 'Master Ansel Verge', 'Who Is Never Late', 'human', 'light', '#a8823c', '#34260f', '#ffe6a0', 2.2, 42, 2.2, 3.5, ['hands', 'recall', 'volley', 'hands', 'strikes', 'summon'], 'minuteman');
B('berthe', 'Berthe Ninefingers', 'The Last of the Guild', 'brute', 'fire', '#7a5240', '#2c1c16', '#ffa04a', 2.4, 46, 2.3, 3.2, ['slabs', 'trough', 'rivers', 'slam', 'slabs', 'summon'], 'slagman');
Object.assign(BOSSES.berthe, { tier: 13, note: 'Her anvils fall in rows. When she quenches something the steam goes out in rings: stand in the one that has just been.' });
B('marl', 'Idony Marl', "The King's Last Surveyor", 'robed', 'phys', '#8a7a58', '#2e2818', '#ffe9b0', 2.2, 48, 2.2, 3.4, ['grid', 'chainline', 'summon', 'grid', 'recall', 'chainline'], 'sketch');
Object.assign(BOSSES.marl, { tier: 14, note: 'She rules lines across the ground and then moves them by half a square. Stand in a square, then step into the next.' });
B('blankhand', 'The Hand That Draws', 'Whose Country It Is', 'float', 'void', '#e8dcc0', '#3a3448', '#fff6dc', 3.4, 210, 2.7, 2.8, ['follow', 'erase', 'grid', 'follow', 'redraw', 'erase', 'chainline'], 'blot');
Object.assign(BOSSES.blankhand, { omen: true });
B('vail', 'Doctor Emeric Vail', 'Physician to the King', 'robed', 'void', '#3a3a34', '#14140f', '#d8f08a', 2.1, 48, 2.3, 3.6, ['fumes', 'lancets', 'summon', 'fumes', 'lancets', 'recall'], 'bedleech');
Object.assign(BOSSES.vail, { tier: 15, note: 'His fumes drift outwards in a slow spiral, so walk with them and not through them. His lancets come in fives, and always where you are.' });
B('palefever', 'The Pale Fever', "The King's Last Illness", 'quad', 'void', '#6a4a34', '#e8e0d0', '#e8ff7a', 1.9, 200, 2.7, 2.6, ['heartbeat', 'delirium', 'fumes', 'heartbeat', 'summon', 'delirium', 'lancets'], 'feverish');
Object.assign(BOSSES.palefever, { omen: true });
B('thole', 'Precentor Aldous Thole', 'He Beats Time', 'robed', 'light', '#2a2c44', '#d8d8f0', '#b8c8ff', 2.1, 50, 2.35, 3.4, ['score', 'canon', 'summon', 'score', 'canon', 'recall'], 'sexton');
Object.assign(BOSSES.thole, { tier: 16, note: 'Seven lines across the floor, and he shows you the order before he plays them. What falls once falls again in the same places, a little later.' });
B('organ', 'The Unfinished Hymn', 'It Has Been Holding Its Breath', 'golem', 'light', '#c8b070', '#3a2c20', '#e8f0ff', 2.6, 205, 2.75, 2.2, ['fortissimo', 'score', 'canon', 'fortissimo', 'summon', 'score', 'canon'], 'pipeling');
Object.assign(BOSSES.organ, { omen: true });
B('grange', 'Bailiff-General Hester Grange', 'She Has All the Keys', 'human', 'phys', '#4a2e34', '#c8a060', '#ffb060', 2.2, 52, 2.4, 3.7, ['writ', 'chains', 'charge', 'writ', 'summon', 'chains'], 'bailiff');
Object.assign(BOSSES.grange, { tier: 17, note: 'She serves you with a writ, and each seal on it is larger than the last. Her chains all cross where you are standing.' });
B('creditor', 'The Creditor', 'To Whom It Is All Owed', 'robed', 'void', '#1c1624', '#c8a050', '#ffd878', 2.7, 215, 2.8, 2.5, ['interest', 'foreclose', 'writ', 'interest', 'summon', 'chains', 'foreclose'], 'clerk');
Object.assign(BOSSES.creditor, { omen: true });
B('lepida', 'Lepida, the Lamp-Eater', 'Who Put Out the Stars', 'float', 'light', '#4a3a6a', '#e8d0a0', '#ffe0a0', 2.3, 54, 2.4, 3.9, ['dustfall', 'lampout', 'dive', 'dustfall', 'summon', 'lampout'], 'hornet');
Object.assign(BOSSES.lepida, { tier: 18, note: 'Dust falls from her wings in three fans, one after the other. When she eats the light, only one small place stays lit. Go there.' });
B('instar', 'The Last Instar', 'It Is Nearly Finished', 'worm', 'void', '#3a2450', '#e8b0ff', '#ffb0f0', 2.6, 225, 2.8, 2.7, ['instar', 'nova', 'instar', 'summon', 'instar', 'dustfall'], 'grub');
Object.assign(BOSSES.instar, { omen: true });
B('editor', 'Ottoline Quill, the Editor', 'Who Has a Few Small Remarks', 'human', 'fire', '#2a2438', '#e8e0cc', '#ff4a5a', 2.2, 65, 2.6, 3.6, ['redline', 'dictation', 'redline', 'summon', 'dictation', 'redline'], 'scribe');
Object.assign(BOSSES.editor, { tier: 25, note: 'She strikes out everything that she does not like, and she does not like you. When she dictates, look for the gaps between the words.' });
B('fullstop', 'The Full Stop', 'After Which Nothing Follows', 'golem', 'void', '#0e1020', '#a8c8ff', '#a8c8ff', 3, 290, 2.9, 2.6, ['bigdot', 'dictation', 'redline', 'bigdot', 'dictation', 'nova'], 'letter');
Object.assign(BOSSES.fullstop, { omen: true });
B('dealer', 'Patience Crane, the Dealer', 'The House Always Wins', 'human', 'cold', '#3a1830', '#f0e4cc', '#ff6a80', 2.2, 63, 2.6, 3.5, ['dealfan', 'cardwall', 'dealfan', 'summon', 'cardwall', 'dealfan'], 'croupier');
Object.assign(BOSSES.dealer, { tier: 24, note: 'She deals in fans of five and builds walls out of what is left, and there is always one card missing in them. That is where you want to stand.' });
B('fifthace', 'The Fifth Ace', 'Nobody Admits to Having Played It', 'robed', 'light', '#f0e4cc', '#7a2434', '#ff6a80', 2.9, 280, 2.9, 3, ['foursuits', 'dealfan', 'cardwall', 'foursuits', 'nova', 'dealfan'], 'numbercard');
Object.assign(BOSSES.fifthace, { omen: true });
B('crull', 'Ada Crull, the Conductor', 'Tickets, Please', 'human', 'light', '#26304a', '#d8a848', '#ffb648', 2.3, 62, 2.6, 3.4, ['bossexpress', 'punchcard', 'charge', 'bossexpress', 'summon', 'punchcard'], 'inspector');
Object.assign(BOSSES.crull, { tier: 23, note: 'She has never been late, and nobody has ever got past her. She punches holes in the floor, a row at a time, and her train runs straight through wherever she is standing.' });
B('numbernine', 'Number Nine', 'There Is No Driver', 'golem', 'fire', '#2a2632', '#c8963c', '#ffb648', 3.1, 260, 2.9, 2.6, ['junction', 'steamjets', 'bossexpress', 'junction', 'slam', 'steamjets'], 'stoker');
Object.assign(BOSSES.numbernine, { omen: true });
B('landlord', 'Harrow Pell, the Landlord', 'The Rent Is Due', 'brute', 'phys', '#2c3a38', '#c8a860', '#7fe0b0', 2.5, 60, 2.6, 3.1, ['chequer', 'corridor', 'slam', 'chequer', 'summon', 'corridor'], 'bailey');
Object.assign(BOSSES.landlord, { tier: 22, note: 'He owns the floor, and rents it out by the square. One half of them goes up, and then the other. His doors open anywhere, and something comes down the corridor.' });
B('hungryhouse', 'The House', 'Every Room Is a Mouth', 'golem', 'void', '#3a2c30', '#8a6a50', '#ffd890', 3.1, 250, 2.9, 2.2, ['wallsin', 'floorboards', 'corridor', 'wallsin', 'chequer', 'floorboards'], 'lodger');
Object.assign(BOSSES.hungryhouse, { omen: true });
B('ursel', 'Ursel Vane, the Last Astronomer', 'She Counted Them Every Night', 'robed', 'light', '#2a3058', '#e8d8a0', '#a8c0ff', 2.2, 58, 2.5, 3.3, ['orrery', 'reckon', 'nova', 'orrery', 'summon', 'reckon'], 'snuffer');
Object.assign(BOSSES.ursel, { tier: 21, note: 'Three planets go round her, each at its own distance and pace. She works out where you are going to be, and that is where the stars come down.' });
B('firstdark', 'What Was There First', 'It Remembers Before the Lights', 'float', 'void', '#0a0a18', '#3a3a68', '#7a8aff', 2.9, 245, 2.9, 3, ['constel', 'blackout', 'orrery', 'constel', 'reckon', 'blackout'], 'gloam');
Object.assign(BOSSES.firstdark, { omen: true });
B('taster', 'Old Pim, the Taster', 'It Has Not Agreed With Him', 'human', 'void', '#6a4a5a', '#c8d8a0', '#a8e060', 2.2, 57, 2.45, 3.5, ['winestream', 'knifeout', 'pounce', 'winestream', 'summon', 'knifeout'], 'cupbearer');
Object.assign(BOSSES.taster, { tier: 20, note: 'Wine runs across the floor after you, and pools where it stops. His knives fly out, and then come back through the gaps between where they went.' });
B('toastmaster', 'The Toastmaster', 'If I May Have Your Attention', 'human', 'fire', '#5a1a2a', '#f0dca0', '#ff7a86', 2.8, 240, 2.85, 3.1, ['turntable', 'carve', 'knifeout', 'turntable', 'winestream', 'carve'], 'footman');
Object.assign(BOSSES.toastmaster, { omen: true });
B('restorer', 'Isolde Quill, the Restorer', 'She Could Not Leave It Alone', 'robed', 'phys', '#4a3a2a', '#e8dcc4', '#ffcf5a', 2.2, 56, 2.45, 3.5, ['crockfall', 'mosaic', 'charge', 'crockfall', 'summon', 'mosaic'], 'figurine');
Object.assign(BOSSES.restorer, { tier: 19, note: 'Every other tile of the floor breaks, and then the ones in between. Step over once, and back again. What she throws goes off twice: when it lands, and outwards in six lines.' });
B('faultless', 'The Faultless', 'Not One Mark', 'human', 'light', '#f4f0e8', '#c8d4ec', '#ffcf5a', 2.7, 235, 2.85, 3, ['crackle', 'gatherin', 'mosaic', 'crackle', 'summon', 'gatherin'], 'platehound');
Object.assign(BOSSES.faultless, { omen: true });
Object.assign(BOSSES.verge, { tier: 11, note: 'He remembers where you have been standing. The hands of his clock go round once: walk with them, or behind them.' });
Object.assign(BOSSES.vane, { tier: 9, note: 'His guns leave one lane open every time. Find it, then find him.' });
Object.assign(BOSSES.orsolya, { tier: 8, note: 'The light follows you, so keep walking until it lets go. She has never forgotten a line, or a critic.' });
B('corvane', 'Corvane', 'Who Was Never Told to Stop', 'human', 'phys', '#6c6250', '#332c22', '#ffd890', 2.6, 40, 2.3, 3.3, ['ranks', 'charge', 'summon', 'ranks', 'slam', 'sweep'], 'warsword', 'axe');
Object.assign(BOSSES.corvane, { tier: 6, note: 'His men still march when he says so. They always leave the same gap, because the man who filled it is gone.' });
B('ilhane', 'Ilhane', 'Widow of the Sun', 'robed', 'void', '#2a1c3a', '#120a1c', '#d8a8ff', 2.5, 36, 2.3, 3.2, ['mourn', 'blacksuns', 'volley', 'mourn', 'summon', 'nova'], 'riftspawn');
Object.assign(BOSSES.ilhane, { tier: 7, note: 'Her grief closes in from every side and always leaves one way out.' });
Object.assign(BOSSES.orrin, { tier: 5, note: 'Whistles his pack straight across the field, lane after lane. There is always a gap between two of them.' });
Object.assign(BOSSES.vitrine, { tier: 3, note: 'Sets panes of glass around the field. Light runs from her through every pane still standing, so each one you break leaves her a shorter road.' });
Object.assign(BOSSES.tallow, { tier: 2, note: 'Sets candles around itself. Each one that burns takes away 20% of the Damage it suffers.' }); Object.assign(BOSSES.marrow, { tier: 4, note: 'Dives, and erupts beneath your hero. Nothing strikes it while it is under, but Damage over time goes on.' });
Object.assign(BOSSES.ninefold, { tier: 6, note: 'Lays eggs that hatch after five seconds, unless they are broken first.' }); Object.assign(BOSSES.hunger, { tier: 9, pair: 'thirst', note: 'Hunger and Thirst. One that falls rises again after nine seconds, unless the other falls too.' }); Object.assign(BOSSES.thirst, { tier: 9, pair: 'hunger', hidden: true });

export type Theme = 'moor' | 'crypt' | 'ember' | 'frost' | 'mire' | 'storm' | 'rift';
export interface ZoneDef { id: string; name: string; act: number; lvl: number; theme: Theme; mons: string[]; boss?: string; idx: number }
D('rivalfar', 'Rival', 'human', 'ranged', 'void', '#3a3050', '#6a5a80', '#ffb88a', 1.1, 5, 1.15, 4.4, 1.5, 8, [1, 1]);
D('rivalnear', 'Rival', 'human', 'melee', 'phys', '#50303a', '#806a5a', '#ffb88a', 1.1, 6, 1.3, 5.2, 1.2, 1.5, [1, 1]);
D('unpicker', 'The Unpicker', 'robed', 'caster', 'void', '#24403c', '#12201f', '#8affc8', 1.35, 1, 1.1, 4.2, 1.7, 8, [1, 1]); MONS.unpicker.trait = 'unpick';
D('magpie', 'Magpie', 'bat', 'leaper', 'light', '#2a2438', '#f4ecff', '#ffd84a', 1.6, 1, .1, 4.7, 9, .1, [1, 1]);
export const ZONES: ZoneDef[] = [];
const Z = (act: number, theme: Theme, rows: [string, number, string, string?][]) => rows.forEach(([name, lvl, mons, boss]) => ZONES.push({ id: 'z' + ZONES.length, idx: ZONES.length, name, act, lvl, theme, mons: mons.split(' '), boss }));
Z(1, 'moor', [['Gallows Road', 1, 'husk gnaw'], ['The Weeping Moor', 3, 'gnaw thornling bat'], ['Hangman\'s Copse', 5, 'thornling husk brute sow'], ['Sunken Hamlet', 8, 'husk bat brute sow'], ['The Gallowhand Stead', 11, 'gnaw brute husk', 'warden']]);
Z(2, 'crypt', [['Broken Ossuary', 13, 'skel skelarcher'], ['Halls of the Buried', 16, 'skel crypter acolyte'], ['The Candleless Nave', 19, 'skelarcher acolyte necro skel pall'], ['Drowned Catacomb', 22, 'crypter skel pall'], ['Throne Beneath', 25, 'skel acolyte necro', 'hollowking']]);
Z(3, 'ember', [['Cinderwaste', 27, 'emberimp magmahound'], ['The Glass Dunes', 30, 'magmahound bomber cinderpede'], ['Slagworks', 33, 'slaggolem kiln emberimp cinderpede'], ['Ashfall Terraces', 36, 'magmahound slaggolem slagmass bomber'], ['Heart of the Pyre', 39, 'emberimp slaggolem magmahound', 'pyrelord']]);
Z(4, 'frost', [['Whitewound Pass', 41, 'frostling icewolf'], ['The Still Lake', 44, 'icewolf wraith rimemaw'], ['Rimebound Keep', 47, 'wraith choirstone icegolem frostling'], ['Avalanche Shelf', 50, 'icegolem icewolf rimemaw frostling'], ['The White Silence', 53, 'wraith frostling icewolf', 'seer']]);
Z(5, 'mire', [['Blackwater Fen', 55, 'mirelurk leech broodsac'], ['Fungal Deeps', 58, 'fungoid mirelurk hexer'], ['The Gallows Wood', 61, 'treant fungoid crypter hexer'], ['Drowned Garden', 63, 'leech broodsac treant'], ['Cradle of Roots', 65, 'mirelurk treant hexer', 'rootmother']]);
Z(6, 'storm', [['The Low Skies', 67, 'stormkin bat spirelet'], ['Shattered Causeway', 69, 'stormkin riftknight skyguard'], ['Herald\'s Spire', 71, 'stormkin riftknight wraith', 'stormherald'], ['The Fraying Edge', 73, 'riftspawn riftcaller unmade'], ['Beneath the Loom', 75, 'riftspawn riftknight riftcaller', 'loom']]);
export const THEME_NAME: Record<Theme, string> = { moor: 'Moor', crypt: 'Crypt', ember: 'Cinderwaste', frost: 'Frostlands', mire: 'Mire', storm: 'Low Skies', rift: 'Rift' };
export const THEME_MONS: Record<Theme, string[]> = { moor: ['husk', 'gnaw', 'thornling', 'bat', 'brute', 'treant', 'sow'], crypt: ['pall', 'skel', 'skelarcher', 'acolyte', 'crypter', 'necro', 'wraith'], ember: ['emberimp', 'magmahound', 'bomber', 'slaggolem', 'cinderpede', 'kiln', 'slagmass'], frost: ['frostling', 'icewolf', 'wraith', 'icegolem', 'rimemaw', 'choirstone'], mire: ['broodsac', 'mirelurk', 'leech', 'fungoid', 'treant', 'hexer'], storm: ['spirelet', 'skyguard', 'stormkin', 'bat', 'riftknight', 'wraith'], rift: ['unmade', 'pall', 'riftspawn', 'riftknight', 'riftcaller', 'acolyte', 'stormkin'] };

// ---------------------------------------------------------------- rare monster modifiers
export interface MonMod { id: string; name: string; col: string; hp?: number; dmg?: number; speed?: number; res?: Partial<Record<El, number>>; fx?: string; lvl: number }
export const MONMODS: MonMod[] = [
  { id: 'giant', name: 'Colossal', col: '#ff9a5a', hp: 1.6, dmg: 1.15, lvl: 1 }, { id: 'fast', name: 'Hasted', col: '#fff06a', speed: 1.4, lvl: 1 }, { id: 'strong', name: 'Savage', col: '#ff5a5a', dmg: 1.4, lvl: 1 },
  { id: 'fire', name: 'Flamewreathed', col: '#ff7a2a', fx: 'firetrail', res: { fire: 40 }, lvl: 8 }, { id: 'cold', name: 'Rimebound', col: '#5fd4ff', fx: 'frostnova', res: { cold: 40 }, lvl: 8 }, { id: 'light', name: 'Stormcharged', col: '#ffe95c', fx: 'sparks', res: { light: 40 }, lvl: 8 }, { id: 'void', name: 'Riftmarked', col: '#b45cff', fx: 'voidpool', res: { void: 40 }, lvl: 20 },
  { id: 'shield', name: 'Warded', col: '#8ab4ff', fx: 'shield', lvl: 14 }, { id: 'regen', name: 'Undying', col: '#6aff8a', fx: 'regen', lvl: 14 }, { id: 'armoured', name: 'Ironhide', col: '#c8c8d8', res: { phys: 45 }, lvl: 10 }, { id: 'vamp', name: 'Vampiric', col: '#ff3a5a', fx: 'vamp', lvl: 18 }, { id: 'split', name: 'Multiplying', col: '#d8ff6a', fx: 'split', lvl: 25 }, { id: 'tele', name: 'Blinking', col: '#ff6aff', fx: 'blink', lvl: 22 },
];

// ---------------------------------------------------------------- scaling
/** heroes gain a whole system every few levels from 20 on, and each one multiplies. Monster Life has to follow or every Boss falls in a second. Set against scripts/curve.ts, a little under the median casual build */
export const toughness = (l: number) => { const x = Math.min(75, Math.max(20, l)); return Math.exp(.15 * (Math.min(40, x) - 20) + .077 * Math.max(0, x - 40)); };
export const monLife = (l: number) => 16 * (1 + .42 * (l - 1)) * Math.pow(1.066, l - 1) * toughness(l);
export const monDmg = (l: number) => 4.54 * (1 + .16 * (l - 1)) * Math.pow(1.026, l - 1) * (1 + Math.min(.45, l * .009));
/** the highest level of a hero, of a monster and of an item, and the highest Rift Tier */ export const CAP = 200; /** the old way to level 100 is stretched over all 200 */ const pace = (l: number) => 1 + (l - 1) * 99 / 199;
export const monXp = (l: number) => { const u = pace(l); return 5 * (1 + .55 * Math.min(1, Math.max(0, u - 20) / 15)) * (1 + .3 * (u - 1)) * Math.pow(1.055, u - 1); };
export const xpFor = (l: number) => { const u = pace(l); return Math.round(70 * Math.pow(u, 1.55) * Math.pow(1.088, u - 1) * (u > 70 ? Math.pow(1.07, u - 70) : 1) * .476502); };

populateLast(D,B,BOSSES);











populateUndertow(D,B,BOSSES);











populateMarrow(D,B,BOSSES);











populateSilverprint(D,B,BOSSES);











populateTithehour(D,B,BOSSES);
populateStrung(D, B, BOSSES);










