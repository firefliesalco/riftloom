/** The Other End: skills, Threads, Knots, Uniques, monsters and Bosses. Their rules are in sim/puppetRules.ts, the trees in data/spec30.ts */
import type { SkillDef } from './skills.ts';
export function teachStrung(S: (d: SkillDef) => void, A: (...a: any[]) => void, T: (id: string, txt: string) => void) {
  T('tw_pupstrand', '# more strand{s}'); T('tw_pupdraw', 'A second later the strands are drawn tight: they drag everyone inside to the middle and Hit again for #% Damage'); T('tw_pupstay', 'The strands stay for # seconds and Hit what they cross twice a second for half their Damage');
  T('tw_pupcut', 'Cutting a Tie deals a further #% Damage to everybody in it'); T('tw_pupmid', 'The blades overlap by a further # hundredths of a turn'); T('tw_puptwice', 'Every third use snips a second time for #% Damage'); T('tw_pupwhole', 'Ties it cuts stay whole. Each can be cut once a second');
  T('tw_drawstring', 'When it Ties Enemies they are pulled together, and struck for #% Damage'); T('tw_doubleknot', 'Hits on Tied Enemies Embed a shard in them for #% Damage, at most three times a second'); T('tw_sparehands', 'Is used #% faster for each skill that attends it'); T('tw_letgo', 'When its Held uses are let go, the next use of every other skill deals #% more Damage');
  S({ id: 'catscradle', name: "Cat's Cradle", act: 'cradle', el: 'void', tags: ['spell', 'area', 'void', 'duration'], icon: 'strings', lvl: 24, desc: 'Five strands stretch across a circle, and each Hits everything it crosses. In the middle all of them meet. Hits Tie Enemies to each other, so that they share Damage.', use: .85, cd: 0, cost: 13, dmg: 27, crit: 6, p: { r: 3, strands: 5, k: .34 }, base: 'flat w_tie 16', ai: { range: 9, keep: 5.5, pick: 'dense', note: 'Stretched across the thickest part of a pack.' } });
  S({ id: 'shears', name: 'Shears', act: 'snip', el: 'phys', tags: ['attack', 'melee', 'area', 'phys'], icon: 'scissors', lvl: 25, weapon: 'melee', desc: 'Two blades close from both sides. Whoever stands between them is Hit by both. If an Enemy is Tied, the Tie is cut, and it lashes everybody in it for 60% Damage.', use: .8, cd: 0, cost: 8, dmg: 1, crit: 7, p: { r: 3.3, k: .66, mid: .2, cut: 60 }, base: 'flat bleed 15', ai: { range: 3, keep: 1.6, pick: 'dense', note: 'Used on whoever stands closest.' } });
  A('looseends', 'Loose Ends', 'void', 'strings', 26, 30, 'flat a_ends 5~9', 'Everything that hangs off an Enemy is something to pull. Being Tied counts, and something Embedded, and a Fragment close by.');
}
export function threadStrung(P: typeof import('../data/supports.ts').P) {
  P('drawstring', 'Drawstring', 'g', 'tether', 16, 120, 'attack spell', 'flat w_tie 10~20; flat tw_drawstring 18~34', 'One pull, and the bag is shut.', 'aura hex halo dash vortex rot swarm tide util minion cry');
  P('doubleknot', 'Double Knot', 'r', 'pierce', 20, 122, 'attack spell', 'flat w_tie 8~14; flat tw_doubleknot 16~30', 'For things that are meant to stay.', 'aura hex halo dash vortex rot swarm tide util minion cry');
  P('sparehands', 'Spare Hands', 'w', 'crown', 15, 112, 'attack spell', 'flat tw_sparehands 8~15; flat attendpow 10~25', 'Nobody asked where he had got them.', 'aura hex util');
  P('loosegrip', 'Loose Grip', 'b', 'volley2', 24, 122, 'projectile', 'flat hold 10~22; flat tw_letgo 24~46', 'On the count of five. No, after five.', 'rain minion strike prism sentry snipe finale deal haunt silver splinter spear pin barrage spray');
}
export function knotStrung(K: typeof import('../data/knots.ts').K) {
  K('hangmansjoke', "The Hangman's Joke", 'drawstring>doubleknot', 'flat x_tied_nova 24; flat x_emb_draw 4', 'You had to be there. Some of them were.');
  K('manyhands', 'Many Hands', 'sparehands>loosegrip', 'flat x_other_leave 2; flat x_glw_swell 26', 'Light work, heavily staffed.');
}
export function treasureStrung(U: typeof import('../data/uniques.ts').U, C: typeof import('../data/uniques.ts').C) {
  // Fragments
  U('dustpan', 'Dustpan and Brush', 'gloves_int', 30, 50, 'flat u_dustpan 25~40; flat frag 1; inc ward 50~90', 'She swept the same floor for thirty years and it was never the same floor.');
  U('warmbricks', 'The Warm Bricks', 'body_str', 38, 50, 'flat u_warmbricks 3~5; flat fragmax 4; inc armour 90~140', 'Somebody had wrapped them in flannel and put them at the foot of the bed.');
  U('fivedrawers', 'Five Small Drawers', 'belt_int', 48, 46, 'flat u_fivedrawers 90~140; flat fragmix 15~25; flat mana 50~80', 'Four of them are labelled.');
  U('gritshoe', 'Grit in the Shoe', 'boots_dex', 28, 52, 'flat u_gritshoe 5~3; inc movespeed 20~28; inc evasion 60~100', 'He walked to the coast on it and would not say why.');
  U('glasseater', 'The Glass Eater', 'amulet_str', 40, 48, 'flat u_glasseater .4~.8; flat life 50~80; flat frag 1', 'Three shows on Saturdays. He never touched the lemonade.');
  // Embedded
  U('porcupine', 'The Porcupine Coat', 'body_dex', 42, 50, 'flat u_porcupine 22~36; inc evasion 100~150; flat life 40~70', 'Hugs are given at your own risk.');
  U('tweezers', "Aunt Hedda's Tweezers", 'ring_dex', 46, 46, 'flat u_tweezers 35~55; flat embed 8~14; inc crit 25~40', 'Leave it, she said. It will come out when it is ready.');
  U('longneedle', 'The Long Needle', 'bow_dex', 52, 46, 'flat u_longneedle 40~65; inc damage 90~140 projectile; flat embed 10~18', 'It was made for sails, and then for something larger than sails.');
  U('loadstonering', 'The Loadstone Ring', 'ring_int', 36, 50, 'flat u_loadstone 12~20; flat mana 30~50; flat res_all 6~10', 'Cutlery follows her about the house.');
  U('tenderplaces', 'Chart of Tender Places', 'focus_int', 44, 48, 'flat u_tenderplaces 10~16; inc ward 70~110; flat embedpack 1~2', 'One hundred and eight of them, and a note: ask first.');
  // Held
  U('longpause', 'The Long Pause', 'helm_int', 40, 48, 'flat u_longpause 4~7; flat hold 10~18; inc ward 70~110', 'The audience thought he had forgotten. He let them.');
  U('baton', "The Conductor's Baton", 'wand_int', 50, 46, 'flat u_upbeat .8~1.4; flat hold 14~22; inc damage 80~120 spell', 'Up. Up. Up. Up. And.');
  U('wholequiver', 'The Whole Quiver', 'quiver_dex', 45, 48, 'flat u_wholequiver 18~30; flat hold 12~20; flat life 40~60', 'Why would you keep one back?');
  U('sixthfinger', 'Sixth Finger', 'gloves_str', 38, 48, 'flat u_sixthfinger 22~34; flat hold 8~14; inc armour 60~100', 'Gloves had to be ordered. This is one of them.');
  // Ties
  U('weddingband', 'Wedding Band, Unclaimed', 'ring_str', 34, 50, 'flat u_unclaimed 14~24; flat w_tie 8~12; flat life 35~55', 'It is engraved on the inside with both names. One has been filed away.');
  U('apprentice', "The Hangman's Apprentice", 'belt_str', 46, 46, 'flat u_apprentice 2~3; flat w_tie 10~16; flat life 50~80', 'Very neat work. Everybody said so, up to a point.');
  U('bellpull', 'Bell Pull', 'amulet_dex', 42, 48, 'flat u_bellpull 45~75; flat w_tie 8~14; inc crit 25~45', 'One for tea. Two for the doctor. Do not pull it three times.');
  U('redwool', 'Red Wool', 'helm_dex', 36, 50, 'flat u_redwool 2~4; flat w_tie 10~16; inc evasion 60~100', 'He unwound it all the way in, and something wound it up behind him.');
  // Afterglow and Attendants
  U('nightlight', 'Nightlight', 'amulet_int', 34, 50, 'flat u_nightlight 40~65; inc mana 14~22; flat res_all 5~9', 'It is not for you. It is for what is under the bed.');
  U('goodevening', 'A Good Evening', 'boots_int', 40, 48, 'flat u_goodevening 7~12; inc movespeed 18~26; inc ward 50~80', 'And a good night, and mind the step.');
  U('borrowedcandle', 'The Borrowed Candle', 'ring_int', 50, 44, 'flat u_borrowedcandle 1~2; inc cdr 6~10; flat mana 30~50', 'He means to bring it back. You can tell by how short it is.');
  U('footman', "The Footman's Gloves", 'gloves_int', 44, 46, 'flat u_footman 45~75; inc cdr 8~12; inc ward 50~80', 'White, and spotless, and still warm.');
  U('household', 'Head of the Household', 'body_int', 52, 44, 'flat u_household 6~10; inc ward 90~140; flat mana 40~60', 'She has never once raised her voice. She has never had to.');
  // Ways and the Puppet
  U('weathercock', 'The Weathercock', 'helm_str', 48, 46, 'flat u_weathercock 16~26; flat w_turn 6~10; inc armour 70~110', 'It points where the wind is going to have been.');
  U('carversthumb', "The Carver's Thumb", 'gloves_dex', 42, 46, 'flat u_thumb 1; flat attrs 20~35; inc speed 6~10', 'He cut himself once, on the first day, and kept the plaster.');
  U('papercrown', 'Paper Crown', 'helm_int', 54, 44, 'flat u_papercrown 50~80; flat life 40~60; flat res_all 8~14', 'It came out of a cracker. They bowed anyway.');
  // Father Dowel
  U('gouge', 'The Gouge', 'dagger_int', 76, 45, 'flat u_gouge 9~15; inc damage 90~140 spell; inc speed 8~14', 'First the eyes. Then it can watch you do the rest.', 'strungmaster');
  U('shavings', 'Shavings', 'boots_str', 76, 45, 'flat u_shavings 1~2; inc movespeed 22~30; flat life 60~90', 'He never sweeps up. He says they are not finished yet.', 'strungmaster');
  U('unfinished', 'The Unfinished One', 'shield_str', 76, 45, 'flat u_unfinished 7~11; inc armour 110~160; flat life 60~90', 'No arms, no legs, and it still turned round when he said its name.', 'strungmaster');
  // The Hand Above
  U('upperhand', 'The Upper Hand', 'staff_int', 76, 45, 'flat u_upperhand 22~34; flat w_tie 12~18; inc damage 110~160 spell', 'It has always been there. You were looking at the other one.', 'strungfinal');
  U('nothingattached', 'Nothing Attached', 'belt_str', 76, 45, 'flat u_nothingattached 18~30; flat life 60~90; inc evasion 50~80', 'The scissors were included.', 'strungfinal');
  U('tenfingers', 'Ten Fingers', 'gloves_str', 76, 45, 'flat u_tenfingers 14~22; inc armour 80~120; inc speed 8~12', 'Count them again. Slowly. Yes.', 'strungfinal');
  C('strungfinal', 'holdingyouup', 'What Was Holding You Up', 'amulet_int', 'flat u_holdingup 16~26; flat res_all 10~16', 'You had always thought it was your back.', `
  thumb | flat x_tied_star 26~38
  first | flat x_emb_arc 24~34
  middle | flat x_frg_bolts 9~14
  ring | flat x_glw_swell 26~38
  little | flat x_third_tie 24~34
  palm | flat x_kill_leave 2~3
  wrist | flat x_other_stick 28~42
  nail | flat x_sick_pop 12~18
  knuckle | flat x_tied_mark 9~14
  sleeve | flat x_calm_mist 12~18`);
}
export function populateStrung(D: typeof import('../data/world.ts').D, B: typeof import('../data/world.ts').BOSS, BOSSES: typeof import('../data/world.ts').BOSSES) {
  D('pegdoll', 'Peg Doll', 'human', 'melee', 'phys', '#b98a5c', '#7a2f38', '#ffd9a0', .92, .8, .8, 3.5, 1.2, 1.4, [2, 4], { note: 'Made from a clothes peg and somebody\'s good tablecloth.' });
  D('jumpingjack', 'Jumping Jack', 'imp', 'leaper', 'light', '#c2543c', '#e6c04a', '#ffe48a', .95, .7, .85, 4.4, 1.2, 1.4, [2, 4], { note: 'Pull the cord and all four limbs go up. Nobody is pulling the cord.' });
  D('nutcracker', 'Nutcracker', 'brute', 'charger', 'phys', '#3b4f86', '#c23a3a', '#fff0d0', 1.05, 1.5, 1.2, 2.9, 1.5, 1.7, [1, 2], { note: 'It is not particular about what it cracks.' });
  D('ventriloquist', 'Ventriloquist', 'robed', 'caster', 'void', '#2c2734', '#a98a5e', '#e0a878', 1, .8, .95, 2.9, 1.7, 8, [1, 2], { note: 'The one on its knee does the talking. The one on its knee does everything.' });
  B('strungmaster', 'Father Dowel', 'Who Carved Them All', 'human', 'phys', '#8a5f3c', '#3a2a22', '#ffcf8a', 2.2, 76, 2.7, 3.1, ['strungdrop', 'strungline', 'summon', 'strungdrop', 'sweep', 'strungline'], 'pegdoll');
  Object.assign(BOSSES.strungmaster, { tier: 31, note: 'Limbs fall on a cross: stand between its arms. The strings come down in rows, and one row is always missing.' });
  B('strungfinal', 'The Hand Above', 'At the Other End', 'float', 'void', '#d8b99a', '#4a2a3a', '#ff9a8a', 2.9, 275, 2.7, 3, ['strunggrip', 'strungline', 'strungdrop', 'strunggrip', 'summon', 'strungline'], 'nutcracker');
  Object.assign(BOSSES.strungfinal, { omen: true, note: 'When the fingers close, the way out is beside the thumb.' });
}
