/* ==========================================================================
   MODVERSE — creator profiles
   Editorial bios and social handles for the fictional creator roster.
   ========================================================================== */

(function () {
  const PROFILES = {
    novaforge: {
      handle: "@novaforge",
      location: "Reykjavík, Iceland",
      joined: "March 2019",
      bio: "Worldbuilder, systems designer and the person responsible for half the map expansions you have installed. NovaForge builds RPG worlds with a small distributed team and an unhealthy obsession with lore continuity.",
      socials: { x: "@novaforge", discord: "novaforge", youtube: "@NovaForgeDev" },
      badges: ["Top 1% creator", "Verified studio", "6 years on MODVERSE"]
    },
    kurodev: {
      handle: "@kurodev",
      location: "Osaka, Japan",
      joined: "November 2018",
      bio: "Open-world and horror specialist. KuroDev ships atmospheric overhauls that make familiar cities feel unsafe again — volumetric fog, reactive AI and sound design that lives in your head rent-free.",
      socials: { x: "@kuro_dev", discord: "kurodev", youtube: "@KuroDevLab" },
      badges: ["Hall of Fame", "Verified creator", "7 years on MODVERSE"]
    },
    lunarix: {
      handle: "@lunarix",
      location: "Milan, Italy",
      joined: "June 2020",
      bio: "Character artist and animation director. Lunarix leads a five-person art collective focused on expressive faces, hand-made outfits and magic systems that look as good in motion as they do in screenshots.",
      socials: { x: "@lunarixart", discord: "lunarix", youtube: "@LunarixStudio" },
      badges: ["Editor's choice", "Verified creator", "4 years on MODVERSE"]
    },
    vileworks: {
      handle: "@vileworks",
      location: "Austin, USA",
      joined: "February 2017",
      bio: "Environment overhauls with teeth. VileWorks rebuilds industrial districts, storm drains and forgotten corners of open worlds, then fills them with lighting, props and stories that were cut from the retail release.",
      socials: { x: "@vileworks", discord: "vileworks", youtube: "@VileWorks" },
      badges: ["Veteran creator", "Verified studio", "8 years on MODVERSE"]
    },
    driftline: {
      handle: "@driftline",
      location: "Barcelona, Spain",
      joined: "August 2021",
      bio: "Vehicle physics engineer by day, street-racing archivist by night. Driftline hand-tunes every chassis, records every exhaust note and refuses to ship a car that does not feel alive at the limit.",
      socials: { x: "@driftline", discord: "driftline", youtube: "@DriftlineGarage" },
      badges: ["Rising star", "Verified creator", "3 years on MODVERSE"]
    },
    pixelwitch: {
      handle: "@pixelwitch",
      location: "Seoul, South Korea",
      joined: "April 2019",
      bio: "Sandbox and cozy-game specialist. PixelWitch makes small worlds feel enormous: villages with routines, farms with seasons and creatures with personalities. The most downloaded comfort mods on the platform.",
      socials: { x: "@pixelwitch", discord: "pixelwitch", youtube: "@PixelWitchPlays" },
      badges: ["Community favourite", "Verified creator", "6 years on MODVERSE"]
    },
    aetherlabs: {
      handle: "@aetherlabs",
      location: "Berlin, Germany",
      joined: "January 2022",
      bio: "A four-person interface and rendering lab. AetherLabs builds HUD systems, accessibility suites and lighting pipelines that make games readable without making them ugly.",
      socials: { x: "@aetherlabs", discord: "aetherlabs", youtube: "@AetherLabs" },
      badges: ["Tech partner", "Verified studio", "2 years on MODVERSE"]
    },
    r3mna: {
      handle: "@r3mna",
      location: "Warsaw, Poland",
      joined: "September 2020",
      bio: "Competitive skins, visual FX and esports-ready cosmetics. R3mna works with tournament players to keep every finish clean, readable and safe for ranked play.",
      socials: { x: "@r3mna", discord: "r3mna", youtube: "@R3mnaFX" },
      badges: ["Esports approved", "Verified creator", "4 years on MODVERSE"]
    }
  };

  AUTHORS.forEach((author) => {
    Object.assign(author, PROFILES[author.id] || {});
    if (!author.bio) {
      author.bio = `${author.name} is a MODVERSE creator focused on ${author.role.toLowerCase()}.`;
    }
    if (!author.handle) author.handle = "@" + author.id;
    if (!author.location) author.location = "Remote";
    if (!author.joined) author.joined = "2020";
    if (!author.socials) author.socials = { x: "@" + author.id, discord: author.id, youtube: "" };
    if (!author.badges) author.badges = ["Verified creator"];
  });
})();
