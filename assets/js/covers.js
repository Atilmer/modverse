/* ==========================================================================
   MODVERSE — game cover artwork
   Classic box art for every library. Local files keep the demo fast and
   self-contained; wide variants are used for hero banners.
   ========================================================================== */

(function () {
  const COVERS = {
    "gta-san-andreas": "gta-san-andreas",
    "gta-vice-city": "gta-vice-city",
    "gta-iii": "gta-iii",
    "gta-iv": "gta-iv",
    "gta-v": "gta-v",
    "gta-vi": "gta-vi",
    "counter-strike-2": "counter-strike-2",
    "csgo": "csgo",
    "garrys-mod": "garrys-mod",
    "minecraft": "minecraft",
    "beamng-drive": "beamng-drive",
    "assetto-corsa": "assetto-corsa",
    "nfs-heat": "nfs-heat",
    "nfs-most-wanted": "nfs-most-wanted",
    "forza-horizon-5": "forza-horizon-5",
    "euro-truck-simulator-2": "euro-truck-simulator-2",
    "american-truck-simulator": "american-truck-simulator",
    "the-sims-4": "the-sims-4",
    "skyrim-special-edition": "skyrim-special-edition",
    "fallout-4": "fallout-4",
    "cyberpunk-2077": "cyberpunk-2077",
    "red-dead-redemption-2": "red-dead-redemption-2",
    "roblox": "roblox",
    "terraria": "terraria",
    "stardew-valley": "stardew-valley",
    "half-life-2": "half-life-2",
    "portal-2": "portal-2",
    "left-4-dead-2": "left-4-dead-2",
    "team-fortress-2": "team-fortress-2",
    "payday-2": "payday-2",
    "teardown": "teardown",
    "project-zomboid": "project-zomboid",
    "valheim": "valheim",
    "ark-survival-evolved": "ark-survival-evolved",
    "dayz": "dayz",
    "elden-ring": "elden-ring",
    "baldurs-gate-3": "baldurs-gate-3",
    "starfield": "starfield",
    "the-witcher-3": "the-witcher-3",
    "hogwarts-legacy": "hogwarts-legacy",
    "dark-souls-3": "dark-souls-3",
    "cities-skylines-2": "cities-skylines-2",
    "factorio": "factorio",
    "palworld": "palworld",
    "silent-hill-2-remake": "silent-hill-2-remake",
    "doom-eternal": "doom-eternal",
    "total-war-warhammer-3": "total-war-warhammer-3"
  };

  const WEBP = new Set(["gta-vi", "nfs-most-wanted"]);

  GAMES.forEach((game) => {
    const file = COVERS[game.id];
    if (!file) return;
    const ext = WEBP.has(file) ? "webp" : "jpg";
    game.cover = `assets/img/games/${file}.${ext}`;
    game.wide = `assets/img/games/wide/${file}.jpg`;
  });
})();
