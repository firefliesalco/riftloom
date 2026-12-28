# How to make a league

This guide is for whoever makes the next league (26 and later). Work on the branch `dev`, in `src`; `main` only hosts the finished game. Leagues 23 to 25 are in `src/leagues/` and are thinner than this guide asks for: do not take them as a model. It says what the first twenty leagues contained, how they were designed, every place in the code a league has to reach, and how to tell that one is finished.

The usual failure is a league that is a name, a few numbers and one event. **A league is a new system that players build around, with an encounter that feeds it, and then everything that makes it part of the game.** Work through the whole of this file. Do not shorten it.

## 1. How much is in a league

Counted by `scripts/depth.mjs` from the source before and after each of the twenty.

| What | Typical | Minimum |
|---|---|---|
| New source files | 7 | 7 |
| Size of those files | 60 KB | 50 KB |
| Older source files changed | 35 | 31 |
| Active skills, each with its own tree of about 35 nodes | 2 | 2 |
| Aura, with a tree of about 20 nodes | 1 | 1 |
| Nodes in the three trees together | 90 | 80 |
| Threads (support gems) | 4 | 4 |
| Knots (ordered pairs of Threads) | 2 | 2 |
| Echoes | 2 | 2 |
| Uniques: 7 found anywhere, 2 from the Boss, 3 from the Convergence | 12 | 12 |
| New rules in code (`law`) | 24 | 13 |
| Bosses: one for Rifts, one Convergence | 2 | 2 |
| Monsters | 4 | 3 |
| Entries in the league's own system (the 14 Jokers, 18 Quirks, 31 Words...) | 14 to 31 | 12 |
| A home for the league before: Rift Chart branch of 4 points and a Calling | 1 | 1 |
| Skills whose Damage was rebalanced, with a reason | 18 | 9 |
| Patch notes | 450 lines | 380 lines |

The first twenty got their Knots and Echoes later, in 0.21.2, because the owner missed them. New leagues bring them from the start.

These are floors, not aims. Do not reach a number with filler: twelve Uniques that say "increased Damage" are worth less than none.

## 2. Design it before you write code

Write `leagues/<version>-design.md` first. It must answer all of this, in full, with the real names, texts and numbers. Expect 200 lines or more. If the owner is there, show it to them before you build.

**Focus.** Each league has one: build, crafting or endgame depth. The others are present, one is clearly in front. The rotation is build, crafting, endgame. League 20 was crafting, so **21 is endgame, 22 build, 23 crafting**. Say the focus in the patch notes.

**One idea, said in a sentence that nobody has heard before.** It should be a thing, not a stat. These worked:
- Every item is a house, and every modifier on it is somebody who rents a room there. Go inside and evict them.
- Your deck plays poker while you fight.
- Three won words make a sentence. Whatever it says comes true.
- Where monsters die on a blank patch decides which land it becomes, and you lay that land on a map of your own.

If the idea can be described as "a new currency that gives bonuses", or as a mechanic of another game with new names, find another one. Look through `src/data/leagues.ts` for what has been used.

**The loop.** Four parts, and each needs the next:
1. An **encounter in every zone**, 25 to 60 seconds long, with a rule of its own for how to do well. How you fight in it must change what you get (where they die, how they die, which one you kill first, how evenly).
2. It pays in a **piece** that is not a stat: a card, a word, a star, a Carriage, a Lodger.
3. Pieces go into a **system with a page of its own**, where they are combined, and the combination matters more than any piece.
4. The system **changes how fights go**, which changes what you want from the encounter.

**The system passes these tests:**
- Two sensible players with different builds would put it together differently. Write down three existing builds and what each would choose. If the answer is the same, redesign.
- It has 12 or more entries, and most of them are rules ("the first Hit after...", "a Pair counts as..."), not percentages.
- Entries interact. At least five pairs are much better together, and at least two oppose each other.
- There is a cost or a limit that forces a choice: seats, order, adjacency, opposing conditions.
- It touches older systems (Ailments, Poise, Minions, Cooldowns, Auras, crafting, Rifts) in at least three places.
- It makes nothing obsolete. Compare it with whichever older system does the nearest thing, and write down why someone still uses that one.
- **If it changes items, it has a job that no other craft has.** Read `src/data/crafts.ts` first. Taken are: reroll everything (Flux), one exact affix (Essence), another affix of the same kind (Modulation), a chosen affix added once (Shards), special affixes (Lodgers' Quirks), combining items (Sherds), raising a Tier (Dust), numbers (Truth, Unison), an item from nothing (Masterwork), a line of a Unique (Eclipse). Add your own entry there with a `use` text that names a situation in which none of these is the answer, a row in `ROWS`, and a case in `nextcraft.ts`. A page that changes no item goes into the row Beside gear, and says so.
- It runs without the player doing anything in a fight. Casting is automatic. An automatic arranger does a decent job from the first minute, and stops for good as soon as the player changes something by hand.

**Every skill, Thread and Unique has a rule of its own** that nothing else in the game has. Search the code before you decide.

| Too thin | As deep as it should be |
|---|---|
| Ring: 20% increased Damage during the event | Signet of the Knave: 5-7% more Damage for each Knave, Queen and King in the hand that counts |
| Boots: more Life | Walk-Away Shoes: below half your Life you throw your hand away, and recover 7-10% of your Life for each card in it |
| Thread: more Damage, costs more | Bluff: every other use deals 30% less, the one after it 70-95% more |
| Skill: a stronger projectile | House of Cards: each use adds a storey; at five it falls and Hits for each storey; left alone for 2.4 seconds it falls as it is |

Of the 7 Uniques found anywhere, about 4 work with the league's system and 3 work without it, over at least 5 kinds of item. Boss Uniques are build-defining.

**Boss and Convergence.** The Boss has two attacks nobody else has, both telegraphed and both with an answer the hero can carry out alone (stand in the gap, keep near, break something). The Convergence has one more of its own, plays those as well, and opens with four Omens that drop from doing the encounter well in Rifts of Tier 4 and above. Neither is ever invulnerable.

**Three to six monsters** that belong to the theme and move or attack in a way that suits it.

**One change to the base game**, often the best part of a league: something old that was wasted or dull now works. Critical chance above 100% became Critical Damage; Ailments react with each other; Stun became Poise.

**Voice.** Dry, warm, a bit odd, one theme all through: names of tree nodes, notes on monsters, flavour lines. "There is nothing up there. Look. Look at the other hand." Avoid "of Doom" and "Shadow". Every flavour line is new.

## 3. Build it in this order

Commit after each step, and run `npm run check` and the step's own test before the next one. Keep the plan as a checklist in the design file and tick a row only when it has been seen working.

`<x>` is the short name of the league (`cards`, `lines`, `train`).

Remember the commit before you start: `git rev-parse HEAD`. `depth.mjs` and `notes.mjs` need it.

**Step 1. The previous league moves out.** Nothing may still depend on it being the newest.
- `src/data/leagues.ts`: add yours as the last entry. `NOW` is always the last. `isNow(id, s)` says whether a hero has it in every zone.
- The old encounter now appears in 10% of Rifts. `src/sim/events.ts` does that already through `isNow('<old>', w.s) ? 1 : rift ? .1 : 0`: check it.
- `src/data/atlas.ts`: the next Rift Chart branch, `OLD(22, ...)` (19 to 21 are taken by the leagues in `src/leagues/`), four rows `Name|icon|key:number|text`. Each key must be read with `atlasFx(s, 'key')` where it takes effect. A key nobody reads is a lie in the interface. League 20 has none prepared: add the reads in `src/sim/pen.ts` and `events.ts`.
- `src/data/endgame.ts`: a Calling with `K(...)`, and its Deed. For league 20 the id must be `reader`, which `src/sim/pen.ts` already looks for.
- `node scripts/tagfix.mjs` marks the test heroes as belonging to the new league.
- `scripts/leagues.test.ts` counts `w.quills`, the list of league 20. Change it to your list.
- `scripts/<old>.test.ts` must now find its encounter in Rifts.

**Step 2. The system without a fight.**
- `src/data/<x>.ts`: all entries, texts, prices, levels, the shape of the save (`s.x.<x> ??= {...}`), and the stat texts `T('tw_...', '...')` of the new skills.
- `src/game/<x>.ts`: winning, combining, prices, the automatic arranger, `<x>Mods(s)` for what it adds to the hero, and `mend<X>(s)`, which repairs a broken or tampered save.
- Join them up: `<x>Mods` in `src/game/build.ts` (search for `lineMods`), `mend<X>` in `src/game/repair.ts`, currencies with `C(...)` in `src/game/craft.ts`.
- `scripts/<x>.test.ts` with a part `rules`: every entry, limits, prices, mending of a nonsense save.

**Step 3. What it does in a fight.** `src/sim/<x>.ts`.
- Rules are `law(id, text, estimate, hooks)` from `src/sim/laws.ts`. Read the `Hooks` interface there: `pre`, `hit`, `dmg`, `kill`, `cast`, `pace`, `tick`, `hurt`, `shun`, `dot`, `flask`, `land`, `gone`, `over`, `bare`, `walk`, `mix`, `broke`, `wall`, `fatal`, `sheet`.
- `estimate` is how much one point is worth as a share of DPS. It drives automatic choices and the DPS that players see, so it must be honest. `ehp` is the same for staying alive.
- A law belongs to one item, skill or entry, never to two.
- This file is loaded from `src/data/skills.ts`, so it must not import loot, build or world values. Types are fine.
- Damage of a system is paid as a share of what the hero deals to one Enemy in a second (see `book(w).dps` in `src/sim/lines.ts`). `w.proc` is too weak for it.
- Conditions are seen by the estimate, the tactics and the tooltip, not only by the fight.

**Step 4. The encounter.** `src/sim/<something>.ts`. Copy the structure of `src/sim/dealer.ts`, the shortest complete one: a type, `place`, `tick`, `spawn`, `over`, rewards.
- A list on the world (`w.quills`): declare and empty it in `world.ts`, `events.ts` and `yard()` in `src/game/proving.ts`. Add it to the line in `world.ts` that keeps heroes from leaving while something is running (search `this.quills.find`).
- Its own group number `PACK`, different from all others. `grep -rn "PACK = " src/sim` lists them; 7050 to 7770 is in use. `feast.test.ts rules` checks it.
- `w.held = { x, y, r }` keeps the hero there while it runs. Set it to `null` at the end, always, also on death and on time running out.
- `w.feat('<x>', '<calling>', n)` when it is won, in anticipation of the league after yours.
- Rewards also go to party members: `w.net?.gift(...)`.
- It pays Motes and gear besides the piece (`src/sim/loot.ts`), and the Omen from Rift Tier 4.
- Start level about 22 to 30, so that new players are not flooded.

**Step 5. How it looks and sounds.** A feature that cannot be seen is not finished.
- `src/render/<something>.ts`: a class made in `view.ts` and drawn every frame. Instanced meshes, nothing allocated per frame.
- Bodies: monsters in `src/render/beasts.ts`, Bosses in `bosses.ts`.
- Each `w.emit({ t: 'name', ... })` needs a case in `view.ts`, a sound in `src/audio.ts`, and its name in the list `FX` in `src/net/wire.ts`, or guests in a party do not see it. A field called `k` is taken.
- Icons in `src/ui/icons.ts`.

**Step 6. The interface.**
- `src/ui/p_<x>.ts`: the page, `<x>Sig(s)` for when it must be redrawn, and `<x>Hud()` for the box beside the map.
- Put the page where it belongs by focus: `p_forge.ts` for crafting, `p_tree.ts` or `p_skills.ts` for build, `p_world.ts` for endgame.
- `src/ui/app.ts`: an `UNLOCK` entry, messages for what is won, the HUD. `src/ui/tips.ts` if items carry it. `src/ui/p_codex.ts`: Guide entries for the encounter, the system and the change to the base game. `src/ui/p_end.ts`: words for the new Chart keys.
- It explains itself: what it does now, why something is greyed out, what the next step is. Check it at 1500x1000 and 960x700.

**Step 7. Skills, Aura, Threads, Knots, Echoes.**
- Skills: `S({...})` and `A(...)` in `src/data/skills.ts`. A new behaviour is a new `act`: add it to the type `Act`, to `NEW_ACTS` (`acts.ts`), to `ACTS2` with its code (`acts2.ts`), to value and waiting in `tactics.ts`, and to the estimate `switch (d.act)` in `build.ts`. Attack skills with an element need `conv_phys_<el>` in `base`.
- Trees: `src/data/spec28.ts`, exported as `NEWER24` and listed in `spec.ts`. The notation is explained at the top of `spec5.ts`. The file must import your data file, or the browser stays empty while the tests pass. About 35 nodes for a skill and 20 for an Aura, with three real directions, several nodes that change behaviour and some with a price.
- Every node changes how the skill works. Use the Ways (`sim/ways.ts`), Knacks (`sim/knacks.ts`) and Fragments first; `scripts/trees.test.ts` fails on plain numbers, and `scripts/cues.test.ts` on triggers that can never happen. Each skill also needs a line in `LEND` (`data/attend.ts`): what it lends as an Attendant.
- Threads: `P(...)` in `src/data/supports.ts`. Name in `not` the acts it cannot work with.
- Knots: `K(id, name, 'first>second', mods, text)` in `src/data/knots.ts`. Each ties two new Threads, or a new one with an old one, and gives something neither has.
- **Every new Thread needs a line in `src/data/bonds.ts`** (its cues, its acts, two words for names). Then `node scripts/t.mjs scripts/mkknots.ts` ties it to about a tenth of all Threads and leaves the old pairs alone. `scripts/knots.test.ts rules` fails without it.
- No idea may hang in the air. Before a skill, Thread or Unique invents something, look whether Fragments, Embedding, Holding (`sim/fragments.ts`), Ailments, ground, Rifts, Charges or Hexes can carry it. If something new is needed, give it a name and stats without the skill's own prefix, and let at least two other parts of the game make or change it.
- A Knot never repeats a stat of its Threads and never only gives numbers. The first Thread says when, the second says what.
- Echoes: `E(...)` in `src/sim/echoes2.ts`. They must work without the league.

**Step 8. Uniques, monsters, Bosses.**
- `U(id, name, base, level, weight, mods, lore, boss?)` in `src/data/uniques.ts`. The base must exist in `src/data/items.ts`.
- `D(...)` and `B(...)` in `src/data/world.ts`. **Search for every new id first**: an id in use can silently replace old content. `notes.mjs` then shows it as CHANGED.
- Boss attacks: add to the type `BossAtk` and write them in `src/sim/deep.ts`, telegraphed with `w.tele(...)`.
- Convergence: `PINS` in `src/data/pinnacle.ts`. Exclude it from `COMMON_PINS` if its Omens come from your encounter. Give it a rollable Mythic with a pool, `C(...)` at the end of `uniques.ts`, as the other Convergences have.
- A Rift theme must be one of the type `Theme`.

**Step 9. Party.** `src/net/party.ts`: send the state of the encounter (`quills()`), read it back with every value checked (`readQui`), and read the gifts. Everything from another computer is untrusted: use `num`, `text`, `has`, `arr`.

**Step 10. Balance.** See the next section.

**Step 11. Papers.** Patch notes, a NOTES.md entry like those of the other leagues (files, state, tests, lessons, and what the next league finds prepared), version in `package.json`.

## 4. Balance

- Measure, do not guess: `node scripts/skillbal.mjs` for skills, and the part `power` of `scripts/cards.test.ts` as a pattern. Single runs vary by 30%, so average several and compare with a run that has the same set-up.
- The full system is worth about **10 to 35%** on a Boss for a build that suits it, less on clear speed, and close to nothing for one that ignores it. Every entry is worth using for somebody.
- Test with at least a hitter, a caster and a Minion hero (`duelist_65`, `arcanist_65`, `reaver_65`). Nobody may be locked out.
- Encounter: won most of the time by a fitting hero, seldom deadly, never endless.
- Skill balance pass: raise the weakest and lower the strongest by 3 to 20%.

## 5. Tests

`scripts/<x>.test.ts` has these parts, all listed in `scripts/all.mjs` (the `rules` part in `CORE`, the league's name in the area `league`):
- `rules`: every entry, prices, limits, the arranger, mending a broken save.
- `power`: what the system is worth, for three heroes.
- the encounter, for three heroes over several zones: it is won, it ends, nobody gets stuck or lost, all numbers are finite.
- `bosses`: both appear, use all their attacks, can be beaten, can hurt.

`scripts/laws.test.ts` proves that every law changes something. If yours needs a companion (a deck, a word), add it to `WITH` there. An unknown part name runs nothing and prints ok: check that your part really printed its results.

Then run, and fix everything that is yours:
```
npm run check
node scripts/all.mjs league fight ui draw endgame craft party
node scripts/depth.mjs <commit before the league>
```
Take pictures of the encounter, each skill, both Bosses, all monsters and the page (pattern: `scripts/_bagshot.mjs`), and **look at them**. Tests never notice that something is black, hidden or too small.

## 6. Patch notes

`changelogs/<version>-<name>.txt`, in the style of Path of Exile. Read `changelogs/0.20.0-the-long-game.txt` as the pattern. Make them from `node scripts/notes.mjs <commit before the league>`, never from memory: it lists every new thing and every changed number. Lines of at most 92 characters. Chapters:

1. The league, 2. the new system (one chapter for each of its parts, **every entry listed with its numbers**), how it works without effort, new Boss, new Convergence, new skills, new Threads, new Knots and Echoes, new Unique Items, new monsters, the old league joins the core game, the change to the base game, skill balance with old and new values, rules and interface, bug fixes.

## 7. Traps that have already cost time

- Import loops leave a page empty although all tests pass. Forge pages must not import `p_world.ts`. Open the game in a browser after every step.
- Something that sleeps and heals must wake when struck from afar, or ranged heroes shoot at it for ever.
- An act that shows projectiles but flies none must be in the `not` list of the projectile Threads.
- `w.proc` takes its size from the main skill. A rule that makes one use huge makes every proc huge.
- Level-45 heroes are too weak for Rifts. Use the `_65` ones.
- Stat labels are global: a second one with the same name throws.
- Rift Bosses have far less Life per level than monsters scaled for zones.
- **Known fault, fix it first:** in `src/data/atlas.ts`, `OLD(at, ...)` puts branch 6, 12 and 18 in the same place, 7 and 13 as well, and so on. The later one covers the earlier one on the Rift Chart, so the 28 points of branches 6 to 12 cannot be clicked. Branch 19 would cover 13. Give each ring of six its own radius or angle, and test that no two points share a place.

## 8. It is finished when

- [ ] `depth.mjs` passes, and its output is in your report.
- [ ] All checks pass, and their last line is in your report.
- [ ] Every row of the design file is ticked, and each was seen working.
- [ ] Three existing builds use the system in three different ways, measured.
- [ ] Every new Unique, Thread, Knot, Echo and entry has a rule nothing else has.
- [ ] The pictures were looked at.
- [ ] A new player understands the league from the unlock message, the page and the Guide alone.
- [ ] A save from before the league loads, a tampered one is mended, and a guest in a party sees and gets everything.
- [ ] Patch notes were made from `notes.mjs`.

If you have to stop earlier, say so plainly and list what is open. Half a league that is called finished is worse than one that is called half.

## 9. A prompt to start with

> Make the next league of Riftloom, on the branch dev. Read AGENTS.md, CLAUDE.md, NOTES.md and LEAGUES.md completely, then changelogs/0.18.0, 0.19.0 and 0.20.0 to see how deep a league goes, and src/data/cards.ts, src/game/cards.ts, src/sim/cards.ts, src/sim/dealer.ts and src/ui/p_cards.ts to see how one is built. First write only the design file of LEAGUES.md section 2, with three different ideas in short and the best one in full, and show it to me. Do not write code yet.

Then, when the design is good:

> Build steps 1 to 4 of LEAGUES.md section 3. Commit after each step. Show me the output of the tests.

> Build steps 5 to 9. Show me pictures of everything new.

> Do steps 10 and 11, then run depth.mjs and all checks. Fix whatever is below the minimum or fails, and run them again until both pass. Go through section 8 point by point and show me the evidence for each.
