/* ==========================================================================
   MODVERSE — game libraries & generated catalogue
   Each library gets a hand-written seed list or reuses the launch mods for
   that game. All content is fictional. Loaded after data.js, before ui.js.
   ========================================================================== */

/* ------------------------------ mod types ------------------------------ */

const MOD_TYPES = [
  { id: "graphics",   name: "Graphics",    glyph: "◈" },
  { id: "vehicles",   name: "Vehicles",    glyph: "◉" },
  { id: "weapons",    name: "Weapons",     glyph: "✦" },
  { id: "maps",       name: "Maps",        glyph: "▦" },
  { id: "skins",      name: "Skins",       glyph: "◭" },
  { id: "characters", name: "Characters",  glyph: "☾" },
  { id: "ui",         name: "Interfaces",  glyph: "▤" },
  { id: "sounds",     name: "Sounds",      glyph: "♫" },
  { id: "animations", name: "Animations",  glyph: "➤" },
  { id: "gameplay",   name: "Gameplay",    glyph: "✷" },
  { id: "modes",      name: "Game Modes",  glyph: "❖" }
];

/* -------------------------------- games -------------------------------- */

const GAMES = [
  {
    id: "gta-san-andreas", name: "GTA San Andreas", year: 2004, dev: "Rockstar North",
    genres: "Open world · Action", genre: "open-world", glyph: "SA", pop: 9, tag: "Los Santos",
    colors: ["#84cc16", "#14532d", "#f59e0b"],
    tagline: "Los Santos, 1992 — rebuilt with modern lighting, denser traffic and a living state.",
    seeds: [
      ["San Andreas: Definitive Retexture", "graphics", "A 4K surface pass for Los Santos, San Fierro and Las Venturas with PBR asphalt and foliage."],
      ["Lowrider Legends", "vehicles", "Adds 18 custom lowriders with hydraulic suspension, detailed interiors and engine audio."],
      ["Grove Street Reborn", "maps", "Rebuilds Grove Street and the surrounding blocks with dense props, graffiti and new interiors."],
      ["Ped Riot AI", "gameplay", "Smarter gang AI, reactive police patrols and a fully simulated day-night population."],
      ["SA Radio Extended", "sounds", "Restores 42 cut radio tracks and adds three custom West Coast stations with new hosts."],
      ["Grove Street Arsenal", "weapons", "Twelve period firearms with restored audio, chrome finishes and weapon-wheel icons."]
    ]
  },
  {
    id: "gta-vice-city", name: "GTA Vice City", year: 2002, dev: "Rockstar North",
    genres: "Open world · Action", genre: "open-world", glyph: "VC", pop: 8, tag: "Vice City",
    colors: ["#f472b6", "#7c3aed", "#22d3ee"],
    tagline: "Neon, palm trees and a synthwave skyline. The 80s never looked this sharp.",
    seeds: [
      ["Vice City: Neon Nights", "graphics", "Volumetric neon, wet reflections and a full synthwave skyline for the entire island."],
      ["80s Import Pack", "vehicles", "24 period-correct sports cars, muscle cars and motorcycles with custom handling."],
      ["Scarface Redux", "characters", "Rebuilds the criminal underworld with new character models, outfits and restored voice lines."],
      ["Ocean Drive Interiors", "maps", "Opens 30 storefronts, clubs and hotel lobbies with fully modelled interiors."],
      ["Kaufman Cabs Mode", "modes", "A taxi empire mode with dispatch, fares, rival drivers and upgradable cabs."],
      ["Vice Arsenal 1986", "weapons", "Fourteen chrome-plated firearms and melee weapons with period-correct handling."]
    ]
  },
  {
    id: "gta-iii", name: "GTA III", year: 2001, dev: "DMA Design",
    genres: "Open world · Action", genre: "open-world", glyph: "III", pop: 5, tag: "Liberty City",
    colors: ["#94a3b8", "#1e293b", "#3b82f6"],
    tagline: "The original 3D Liberty City, restored with crisp textures and modern controls.",
    seeds: [
      ["Liberty City: 4K Rebuild", "graphics", "Replaces every building texture with remastered 4K materials and crisp signage."],
      ["Claude Resculpt", "characters", "A modern character overhaul for Claude, mission NPCs and the entire supporting cast."],
      ["Liberty Traffic Overhaul", "gameplay", "Denser traffic, smarter drivers and patrol routes that react to crime in real time."],
      ["Staunton Island Expansion", "maps", "Adds two new districts, a subway line and twelve accessible interior locations."],
      ["Head Radio Remastered", "sounds", "Remasters all nine stations and restores the original 2001 ad breaks."],
      ["Liberty Firearms", "weapons", "Ten weapons rebalanced and reanimated for the original Liberty City sandbox."]
    ]
  },
  {
    id: "gta-iv", name: "GTA IV", year: 2008, dev: "Rockstar North",
    genres: "Open world · Crime", genre: "open-world", glyph: "IV", pop: 7, tag: "Liberty City",
    colors: ["#a16207", "#292524", "#64748b"],
    tagline: "A darker, denser Liberty City with weight, consequence and rain-slick streets.",
    seeds: [
      ["Liberty: ENB Next", "graphics", "A physically based ENB preset with volumetric fog, bloom and dynamic wet roads."],
      ["Broker Street Racer", "vehicles", "Twelve tuner cars, drift physics and a street-racing career across Broker."],
      ["Niko: Reloaded", "characters", "Reworked Niko model, 40 outfits and restored cut dialogue for the main story."],
      ["Algonquin Interiors", "maps", "Enters 24 restaurants, apartments and clubs with unique interiors and NPC routines."],
      ["Crime & Consequence", "gameplay", "A reactive wanted system with court dates, bribes and witness simulation."],
      ["Liberty Radio Ultimate", "sounds", "Adds 60 licensed tracks to the existing stations and three new DJs."],
      ["Bowling League", "modes", "A full bowling career with tournaments, trick shots and local leaderboards."]
    ]
  },
  {
    id: "gta-v", name: "Grand Theft Auto V", year: 2013, dev: "Rockstar North",
    genres: "Open world · Action", genre: "open-world", glyph: "V", pop: 10, tag: "Los Santos",
    colors: ["#38bdf8", "#1e3a8a", "#f97316"],
    tagline: "Los Santos at its most alive — denser streets, deeper stories, sharper nights.",
    seeds: [
      ["Los Santos: Alive Again", "graphics", "Rebuilds lighting, weather and particle effects for a cinematic, living Los Santos."],
      ["Traffic & Crowds Overhaul", "gameplay", "Five times denser traffic, reactive pedestrians and smarter emergency response."],
      ["Import Tuner Pack", "vehicles", "38 tuner cars with widebody kits, custom engines and handling profiles."],
      ["Heist: The Missing Jobs", "modes", "Six cut heists restored with voice lines, planning boards and payout tuning."],
      ["Chinatown Story", "maps", "A new compact district with 14 interiors, street vendors and a short story arc."],
      ["Franklin: After Hours", "characters", "New outfits, animations and a nightlife side story for Franklin."],
      ["Police Simulator", "modes", "Play as the LSPD with patrols, dispatch calls and a full arrest system."]
    ]
  },
  {
    id: "gta-vi", name: "GTA VI", year: 2026, dev: "Rockstar Games",
    genres: "Open world · Crime", genre: "open-world", glyph: "VI", pop: 10, tag: "Vice Coast",
    colors: ["#fb7185", "#6d28d9", "#fbbf24"],
    tagline: "The next generation of Vice — and the first wave of mods built for it.",
    seeds: [
      ["Vice Coast: First Light", "graphics", "A launch-day lighting and weather pass for the new Vice Coast with 120 FPS targets."],
      ["Ocean Drive Motors", "vehicles", "22 next-gen vehicles with animated interiors and advanced suspension."],
      ["Leonida Wildlife", "gameplay", "Adds 30 species, hunting loops and dynamic ecosystem behaviour across the state."],
      ["Club Malibu Reborn", "maps", "Rebuilds the iconic club with three floors, VIP areas and a working stage."],
      ["Dual Protagonist Extended", "modes", "New missions built around switching between both protagonists mid-heist."],
      ["Leonida Gunworks", "weapons", "Eighteen next-generation firearms with modular attachments and new recoil."]
    ]
  },
  {
    id: "counter-strike-2", name: "Counter-Strike 2", year: 2023, dev: "Valve",
    genres: "Competitive · FPS", genre: "shooter", glyph: "CS2", pop: 10, tag: "Premier",
    colors: ["#60a5fa", "#1e40af", "#22d3ee"],
    tagline: "Cleaner sightlines, sharper audio, zero compromises on competitive integrity.",
    seeds: [
      ["Dust II: Refined", "maps", "A visual remaster of Dust II with cleaner sightlines and competitive callouts."],
      ["Clean HUD 2.0", "ui", "A minimalist HUD with custom crosshairs, radar scaling and color-blind modes."],
      ["Weapon Inspect Pack", "animations", "24 new inspect animations and draw sounds for every rifle and pistol."],
      ["Mirage Night Ops", "maps", "A night variant of Mirage with rebalanced lighting and new smoke interactions."],
      ["Utility Trainer", "modes", "A practice map with lineups, smoke helpers and stats for every grenade."],
      ["Agent Skins: Neon", "skins", "Animated agent gloves, sleeves and knife finishes in six neon palettes."],
      ["Footstep Audio Overhaul", "sounds", "Directional footsteps, surface-aware mixing and clearer enemy cues."]
    ]
  },
  {
    id: "csgo", name: "CS:GO", year: 2012, dev: "Valve",
    genres: "Competitive · FPS", genre: "shooter", glyph: "GO", pop: 8, tag: "Legacy",
    colors: ["#f59e0b", "#1e3a8a", "#94a3b8"],
    tagline: "The legacy build, preserved with faithful visual and audio upgrades.",
    seeds: [
      ["CS:GO Legacy Textures", "graphics", "A faithful texture upscale that keeps the original competitive look and readability."],
      ["Danger Zone: Expanded", "modes", "Larger maps, new drones and rebalanced loot for the battle royale mode."],
      ["Classic Knife Pack", "skins", "Restores 18 legacy knife finishes with original wear patterns and float values."],
      ["Source HUD Reloaded", "ui", "The classic CS:GO HUD rebuilt with modern scaling and accessibility options."],
      ["Old Mirage", "maps", "Brings back the 2015 Mirage layout with updated lighting and collision."],
      ["Weapon Sound Restoration", "sounds", "Restores pre-2018 weapon audio for players who miss the old mix."]
    ]
  },
  {
    id: "garrys-mod", name: "Garry's Mod", year: 2006, dev: "Facepunch Studios",
    genres: "Sandbox · Physics", genre: "sandbox", glyph: "GM", pop: 8, tag: "Sandbox",
    colors: ["#94a3b8", "#1e293b", "#22d3ee"],
    tagline: "The original physics playground — now with better tools and denser worlds.",
    seeds: [
      ["Sandbox+: Build Tools", "gameplay", "Twenty new build tools, constraints and quality-of-life spawnmenu upgrades."],
      ["DarkRP: City Life", "modes", "A polished roleplay preset with jobs, economy and anti-grief systems."],
      ["Map: Neon District", "maps", "A dense cyberpunk playground with verticality, interiors and hidden secrets."],
      ["Player Model: Echo", "characters", "A fully rigged original player model with 12 outfits and face flexes."],
      ["Wiremod: Redux", "gameplay", "Modernised wiring tools with better performance and a cleaner UI."],
      ["Cinematic Camera", "ui", "Free-cam, depth of field and motion blur controls for screenshots and films."],
      ["GMod Radio+", "sounds", "A shared radio system with 40 stations, proximity chat and DJ tools."]
    ]
  },
  {
    id: "minecraft", name: "Minecraft", year: 2011, dev: "Mojang Studios",
    genres: "Sandbox · Survival", genre: "sandbox", glyph: "MC", pop: 10, tag: "Overworld",
    colors: ["#4ade80", "#15803d", "#22d3ee"],
    tagline: "Infinite worlds, deeper caves and a lighting engine that finally does them justice.",
    seeds: [
      ["Distant Horizons: Ultra", "graphics", "Streams terrain to 512 chunks with LOD meshes and almost no frame cost."],
      ["Create: Industry", "gameplay", "A factory expansion with 60 machines, trains and automated logistics."],
      ["Better Villages", "maps", "Rebuilds village generation with walls, farms, markets and night patrols."],
      ["Mob Variety", "characters", "Adds 48 mob variants with unique textures, sounds and behaviours."],
      ["Cave Sounds Reimagined", "sounds", "A new ambient soundscape for caves, oceans and deep dark biomes."],
      ["Hardcore Seasons", "modes", "A survival mode with seasons, temperature, crops and real scarcity."],
      ["Crafting Tweaks+", "ui", "Recipe book improvements, quick stacking and a searchable inventory."]
    ]
  },
  {
    id: "beamng-drive", name: "BeamNG.drive", year: 2015, dev: "BeamNG GmbH",
    genres: "Driving · Simulation", genre: "racing", glyph: "BNG", pop: 8, tag: "Soft-body",
    colors: ["#facc15", "#b45309", "#ef4444"],
    tagline: "Every crash is unique. Every panel bends. Every mod makes it hurt more.",
    seeds: [
      ["Ultra Realism Physics", "gameplay", "Retuned tire models, suspension and damage for the most realistic crashes yet."],
      ["Traffic Manager 2", "modes", "Smarter AI traffic with routes, rush hours and incident response."],
      ["Drag Strip: Midnight", "maps", "A full quarter-mile strip with staging lights, crowds and timing boards."],
      ["JDM Legends Pack", "vehicles", "16 legendary Japanese sports cars with accurate interiors and engines."],
      ["Damage Textures HD", "graphics", "High-resolution deformation, scratches and glass shards for every vehicle."],
      ["Trucking Career", "modes", "A delivery career with cargo, fuel, weigh stations and fines."],
      ["Engine Audio Suite", "sounds", "Recorded engine notes for 40 vehicles, including turbo and exhaust layers."]
    ]
  },
  {
    id: "assetto-corsa", name: "Assetto Corsa", year: 2014, dev: "Kunos Simulazioni",
    genres: "Racing · Simulation", genre: "racing", glyph: "AC", pop: 8, tag: "Track day",
    colors: ["#ef4444", "#7f1d1d", "#e2e8f0"],
    tagline: "The simulator that never stops growing — new tracks, cars and physics every season.",
    seeds: [
      ["Shutoko Revival Project", "maps", "The full Tokyo expressway loop with night traffic and 40 km of road."],
      ["GT3 2026 Season", "vehicles", "All twelve GT3 cars of the 2026 season with BoP and accurate aero."],
      ["Custom Shaders Patch: Next", "graphics", "Advanced lighting, wet weather and screen-space reflections."],
      ["Drift Academy", "modes", "A scoring-based drift school with tracks, judges and progression."],
      ["Real Mirrors", "ui", "True perspective mirrors, adjustable FOV and spotter overlays."],
      ["Tire Model X", "gameplay", "A new tire model with temperature, pressure and wear telemetry."]
    ]
  },
  {
    id: "nfs-heat", name: "Need for Speed Heat", year: 2019, dev: "Ghost Games",
    genres: "Racing · Street", genre: "racing", glyph: "HEAT", pop: 7, tag: "Palm City",
    colors: ["#a855f7", "#6d28d9", "#f472b6"],
    tagline: "Palm City after dark: hotter neon, colder cops, faster cars.",
    seeds: [
      ["Night City Heat", "graphics", "Stronger neon, wet streets and a permanent night cycle for Palm City."],
      ["Underground Legends", "vehicles", "26 tuner icons with body kits, decals and engine swap options."],
      ["Crew Wars", "modes", "Territory-based crew battles with rivals, rep and safe-house upgrades."],
      ["Cops: Heat Level 10", "gameplay", "A tougher pursuit system with roadblocks, spikes and helicopters."],
      ["Engine Swap Lab", "gameplay", "More swaps, realistic dyno curves and exhaust note previews."],
      ["Palm City Wraps", "skins", "Forty neon livery wraps with editable layers and shared presets."]
    ]
  },
  {
    id: "nfs-most-wanted", name: "Need for Speed Most Wanted", year: 2005, dev: "EA Black Box",
    genres: "Racing · Street", genre: "racing", glyph: "MW", pop: 7, tag: "Rockport",
    colors: ["#3b82f6", "#0f172a", "#fbbf24"],
    tagline: "Rockport's blacklist is back, with rain, reflections and a reason to run.",
    seeds: [
      ["Most Wanted: 4K Remaster", "graphics", "Remastered textures, reflections and a modernised lighting pipeline."],
      ["Blacklist Restored", "modes", "All fifteen blacklist rivals with original bios and reward cars."],
      ["Rockport Traffic", "gameplay", "Living traffic, roadblocks and pursuit AI that learns your routes."],
      ["BMW M3 GTR: Concours", "vehicles", "A showroom-quality M3 GTR with accurate livery and engine audio."],
      ["Pursuit Tech", "gameplay", "New pursuit breakers, spike strips and heat-level tactics for every chase."]
    ]
  },
  {
    id: "forza-horizon-5", name: "Forza Horizon 5", year: 2021, dev: "Playground Games",
    genres: "Racing · Open world", genre: "racing", glyph: "FH5", pop: 9, tag: "Mexico",
    colors: ["#22d3ee", "#4338ca", "#a3e635"],
    tagline: "Mexico at golden hour, with a festival that never packs up.",
    seeds: [
      ["Mexico: Golden Hour", "graphics", "A lighting overhaul with long shadows, heat haze and richer skies."],
      ["JDM Culture Pack", "vehicles", "30 tuner cars with widebody kits and community-tuned setups."],
      ["Horizon Street League", "modes", "A street racing ladder with crews, wagers and pink-slip events."],
      ["Rally Expansion+", "maps", "Twelve new rally stages through jungles, dunes and volcanoes."],
      ["Livery Studio Pro", "ui", "Advanced livery tools with layers, masks and shareable templates."],
      ["Livery Legends", "skins", "Thirty festival-ready livery packs from community artists."]
    ]
  },
  {
    id: "euro-truck-simulator-2", name: "Euro Truck Simulator 2", year: 2012, dev: "SCS Software",
    genres: "Driving · Simulation", genre: "racing", glyph: "ETS", pop: 7, tag: "Europe",
    colors: ["#3b82f6", "#1e3a8a", "#fbbf24"],
    tagline: "Thousands of kilometres of Europe, one careful delivery at a time.",
    seeds: [
      ["ProMods: Extended", "maps", "Adds Iceland, Ireland and the Balkans with detailed cities and roads."],
      ["Real Economy", "gameplay", "Fuel prices, tolls, salaries and used-truck depreciation."],
      ["Scania Next Gen Tuning", "vehicles", "Interior, chassis and light tuning for every Next Gen Scania."],
      ["Weather: Realtime", "graphics", "Live weather, seasons and physically based road spray."],
      ["Radio Europa+", "sounds", "120 real European radio stations with regional ads."],
      ["Fleet Paint Shop", "skins", "Thirty truck and trailer paint jobs with metallic, matte and worn finishes."]
    ]
  },
  {
    id: "american-truck-simulator", name: "American Truck Simulator", year: 2016, dev: "SCS Software",
    genres: "Driving · Simulation", genre: "racing", glyph: "ATS", pop: 6, tag: "Route 66",
    colors: ["#dc2626", "#1e3a8a", "#e2e8f0"],
    tagline: "Long highways, heavy loads and the quiet romance of the American road.",
    seeds: [
      ["Coast to Coast", "maps", "Connects the existing states with a full route to the East Coast."],
      ["Owner-Operator Career", "modes", "Buy terminals, hire drivers and manage contracts across the country."],
      ["Classic American Trucks", "vehicles", "Kenworth, Peterbilt and Freightliner classics with detailed interiors."],
      ["Desert Storm Weather", "graphics", "Dust storms, heat lightning and reactive road surfaces."],
      ["Mountain Routes", "maps", "Ten mountain passes with switchbacks, tunnels and scenic viewpoints."],
      ["Chrome & Dust", "skins", "Twenty-five classic truck paint schemes with chrome, rust and custom lettering."]
    ]
  },
  {
    id: "the-sims-4", name: "The Sims 4", year: 2014, dev: "Maxis",
    genres: "Life sim · Sandbox", genre: "sandbox", glyph: "S4", pop: 8, tag: "Willow Creek",
    colors: ["#4ade80", "#0d9488", "#f472b6"],
    tagline: "More life stages, more drama and a downtown that stays up all night.",
    seeds: [
      ["Life Stages: Expanded", "gameplay", "New toddler, teen and elder interactions with 200 new animations."],
      ["City Living: After Dark", "maps", "A new downtown district with clubs, markets and rooftop venues."],
      ["CAS: Couture", "characters", "300 high-fashion garments with custom meshes and swatches."],
      ["Build: Modernism", "maps", "A build-mode kit with modular walls, glass and lighting fixtures."],
      ["UI: Soft Refresh", "ui", "A cleaner interface, better tooltips and accessibility contrast modes."],
      ["Realistic Reactions", "animations", "Context-aware facial expressions and body language for every emotion."]
    ]
  },
  {
    id: "skyrim-special-edition", name: "Skyrim Special Edition", year: 2016, dev: "Bethesda Game Studios",
    genres: "RPG · Open world", genre: "rpg", glyph: "SR", pop: 10, tag: "Tamriel",
    colors: ["#38bdf8", "#1e3a8a", "#818cf8"],
    tagline: "The northern province, rebuilt — weather, combat and cities alike.",
    seeds: [
      ["Beyond Skyrim: Bruma", "maps", "A full quest expansion in County Bruma with 40 hours of content."],
      ["Nordic Combat", "gameplay", "Directional attacks, stamina costs and enemy poise for melee combat."],
      ["SkyUI: Modern", "ui", "A redesigned inventory, map and crafting interface with controller support."],
      ["Immersive NPCs", "characters", "1,200 new lines, schedules and relationships for vanilla NPCs."],
      ["Dragon Audio Overhaul", "sounds", "Re-recorded dragon roars, wing flaps and distant calls."],
      ["Spell Animation Pack", "animations", "New cast, charge and channel animations for all schools of magic."],
      ["Alchemy: Reforged", "gameplay", "A deep alchemy tree with 120 recipes, poisons and ingredient synergy."]
    ]
  },
  {
    id: "fallout-4", name: "Fallout 4", year: 2015, dev: "Bethesda Game Studios",
    genres: "RPG · Post-apocalypse", genre: "rpg", glyph: "F4", pop: 9, tag: "Commonwealth",
    colors: ["#84cc16", "#365314", "#f59e0b"],
    tagline: "The Commonwealth, rebuilt settlement by settlement — grimier, stranger, better.",
    seeds: [
      ["Sim Settlements 3", "gameplay", "City-building AI, settlers with jobs and fully automated settlements."],
      ["Commonwealth: 4K", "graphics", "Upscaled architecture, debris and foliage with PBR materials."],
      ["Weapon Animation Framework", "animations", "Reloads, inspection and movement animations for 60 weapons."],
      ["Diamond City Expanded", "maps", "Adds four districts, interiors and a functioning stadium market."],
      ["Companion Voices+", "characters", "Restored dialogue and new conversations for every companion."],
      ["Horror Overhaul", "modes", "A darker Commonwealth with night creatures, fog and scarcity."],
      ["Power Armor: Reloaded", "vehicles", "New frames, paints and HUD overlays for every power armor set."]
    ]
  },
  {
    id: "cyberpunk-2077", name: "Cyberpunk 2077", year: 2020, dev: "CD Projekt Red",
    genres: "Open world · RPG", genre: "open-world", glyph: "CP", pop: 10, tag: "Night City",
    colors: ["#f472b6", "#7c3aed", "#22d3ee"],
    tagline: "Night City is a promise. These mods make it keep one.",
    seeds: [
      ["Night City: Ray Reconstruction", "graphics", "Path-traced lighting, neon bounce and sharper reflections across the city."],
      ["Cyberware: Chrome", "gameplay", "Forty new cyberware implants with unique perks and animations."],
      ["Watson Districts", "maps", "Opens 30 interiors, markets and rooftop routes across Watson."],
      ["Vehicle Combat+", "gameplay", "Car chases, mounted weapons and smarter NCPD pursuit."],
      ["Braindance: Director's Cut", "modes", "New braindance sequences and an editing minigame with bonus lore."],
      ["Radio: Night FM", "sounds", "Adds 60 synthwave and industrial tracks to the radio."],
      ["Clothing: Night City", "characters", "120 lore-friendly outfits with physics and modular layers."]
    ]
  },
  {
    id: "red-dead-redemption-2", name: "Red Dead Redemption 2", year: 2018, dev: "Rockstar Studios",
    genres: "Open world · Western", genre: "open-world", glyph: "RDR", pop: 9, tag: "Frontier",
    colors: ["#f97316", "#7c2d12", "#0ea5e9"],
    tagline: "The frontier at dawn — with weather, horses and camps that remember.",
    seeds: [
      ["RDR2: Natural Vision", "graphics", "A cinematic lighting and weather overhaul for the frontier."],
      ["Camp Life Expanded", "gameplay", "Deeper camp routines, requests and gang interactions."],
      ["Horse Breeds: Complete", "vehicles", "22 additional breeds with coats, stats and bonding perks."],
      ["Blackwater Interiors", "maps", "Opens saloons, banks and shops across five towns."],
      ["Bounty Hunter: Frontier", "modes", "A bounty career with wanted boards, tracking and moral choices."],
      ["Weapon Animation Rework", "animations", "New holster, aim and reload animations for every firearm."],
      ["Frontier Sounds", "sounds", "Re-recorded wind, wildlife and camp ambience for every region."]
    ]
  },
  {
    id: "roblox", name: "Roblox", year: 2006, dev: "Roblox Corporation",
    genres: "Sandbox · UGC", genre: "sandbox", glyph: "RBX", pop: 9, tag: "Roblox",
    colors: ["#ef4444", "#1d4ed8", "#facc15"],
    tagline: "A universe of player-made worlds, now with sharper tools and bolder avatars.",
    seeds: [
      ["Neon Runner", "maps", "A high-speed obby with wall-running, checkpoints and leaderboards."],
      ["Tower Defense: Omega", "modes", "Twenty towers, boss waves and a co-op progression tree."],
      ["Avatar: Cyber Fit", "characters", "60 sci-fi accessories and layered clothing bundles."],
      ["Studio: Terrain Tools+", "gameplay", "Improved terrain brushes, biomes and lighting presets for creators."],
      ["UI Kit: Glass", "ui", "A reusable glassmorphism UI kit for Roblox Studio experiences."],
      ["Avatar: Streetwear", "skins", "Fifty layered streetwear items with custom materials and emotes."]
    ]
  },
  {
    id: "terraria", name: "Terraria", year: 2011, dev: "Re-Logic",
    genres: "Sandbox · Adventure", genre: "sandbox", glyph: "TR", pop: 8, tag: "World",
    colors: ["#4ade80", "#78350f", "#38bdf8"],
    tagline: "Dig deeper, fight harder and paint the whole world in better pixels.",
    seeds: [
      ["Calamity: Reforged", "gameplay", "A balance pass and visual update for the Calamity progression."],
      ["Thorium: Expanded", "modes", "New bosses, classes and a post-Moon Lord campaign."],
      ["Pixel Perfection+", "graphics", "A faithful texture pack with animated water and parallax."],
      ["Structured Furniture", "maps", "300 furniture pieces and modular building blocks."],
      ["Boss Health Bars", "ui", "Modern boss bars, damage meters and buff timers."],
      ["Ambient Soundscapes", "sounds", "Biome-specific ambience and dynamic weather audio."]
    ]
  },
  {
    id: "stardew-valley", name: "Stardew Valley", year: 2016, dev: "ConcernedApe",
    genres: "Life sim · Farming", genre: "sandbox", glyph: "SDV", pop: 8, tag: "Pelican Town",
    colors: ["#38bdf8", "#4338ca", "#4ade80"],
    tagline: "Pelican Town after dark — cozier farms, deeper stories, hand-painted seasons.",
    seeds: [
      ["Stardew Valley Expanded+", "maps", "New locations, NPCs and a year-three story arc."],
      ["Seasonal Art Overhaul", "graphics", "Repainted crops, buildings and portraits for all four seasons."],
      ["Automate: Deluxe", "gameplay", "Chest automation, conveyor belts and smarter sprinklers."],
      ["Romance: Extended", "characters", "New heart events, dates and dialogue for every candidate."],
      ["Farm Layout: Riverside", "maps", "A custom farm map with terraces, bridges and a working mill."]
    ]
  },
  {
    id: "half-life-2", name: "Half-Life 2", year: 2004, dev: "Valve",
    genres: "FPS · Story", genre: "shooter", glyph: "HL2", pop: 7, tag: "City 17",
    colors: ["#fb923c", "#1e293b", "#94a3b8"],
    tagline: "City 17, relit. The resistance has never looked this good.",
    seeds: [
      ["HL2: Update RTX", "graphics", "Ray-traced lighting, reflections and remastered textures for City 17."],
      ["City 17: Extended", "maps", "Restores cut streets, interiors and Combine checkpoints."],
      ["Weapon Reanimation", "animations", "Modern first-person animations for the full arsenal."],
      ["Combine AI: Tactical", "gameplay", "Squad tactics, suppression and flanking for Combine soldiers."],
      ["Ravenholm: Director's Cut", "modes", "A reworked horror chapter with new encounters and sound design."],
      ["City 17 Arsenal", "weapons", "Restores four beta weapons and adds Combine variants with new animations."]
    ]
  },
  {
    id: "portal-2", name: "Portal 2", year: 2011, dev: "Valve",
    genres: "Puzzle · Co-op", genre: "strategy", glyph: "P2", pop: 7, tag: "Aperture",
    colors: ["#38bdf8", "#0e7490", "#fb923c"],
    tagline: "Aperture Science has more test chambers. It always has more.",
    seeds: [
      ["Portal 2: Community Edition", "gameplay", "A polished community patch with workshop fixes and 60 FPS physics."],
      ["Chamber Pack: 60 Tests", "maps", "Sixty new test chambers with escalating difficulty."],
      ["Aperture: Maintenance", "maps", "An explorable maintenance wing with secrets and lore."],
      ["GLaDOS: Remastered Audio", "sounds", "Restored lines, cleaner mixing and new ambient tracks."],
      ["Co-op: Infinite", "modes", "Endless cooperative chambers with randomized elements."]
    ]
  },
  {
    id: "left-4-dead-2", name: "Left 4 Dead 2", year: 2009, dev: "Valve",
    genres: "Co-op · Horror", genre: "horror", glyph: "L4D", pop: 7, tag: "Zombie",
    colors: ["#ef4444", "#14532d", "#94a3b8"],
    tagline: "Four survivors, endless hordes and a director that never plays fair.",
    seeds: [
      ["L4D2: Cinematic Lighting", "graphics", "Dynamic shadows, fog and film grain for every campaign."],
      ["Versus: Balance+", "gameplay", "Weapon, tank and special infected balance for competitive play."],
      ["Campaign: Dead Coast", "maps", "A five-map campaign along a flooded Gulf coast."],
      ["Survivor Roster+", "characters", "Eight new survivors with voice lines and outfits."],
      ["Horde Director 2.0", "modes", "Adaptive AI director with new events and pacing."],
      ["Weapon Sounds: Remastered", "sounds", "Re-recorded gunfire, reloads and infected audio."]
    ]
  },
  {
    id: "team-fortress-2", name: "Team Fortress 2", year: 2007, dev: "Valve",
    genres: "Class-based · FPS", genre: "shooter", glyph: "TF2", pop: 7, tag: "2Fort",
    colors: ["#ef4444", "#1d4ed8", "#facc15"],
    tagline: "Nine classes, two teams and a hat economy that defies explanation.",
    seeds: [
      ["TF2: High Res", "graphics", "Upscaled textures, improved models and cleaner lighting."],
      ["Weapon Balance: Community", "gameplay", "A community-tested balance pass for every class."],
      ["MvM: Endless", "modes", "Endless Mann vs Machine waves with escalating upgrades."],
      ["Cosmetic: Retro Pack", "skins", "Forty retro-themed cosmetics and warpaints."],
      ["HUD: Minimal", "ui", "A clean competitive HUD with custom crosshairs and damage numbers."],
      ["War Paint: Classics", "skins", "Restores 24 classic war paints with original wear tiers and inspect animations."]
    ]
  },
  {
    id: "payday-2", name: "PAYDAY 2", year: 2013, dev: "Overkill Software",
    genres: "Co-op · Heist", genre: "shooter", glyph: "PD2", pop: 7, tag: "Heist",
    colors: ["#f43f5e", "#1e1b4b", "#e2e8f0"],
    tagline: "Put on the mask. The score is bigger, the cops are smarter, the music hits harder.",
    seeds: [
      ["PAYDAY 2: Re-Infamy", "gameplay", "A full progression rework with new skill trees and perk decks."],
      ["Heist: Midnight Mint", "maps", "A multi-stage bank heist with stealth and loud routes."],
      ["Weapon Pack: Precision", "weapons", "12 marksman rifles and SMGs with custom mods."],
      ["Loud: Dynamic Assault", "modes", "Adaptive police waves, negotiators and escape variants."],
      ["Mask: Neon Collection", "skins", "30 neon masks and glove skins."],
      ["Soundtrack: Encore", "sounds", "Twelve new tracks and a dynamic combat mix."]
    ]
  },
  {
    id: "teardown", name: "Teardown", year: 2020, dev: "Tuxedo Labs",
    genres: "Sandbox · Physics", genre: "sandbox", glyph: "TD", pop: 6, tag: "Voxel",
    colors: ["#facc15", "#0e7490", "#94a3b8"],
    tagline: "Fully destructible worlds. Every wall is an invitation.",
    seeds: [
      ["Teardown: Ray Tracing Ultra", "graphics", "Higher resolution voxels, soft shadows and better smoke."],
      ["Sandbox: City Builder", "modes", "Build and destroy a persistent city with save states."],
      ["Vehicle Sandbox+", "vehicles", "Twenty vehicles with working suspensions and explosives."],
      ["Campaign: Heist City", "maps", "A new six-mission campaign across a dense downtown."],
      ["Tool: Physics Gun+", "gameplay", "A stronger physics gun with weld, freeze and scale modes."],
      ["Demolition Pack", "weapons", "Remote charges, a handheld wrecking ball and eight new destruction tools."]
    ]
  },
  {
    id: "project-zomboid", name: "Project Zomboid", year: 2013, dev: "The Indie Stone",
    genres: "Survival · Horror", genre: "survival", glyph: "PZ", pop: 7, tag: "Knox County",
    colors: ["#84cc16", "#3f3f1f", "#dc2626"],
    tagline: "This is how you died — but with better lighting and 800 new recipes.",
    seeds: [
      ["Project Zomboid: 4K Rebuild", "graphics", "Remastered tiles, characters and lighting for the Knox Event."],
      ["Hydrocraft: Reforged", "gameplay", "A modernised crafting expansion with 800 recipes."],
      ["Louisville: After the Fall", "maps", "Expanded Louisville with interiors and survivor camps."],
      ["Vehicle: Wrecked", "vehicles", "Forty vehicles with damage, towing and repair systems."],
      ["Zombie AI: Horde", "modes", "Migration hordes, noise propagation and smarter pathing."],
      ["UI: Survivor", "ui", "A cleaner inventory, health panel and map interface."]
    ]
  },
  {
    id: "valheim", name: "Valheim", year: 2021, dev: "Iron Gate Studio",
    genres: "Survival · Co-op", genre: "survival", glyph: "VH", pop: 8, tag: "Valheim",
    colors: ["#2dd4bf", "#115e59", "#a3e635"],
    tagline: "Sail further, build higher and forge a legend the gods can hear.",
    seeds: [
      ["Valheim: Ashlands+", "maps", "Expands the Ashlands with fortresses and fire giants."],
      ["Building: Unlimited", "gameplay", "Free building, structural integrity toggles and 200 new pieces."],
      ["Creature Reskins", "characters", "High-resolution creature models and trophies."],
      ["Sailing: Improved", "vehicles", "Better boat physics, wind UI and cargo storage."],
      ["Combat: Stagger", "gameplay", "New parry windows, poise and weapon movesets."]
    ]
  },
  {
    id: "ark-survival-evolved", name: "ARK: Survival Evolved", year: 2017, dev: "Studio Wildcard",
    genres: "Survival · Dinosaurs", genre: "survival", glyph: "ARK", pop: 7, tag: "The Island",
    colors: ["#2dd4bf", "#0f766e", "#f97316"],
    tagline: "Tame the impossible, build the absurd and survive the island.",
    seeds: [
      ["ARK: 4K Reborn", "graphics", "High-resolution creatures, terrain and foliage."],
      ["Creature Roster+", "characters", "Twelve new tameable creatures with saddles and abilities."],
      ["Primitive+: Reforged", "modes", "A survival mode without tek, focused on crafting and tribes."],
      ["Building: Castles", "maps", "Modular castle pieces, gates and siege weapons."],
      ["Dino AI: Wild", "gameplay", "Herd behaviour, territory and migration patterns."],
      ["UI: Arkitect", "ui", "A cleaner inventory, tame tracker and map."]
    ]
  },
  {
    id: "dayz", name: "DayZ", year: 2018, dev: "Bohemia Interactive",
    genres: "Survival · Horror", genre: "survival", glyph: "DZ", pop: 7, tag: "Chernarus",
    colors: ["#a3e635", "#1e293b", "#ef4444"],
    tagline: "Chernarus is quiet. That is never a good sign.",
    seeds: [
      ["DayZ: Reforged", "graphics", "Remastered Chernarus with denser forests and realistic lighting."],
      ["Namalsk: Expanded", "maps", "New locations, bunkers and weather events on Namalsk."],
      ["Weapons: Classic", "weapons", "Twelve classic firearms with attachment support."],
      ["Base Building: Fortify", "gameplay", "Locks, gates, traps and modular walls."],
      ["Zombie: Nightfall", "modes", "Night-focused infected with hordes and dark interiors."],
      ["Survival: Realism", "gameplay", "Temperature, nutrition, disease and stamina rework."]
    ]
  },
  {
    id: "elden-ring", name: "Elden Ring", year: 2022, dev: "FromSoftware",
    genres: "RPG · Soulslike", genre: "rpg", glyph: "ER", pop: 9, tag: "Lands Between",
    colors: ["#fbbf24", "#422006", "#a3a3a3"],
    tagline: "The Lands Between, reforged — sharper grace, stranger dungeons and builds that finally work."
  },
  {
    id: "baldurs-gate-3", name: "Baldur's Gate 3", year: 2023, dev: "Larian Studios",
    genres: "RPG · Turn-based", genre: "rpg", glyph: "BG3", pop: 9, tag: "Faerûn",
    colors: ["#a855f7", "#312e81", "#f43f5e"],
    tagline: "Faerûn after the credits roll — new classes, deeper companions and a thousand more bad ideas."
  },
  {
    id: "starfield", name: "Starfield", year: 2023, dev: "Bethesda Game Studios",
    genres: "RPG · Sci-fi", genre: "rpg", glyph: "SF", pop: 8, tag: "Settled Systems",
    colors: ["#60a5fa", "#1e1b4b", "#f97316"],
    tagline: "A thousand planets, one better ship. Rebuilt spaceflight, denser cities and real exploration."
  },
  {
    id: "the-witcher-3", name: "The Witcher 3", year: 2015, dev: "CD Projekt Red",
    genres: "RPG · Fantasy", genre: "rpg", glyph: "W3", pop: 9, tag: "Velen",
    colors: ["#fbbf24", "#78350f", "#2dd4bf"],
    tagline: "Velen in the rain, Skellige in the storm — the Continent with modern lighting and combat."
  },
  {
    id: "hogwarts-legacy", name: "Hogwarts Legacy", year: 2023, dev: "Avalanche Software",
    genres: "RPG · Adventure", genre: "rpg", glyph: "HL", pop: 8, tag: "Hogwarts",
    colors: ["#fbbf24", "#1e3a8a", "#a78bfa"],
    tagline: "The castle after dark — richer spells, denser halls and secrets the map never showed."
  },
  {
    id: "dark-souls-3", name: "Dark Souls III", year: 2016, dev: "FromSoftware",
    genres: "RPG · Soulslike", genre: "rpg", glyph: "DS3", pop: 8, tag: "Lothric",
    colors: ["#f59e0b", "#292524", "#94a3b8"],
    tagline: "Lothric burns again. New weapons, restored areas and bosses tuned for returning Ashen Ones."
  },
  {
    id: "cities-skylines-2", name: "Cities: Skylines II", year: 2023, dev: "Colossal Order",
    genres: "Strategy · City builder", genre: "strategy", glyph: "CS2", pop: 7, tag: "City builder",
    colors: ["#38bdf8", "#0c4a6e", "#a3e635"],
    tagline: "Build up, build down, build weird. Denser downtowns and transit that finally makes sense."
  },
  {
    id: "factorio", name: "Factorio", year: 2020, dev: "Wube Software",
    genres: "Strategy · Automation", genre: "strategy", glyph: "FAC", pop: 8, tag: "Nauvis",
    colors: ["#f97316", "#1c1917", "#38bdf8"],
    tagline: "The factory must grow — deeper veins, smarter logistics and one more unnecessary train."
  },
  {
    id: "palworld", name: "Palworld", year: 2024, dev: "Pocketpair",
    genres: "Survival · Creature collector", genre: "survival", glyph: "PW", pop: 9, tag: "Palpagos",
    colors: ["#38bdf8", "#15803d", "#fbbf24"],
    tagline: "Palpagos with more pals, harder bases and automation that respects your weekend."
  },
  {
    id: "silent-hill-2-remake", name: "Silent Hill 2 Remake", year: 2024, dev: "Bloober Team",
    genres: "Horror · Survival", genre: "horror", glyph: "SH2", pop: 8, tag: "Silent Hill",
    colors: ["#94a3b8", "#1e293b", "#ef4444"],
    tagline: "The fog is thicker now. Rebuilt tension, restored sound design and new reasons to look back."
  },
  {
    id: "doom-eternal", name: "DOOM Eternal", year: 2020, dev: "id Software",
    genres: "Shooter · FPS", genre: "shooter", glyph: "DE", pop: 8, tag: "Hell",
    colors: ["#f97316", "#7f1d1d", "#facc15"],
    tagline: "Rip and tear, but louder. New arenas, heavier riffs and a slayer that never touches the floor."
  },
  {
    id: "total-war-warhammer-3", name: "Total War: Warhammer III", year: 2022, dev: "Creative Assembly",
    genres: "Strategy · Warhammer", genre: "strategy", glyph: "TW3", pop: 7, tag: "Warhammer",
    colors: ["#a855f7", "#1e1b4b", "#fbbf24"],
    tagline: "Immortal Empires, rebalanced — new factions, bolder campaigns and battles worth the load time."
  }
];

/* --------------------------- catalogue builder --------------------------- */

const GAME_ALIASES = {
  "gta-san-andreas": "gta sa san andreas",
  "gta-vice-city": "gta vc vice city",
  "gta-iii": "gta 3 iii liberty city",
  "gta-iv": "gta 4 iv liberty city",
  "gta-v": "gta 5 v grand theft auto los santos",
  "gta-vi": "gta 6 vi grand theft auto vice coast leonida",
  "counter-strike-2": "cs2 csgo counter strike",
  "csgo": "cs go csgo counter strike global offensive",
  "garrys-mod": "gmod garry mod",
  "beamng-drive": "beam ng drive",
  "assetto-corsa": "ac assetto",
  "nfs-heat": "nfs need for speed heat",
  "nfs-most-wanted": "nfs mw need for speed most wanted",
  "forza-horizon-5": "fh5 forza horizon",
  "euro-truck-simulator-2": "ets2 euro truck",
  "american-truck-simulator": "ats american truck",
  "the-sims-4": "sims 4 sims4",
  "skyrim-special-edition": "skyrim tes5 the elder scrolls",
  "fallout-4": "fo4 fallout",
  "cyberpunk-2077": "cyberpunk cp2077 night city",
  "red-dead-redemption-2": "rdr2 red dead redemption",
  "roblox": "roblox studio",
  "terraria": "terraria",
  "stardew-valley": "stardew valley pelican town",
  "half-life-2": "hl2 half life",
  "portal-2": "portal 2 aperture",
  "left-4-dead-2": "l4d2 left for dead",
  "team-fortress-2": "tf2 team fortress",
  "payday-2": "payday 2 heist",
  "teardown": "teardown voxel",
  "project-zomboid": "pz project zomboid knox",
  "valheim": "valheim viking",
  "ark-survival-evolved": "ark survival evolved dinosaur",
  "dayz": "dayz chernarus",
  "elden-ring": "elden ring er lands between fromsoftware",
  "baldurs-gate-3": "baldurs gate 3 bg3 faerun larian",
  "starfield": "starfield bethesda settled systems",
  "the-witcher-3": "witcher 3 wild hunt geralt the witcher",
  "hogwarts-legacy": "hogwarts legacy harry potter",
  "dark-souls-3": "dark souls 3 ds3 lothric",
  "cities-skylines-2": "cities skylines 2 cs2 city builder",
  "factorio": "factorio factory automation",
  "palworld": "palworld pals palpagos",
  "silent-hill-2-remake": "silent hill 2 sh2 remake",
  "doom-eternal": "doom eternal slayer hell",
  "total-war-warhammer-3": "total war warhammer 3 tw wh3 immortal empires"
};

GAMES.forEach((g) => { g.alias = GAME_ALIASES[g.id] || ""; });

(function buildCatalog() {
  const TODAY = new Date(2026, 11, 13);

  const TYPE_TAGS = {
    graphics: ["Graphics", "4K", "ENB", "Lighting", "ReShade"],
    vehicles: ["Vehicles", "Cars", "Physics", "Handling", "Liveries"],
    weapons: ["Weapons", "Guns", "Melee", "Balance", "Attachments"],
    maps: ["Maps", "World", "Interiors", "Quests", "Exploration"],
    skins: ["Skins", "Finishes", "Viewmodel", "Cosmetics", "Weapons"],
    characters: ["Characters", "NPC", "Outfits", "Faces", "Voiced"],
    ui: ["UI", "HUD", "Accessibility", "Icons", "QoL"],
    sounds: ["Audio", "Music", "SFX", "Voice", "Ambience"],
    animations: ["Animations", "Movement", "Combat", "Idle", "Physics"],
    gameplay: ["Gameplay", "Balance", "Crafting", "Progression", "AI"],
    modes: ["Game Modes", "Co-op", "Horde", "Sandbox", "Challenges"]
  };

  const TYPE_EXTRA = {
    graphics: "Ships with 4K, 2K and performance presets so it scales from a laptop to a flagship GPU.",
    vehicles: "Handling is tuned for keyboard, controller and wheel, with a full setup guide in the README.",
    weapons: "Every weapon is balanced against the base arsenal and tested in both PvE and PvP.",
    maps: "The new locations are stitched into the world with working doors, loot and navigation.",
    skins: "All cosmetics are client-side friendly and keep hitboxes and visibility untouched.",
    characters: "Models are fully rigged, lip-synced and compatible with existing save files.",
    ui: "The interface supports ultrawide screens, controller input and colour-blind palettes.",
    sounds: "Mixed in 7.1 with distance attenuation and an optional dynamic range preset.",
    animations: "Animations blend with the vanilla state machine and support first and third person.",
    gameplay: "Systems are modular, so you can enable only the parts you want in the config.",
    modes: "The mode includes its own lobby, progression and host settings for private sessions."
  };

  const SIZE_POOL = {
    graphics: ["2.4 GB", "4.8 GB", "6.1 GB", "9.2 GB", "12.4 GB"],
    vehicles: ["480 MB", "1.1 GB", "1.8 GB", "2.6 GB", "3.4 GB"],
    weapons: ["180 MB", "320 MB", "640 MB", "1.2 GB", "1.9 GB"],
    maps: ["1.1 GB", "2.8 GB", "4.2 GB", "6.7 GB", "9.4 GB"],
    skins: ["90 MB", "240 MB", "480 MB", "760 MB", "1.4 GB"],
    characters: ["120 MB", "350 MB", "820 MB", "1.6 GB", "2.4 GB"],
    ui: ["12 MB", "28 MB", "64 MB", "140 MB", "260 MB"],
    sounds: ["80 MB", "160 MB", "420 MB", "680 MB", "980 MB"],
    animations: ["40 MB", "95 MB", "220 MB", "380 MB", "720 MB"],
    gameplay: ["90 MB", "210 MB", "480 MB", "1.1 GB", "2.2 GB"],
    modes: ["180 MB", "420 MB", "850 MB", "1.6 GB", "3.2 GB"]
  };

  const GLYPHS = ["✦", "◈", "✧", "⟡", "❖", "✷", "◉", "⬢", "☾", "✶"];

  function hash(text) {
    let h = 2166136261;
    for (let i = 0; i < text.length; i++) {
      h ^= text.charCodeAt(i);
      h = Math.imul(h, 16777619);
    }
    return h >>> 0;
  }

  function slug(text) {
    return text
      .toLowerCase()
      .replace(/['’]/g, "")
      .replace(/[^a-z0-9]+/g, "-")
      .replace(/^-+|-+$/g, "");
  }

  function relative(days) {
    if (days <= 0) return "today";
    if (days === 1) return "yesterday";
    if (days < 7) return days + " days ago";
    if (days < 14) return "1 week ago";
    if (days < 30) return Math.floor(days / 7) + " weeks ago";
    if (days < 60) return "1 month ago";
    return Math.floor(days / 30) + " months ago";
  }

  function publishedDate(days) {
    const d = new Date(TODAY);
    d.setDate(d.getDate() - days);
    return d.toLocaleDateString("en-US", { month: "short", day: "numeric", year: "numeric" });
  }

  const usedIds = new Set(MODS.map((m) => m.id));
  const rotations = [[0, 1, 2], [1, 2, 0], [2, 0, 1], [0, 2, 1]];

  GAMES.forEach((game) => {
    const seeds = game.seeds || [];
    seeds.forEach((seed) => {
      const [title, typeId, blurb] = seed;
      const h = hash(game.id + "::" + title);
      const palette = rotations[h % rotations.length].map((i) => game.colors[i]);
      let id = slug(title);
      if (usedIds.has(id)) {
        let n = 2;
        while (usedIds.has(id + "-" + n)) n++;
        id = id + "-" + n;
      }
      usedIds.add(id);

      const typeBoost = { graphics: 1.15, vehicles: 1.0, weapons: 1.05, maps: 0.95, skins: 1.25, characters: 0.9, ui: 0.55, sounds: 0.6, animations: 0.65, gameplay: 0.8, modes: 0.75 }[typeId] || 1;
      const downloads = Math.max(12000, Math.round((0.16 + (h % 64) / 100) * game.pop * 240000 * typeBoost));
      const updatedDays = h % 36;
      const publishedDays = updatedDays + 60 + (h % 380);
      const tagPool = TYPE_TAGS[typeId];
      const tags = [tagPool[h % tagPool.length], tagPool[(h + 2) % tagPool.length], game.tag];
      const premium = h % 100 < 24;

      MODS.push({
        id,
        title,
        game: game.name,
        gameId: game.id,
        category: game.genre,
        type: typeId,
        authorId: AUTHORS[h % AUTHORS.length].id,
        downloads,
        likes: Math.round(downloads * (0.02 + (h % 25) / 1000)),
        rating: Number((4.2 + (h % 8) / 10).toFixed(1)),
        reviews: Math.max(80, Math.round(downloads * (0.003 + (h % 20) / 10000))),
        version: `${1 + ((h >> 2) % 5)}.${(h >> 4) % 12}.${(h >> 6) % 9}`,
        size: SIZE_POOL[typeId][h % 5],
        updated: relative(updatedDays),
        updatedDays,
        published: publishedDate(publishedDays),
        publishedDays,
        tags: [...new Set(tags)],
        glyph: GLYPHS[h % GLYPHS.length],
        colors: palette,
        blurb,
        description: `${blurb} ${TYPE_EXTRA[typeId]} Tested on ${game.name}'s latest patch and verified on a clean save.`,
        featured: false,
        premium,
        price: premium ? "premium" : "free"
      });
    });
  });

  /* types for the hand-written launch mods */
  const EXISTING_TYPES = {
    "neon-drift-overhaul": "vehicles",
    "ashen-realms": "maps",
    "winds-of-the-north": "graphics",
    "vice-reborn": "maps",
    "verdant-horizons": "graphics",
    "astral-arsenal": "gameplay",
    "quantum-systems": "gameplay",
    "kaer-morhen-reforged": "maps",
    "ancient-runes": "gameplay",
    "moonlit-farm": "gameplay",
    "frontier-skies": "graphics",
    "rust-and-radiance": "graphics",
    "abyssal-echo": "maps",
    "neon-district": "maps",
    "deep-core": "gameplay",
    "prism-skins": "skins",
    "astral-pals": "characters",
    "phantom-protocol": "graphics",
    "void-arena": "modes",
    "aurora-circuit": "maps",
    "runic-smith": "gameplay",
    "emberfall-tactics": "modes"
  };

  ["prism-skins", "void-arena", "emberfall-tactics"].forEach((id) => {
    const m = getMod(id);
    if (m) {
      m.price = "premium";
      m.premium = true;
    }
  });

  MODS.forEach((m) => {
    if (!m.type) m.type = EXISTING_TYPES[m.id] || "gameplay";
    const game = GAMES.find((g) => g.name === m.game);
    if (game) m.gameId = game.id;
    if (!m.published) {
      const h = hash(m.id);
      const days = (m.updatedDays || 0) + 60 + (h % 300);
      m.publishedDays = days;
      m.published = publishedDate(days);
    }
    if (m.premium === undefined) m.premium = m.price === "premium";
  });

  GAMES.forEach((g) => {
    g.modCount = MODS.filter((m) => m.gameId === g.id).length;
    g.downloads = MODS.filter((m) => m.gameId === g.id).reduce((sum, m) => sum + m.downloads, 0);
    delete g.seeds;
  });

  window.MODVERSE_TOTALS = {
    mods: MODS.length,
    games: GAMES.length,
    types: MOD_TYPES.length
  };
})();

/* ------------------------------- helpers ------------------------------- */

const GAME_NAMES = [...new Set(MODS.map((m) => m.game))].sort((a, b) => a.localeCompare(b));

function getGame(id) {
  return GAMES.find((g) => g.id === id);
}

function getGameByName(name) {
  return GAMES.find((g) => g.name === name);
}

function getType(id) {
  return MOD_TYPES.find((t) => t.id === id);
}

function gameMods(gameId) {
  return MODS.filter((m) => m.gameId === gameId);
}

function topGames(limit = 10) {
  return [...GAMES].sort((a, b) => b.modCount - a.modCount || b.downloads - a.downloads).slice(0, limit);
}
