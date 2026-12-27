# Riftloom 0.30.0 playtest

This is a local development build. Extract the archive, open index.html and start a hero in The Tithe of Hours or Eternal. At level 26 the new league hero encounters the Sundial. At the World panel, open Hours to review the permanent arrangement. Earlier challenge heroes count as Eternal. Past encounters return in Rifts. The source branch is dev. Nothing has been merged or published.

## Automatic play

Kill order, manual movement and player input during an encounter are never required. Timed scoring uses the simulation clock. A normal clear still pays when the bonus deadline is missed. Salt Meridian and Waxwork now grant persistent bonuses based on equipped Bearings and Seal Tempers.

## How to read these checks

Each league was added in sequence as a local commit. Depth output below was captured at each release checkpoint. Follow-up changes include the rescue test, conversion of shared skill modifiers to ordinary stats, extra skill nodes, party state and copy edits. The per-release counts predate those changes. The original depth counter reported 21 laws per release. Four are now shared skill stats, leaving 17 laws per release. The final trees have 34, 34 and 21 nodes per release.

The encounter tests use three level 65 builds at three zone levels, with the landmark placed at the hero. These wins do not demonstrate early progression balance or unattended navigation through every map. Boss tests exercised telegraphs. They do not prove full boss kills or damage tuning. Party checks use the local simulated network.

## Open checks

The broad suite ran on an earlier snapshot. Its browser launcher first found a missing executable, and multiple long simulations exceeded memory or time limits. A later Chromium run rendered the Hours, Salvage, Darkroom and Skeleton panels. Fittings needs another visual check. A complete visual and sound review of every encounter, skill, monster and boss is still open. The skill stat registration issue in the first laws run was addressed, but all 30 combat-law partitions have not passed. Equipment uniqueness, full boss fights, long-run balance and all interface layouts remain to verify. These are development checkpoints, not a release sign-off.

For each design the open rows are Combat rules, Graphics and sound, Page and Guide, Skills and trees (full node-by-node review), Bosses and equipment, and Balance. The checklist groups the work by league. The eleven stages were not separate commits.

## Checkpoint evidence

### Chalk & Last · 0.26.0

Depth against 4e190ec

```text
ok   new source files                           14   at least 7
ok     of these in src/data                      3   at least 2
ok     in src/sim                                4   at least 2
ok     in src/game                               2
ok     in src/ui (its page)                      4   at least 1
ok     in src/render (its look)                  1   at least 1
ok   KB of new source files                     51   at least 50
ok   older source files changed                 31   at least 31
ok   Skills, Auras included                      3   at least 3
ok     Auras                                     1   at least 1
ok   skill trees                                 3   at least 3
ok     nodes in them                            84   at least 80
ok   Threads                                     4   at least 4
ok   Knots                                       2   at least 2
ok   Echoes                                      2   at least 2
ok   Uniques                                    13   at least 12
ok     only from its Bosses                      6   at least 5
ok     kinds of item, found anywhere             7   at least 5
ok   Monsters                                    3   at least 3
ok   Bosses                                      2   at least 2
ok   Convergences or other new endgame           1
ok   new rules (laws)                           21   at least 13
ok   Rift Chart points for the old league        4   at least 4
ok   Callings                                    1   at least 1
ok   Skills whose Damage was changed             9   at least 9
ok   lines of patch notes (0.26.0)             467   at least 380
ok     numbered chapters                        18   at least 12

deep enough by count. Now judge it by the questions in LEAGUES.md
```

League transition

```text
in league zones 1 Eternal zones 0 Eternal Rifts 0.11 league Rifts 1
Your hero is in Eternal, this party in Chalk & Last. Both must be in the same league.
Your hero is in Chalk & Last, this party in Eternal. Both must be in the same league.
leagues ok
```

Automatic play and equipment tests

```text
last rules ok
last power duelist [ 9, 0, 3 ] 25% sheet
last power arcanist [ 1, 4, 7 ] 13% sheet
last power reaver [ 2, 5, 8 ] 14% sheet
last encounter duelist 3 wins in 3
last encounter arcanist 3 wins in 3
last encounter reaver 3 wins in 3
lastmaster telegraphs 18
lastfinal telegraphs 23
```


### The Undertow · 0.27.0

Depth against 1a7e92d

```text
ok   new source files                           14   at least 7
ok     of these in src/data                      3   at least 2
ok     in src/sim                                4   at least 2
ok     in src/game                               2
ok     in src/ui (its page)                      4   at least 1
ok     in src/render (its look)                  1   at least 1
ok   KB of new source files                     53   at least 50
ok   older source files changed                 31   at least 31
ok   Skills, Auras included                      3   at least 3
ok     Auras                                     1   at least 1
ok   skill trees                                 3   at least 3
ok     nodes in them                            84   at least 80
ok   Threads                                     4   at least 4
ok   Knots                                       2   at least 2
ok   Echoes                                      2   at least 2
ok   Uniques                                    13   at least 12
ok     only from its Bosses                      6   at least 5
ok     kinds of item, found anywhere             7   at least 5
ok   Monsters                                    3   at least 3
ok   Bosses                                      2   at least 2
ok   Convergences or other new endgame           1
ok   new rules (laws)                           21   at least 13
ok   Rift Chart points for the old league        4   at least 4
ok   Callings                                    1   at least 1
ok   Skills whose Damage was changed             9   at least 9
ok   lines of patch notes (0.27.0)             460   at least 380
ok     numbered chapters                        18   at least 12

deep enough by count. Now judge it by the questions in LEAGUES.md
```

League transition

```text
in league zones 1 Eternal zones 0 Eternal Rifts 0.13 league Rifts 1
Your hero is in Eternal, this party in The Undertow. Both must be in the same league.
Your hero is in The Undertow, this party in Eternal. Both must be in the same league.
leagues ok
```

Automatic play and equipment tests

```text
undertow rules ok
undertow power duelist [ 3, 2, 0 ] 21% sheet
undertow power arcanist [ 1, 6, 9 ] 15% sheet
undertow power reaver [ 4, 9, 2 ] 7% sheet
undertow encounter duelist 3 wins in 3
undertow encounter arcanist 3 wins in 3
undertow encounter reaver 3 wins in 3
undertowmaster telegraphs 20
undertowfinal telegraphs 26
Undertow: 720 kill orders, duplicate and minion exclusions, exact deadline and overlapping waves passed
```


### Borrowed Bones · 0.28.0

Depth against 006b7d9

```text
ok   new source files                           14   at least 7
ok     of these in src/data                      3   at least 2
ok     in src/sim                                4   at least 2
ok     in src/game                               2
ok     in src/ui (its page)                      4   at least 1
ok     in src/render (its look)                  1   at least 1
ok   KB of new source files                     53   at least 50
ok   older source files changed                 31   at least 31
ok   Skills, Auras included                      3   at least 3
ok     Auras                                     1   at least 1
ok   skill trees                                 3   at least 3
ok     nodes in them                            84   at least 80
ok   Threads                                     4   at least 4
ok   Knots                                       2   at least 2
ok   Echoes                                      2   at least 2
ok   Uniques                                    13   at least 12
ok     only from its Bosses                      6   at least 5
ok     kinds of item, found anywhere             7   at least 5
ok   Monsters                                    3   at least 3
ok   Bosses                                      2   at least 2
ok   Convergences or other new endgame           1
ok   new rules (laws)                           21   at least 13
ok   Rift Chart points for the old league        4   at least 4
ok   Callings                                    1   at least 1
ok   Skills whose Damage was changed             9   at least 9
ok   lines of patch notes (0.28.0)             465   at least 380
ok     numbered chapters                        18   at least 12

deep enough by count. Now judge it by the questions in LEAGUES.md
```

League transition

```text
in league zones 1 Eternal zones 0 Eternal Rifts 0.06 league Rifts 1
Your hero is in Eternal, this party in Borrowed Bones. Both must be in the same league.
Your hero is in Borrowed Bones, this party in Eternal. Both must be in the same league.
leagues ok
```

Automatic play and equipment tests

```text
marrow rules ok
marrow power duelist [ 0, 5, 10 ] 28% sheet
marrow power arcanist [ 1, 5, 9 ] 19% sheet
marrow power reaver [ 2, 6, 10 ] 13% sheet
marrow encounter duelist 3 wins in 3
marrow encounter arcanist 3 wins in 3
marrow encounter reaver 3 wins in 3
marrowmaster telegraphs 22
marrowfinal telegraphs 29
```


### The Negative · 0.29.0

Depth against 62d0b9c

```text
ok   new source files                           14   at least 7
ok     of these in src/data                      3   at least 2
ok     in src/sim                                4   at least 2
ok     in src/game                               2
ok     in src/ui (its page)                      4   at least 1
ok     in src/render (its look)                  1   at least 1
ok   KB of new source files                     54   at least 50
ok   older source files changed                 31   at least 31
ok   Skills, Auras included                      3   at least 3
ok     Auras                                     1   at least 1
ok   skill trees                                 3   at least 3
ok     nodes in them                            84   at least 80
ok   Threads                                     4   at least 4
ok   Knots                                       2   at least 2
ok   Echoes                                      2   at least 2
ok   Uniques                                    13   at least 12
ok     only from its Bosses                      6   at least 5
ok     kinds of item, found anywhere             7   at least 5
ok   Monsters                                    3   at least 3
ok   Bosses                                      2   at least 2
ok   Convergences or other new endgame           1
ok   new rules (laws)                           21   at least 13
ok   Rift Chart points for the old league        4   at least 4
ok   Callings                                    1   at least 1
ok   Skills whose Damage was changed             9   at least 9
ok   lines of patch notes (0.29.0)             460   at least 380
ok     numbered chapters                        18   at least 12

deep enough by count. Now judge it by the questions in LEAGUES.md
```

League transition

```text
in league zones 1 Eternal zones 0 Eternal Rifts 0.09 league Rifts 1
Your hero is in Eternal, this party in The Negative. Both must be in the same league.
Your hero is in The Negative, this party in Eternal. Both must be in the same league.
leagues ok
```

Automatic play and equipment tests

```text
silverprint rules ok
silverprint power duelist [ 0, 7, 2 ] 16% sheet
silverprint power arcanist [ 3, 10, 5 ] 16% sheet
silverprint power reaver [ 0, 7, 2 ] 6% sheet
silverprint encounter duelist 3 wins in 3
silverprint encounter arcanist 3 wins in 3
silverprint encounter reaver 3 wins in 3
silverprintmaster telegraphs 24
silverprintfinal telegraphs 32
```


### The Tithe of Hours · 0.30.0

Depth against e7b1083

```text
ok   new source files                           14   at least 7
ok     of these in src/data                      3   at least 2
ok     in src/sim                                4   at least 2
ok     in src/game                               2
ok     in src/ui (its page)                      4   at least 1
ok     in src/render (its look)                  1   at least 1
ok   KB of new source files                     54   at least 50
ok   older source files changed                 31   at least 31
ok   Skills, Auras included                      3   at least 3
ok     Auras                                     1   at least 1
ok   skill trees                                 3   at least 3
ok     nodes in them                            84   at least 80
ok   Threads                                     4   at least 4
ok   Knots                                       2   at least 2
ok   Echoes                                      2   at least 2
ok   Uniques                                    13   at least 12
ok     only from its Bosses                      6   at least 5
ok     kinds of item, found anywhere             7   at least 5
ok   Monsters                                    3   at least 3
ok   Bosses                                      2   at least 2
ok   Convergences or other new endgame           1
ok   new rules (laws)                           21   at least 13
ok   Rift Chart points for the old league        4   at least 4
ok   Callings                                    1   at least 1
ok   Skills whose Damage was changed             9   at least 9
ok   lines of patch notes (0.30.0)             466   at least 380
ok     numbered chapters                        18   at least 12

deep enough by count. Now judge it by the questions in LEAGUES.md
```

League transition

```text
in league zones 1 Eternal zones 0 Eternal Rifts 0.13 league Rifts 1
Your hero is in Eternal, this party in The Tithe of Hours. Both must be in the same league.
Your hero is in The Tithe of Hours, this party in Eternal. Both must be in the same league.
leagues ok
```

Automatic play and equipment tests

```text
tithehour rules ok
tithehour power duelist [ 2, 7, 8 ] 21% sheet
tithehour power arcanist [ 1, 4, 10 ] 17% sheet
tithehour power reaver [ 2, 5, 11 ] 15% sheet
tithehour encounter duelist 3 wins in 3
tithehour encounter arcanist 3 wins in 3
tithehour encounter reaver 3 wins in 3
tithehourmaster telegraphs 26
tithehourfinal telegraphs 35
```

## Additional checks

Build

```text
build
> node scripts/build.mjs

built game.js
```

TypeScript

```text
check
> tsc --noEmit
```

Skill webs

```text
skill trees 157 nodes 5011 links 8065 nodes that are the only way somewhere 2
passive nodes 3164
web ok
```

Skill casts

```text
lastskill0 auto cast, damage, tree and aura ok
lastskill1 auto cast, damage, tree and aura ok
undertowskill0 auto cast, damage, tree and aura ok
undertowskill1 auto cast, damage, tree and aura ok
marrowskill0 auto cast, damage, tree and aura ok
marrowskill1 auto cast, damage, tree and aura ok
silverprintskill0 auto cast, damage, tree and aura ok
silverprintskill1 auto cast, damage, tree and aura ok
tithehourskill0 auto cast, damage, tree and aura ok
tithehourskill1 auto cast, damage, tree and aura ok
```

Static bonuses

```text
16 persistent loadouts and 150 Chart positions ok
```

Scoring and guest rewards

```text
last automatic waves, reversed kills, grouped kills, arbitrary positions, expiry and release ok
undertow automatic waves, reversed kills, grouped kills, arbitrary positions, expiry and release ok
marrow automatic waves, reversed kills, grouped kills, arbitrary positions, expiry and release ok
silverprint automatic waves, reversed kills, grouped kills, arbitrary positions, expiry and release ok
tithehour automatic waves, reversed kills, grouped kills, arbitrary positions, expiry and release ok
last party progress and guest award ok
undertow party progress and guest award ok
marrow party progress and guest award ok
silverprint party progress and guest award ok
tithehour party progress and guest award ok
```

Current league

```text
in league zones 1 Eternal zones 0 Eternal Rifts 0.13 league Rifts 1
Your hero is in Eternal, this party in The Tithe of Hours. Both must be in the same league.
Your hero is in The Tithe of Hours, this party in Eternal. Both must be in the same league.
leagues ok
```

Game data

```text
skills 157 spec nodes 5011 supports 189 uniques 469 echoes 172 bases 163 affixes 98
passives 3164 clusters 261 reachable 2921 {
  travel: 1016,
  gone: 243,
  start: 6,
  jewel: 68,
  small: 1086,
  notable: 673,
  keystone: 72
} maxR 4943.0191464326745
```

Law ownership and one combat sample

```text
Echoes 172 Runewords 50 laws 834 duplicate 91 91 91
laws tried 1 problems 0
laws ok
```

Earlier broad suite, partial output

```text
smithui    4s exit 1 | Node.js v24.24.0
                    reject(new Error([
    Error: Failed to launch the browser process:  Code: 127
    stderr:
drawn1     4s exit 1 | Node.js v24.24.0
                    reject(new Error([
    Error: Failed to launch the browser process:  Code: 127
    stderr:
mouse      4s exit 1 | Node.js v24.24.0
                    reject(new Error([
    Error: Failed to launch the browser process:  Code: 127
    stderr:
drawn0     5s exit 1 | Node.js v24.24.0
                    reject(new Error([
    Error: Failed to launch the browser process:  Code: 127
    stderr:
stall02    23s exit null | FAIL killed: took too long
stall01    27s exit null | FAIL killed: took too long
stall21    48s exit null | FAIL killed: took too long
stall11    70s exit null | FAIL killed: took too long
stall22    81s exit null | FAIL killed: took too long
stall31    83s exit null | FAIL killed: took too long
stall32    65s exit null | FAIL killed: took too long
stall41    63s exit null | FAIL killed: took too long
stall12    111s exit 0 | stall ok
commiss0   8s exit 0 | commissions ok
stuck2     111s exit 0 | stuck ok
stuck4     115s exit 0 | stuck ok
commiss1   90s exit 0 | commissions ok
features   230s exit null | FAIL killed: took too long
    stormweb,starfall,winterring,ashserpent 
stall42    183s exit 0 | stall ok
stuck3     204s exit 0 | stuck ok
stuck1     208s exit 0 | stuck ok
stuck0     230s exit null | FAIL killed: took too long
commiss4   116s exit 0 | commissions ok
commiss2   230s exit null | FAIL killed: took too long
commiss3   227s exit 0 | commissions ok
laws1      230s exit null | FAIL killed: took too long
    FAIL tree of tithehourskill0 grants tw_arc_tithehour0
    FAIL tree of tithehourskill0 grants tw_arc_tithehour2
    FAIL tree of tithehourskill0 grants tw_arc_tithehour0
    FAIL tree of tithehourskill0 grants tw_arc_tithehour3
    FAIL tree of tithehourskill0 grants tw_arc_tithehour3
    FAIL tree of tithehourskill1 grants tw_arc_tithehour1
    FAIL tree of tithehourskill1 grants tw_arc_tithehour2
    FAIL tree of tithehourskill1 grants tw_arc_tithehour1
    FAIL tree of tithehourskill1 grants tw_arc_tithehour3
    FAIL tree of tithehourskill1 grants tw_arc_tithehour3
    FAIL tree of silverprintskill0 grants tw_arc_silverprint0
    FAIL tree of silverprintskill0 grants tw_arc_silverprint2
    FAIL tree of silverprintskill0 grants tw_arc_silverprint0
laws2      230s exit null | FAIL killed: took too long
laws3      230s exit null | FAIL killed: took too long
laws4      230s exit null | FAIL killed: took too long
laws5      230s exit null | FAIL killed: took too long
laws6      230s exit null | FAIL killed: took too long
laws7      215s exit 0 | laws ok
laws8      230s exit null | FAIL killed: took too long
```
