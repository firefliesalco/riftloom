/** The Long Game. Playing cards are won from the Dealer, put into a deck, drawn by themselves in a fight, and played as poker hands. What a hand does depends on its rank and on the suits in it */
import { STAT } from '../core/stats.ts'; import type { Save } from '../game/state.ts';
export const CARD_LVL = 26, CARD_COL = '#ff6a80', INK = 'ink', ACE = 'omen_fifthace', /** cards a deck needs, and the most it can hold */ DECK_MIN = 20, DECK_MAX = 40, HAND = 5, /** seconds between two cards */ DRAW = 1.05, SEATS = 3, MARK_COST = 8, DEAL_TIME = 40;
export interface Card { /** suit 0 to 3 */ s: number; /** 2 to 14, the Ace is high and low */ v: number; /** its mark */ m?: Mark }
export type Mark = 'gilt' | 'motley' | 'dogeared' | 'burnt' | 'sticky' | 'torn';
export const SUITS = [
  { id: 'blades', name: 'Blades', col: '#ff7a68', icon: 'suitblade', per: 1.3, txt: 'Hits deal #% more Damage' },
  { id: 'cups', name: 'Cups', col: '#7fd8c8', icon: 'suitcup', per: 1.1, txt: 'You take #% less Damage' },
  { id: 'wheels', name: 'Wheels', col: '#8ab4ff', icon: 'suitwheel', per: 1.3, txt: 'You use skills #% faster, and Cooldowns pass #% faster' },
  { id: 'candles', name: 'Candles', col: '#ffd070', icon: 'suitcandle', per: 1.9, txt: 'Minions and Damage over Time deal #% more Damage' }];
export const VAL = (v: number) => v === 14 ? 'A' : v === 13 ? 'K' : v === 12 ? 'Q' : v === 11 ? 'J' : String(v); const LONG: Record<number, string> = { 11: 'Knave', 12: 'Queen', 13: 'King', 14: 'Ace' }; const NUM = ['', '', 'Two', 'Three', 'Four', 'Five', 'Six', 'Seven', 'Eight', 'Nine', 'Ten'];
export const cardName = (c: Card) => `${LONG[c.v] || NUM[c.v]} of ${SUITS[c.s].name}`; export const cid = (c: { s: number; v: number }) => c.s * 20 + c.v;
/** what a hand can be, and how strong that is */
export const RANKS = [{ id: 'high', name: 'High Card', pts: 2 }, { id: 'pair', name: 'Pair', pts: 4 }, { id: 'two', name: 'Two Pairs', pts: 6 }, { id: 'three', name: 'Three of a Kind', pts: 9 }, { id: 'straight', name: 'Straight', pts: 12 }, { id: 'flush', name: 'Flush', pts: 12 }, { id: 'full', name: 'Full House', pts: 14 }, { id: 'four', name: 'Four of a Kind', pts: 19 }, { id: 'sflush', name: 'Straight Flush', pts: 28 }, { id: 'five', name: 'Five of a Kind', pts: 34 }];
export const MARKS: Record<Mark, { name: string; col: string; icon: string; txt: string }> = {
  gilt: { name: 'Gilt', col: '#ffd84a', icon: 'coin', txt: 'Its suit gets twice its share of the hand' },
  motley: { name: 'Motley', col: '#d08aff', icon: 'tiles', txt: 'It counts as every suit' },
  dogeared: { name: 'Dog-Eared', col: '#d8c0a0', icon: 'scroll', txt: 'After each shuffle it is among the first five cards' },
  burnt: { name: 'Burnt', col: '#ff8a4a', icon: 'flame', txt: 'When it is played, all Enemies within 6 metres are struck for 90% of a Hit' },
  sticky: { name: 'Sticky', col: '#9ae07a', icon: 'web', txt: 'When a hand is played, it stays for the next one' },
  torn: { name: 'Torn', col: '#c8c8d8', icon: 'splinter', txt: 'It can count as one higher or one lower' } };
export const MARK_IDS = Object.keys(MARKS) as Mark[];
/** sits at your table and changes the rules */
export interface Joker { id: string; name: string; law: string; v: number; col: string; icon: string; txt: string; say: string } const J = (id: string, name: string, v: number, col: string, icon: string, txt: string, say: string): Joker => ({ id, name, law: 'jk_' + id, v, col, icon, txt, say });
export const JOKERS: Joker[] = [
  J('fool', 'The Fool', 1, '#ffb0d0', 'joker', 'A Straight may have one gap', 'What do you mean, that is not how it goes?'),
  J('twins', 'The Twins', 1, '#a0e8ff', 'people', 'A Pair counts as Three of a Kind, and Two Pairs as a Full House', 'We brought a friend.'),
  J('painter', 'The Painter', 1, '#d08aff', 'tiles', 'Four cards of the same suit are enough for a Flush', 'I shall touch up the fifth.'),
  J('pyre', 'The Pyromaniac', 900, '#ff8a4a', 'burst', 'A Straight or better strikes all Enemies within 7 metres for #% of a Hit', 'It was a very good hand. It burned beautifully.'),
  J('miser', 'The Miser', 7, '#c8b070', 'ingot', 'Hands are #% stronger for each card that your deck has fewer than 30', 'Less. Less. Still too many.'),
  J('hoarder', 'The Hoarder', 7, '#9ac080', 'bag', 'Hands are #% stronger for each card that your deck has more than 26', 'You never know when you might need a six.'),
  J('echo', 'The Parrot', 260, '#7ae0a0', 'echo', 'Every fourth hand is #% stronger', 'Pretty hand. Pretty hand. Pretty hand. PRETTY HAND.'),
  J('quick', 'The Pickpocket', 35, '#8ab4ff', 'haste', 'Cards are drawn #% faster, and you exchange a second time', 'Were you still using that?'),
  J('critic', 'The Critic', 20, '#ffe08a', 'crit', 'Every 8th Critical Strike draws a card at once, and each card drawn like this makes the hand #% stronger', 'Adequate.'),
  J('undertaker', 'The Undertaker', 28, '#a090c0', 'skull', 'Every 6th kill, and the death of each Rare Enemy, draws a card at once, and each card drawn like this makes the hand #% stronger', 'Business is good.'),
  J('loner', 'The Loner', 1, '#b0b8c8', 'moon', 'A High Card is as strong as a Straight', 'I do not need anybody.'),
  J('court', 'The Chamberlain', 26, '#ffc070', 'seal', 'Hands are #% stronger for each Knave, Queen and King in them', 'Announcing: more of the same people.'),
  J('gambler', 'The Gambler', 170, '#ff6a80', 'dice', 'Every other hand, by the toss of a coin, is #% stronger. The rest are a quarter weaker', 'Double or nothing. Double or nothing. Double or'),
  J('memory', 'The Creature of Habit', 40, '#8ad0c0', 'clock', 'A hand of the same rank as the one before is #% stronger, and again for each further one, up to three times', 'The usual, please.')];
export const JOKER = Object.fromEntries(JOKERS.map(j => [j.id, j])) as Record<string, Joker>;
export type Aim = 'any' | 'pairs' | 'runs' | 'colours'; export const AIMS: Record<Aim, [string, string]> = { any: ['Whatever pays', 'Two cards at most are exchanged, for whatever is likely to pay best'], pairs: ['Pairs', 'Keeps what it has twice, and exchanges two others'], runs: ['Runs', 'Keeps what is in a row, and exchanges two others'], colours: ['Colours', 'Keeps the suit it has most of, and exchanges two others'] };
export interface CardState { /** everything you own, one of each */ own: Card[]; /** ids of those in the deck */ deck: number[]; seats: string[]; jokers: string[]; aim: Aim; /** put together by yourself */ mine: boolean; n: number; best?: { r: number; p: number } }
export const cards = (s: Save): CardState => (s.x.cards ??= { own: [], deck: [], seats: [], jokers: [], aim: 'any', mine: false, n: 0 });
const T = (id: string, txt: string) => { if (STAT[id]) throw new Error('named twice: ' + id); STAT[id] = { n: '', txt }; };
T('tw_dnum', 'Deals # more card{s}'); T('tw_dlast', 'The last card deals #% more Damage'); T('tw_dback', 'Each card comes back to you, and Hits whatever is in between for #% of its Damage'); T('tw_dsame', 'Each further card for the same Enemy deals #% more Damage than the one before'); T('tw_dburst', 'The last card bursts, and Hits everybody within 2.5 metres of it for #% of its Damage');
T('tw_hmore', 'Up to # more storey{s}'); T('tw_hfall', 'The collapse deals #% more Damage'); T('tw_hleaf', 'After the collapse cards flutter about for 3 seconds, and Hit twice a second for #% of the Damage'); T('tw_htwo', 'A second house stands behind it. It falls down as well, for #% of the Damage'); T('tw_hwide', 'The collapse reaches #% further');
T('tw_bluff', 'Every other use is a bluff and deals 30% less Damage. The use after it deals #% more'); T('tw_allin', '#% more Damage for each of your other skills that is on Cooldown, up to three'); T('tw_wager', 'Every 6 seconds it bets on the Enemy near you with the most Life. If that dies or loses a fifth of its Life within 5 seconds, this skill deals #% more Damage for 6 seconds'); T('tw_cut', 'The first Hit on an Enemy below half its Life, and again every 4 seconds, deals #% more Damage');
