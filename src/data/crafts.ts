/** WHAT EACH CRAFT IS FOR. The one place that says it: the Forge's overview, the line at the head of each of its pages, and the Guide all read from here.
 * EVERY CRAFT HAS A JOB THAT NO OTHER HAS. A new one that touches affixes has to say, in `use`, when a player would take it and nothing else. If it cannot, it is not ready (see LEAGUES.md) */
export type Sure = 'sure' | 'partly' | 'luck';
export const SURE: Record<Sure, { name: string; col: string; tip: string }> = {
  sure: { name: 'Certain', col: '#8affb0', tip: 'You know the result before you pay.' },
  partly: { name: 'Partly certain', col: '#ffd98a', tip: 'Part of the result is certain, the rest is random.' },
  luck: { name: 'Random', col: '#ff9ab0', tip: 'The result is random.' } };
export interface Craft { id: string; name: string; /** the page of the Forge where it is done */ tab: string; g: Group; /** a finished sentence: what it does to the item */ does: string; keeps?: string; /** when to take this and not another */ use: string; sure: Sure; lvl: number; icon: string; col: string; /** the material that pays for it */ cur?: string; from: string }
export type Group = 'base' | 'fix' | 'fill' | 'raise' | 'merge' | 'power' | 'seal' | 'uniq' | 'side';
export const GROUPS: Record<Group, { name: string; say: string }> = {
  base: { name: '1. Start', say: 'Nothing on the item is worth keeping yet.' },
  fix: { name: '2. Repair', say: 'Some affixes are right, others are in the way.' },
  fill: { name: '3. Complete', say: 'All affixes are right, and there is room for another.' },
  raise: { name: '4. Raise', say: 'The affixes are right. Now they should be higher.' },
  power: { name: '5. Add a power', say: 'These use no affix place, so a finished item can have several.' },
  merge: { name: 'Or combine three items', say: 'The affixes you want are spread over three items.' },
  seal: { name: 'Last of all', say: 'After this nothing can be changed.' },
  uniq: { name: 'Uniques', say: 'Uniques have fixed lines, so they have crafts of their own.' },
  side: { name: 'Beside your gear', say: 'These change no item. You set them up once, and they keep working whatever you wear.' } };
export const CRAFTS: Craft[] = []; const K = (g: Group, id: string, tab: string, name: string, lvl: number, icon: string, col: string, sure: Sure, does: string, keeps: string, use: string, from: string, cur?: string) => { CRAFTS.push({ id, tab, name, g, does, keeps: keeps || undefined, use, sure, lvl, icon, col, cur, from }); };
// ---- affixes of ordinary items
K('base', 'crown', 'work', 'Crown Ember', 5, 'mote_b', '#ffe066', 'luck', 'Makes a Common or Magic item Rare and adds random affixes.', 'the affixes of a Magic item', 'A Common or Magic item is worth working on.', 'Any Enemy', 'crown');
K('base', 'flux', 'work', 'Shard of Flux', 5, 'mote_c', '#6affe0', 'luck', 'Rerolls every affix at random.', 'only a bound affix', 'You need several affixes and no single one above all. It is the cheapest try, and each try on the same item makes higher Tiers likelier.', 'Any Enemy', 'flux');
K('base', 'essence', 'work', 'Essence', 10, 'essence', '#ff7a2a', 'partly', 'Remakes the item as a Rare with one exact affix at its highest Tier. The rest is random.', 'only a bound affix', 'There is one affix this item cannot do without.', 'Rifts, the Descent, some Bosses');
K('base', 'smith', 'smith', 'Masterwork', 24, 'anvil', '#ff9a4a', 'partly', 'Makes a new item from metal. The alloy decides which kinds of affix are likely, and it ends with a Temper no other item has.', '', 'You want most affixes to be of one or two kinds, and can do without an Echo.', 'Cold Forges');
K('fix', 'bind', 'work', 'Binding Thread', 35, 'mote_g', '#ffd76a', 'sure', 'Protects one affix from the next Flux, Hollow Mote or Essence.', 'everything', 'One affix is excellent and the others are bad. Bind it, then use Flux or an Essence.', 'Any Enemy', 'binding');
K('fix', 'modulate', 'work', 'Modulation', 30, 'rosin', '#e8b070', 'partly', 'Turns one affix of your choice into another of the same kind, such as Fire into another Fire affix. The Tier stays.', 'all other affixes', 'An affix is of the right kind but not the right one.', 'Choir Stones', 'rosin');
K('fix', 'lodge', 'lodge', 'Lodgers', 30, 'latchkey', '#7fe0b0', 'partly', 'Gives an affix a Quirk, or replaces it with one from your list that has a Quirk. Quirks make an affix stronger under a condition.', 'all other affixes', 'You want Quirks, which come from nowhere else, or one of those who wait is exactly what the item lacks.', 'People looking for a room', 'latch');
K('fix', 'hollow', 'work', 'Hollow Mote', 20, 'mote_e', '#b06aff', 'luck', 'Removes one affix at random.', 'all other affixes', 'The item is full, and at least half of its affixes are in the way. A Mending Loop takes back a wrong one.', 'Any Enemy', 'hollow');
K('fill', 'graft', 'work', 'Shards', 8, 'dust', '#b8b0c8', 'sure', 'Adds the exact affix you choose, two Tiers below the highest. Once per item.', 'all other affixes', 'Only one affix is missing and you know which.', 'Salvaging Rares with that affix at Tier 4 or higher');
K('fill', 'zenith', 'work', 'Zenith Mote', 20, 'mote_d', '#ff9a5a', 'luck', 'Adds one random affix of a high Tier.', 'all other affixes', 'There is room left, and any good affix will do.', 'Any Enemy', 'zenith');
K('raise', 'dust', 'work', 'Loom Dust', 3, 'dust', '#b8b0c8', 'sure', 'Raises an affix of your choice by one Tier, up to Tier 8.', 'everything else', 'The affixes are the ones you want. The price rises with each Tier, so do not start sooner.', 'Salvaging', 'dust');
K('raise', 'truth', 'work', 'Mote of Truth', 30, 'mote_f', '#ffffff', 'luck', 'Rerolls every number on the item within its range.', 'affixes and Tiers', 'Most numbers are low.', 'Any Enemy', 'truth');
K('raise', 'unison', 'work', 'Unison', 30, 'note', '#b8c8ff', 'sure', 'Copies the better number of one affix from another item with the same Note.', 'everything else', 'One number is low and the others are good.', 'Choir Stones', 'rosin');
K('raise', 'finish', 'work', 'Finish', 24, 'ingot', '#ffb07a', 'sure', 'Adds Quality, which strengthens the kinds of affix that its metal stands for.', 'everything', 'The affixes are final. Pick the metal that stands for most of them.', 'Cold Forges');
K('merge', 'seam', 'seam', 'Sherds', 28, 'lacquer', '#ffcf5a', 'sure', 'Breaks items and mends three pieces into one with all their affixes, each a Tier lower, and with Seams that no other item has. Quirks come along, so it is the only way to more than two on one item.', '', 'Three items for the same slot each have a good pair of affixes. A mended item can be taken apart, but not changed or given an Echo, so craft the three first.', 'Vessels, and any Rare you break', 'lacquer');
// ---- powers beyond affixes
K('power', 'echo', 'codex', 'Echo', 12, 'echo', '#ff8ae0', 'sure', 'Writes an Echo from your Codex onto a Rare. Each Echo does something nothing else does.', 'all affixes', 'Every finished Rare should have one. You can replace it at any time.', 'Items with an Echo, once salvaged or recorded');
K('power', 'rune', 'runes', 'Runes', 15, 'rune', '#a8c8ff', 'sure', 'Sets Runes into sockets. The right ones in the right order make a Runeword.', 'all affixes', 'The item has sockets. Look at the Runewords before you fill them.', 'Any Enemy');
K('power', 'line', 'line', 'Lines', 28, 'quill', '#a8c8ff', 'sure', 'Writes a sentence on an item: when, who, and what happens then.', 'all affixes', 'Up to three items you wear can speak at once. Uniques and mended items can, too.', 'The Pen', 'lead');
K('power', 'coral', 'coral', 'Coral', 20, 'coral', '#5ad8e0', 'sure', 'Grows on a Rare as you kill and eats an affix with each growth. Corals of one Crew strengthen each other.', 'all but the affixes it eats, and those return if you cut it off', 'A Rare has one or two affixes you would not miss, and you can plant the same Crew on several items.', 'Stranded ships');
K('power', 'wake', 'wake', 'Waking', 28, 'staff', '#ffd98a', 'partly', 'Your weapon remembers how you kill and offers changes that fit.', 'everything', 'You mean to use the weapon for a while. A better one can inherit the memory.', 'Any kill, once woken');
K('seal', 'ichor', 'work', 'Rift Ichor', 40, 'mote_h', '#ff3a8a', 'luck', 'Corrupts an item: usually a new power, sometimes nothing, sometimes other affixes.', 'mostly everything', 'Everything else is done, and you could bear to lose the item.', 'Any Enemy', 'ichor');
// ---- Uniques
K('uniq', 'ecl', 'ecl', 'Eclipse', 10, 'corona', '#c9a0ff', 'sure', 'Swaps one line of a Unique for a dark line, chosen from three.', 'its other lines', 'One of its lines does nothing for your build.', 'Heralds of the Umbra', 'corona');
K('uniq', 'weave', 'weave', 'Transference', 30, 'thread', '#ffb27a', 'luck', 'Moves random affixes from a Rare to a Unique with Potential. The Rare is destroyed.', 'all lines of the Unique', 'The Unique has Potential, and you have a Rare for that slot on which every affix is good.', 'Uniques with Potential');
K('uniq', 'truthu', 'work', 'Mote of Truth', 30, 'mote_f', '#ffffff', 'luck', 'Rerolls the numbers of its lines within their range.', 'the lines themselves', 'It rolled low.', 'Any Enemy', 'truth');
K('uniq', 'ledger', 'codex', 'Ledger', 8, 'echo', '#ffb27a', 'sure', 'Makes a Unique again that you have salvaged, with the best rolls you have seen.', '', 'Your build needs one that you gave away. So there is no need to hoard them.', 'Every Unique you salvage');
// ---- what is no item
K('side', 'hymn', 'hymn', 'Hymn', 30, 'note', '#b8c8ff', 'sure', 'Tunes the Notes of worn items, so that three in a row make a Phrase.', 'all affixes', 'Your gear is settled for a while. Raising a Tier moves an item to the next Note.', 'Choir Stones', 'peg');
K('side', 'glass', 'glass', 'Lenses', 8, 'kiln', '#7fe0ff', 'sure', 'Makes a Lens from three hues of glass and mounts it on a skill.', '', 'A skill you use often has no Lens.', 'Kilns');
K('side', 'mask', 'mask', 'Masks', 16, 'mask', '#ff9ad0', 'sure', 'Lends you a power of another Ascendancy, at a price.', '', 'You can bear its price and often meet its Cue. You wear one.', 'Stages');
K('side', 'bell', 'bell', 'Belfry', 2, 'belfry', '#ffd98a', 'sure', 'Hangs up to three Bells that toll in fights on their Cues.', '', 'Choose Cues that your build meets all the time.', 'Belfries', 'bellmetal');
K('side', 'salt', 'salt', 'Meridian', 3, 'compass', '#8affe8', 'sure', 'Plots three Bearings. The direction of all three counts as well.', '', 'Choose three that also give the alignment you want.', 'Survey Stones', 'seasalt');
K('side', 'wax', 'wax', 'Seals', 1, 'sealwax', '#ff9a6a', 'sure', 'Presses three Seals, each with a Mould and a Temper.', '', 'Choose the Moulds first. The Temper most of them share decides the Charter.', 'Wax Braziers', 'sealwax');
K('side', 'last', 'last', 'Fittings', 22, 'last', '#eab073', 'sure', 'Fits up to three Patterns, each with a bonus that grows with matching gear.', '', 'Choose Patterns for slots where your gear has Quality.', 'The Last');
K('side', 'silverprint', 'silverprint', 'Darkroom', 25, 'silverprint', '#d899ff', 'sure', 'Exposes up to three Plates, each asking for plain or for rare gear in its slot.', '', 'Choose Plates whose demand your gear already meets.', 'The Lens');
export const CRAFT: Record<string, Craft> = Object.fromEntries(CRAFTS.map(c => [c.id, c]));
/** the row of the Forge a page stands in */
export const ROWS: { id: string; name: string; tabs: string[] }[] = [
  { id: 'affix', name: 'Affixes', tabs: ['path', 'work', 'auto', 'smith', 'lodge', 'seam'] }, { id: 'power', name: 'Powers', tabs: ['codex', 'runes', 'coral', 'line', 'wake'] },
  { id: 'uniq', name: 'Uniques', tabs: ['ecl', 'weave'] }, { id: 'side', name: 'Beside gear', tabs: ['glass', 'mask', 'hymn', 'bell', 'salt', 'wax', 'last', 'silverprint'] }];
