export interface PatchSection {
  heading: string;
  items: string[];
}

export interface LeaguePatchNotes {
  id: string;
  ver: string;
  title: string;
  col: string;
  icon: string;
  summary: string;
  sections: PatchSection[];
}

export const LEAGUE_PATCH_NOTES: LeaguePatchNotes[] = [
  {
    id: 'bell',
    ver: '0.23.0',
    title: 'Riftloom 0.23.0 — The Bellfoundry',
    col: '#e8b86d',
    icon: 'belfry',
    summary:
      'A cracked Bell hangs in a timber frame in every zone. Strike it to wake what listens in the dark, and cast the bronze it leaves behind into a Peal of three Bells whose tolling shapes how you fight.',
    sections: [
      {
        heading: 'The Bellfoundry Challenge League',
        items: [
          'Added Timber Belfry encounters across campaign zones (level 2+) and Rifts. Approaching a Belfry tolls the cracked Bell and awakens three escalating waves of Listeners.',
          'Silencing all three waves before the Belfry goes quiet rewards Bellmetal, a chance to learn new foundry Tones, and in Rifts a chance to drop a Cracked Clapper.',
          'Added Forge > Belfry, where players cast and hang up to three Bells (First Bell, Second Bell, Great Bell), each with a Tone (Treble, Tenor, Bourdon, Vesper, Passing Knell, Curfew), Rank (1–5), and combat Cue (Sixth Stroke, Toll of the Dead, Bright Strike, Alarm Bell).',
          'Hanging all three Bells enables a Full Peal: every third combat toll erupts in a wide resonant shockwave and grants Resonant Harmony (+more Damage, +12% Skill Speed, +15% Area of Effect for 6 seconds).',
        ],
      },
      {
        heading: 'New Convergence Boss & Currency',
        items: [
          'Added The Bellfounder ("Who Cast Silence Out of Bronze") as a new Pinnacle Convergence encounter in World > Convergences.',
          'Added Bellmetal currency (casts and tunes Bells in Forge > Belfry).',
          'Added Cracked Clapper Omen (four open the Convergence to The Bellfounder).',
        ],
      },
      {
        heading: 'New Skills & Specialisation Trees',
        items: [
          'Added Vesper Toll (Level 4 Lightning Area Spell): Rings a ghostly bronze bell overhead, slamming a resonant lightning wave outward that shocks nearby enemies. Includes a 6-node specialisation tree (Thick Bronze, Double Peal, Copper Arc, Tolling Knell, Reverberation, Quiet Before).',
          'Added Clapper Strike (Level 6 Physical Melee Slam): Brings a heavy cast-iron clapper down through the line, shattering Poise and sending fissures outward. Includes a 6-node specialisation tree (Heavy Clapper, Cracked Bell, Hot Pour, Thunderhead, Ringing Blow, Quell the Choir).',
        ],
      },
      {
        heading: 'New Unique Items',
        items: [
          "Added The Bellfounder's Rope (Belt, Bellfounder drop): Every fourth skill use tolls a bronze shockwave for 85–125% Lightning Damage and breaks Enemy Poise.",
          'Added Cracked Carillon (Helm): Shocking or Stunning an Enemy causes nearby Enemies to take 16–24% more Damage from your Hits for 4 seconds.',
          "Added Founder's Apron (Body Armour): Taking a Hit heats your Armour, granting 7–11% more Fire and Lightning Damage for 5 seconds, stacking up to 5 times.",
          'Added The Muted Tongue (Amulet, Bellfounder drop): Critical Strikes with Area skills deal 28–42% more Damage while no Enemy is within 3 metres of you.',
        ],
      },
      {
        heading: 'Loom (Atlas) Passive Tree & Audio/Visuals',
        items: [
          'Added a 4-node Bellfoundry Loom branch: Bell Yard, Thick Bronze, Double Change, and The Great Ring.',
          'Added custom SVG iconography (belfry, clapper), 3D glowing Belfry runes/rings, shockwave VFX, and procedural bronze bell Web Audio chords.',
        ],
      },
    ],
  },
  {
    id: 'salt',
    ver: '0.24.0',
    title: 'Riftloom 0.24.0 — The Salt Meridian',
    col: '#7ef0d8',
    icon: 'compass',
    summary:
      'A Survey Stone stands at a crossroads in every zone, pointing down a line of white salt. Walk the Bearing before the tide washes it out, and chart Meridians across your own map that bend every Rift you enter.',
    sections: [
      {
        heading: 'The Salt Meridian Challenge League',
        items: [
          'Added Survey Stone encounters across campaign zones (level 3+) and Rifts. Approaching a Survey Stone reveals a Bearing of three Salt Cairns laid in a line.',
          'Clearing the Tidebound guardians at each cairn before the tide washes out the salt line awards Sea Salt, unlocks directional Bearings, and in Rifts can drop a Drowned Sextant.',
          'Added Forge > Meridian, allowing players to sharpen and plot up to three directional Bearings (North, East, South, West, Zenith, Nadir — Ranks 1–5) onto their Salt Chart.',
          'Plotting three distinct Bearings forms a True Triangle (+20% Crit Chance, 5% Cull, +6% Movement Speed) and triggers periodic Triangulated Sight pulses against Rares and Bosses (+12% more Damage and +20% Critical Multiplier for 4.5 seconds).',
        ],
      },
      {
        heading: 'New Convergence Boss & Currency',
        items: [
          'Added The Meridian Keeper ("Who Measured the Floor of the Sea") as a new Pinnacle Convergence encounter in World > Convergences.',
          'Added Sea Salt currency (plots and sharpens Bearings in Forge > Meridian).',
          'Added Drowned Sextant Omen (four open the Convergence to The Meridian Keeper).',
        ],
      },
      {
        heading: 'New Skills & Specialisation Trees',
        items: [
          'Added Tideline (Level 5 Cold Area Wave Spell): Sends a foaming shelf of brine surging forward, chilling and breaking enemy lines. Includes a 6-node specialisation tree (Salt Brine, King Tide, Hoar Shelf, Deep Water, Undertow, Slack Water).',
          'Added Meridian Arc (Level 7 Void Projectile Spell): Fires swift compass-bolts that pierce formations and scale at long range. Includes a 6-node specialisation tree (True Bearing, Twin Needles, Long Sight, Star Fix, Crossed Lines, Triangulate).',
        ],
      },
      {
        heading: 'New Unique Items',
        items: [
          'Added The Brass Astrolabe (Focus, Meridian Keeper drop): Every 6 seconds cycles through Fire, Cold, and Lightning, granting 22–34% more Damage with the favoured element.',
          'Added Salt-Crust Greaves (Boots): Killing a Chilled or Frozen Enemy grants 14–22% increased Movement and Skill Speed for 3 seconds.',
          'Added The Lead Line (Wand): Projectiles striking Enemies more than 6 metres away deal 22–32% more Damage.',
          'Added The Dry Sounding (Ring): Against Rares and Bosses, every fifth Hit sounds the depth for 90–135% bonus Cold and Void Damage.',
          'Added Chart of Lost Coasts (Body Armour, Meridian Keeper drop): Deal 8–12% more Spell Damage for each Bearing plotted on your Salt Chart.',
        ],
      },
      {
        heading: 'Loom (Atlas) Passive Tree & Audio/Visuals',
        items: [
          'Added a 4-node Salt Meridian Loom branch: White Line, Low Water, Deep Sounding, and The True Meridian.',
          'Added custom SVG iconography (compass, sextant), sequential 3D cairn beacons, brine flash VFX, and crystalline chime Web Audio cues.',
        ],
      },
    ],
  },
  {
    id: 'wax',
    ver: '0.25.0',
    title: 'Riftloom 0.25.0 — The Waxwork Archive',
    col: '#ff9e64',
    icon: 'sealwax',
    summary:
      'A Wax Brazier melts in every zone, waiting for an impression. Slay the Wax-Cast guardians while the wax is warm, and press three Living Seals onto your hero that melt and recast themselves as you fight.',
    sections: [
      {
        heading: 'The Waxwork Archive Challenge League (Active League)',
        items: [
          'Set The Waxwork Archive (0.25.0) as the current Active Challenge League for new League heroes, migrating prior League heroes cleanly to Eternal.',
          'Added Wax Brazier encounters to every zone for Waxwork Archive heroes (level 1+) and across Rifts. Approaching melts the tallow and raises Wax-Cast Effigies; slaying them before the wax cools rewards Sealing Wax, unlocks new Moulds, and in Rifts can drop a Royal Signet.',
          'Added Forge > Seals, where players press up to three Living Seals onto their Charter (Crown Seal, Heart Seal, Edge Seal), choosing a Mould (Flame-Cast, Frost-Cast, Storm-Cast, Void-Cast, Iron-Cast, Swarm-Cast), Rank (1–5), and Wax Temper (Soft Wax, Hard Wax, Gilded Wax).',
          'Pressing all three Seals completes a Grand Impression (+14% Damage, +4% all Resistances) that erupts in a blazing Waxburst every few skill uses (accelerated by Soft Wax Seals) and grants Warmth (+more Damage and +10% Movement Speed for 5 seconds).',
        ],
      },
      {
        heading: 'New Convergence Boss & Currency',
        items: [
          'Added The Wax Archivist ("Who Kept Everyone’s Face") as a new Pinnacle Convergence encounter in World > Convergences.',
          'Added Sealing Wax currency (presses, deepens, and remelts Seals in Forge > Seals).',
          'Added Royal Signet Omen (four open the Convergence to The Wax Archivist).',
        ],
      },
      {
        heading: 'New Skills & Specialisation Trees',
        items: [
          'Added Molten Seal (Level 3 Fire Meteor Spell): Drops a blazing wax signet from above that ignites foes and leaves burning wax pools. Includes a 6-node specialisation tree (Heavy Pour, Double Stamp, Hot Tallow, Black Sealing Wax, Deep Impression, Royal Decree).',
          'Added Raise Effigy (Level 5 Fire Minion Spell): Moulds living candle-warriors that march into packs and explode on death. Includes a 6-node specialisation tree (Long Wick, Wax Host, Melting Point, Bright Tallow, Gilded Mould, Living Archive).',
        ],
      },
      {
        heading: 'New Unique Items',
        items: [
          "Added The Archivist's Signet (Ring, Wax Archivist drop): Every third skill use releases a molten wax flare for 85–125% Fire Damage and grants 10% more Damage for 4 seconds.",
          'Added Tallow Mantle (Body Armour): Igniting an Enemy restores 4–7% Maximum Ward and grants 14% more Damage over Time for 4 seconds.',
          'Added The Soft Stamp (Gloves): Melee and Area Hits stamp Enemies with hot wax; stamped Enemies explode on death for 14–22% of their Maximum Life as Fire Damage.',
          'Added Candlewick Cowl (Helm): Skills cost 12–18% less Mana, and while above half Life you deal 16–24% more Damage.',
          'Added The Unbroken Charter (Amulet, Wax Archivist drop): Your Wax Seals count as 1 Rank higher, and you take 10–15% less Damage while a Wax Seal is pressed.',
        ],
      },
      {
        heading: 'Loom (Atlas) Passive Tree, Guide & Quality of Life',
        items: [
          'Added a 4-node Waxwork Archive Loom branch: Warm Tallow, Second Pour, Deep Impression, and The Royal Vault.',
          'Added a native Patch Notes sub-tab inside Guide alongside Uniques, Bestiary, Rivals, Reactions, and How it works.',
          'Added How it works chapters, save-repair sanitization, hero auto-navigation support, and live zone HUD timers for all three new leagues.',
        ],
      },
    ],
  },

  {
    "id": "last",
    "ver": "0.26.0",
    "title": "Riftloom 0.26.0 — Chalk & Last",
    "col": "#eab073",
    "icon": "last",
    "summary": "A tailor cuts the empty space between two pieces of armour and asks you to wear it.",
    "sections": [
      {
        "heading": "Chalk & Last Challenge League",
        "items": [
          "New heroes may start here or in Eternal. Characters from The Waxwork Archive now count as Eternal. Equipment, skills and earned pieces remain on those heroes.",
          "From level 22, look for the Last in ordinary league zones. Your hero approaches it automatically. The trial begins within seven metres.",
          "Each wave carries chalk for 12 seconds. Defeat nine marked enemies for a bonus. Cut to the quality of the matching equipped slot. A middle gusset matches either neighbour of its own grain.",
          "Three waves of six arrive nine seconds apart. Hold out for at least 27 seconds and clear all three within 42 seconds. Death or timeout ends the attempt.",
          "Each point advances the offered Pattern by one place around a circle of twelve. The HUD shows the current offer and countdown. A clear pays at least one copy and a Mote.",
          "Score 9 or higher to earn a second copy. In tier 4 or higher Rifts, this also gives a 40% base chance to find a Copper Thimble."
        ]
      },
      {
        "heading": "Your Fittings",
        "items": [
          "Open Forge and select Fittings. Fit up to three different patterns. Each equipped match adds 2% more damage. At 10 quality it adds another 2%. Each adjacent pair of the same grain adds 3%.",
          "Three copies of a Pattern refine it automatically. Later copies go into a reserve of up to 99. Spend 3 to choose your next high-score reward. Changing the request costs nothing until delivery.",
          "Party members have separate reserves, requests and collections."
        ]
      },
      {
        "heading": "Playing Without a Plan",
        "items": [
          "The first piece fits itself. Your hero compares combinations on every win and favours stats suited to their class. Your first manual change stops automatic placement permanently.",
          "Compare arrangements shows changes in Damage, Life, Ward and Toughness. You can run paired trials against a Boss and a pack without changing equipment."
        ]
      },
      {
        "heading": "New Rift Boss · Foreman Stitch",
        "items": [
          "From Rift tier 26. Your hero evades telegraphed attacks automatically.",
          "A row of offset cuts follows the flattened ring. Both flanks stay open."
        ]
      },
      {
        "heading": "New Convergence · The Barefoot King",
        "items": [
          "Spend four Copper Thimbles to open this fight. You can lower the Strength when you return.",
          "The final stitches alternate above and below you. All attacks are telegraphed. The Boss remains vulnerable."
        ]
      },
      {
        "heading": "The Rift Chart and Callings",
        "items": [
          "The Waxwork Archive leaves the challenge slot. Its encounter can still appear in Rifts.",
          "Welt Gate · 30% more chance for a Last.",
          "A Spare Pattern · 30% chance to receive another Pattern.",
          "Counter Tools · 6 more seconds at the Last.",
          "Gusset Toll · 50% more chance for a Copper Thimble.",
          "The Cobbler. Find a Last in every ordinary Rift. Higher ranks bring more Pattern copies.",
          "Complete five encounters to earn a Deed."
        ]
      },
      {
        "heading": "Interface and Fixes",
        "items": [
          "The Fittings panel previews pair benefits and prices. The score display follows the next reward as enemies die.",
          "Fixed overlapping branches on the Rift Chart. Each group of six now has a separate radius.",
          "The Meridian no longer pulses. Your three Bearings choose a permanent alignment. Opposing North and South grant 7% more Damage and 18% increased Ward. East and West grant +25% Critical Damage and 5% increased Speed. Zenith and Nadir grant 12% increased Minion Speed and 6% more Damage. No opposition grants 7% increased Life and +6% to all Resistances.",
          "Living Seals no longer warm up or burst on a timer. Two Soft Seals grant 10% increased Speed and 8% increased Movement Speed. Two Hard grant 10% more Damage and 15% increased Armour. Two Gilded grant +22% Critical Damage and 18% increased Rarity. Three distinct Tempers grant 7% more Damage and 5% increased Life."
        ]
      }
    ]
  },
  {
    "id": "undertow",
    "ver": "0.27.0",
    "title": "Riftloom 0.27.0 — The Undertow",
    "col": "#45dfda",
    "icon": "undertow",
    "summary": "The drowned post office delivers parcels only along rivers you have personally sunk.",
    "sections": [
      {
        "heading": "The Undertow Challenge League",
        "items": [
          "New heroes may start here or in Eternal. Characters from Chalk & Last now count as Eternal. Equipment, skills and earned pieces remain on those heroes.",
          "From level 23, look for the Diving bell in ordinary league zones. Your hero approaches it automatically. The trial begins within seven metres.",
          "Free a trapped diver automatically by clearing all six captors within 12 seconds of their arrival. Each rescue earns one point. Chain three docks by depth. Descending routes increase salvage, uphill journeys strengthen your cargo instead.",
          "Three waves of six arrive nine seconds apart. Hold out for at least 27 seconds and clear all three within 42 seconds. Death or timeout ends the attempt.",
          "Each point advances the offered Manifest by one place around a circle of twelve. The HUD shows the current offer and countdown. A clear pays at least one copy and a Mote.",
          "Score 2 or higher to earn a second copy. In tier 4 or higher Rifts, this also gives a 40% base chance to find a Waterlogged Fare."
        ]
      },
      {
        "heading": "Your Salvage",
        "items": [
          "Open World and select Salvage. Plot up to three distinct docks. Each descent adds one manifest at victory. Each climb adds 5% more damage. Equal depths grant 4% increased Life. Three cargo types add 5% more damage.",
          "Three copies of a Manifest refine it automatically. Later copies go into a reserve of up to 99. Spend 4 to choose your next high-score reward. Changing the request costs nothing until delivery.",
          "Party members have separate reserves, requests and collections."
        ]
      },
      {
        "heading": "Playing Without a Plan",
        "items": [
          "The first piece fits itself. Your hero compares combinations on every win and favours stats suited to their class. Your first manual change stops automatic placement permanently.",
          "Compare arrangements shows changes in Damage, Life, Ward and Toughness. You can run paired trials against a Boss and a pack without changing equipment."
        ]
      },
      {
        "heading": "New Rift Boss · Ferryman Rusk",
        "items": [
          "From Rift tier 27. Your hero evades telegraphed attacks automatically.",
          "The whirlpool widens as it turns. Its centre stays clear."
        ]
      },
      {
        "heading": "New Convergence · The Sea Below",
        "items": [
          "Spend four Waterlogged Fares to open this fight. You can lower the Strength when you return.",
          "The final spiral starts underfoot and unwinds towards the wall. All attacks are telegraphed. The Boss remains vulnerable."
        ]
      },
      {
        "heading": "The Rift Chart and Callings",
        "items": [
          "Chalk & Last leaves the challenge slot. Its encounter can still appear in Rifts.",
          "Jetty Gate · 30% more chance for a Diving bell.",
          "A Spare Manifest · 30% chance to receive another Manifest.",
          "Towpath Tools · 6 more seconds at the Diving bell.",
          "Shoal Toll · 50% more chance for a Waterlogged Fare.",
          "The Diver. Find a Diving bell in every ordinary Rift. Higher ranks bring more Manifest copies.",
          "Complete five encounters to earn a Deed."
        ]
      },
      {
        "heading": "Interface and Fixes",
        "items": [
          "The Salvage panel previews pair benefits and prices. The score display follows the next reward as enemies die."
        ]
      }
    ]
  },
  {
    "id": "marrow",
    "ver": "0.28.0",
    "title": "Riftloom 0.28.0 — Borrowed Bones",
    "col": "#c5ef89",
    "icon": "marrow",
    "summary": "A creature without a skeleton borrows yours. Lend individual bones and keep its better",
    "sections": [
      {
        "heading": "Borrowed Bones Challenge League",
        "items": [
          "New heroes may start here or in Eternal. Characters from The Undertow now count as Eternal. Equipment, skills and earned pieces remain on those heroes.",
          "From level 24, look for the Rib cage in ordinary league zones. Your hero approaches it automatically. The trial begins within seven metres.",
          "Every set of three different bones earns a point. Fallen enemies supply one bone each in any order. Only bones collected in the first 27 seconds score. Join a skull, spine and tail. Matching joints transmit force, mixed species make room for a second heart.",
          "Three waves of six arrive nine seconds apart. Hold out for at least 27 seconds and clear all three within 42 seconds. Death or timeout ends the attempt.",
          "Each point advances the offered Bone by one place around a circle of twelve. The HUD shows the current offer and countdown. A clear pays at least one copy and a Mote.",
          "Score 4 or higher to earn a second copy. In tier 4 or higher Rifts, this also gives a 40% base chance to find a Milk Tooth."
        ]
      },
      {
        "heading": "Your Skeleton",
        "items": [
          "Open Passives and select Skeleton. Choose one bone from each row. Matching species on adjacent joints add 6% more damage each. Three species give 10% increased Life and 6% more damage. Mixed joints grant 5% increased Speed.",
          "Three copies of a Bone refine it automatically. Later copies go into a reserve of up to 99. Spend 3 to choose your next high-score reward. Changing the request costs nothing until delivery.",
          "Party members have separate reserves, requests and collections."
        ]
      },
      {
        "heading": "Playing Without a Plan",
        "items": [
          "The first piece fits itself. Your hero compares combinations on every win and favours stats suited to their class. Your first manual change stops automatic placement permanently.",
          "Compare arrangements shows changes in Damage, Life, Ward and Toughness. You can run paired trials against a Boss and a pack without changing equipment."
        ]
      },
      {
        "heading": "New Rift Boss · Doctor Sinew",
        "items": [
          "From Rift tier 28. Your hero evades telegraphed attacks automatically.",
          "Short and long teeth alternate. The rim stays open."
        ]
      },
      {
        "heading": "New Convergence · A Thousand Knees",
        "items": [
          "Spend four Milk Tooths to open this fight. You can lower the Strength when you return.",
          "A third attack scatters bones to alternating sides. All attacks are telegraphed. The Boss remains vulnerable."
        ]
      },
      {
        "heading": "The Rift Chart and Callings",
        "items": [
          "The Undertow leaves the challenge slot. Its encounter can still appear in Rifts.",
          "Beak Gate · 30% more chance for a Rib cage.",
          "A Spare Bone · 30% chance to receive another Bone.",
          "Scapula Tools · 6 more seconds at the Rib cage.",
          "Sternum Toll · 50% more chance for a Milk Tooth.",
          "The Anatomist. Find a Rib cage in every ordinary Rift. Higher ranks bring more Bone copies.",
          "Complete five encounters to earn a Deed."
        ]
      },
      {
        "heading": "Interface and Fixes",
        "items": [
          "The Skeleton panel previews pair benefits and prices. The score display follows the next reward as enemies die."
        ]
      }
    ]
  },
  {
    "id": "silverprint",
    "ver": "0.29.0",
    "title": "Riftloom 0.29.0 — The Negative",
    "col": "#d899ff",
    "icon": "silverprint",
    "summary": "The photographer keeps the light. You keep an impression of everything missing from your",
    "sections": [
      {
        "heading": "The Negative Challenge League",
        "items": [
          "New heroes may start here or in Eternal. Characters from Borrowed Bones now count as Eternal. Equipment, skills and earned pieces remain on those heroes.",
          "From level 25, look for the Lens in ordinary league zones. Your hero approaches it automatically. The trial begins within seven metres.",
          "Your lens develops two plates per wave. Each flash bulb defeated within ten seconds of spawning exposes one plate automatically. Develop the absent colours of your gear. A short exposure favours plain gear. Overexposure inverts the requirement.",
          "Three waves of six arrive nine seconds apart. Hold out for at least 27 seconds and clear all three within 42 seconds. Death or timeout ends the attempt.",
          "Each point advances the offered Plate by one place around a circle of twelve. The HUD shows the current offer and countdown. A clear pays at least one copy and a Mote.",
          "Score 3 or higher to earn a second copy. In tier 4 or higher Rifts, this also gives a 40% base chance to find a Glass Eye."
        ]
      },
      {
        "heading": "Your Darkroom",
        "items": [
          "Open Forge and select Darkroom. Expose up to three plates. Below the rarity threshold each grants 4% more damage. Use Invert to require at least that rarity instead. Three distinct thresholds grant 6% more damage.",
          "Three copies of a Plate refine it automatically. Later copies go into a reserve of up to 99. Spend 4 to choose your next high-score reward. Changing the request costs nothing until delivery.",
          "Party members have separate reserves, requests and collections."
        ]
      },
      {
        "heading": "Playing Without a Plan",
        "items": [
          "The first piece fits itself. Your hero compares combinations on every win and favours stats suited to their class. Your first manual change stops automatic placement permanently.",
          "Compare arrangements shows changes in Damage, Life, Ward and Toughness. You can run paired trials against a Boss and a pack without changing equipment."
        ]
      },
      {
        "heading": "New Rift Boss · Mister Grey",
        "items": [
          "From Rift tier 29. Your hero evades telegraphed attacks automatically.",
          "The left and right edges light up first. The middle develops last."
        ]
      },
      {
        "heading": "New Convergence · The Unseen Sitter",
        "items": [
          "Spend four Glass Eyes to open this fight. You can lower the Strength when you return.",
          "An oval exposure develops around the place you were standing. All attacks are telegraphed. The Boss remains vulnerable."
        ]
      },
      {
        "heading": "The Rift Chart and Callings",
        "items": [
          "Borrowed Bones leaves the challenge slot. Its encounter can still appear in Rifts.",
          "Amber Gate · 30% more chance for a Lens.",
          "A Spare Plate · 30% chance to receive another Plate.",
          "Pearl Tools · 6 more seconds at the Lens.",
          "Sepia Toll · 50% more chance for a Glass Eye.",
          "The Printer. Find a Lens in every ordinary Rift. Higher ranks bring more Plate copies.",
          "Complete five encounters to earn a Deed."
        ]
      },
      {
        "heading": "Interface and Fixes",
        "items": [
          "The Darkroom panel previews pair benefits and prices. The score display follows the next reward as enemies die."
        ]
      }
    ]
  },
  {
    "id": "tithehour",
    "ver": "0.30.0",
    "title": "Riftloom 0.30.0 — The Tithe of Hours",
    "col": "#ff8c8c",
    "icon": "tithehour",
    "summary": "Time is collected in kind. Strike three hours from a day and the taxman has to live",
    "sections": [
      {
        "heading": "The Tithe of Hours Challenge League",
        "items": [
          "New heroes may start here or in Eternal. Characters from The Negative now count as Eternal. Equipment, skills and earned pieces remain on those heroes.",
          "From level 26, look for the Sundial in ordinary league zones. Your hero approaches it automatically. The trial begins within seven metres.",
          "Each enemy defeated within seven seconds of its own wave earns one hour. Reserve the difficult watches of a twelve hour dial. Well spaced hours increase returns. Neighbours buy time for slow builds.",
          "Three waves of six arrive nine seconds apart. Hold out for at least 27 seconds and clear all three within 42 seconds. Death or timeout ends the attempt.",
          "Each point advances the offered Hour by one place around a circle of twelve. The HUD shows the current offer and countdown. A clear pays at least one copy and a Mote.",
          "Score 14 or higher to earn a second copy. In tier 4 or higher Rifts, this also gives a 40% base chance to find a Overdue Minute."
        ]
      },
      {
        "heading": "Your Hours",
        "items": [
          "Open World and select Hours. Select up to three hours. Adjacent hours extend the deadline by 4 seconds per pair. Opposite hours grant 8% more damage per pair. Three watches grant 6% more damage and double the final piece.",
          "Three copies of a Hour refine it automatically. Later copies go into a reserve of up to 99. Spend 5 to choose your next high-score reward. Changing the request costs nothing until delivery.",
          "Party members have separate reserves, requests and collections."
        ]
      },
      {
        "heading": "Playing Without a Plan",
        "items": [
          "The first piece fits itself. Your hero compares combinations on every win and favours stats suited to their class. Your first manual change stops automatic placement permanently.",
          "Compare arrangements shows changes in Damage, Life, Ward and Toughness. You can run paired trials against a Boss and a pack without changing equipment."
        ]
      },
      {
        "heading": "New Rift Boss · Auditor Pike",
        "items": [
          "From Rift tier 30. Your hero evades telegraphed attacks automatically.",
          "The dial sweeps in two ranks with gaps between the strikes."
        ]
      },
      {
        "heading": "New Convergence · The Missing Day",
        "items": [
          "Spend four Overdue Minutes to open this fight. You can lower the Strength when you return.",
          "A second hand winds in from the perimeter and finishes underfoot. All attacks are telegraphed. The Boss remains vulnerable."
        ]
      },
      {
        "heading": "The Rift Chart and Callings",
        "items": [
          "The Negative leaves the challenge slot. Its encounter can still appear in Rifts.",
          "Matins Gate · 30% more chance for a Sundial.",
          "A Spare Hour · 30% chance to receive another Hour.",
          "Noon Tools · 6 more seconds at the Sundial.",
          "Vespers Toll · 50% more chance for a Overdue Minute.",
          "The Keeper. Find a Sundial in every ordinary Rift. Higher ranks bring more Hour copies.",
          "Complete five encounters to earn a Deed."
        ]
      },
      {
        "heading": "Interface and Fixes",
        "items": [
          "The Hours panel previews pair benefits and prices. The score display follows the next reward as enemies die."
        ]
      }
    ]
  },
  {
    "id": "v031",
    "ver": "0.31.0",
    "title": "Riftloom 0.31.0 — A Place for Everything",
    "col": "#ffd76a",
    "icon": "anvil",
    "summary": "Every skill tree is new, idle skills can serve others, and every craft has a job of its own.",
    "sections": [
      {
        "heading": "Before You Continue",
        "items": [
          "All points in skill trees are given back once, to be spent on the new trees. Skill levels, items, materials and passives stay as they are. Saved builds keep everything but their skill trees."
        ]
      },
      {
        "heading": "Skill Trees",
        "items": [
          "The trees of all skills have been remade. Every point now changes how the skill works. No point only raises a number. Skills deal more Damage per level to make up for it.",
          "What a tree gives to you and not to the skill is now an Afterglow. It lasts for 4 seconds after each use, or for as long as a Minion of that skill lives.",
          "Some skills now Tie the Enemies they Hit. Tied Enemies share a part of the Damage that Hits deal to any one of them.",
          "The Emberlance has been redesigned from the ground up."
        ]
      },
      {
        "heading": "Fragments, Embedded and Held",
        "items": [
          "Hits can break Fragments off an Enemy: Coal, Rime, Spark, Splinter or Gloom Fragments, by the element of the skill. They burn on the ground, and any skill can gather or burst them, whichever skill left them.",
          "Embedded projectiles stay in the Enemy and go off together. Held uses wait above your head and are let go at once.",
          "Tactics has new conditions for Fragments, Embedded projectiles, Ties and Afterglows."
        ]
      },
      {
        "heading": "Attendants",
        "items": [
          "From level 12, a skill in a slot can attend another one. It is not used itself and costs no Mana. Instead it lends the other skill something of its own nature, which grows with its level. Press Attend beside a skill."
        ]
      },
      {
        "heading": "Nine Utility Skills",
        "items": [
          "Glass Guard (level 7) takes 60% of the Damage meant for you, until it breaks.",
          "Straw Man (level 8) draws your Enemies away and goes up in flames.",
          "Lodestone (level 9) sends all your Fragments to one Enemy, where they burst.",
          "Quarry (level 10) names an Enemy that takes 15% more Damage from your skills.",
          "Muster (level 11) sends all Minions leaping at the Enemy, healed and faster.",
          "Wellspring (level 13) restores Life and Mana while you stand in it.",
          "Pass the Burden (level 14) hands the Ailments of one Enemy to 4 others.",
          "Second Thoughts (level 16) puts you back where you stood 3 seconds ago.",
          "Long Shadow (level 20) makes ground, Fragments, Hexes and Ailments last longer."
        ]
      },
      {
        "heading": "Crafting",
        "items": [
          "Forge > Overview is new. It lists every craft: what it does, what it keeps, when to use it and how certain it is. Pick an item to see which crafts it asks for next.",
          "The pages of the Forge stand in four rows: Affixes, Powers, Uniques and Beside gear. The Craft page goes step by step.",
          "Essences now give one exact affix at the highest Tier the item allows. The Forge names it before you pay. It used to be any affix of that kind.",
          "Modulation now turns one affix of your choice into another of the same kind. Its Tier and number stay. It no longer raises or lowers a Tier.",
          "Every new Lodger now has a Quirk, and Quirks come only from Lodgers. \"Get to know\" gives an affix a Quirk and no longer raises its Tier.",
          "Automation can modulate, and has a new recipe that does so."
        ]
      },
      {
        "heading": "Threads and Knots",
        "items": [
          "Every Thread now knots with about a tenth of all others. There are 1,973 Knots. The first Thread says when, the second says what happens.",
          "The Knots page can be searched, also by Thread.",
          "Nine new Threads: Leavings, Gleaning, Flashpoint, Set in Deep, Bated Breath, Livery, Bindweed, Turncoat and Long Goodbye."
        ]
      },
      {
        "heading": "Uniques and Bosses",
        "items": [
          "Seven new Uniques: The Cinder Purse, Glazier's Allsorts, The Pincushion, The Held Tongue, The Butler's Bell, The Evening Coat and The Cobbler's Knot.",
          "Three new Mythics: The Last Peal, The Lowest Tide and Every Name in Wax. They belong to the Bosses of the Bellfoundry, the Salt Meridian and the Waxwork Archive.",
          "Ten Bosses and five landmarks of the leagues from 0.23.0 to 0.30.0 have a look of their own."
        ]
      },
      {
        "heading": "Fixes",
        "items": [
          "Four Uniques could crash the game.",
          "Fifteen effects from 0.26.0 to 0.30.0 never did anything, because they read your Critical Strikes wrongly.",
          "Fast projectiles could fly past an Enemy without a Hit.",
          "The Proving Ground counted Damage over an Area twice.",
          "A Lodger could be thrown out although the new one did not fit, and the affix was lost."
        ]
      }
    ]
  },
  {
    "id": "v032",
    "ver": "0.32.0",
    "title": "Riftloom 0.32.0 — The Other End",
    "col": "#e0a878",
    "icon": "puppet",
    "summary": "A puppet hangs in every zone. Cut it down, and tie its strings to your own skills.",
    "sections": [
      {
        "heading": "The Other End Challenge League",
        "items": [
          "From level 24 a Hanging waits in every zone. Four dolls drop, and then the Limb you have asked for.",
          "Cut all of it down within 20 seconds of the first fall for a second copy.",
          "What is the matter with the last doll as it falls decides which Pull its Limb learns."
        ]
      },
      {
        "heading": "Your Puppet",
        "items": [
          "Skills > Puppet: five Joints, 18 Limbs and ten Pulls. Each string is tied to one of your skills, which pulls it.",
          "Strings that hang straight make a Limb 25% stronger. Strings that cross pull each other along.",
          "It strings itself until you change something."
        ]
      },
      {
        "heading": "Skills, Threads and Items",
        "items": [
          "Two skills, Cat's Cradle and Shears, and the Aura Loose Ends.",
          "Four Threads: Drawstring, Double Knot, Spare Hands and Loose Grip. Two Echoes: Rehearsal and Slipknot.",
          "33 Uniques, most of them for Fragments, Embedded projectiles, Held uses, Ties, Afterglows and Attendants."
        ]
      },
      {
        "heading": "Endgame",
        "items": [
          "Father Dowel waits in Rifts of Tier 31 and higher.",
          "Four Loose Ends open the Convergence of The Hand Above.",
          "The Tithe of Hours joins the core game with four Rift Chart points. A new Calling: The Puppeteer."
        ]
      },
      {
        "heading": "Balance",
        "items": [
          "Damage beyond what slays a Tied Enemy goes on to the others in the Tie, half of it.",
          "Thirteen weak skills deal 8 to 22% more Damage. Siegebolt deals 8% less."
        ]
      }
    ]
  }
];
