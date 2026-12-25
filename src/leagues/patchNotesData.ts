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
];
