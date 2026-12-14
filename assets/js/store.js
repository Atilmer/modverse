/* ==========================================================================
   MODVERSE — browser store
   Demo persistence for accounts, profiles, uploads, favorites, comments,
   ratings, follows, notifications and Premium state.
   Loaded after data.js + games-data.js + covers.js, before ui.js.
   ========================================================================== */

const MVStore = (() => {
  const KEYS = {
    mods: "modverse.userMods.v1",
    premium: "modverse.premium.v1",
    favorites: "modverse.favorites.v1",
    comments: "modverse.comments.v1",
    users: "modverse.users.v1",
    session: "modverse.session.v1",
    notifications: "modverse.notifications.v1",
    ratings: "modverse.ratings.v1",
    follows: "modverse.follows.v1",
    seeded: "modverse.seeded.v1"
  };

  const USER_AUTHOR = {
    id: "demo-creator",
    name: "Guest creator",
    real: "Not signed in",
    role: "Community creator",
    mods: 0,
    downloads: 0,
    followers: 0,
    rank: 99,
    colors: ["#8b5cf6", "#22d3ee"],
    avatar: "",
    handle: "@guest",
    location: "Browser only",
    joined: "Today",
    bio: "Publish a mod to claim your creator profile.",
    socials: {},
    badges: ["Demo creator"],
    isUser: true
  };

  const read = (key, fallback) => {
    try {
      const raw = window.localStorage.getItem(key);
      return raw ? JSON.parse(raw) : fallback;
    } catch (err) {
      return fallback;
    }
  };

  const write = (key, value) => {
    try {
      window.localStorage.setItem(key, JSON.stringify(value));
      return true;
    } catch (err) {
      return false;
    }
  };

  const slug = (text) =>
    String(text || "")
      .toLowerCase()
      .replace(/['’]/g, "")
      .replace(/[^a-z0-9]+/g, "-")
      .replace(/^-+|-+$/g, "")
      .slice(0, 54);

  const escapeHTML = (value) =>
    String(value == null ? "" : value).replace(/[&<>"']/g, (ch) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[ch]));

  const hashPassword = (password) => {
    let h = 2166136261;
    const text = "modverse::" + String(password);
    for (let i = 0; i < text.length; i++) {
      h ^= text.charCodeAt(i);
      h = Math.imul(h, 16777619);
    }
    return (h >>> 0).toString(36);
  };

  const notifyUI = (name) => {
    try {
      window.dispatchEvent(new CustomEvent(name));
    } catch (err) {
      /* ignore */
    }
  };

  const todayLabel = () =>
    new Date().toLocaleDateString("en-US", { month: "short", day: "numeric", year: "numeric" });

  const PALETTES = [
    ["#8b5cf6", "#22d3ee"],
    ["#f472b6", "#8b5cf6"],
    ["#34d399", "#0ea5e9"],
    ["#fbbf24", "#f97316"],
    ["#60a5fa", "#a78bfa"],
    ["#22d3ee", "#6366f1"]
  ];

  const colorsFor = (text) => {
    let h = 0;
    for (let i = 0; i < String(text).length; i++) h = (h * 31 + String(text).charCodeAt(i)) >>> 0;
    return PALETTES[h % PALETTES.length];
  };

  function uniqueId(base) {
    let id = slug(base) || "community-mod";
    if (!MODS.some((m) => m.id === id)) return id;
    let n = 2;
    while (MODS.some((m) => m.id === `${id}-${n}`)) n++;
    return `${id}-${n}`;
  }

  /* -------------------------------- accounts -------------------------------- */

  function readUsers() {
    const list = read(KEYS.users, []);
    return Array.isArray(list) ? list : [];
  }

  function writeUsers(list) {
    write(KEYS.users, list);
    notifyUI("mv:auth");
  }

  function publicUser(user) {
    if (!user) return null;
    const copy = { ...user };
    delete copy.password;
    return copy;
  }

  function sessionId() {
    const id = read(KEYS.session, "");
    return typeof id === "string" ? id : "";
  }

  function currentUser() {
    const id = sessionId();
    if (!id) return null;
    return publicUser(readUsers().find((u) => u.id === id)) || null;
  }

  function login(email, password) {
    const mail = String(email || "").trim().toLowerCase();
    const user = readUsers().find((u) => u.email === mail);
    if (!user) return { ok: false, error: "No account found for that email address." };
    if (user.password !== hashPassword(password)) return { ok: false, error: "That password is incorrect. Try again." };
    write(KEYS.session, user.id);
    if (user.email === "demo@modverse.gg") seedDemoActivity(user.id);
    notifyUI("mv:auth");
    return { ok: true, user: publicUser(user) };
  }

  function register(data) {
    const email = String(data.email || "").trim().toLowerCase();
    const nickname = String(data.nickname || "").trim().replace(/\s+/g, " ").slice(0, 28);
    const password = String(data.password || "");
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) return { ok: false, error: "Enter a valid email address." };
    if (nickname.length < 2) return { ok: false, error: "Your nickname needs at least 2 characters." };
    if (password.length < 6) return { ok: false, error: "Use at least 6 characters for your password." };
    if (readUsers().some((u) => u.email === email)) return { ok: false, error: "An account with that email already exists. Sign in instead." };

    const palette = colorsFor(nickname);
    const user = {
      id: "user-" + Date.now().toString(36) + Math.random().toString(36).slice(2, 5),
      email,
      password: hashPassword(password),
      nickname,
      bio: String(data.bio || "").slice(0, 280),
      avatar: typeof data.avatar === "string" ? data.avatar : "",
      colors: palette,
      role: "Community creator",
      location: "Your city",
      website: "",
      joined: new Date().toISOString(),
      joinedLabel: todayLabel(),
      socials: { x: "", discord: "", youtube: "" },
      followers: [],
      isUser: true
    };

    const users = readUsers();
    users.unshift(user);
    writeUsers(users);
    write(KEYS.session, user.id);
    pushNotification("Welcome to MODVERSE", `Your creator account ${nickname} is ready. Upload your first mod or explore the catalogue.`, "welcome", "profile.html");
    notifyUI("mv:auth");
    return { ok: true, user: publicUser(user) };
  }

  function logout() {
    try { window.localStorage.removeItem(KEYS.session); } catch (err) { /* ignore */ }
    notifyUI("mv:auth");
    return true;
  }

  function updateProfile(patch) {
    const user = currentUser();
    if (!user) return { ok: false, error: "Sign in to edit your profile." };

    const users = readUsers();
    const index = users.findIndex((u) => u.id === user.id);
    if (index === -1) return { ok: false, error: "Account not found." };

    const next = { ...users[index] };
    if (typeof patch.nickname === "string") {
      const nickname = patch.nickname.trim().replace(/\s+/g, " ").slice(0, 28);
      if (nickname.length < 2) return { ok: false, error: "Your nickname needs at least 2 characters." };
      next.nickname = nickname;
    }
    if (typeof patch.bio === "string") next.bio = patch.bio.slice(0, 280);
    if (typeof patch.role === "string") next.role = patch.role.slice(0, 60);
    if (typeof patch.location === "string") next.location = patch.location.slice(0, 60);
    if (typeof patch.website === "string") next.website = patch.website.slice(0, 120);
    if (typeof patch.avatar === "string") next.avatar = patch.avatar;
    if (patch.socials && typeof patch.socials === "object") {
      next.socials = {
        x: String(patch.socials.x || "").slice(0, 40),
        discord: String(patch.socials.discord || "").slice(0, 40),
        youtube: String(patch.socials.youtube || "").slice(0, 60)
      };
    }

    users[index] = next;
    writeUsers(users);
    return { ok: true, user: publicUser(next) };
  }

  function changePassword(current, next) {
    const user = currentUser();
    if (!user) return { ok: false, error: "Sign in first." };
    if (String(next || "").length < 6) return { ok: false, error: "The new password needs at least 6 characters." };
    const users = readUsers();
    const index = users.findIndex((u) => u.id === user.id);
    if (index === -1) return { ok: false, error: "Account not found." };
    if (users[index].password !== hashPassword(current)) return { ok: false, error: "Your current password is incorrect." };
    users[index].password = hashPassword(next);
    write(KEYS.users, users);
    return { ok: true };
  }

  function getUserAuthor(id) {
    const user = readUsers().find((u) => u.id === id);
    if (!user) return null;
    const own = MODS.filter((m) => m.authorId === user.id);
    return {
      id: user.id,
      name: user.nickname,
      real: user.email.split("@")[0],
      role: user.role || "Community creator",
      mods: own.length,
      downloads: own.reduce((sum, m) => sum + m.downloads, 0),
      followers: Array.isArray(user.followers) ? user.followers.length : 0,
      rank: 99,
      colors: user.colors || colorsFor(user.nickname),
      avatar: user.avatar || "",
      handle: "@" + slug(user.nickname),
      location: user.location || "Remote",
      joined: new Date(user.joined).toLocaleDateString("en-US", { month: "long", year: "numeric" }),
      bio: user.bio || `${user.nickname} is a new MODVERSE community creator.`,
      socials: user.socials || {},
      badges: ["Demo account", "Community creator"],
      isUser: true
    };
  }

  function creatorDirectory() {
    const list = AUTHORS.slice();
    const users = readUsers();
    const current = currentUser();
    users.forEach((user) => {
      const hasMods = MODS.some((m) => m.authorId === user.id);
      if (!hasMods && (!current || current.id !== user.id)) return;
      const author = getUserAuthor(user.id);
      if (author) list.push(author);
    });
    return list;
  }

  /* ------------------------------ demo account ------------------------------ */

  function ensureDemoAccount() {
    let users = readUsers();
    let demo = users.find((u) => u.email === "demo@modverse.gg");
    const seeded = read(KEYS.seeded, {});
    const firstRun = !seeded.demoAccount;

    if (!demo) {
      demo = {
        id: "user-demo",
        email: "demo@modverse.gg",
        password: hashPassword("demo1234"),
        nickname: "NovaRider",
        bio: "Night City local, Los Santos tourist. I make lighting overhauls, chase rain reflections and occasionally ship a car pack. 12 years of modding, still allergic to clean installs.",
        avatar: "",
        colors: ["#22d3ee", "#8b5cf6"],
        role: "Lighting & vehicle artist",
        location: "Night City, CA",
        website: "",
        joined: "2025-03-12T10:00:00.000Z",
        joinedLabel: "Mar 12, 2025",
        socials: { x: "@novarider", discord: "novarider", youtube: "@NovaRiderGarage" },
        followers: ["novaforge", "driftline", "kurodev", "r3mna"],
        isUser: true
      };
      users.unshift(demo);
      writeUsers(users);
    }

    if (!seeded.demoMods) {
      const demos = [
        {
          id: "los-santos-afterglow",
          title: "Los Santos Afterglow",
          gameId: "gta-v",
          game: "Grand Theft Auto V",
          category: "open-world",
          type: "graphics",
          version: "2.4.0",
          size: "3.8 GB",
          blurb: "A cinematic lighting pass for Los Santos with thicker golden-hour haze, reactive wet roads and a new night skyline.",
          description: "Los Santos Afterglow rebuilds the city's lighting from the ground up. Golden hour now rolls through the hills with real atmospheric scattering, storm cells leave reflective streets behind and the night skyline uses 180 new emissive light sources. Every preset ships with performance, balanced and cinematic profiles.",
          tags: ["Lighting", "Weather", "Los Santos", "ReShade"],
          colors: ["#38bdf8", "#1e3a8a", "#f97316"],
          glyph: "◈",
          cover: "assets/img/games/wide/gta-v.jpg",
          premium: false,
          published: "Dec 2, 2026"
        },
        {
          id: "night-city-rainfall",
          title: "Night City Rainfall",
          gameId: "cyberpunk-2077",
          game: "Cyberpunk 2077",
          category: "open-world",
          type: "graphics",
          version: "1.6.2",
          size: "1.9 GB",
          blurb: "Rain, reflections and neon bloom tuned for Night City at 1440p. Built for photorealism without the frame-time tax.",
          description: "Night City Rainfall is a weather-first visual overhaul. Rain now reacts to surfaces, puddles carry screen-space reflections and every neon sign casts volumetric spill onto the street. Includes three presets, a photo mode LUT pack and a full performance guide.",
          tags: ["Rain", "Reflections", "Neon", "Photomode"],
          colors: ["#f472b6", "#7c3aed", "#22d3ee"],
          glyph: "✧",
          cover: "assets/img/games/wide/cyberpunk-2077.jpg",
          premium: true,
          published: "Nov 18, 2026"
        }
      ];

      const existing = read(KEYS.mods, []);
      demos.forEach((raw) => {
        if (MODS.some((m) => m.id === raw.id)) return;
        const mod = { ...normalize({ ...raw, authorId: demo.id }), userUpload: true };
        MODS.push(mod);
        existing.push(mod);
        userMods.push(mod);
      });
      write(KEYS.mods, existing);
      seeded.demoMods = true;
    }

    /* Seed the demo account and its uploads on first run, but leave the visitor
       signed out so the Sign in / Create account calls to action stay visible.
       Favorites and activity are added only when the demo account is used, so a
       brand-new registration never inherits the demo creator's inbox. */
    if (firstRun) seeded.demoAccount = true;
    write(KEYS.seeded, seeded);
    refresh();
    notifyUI("mv:auth");
    return publicUser(demo);
  }

  function seedDemoActivity(demoId) {
    const seeded = read(KEYS.seeded, {});

    if (!seeded.demoFavorites) {
      const favs = new Set(favorites());
      ["neon-drift-overhaul", "ashen-realms", "kaer-morhen-reforged", "los-santos-afterglow"].forEach((id) => favs.add(id));
      write(KEYS.favorites, Array.from(favs));
      seeded.demoFavorites = true;
    }

    if (!seeded.demoNotifications) {
      write(KEYS.notifications, [
        {
          id: "n-demo-1",
          title: "Your mod crossed 1,000 downloads",
          text: "Los Santos Afterglow is picking up speed. Keep an eye on the comments for compatibility notes.",
          type: "download",
          link: "mod.html?id=los-santos-afterglow",
          date: new Date(Date.now() - 1000 * 60 * 38).toISOString(),
          read: false
        },
        {
          id: "n-demo-2",
          title: "NovaForge started following you",
          text: "One of the platform's top creators just followed your studio. Follow back from their author page.",
          type: "follow",
          link: "author.html?id=novaforge",
          date: new Date(Date.now() - 1000 * 60 * 60 * 6).toISOString(),
          read: false
        },
        {
          id: "n-demo-3",
          title: "Premium drop: Neon Vault 07",
          text: "Seven new premium lighting packs landed in the vault this week, including a 4K rain preset.",
          type: "premium",
          link: "premium.html",
          date: new Date(Date.now() - 1000 * 60 * 60 * 26).toISOString(),
          read: true
        },
        {
          id: "n-demo-4",
          title: "Welcome back to MODVERSE",
          text: "Your creator dashboard is synced from this browser. Everything you publish stays local to this demo.",
          type: "system",
          link: "profile.html",
          date: new Date(Date.now() - 1000 * 60 * 60 * 48).toISOString(),
          read: true
        }
      ]);
      seeded.demoNotifications = true;
    }

    write(KEYS.seeded, seeded);
    notifyUI("mv:notifications");
    notifyUI("mv:favorites");
    return demoId;
  }

  /* --------------------------------- uploads -------------------------------- */

  function normalize(raw) {
    const game = GAMES.find((g) => g.id === raw.gameId) || GAMES.find((g) => g.name === raw.game);
    const type = MOD_TYPES.some((t) => t.id === raw.type) ? raw.type : "gameplay";
    const category = CATEGORIES.some((c) => c.id === raw.category)
      ? raw.category
      : game
        ? game.genre
        : "sandbox";
    const premium = Boolean(raw.premium);
    const colors = Array.isArray(raw.colors) && raw.colors.length === 3
      ? raw.colors
      : game
        ? [game.colors[1], game.colors[0], game.colors[2]]
        : ["#8b5cf6", "#6366f1", "#22d3ee"];

    return {
      id: raw.id,
      title: String(raw.title || "Untitled mod").slice(0, 70),
      game: game ? game.name : String(raw.game || "Unknown game"),
      gameId: game ? game.id : null,
      category,
      type,
      authorId: raw.authorId || (currentUser() ? currentUser().id : USER_AUTHOR.id),
      downloads: Number(raw.downloads) || 0,
      likes: Number(raw.likes) || 0,
      rating: Number(raw.rating) || 5,
      reviews: Number(raw.reviews) || 0,
      version: String(raw.version || "1.0.0").slice(0, 16),
      size: String(raw.size || "120 MB").slice(0, 16),
      updated: "just now",
      updatedDays: 0,
      published: raw.published || todayLabel(),
      publishedDays: 0,
      tags: Array.isArray(raw.tags) && raw.tags.length ? raw.tags.slice(0, 6).map(String) : ["Community"],
      glyph: raw.glyph || (getType(type) ? getType(type).glyph : "✦"),
      colors,
      blurb: String(raw.blurb || "").slice(0, 200),
      description: String(raw.description || raw.blurb || "").slice(0, 4000),
      install: String(raw.install || "").slice(0, 3000),
      cover: typeof raw.cover === "string" ? raw.cover : "",
      featured: false,
      premium,
      price: premium ? "premium" : "free",
      userUpload: true
    };
  }

  let userMods = read(KEYS.mods, []);
  if (!Array.isArray(userMods)) userMods = [];

  function refresh() {
    GAMES.forEach((game) => {
      const list = MODS.filter((m) => m.gameId === game.id);
      game.modCount = list.length;
      game.downloads = list.reduce((sum, m) => sum + m.downloads, 0);
    });

    const own = MODS.filter((m) => m.authorId === USER_AUTHOR.id);
    USER_AUTHOR.mods = own.length;
    USER_AUTHOR.downloads = own.reduce((sum, m) => sum + m.downloads, 0);

    if (window.MODVERSE_TOTALS) {
      window.MODVERSE_TOTALS.mods = MODS.length;
      window.MODVERSE_TOTALS.games = GAMES.length;
      window.MODVERSE_TOTALS.types = MOD_TYPES.length;
      window.MODVERSE_TOTALS.premium = MODS.filter((m) => m.premium).length;
    }
  }

  /* restore uploaded mods before any page renderer runs */
  userMods = userMods
    .filter((raw) => raw && raw.id && raw.title && !MODS.some((m) => m.id === raw.id))
    .map((raw) => {
      const mod = normalize(raw);
      MODS.push(mod);
      return mod;
    });

  refresh();

  function all() {
    return userMods.slice().reverse();
  }

  function addMod(raw) {
    const mod = normalize(raw);
    mod.id = uniqueId(mod.id || mod.title);
    MODS.push(mod);
    userMods.push(mod);
    write(KEYS.mods, userMods);
    refresh();
    if (currentUser()) {
      pushNotification("Your mod is live", `${mod.title} is now published in ${mod.game}. Share it with your community.`, "upload", `mod.html?id=${mod.id}`);
    }
    return mod;
  }

  function removeMod(id) {
    const index = userMods.findIndex((m) => m.id === id);
    if (index === -1) return false;
    userMods.splice(index, 1);
    const modIndex = MODS.findIndex((m) => m.id === id);
    if (modIndex !== -1) MODS.splice(modIndex, 1);
    write(KEYS.mods, userMods);
    refresh();
    return true;
  }

  function myMods() {
    const user = currentUser();
    if (!user) return [];
    return MODS.filter((m) => m.authorId === user.id);
  }

  /* -------------------------------- favorites ------------------------------- */

  function favorites() {
    const list = read(KEYS.favorites, []);
    return new Set(Array.isArray(list) ? list : []);
  }

  function favoriteMods() {
    const set = favorites();
    return MODS.filter((m) => set.has(m.id));
  }

  function isFavorite(id) {
    return favorites().has(id);
  }

  function toggleFavorite(id) {
    const set = favorites();
    const on = !set.has(id);
    if (on) set.add(id);
    else set.delete(id);
    write(KEYS.favorites, Array.from(set));
    notifyUI("mv:favorites");
    const mod = getMod(id);
    if (mod && currentUser()) {
      pushNotification(
        on ? "Saved to favorites" : "Removed from favorites",
        on ? `${mod.title} is now in your library.` : `${mod.title} was removed from your favorites.`,
        "favorite",
        `mod.html?id=${mod.id}`
      );
    }
    return on;
  }

  function favoriteCount() {
    return favorites().size;
  }

  function clearFavorites() {
    write(KEYS.favorites, []);
    notifyUI("mv:favorites");
    return true;
  }

  /* -------------------------------- comments ------------------------------- */

  function comments(modId) {
    const allComments = read(KEYS.comments, {});
    const list = allComments && allComments[modId];
    return Array.isArray(list) ? list : [];
  }

  function addComment(modId, data) {
    const allComments = read(KEYS.comments, {});
    const list = Array.isArray(allComments[modId]) ? allComments[modId] : [];
    list.unshift({
      id: "c-" + Date.now().toString(36) + Math.random().toString(36).slice(2, 5),
      name: String(data.name || "Anonymous").slice(0, 40),
      text: String(data.text || "").slice(0, 600),
      date: "just now",
      colors: Array.isArray(data.colors) && data.colors.length === 2 ? data.colors : ["#8b5cf6", "#22d3ee"]
    });
    allComments[modId] = list.slice(0, 60);
    write(KEYS.comments, allComments);
    const mod = getMod(modId);
    if (mod && currentUser()) {
      pushNotification("Comment posted", `Your comment on ${mod.title} is live in the discussion.`, "comment", `mod.html?id=${modId}`);
    }
    return allComments[modId];
  }

  /* --------------------------------- ratings -------------------------------- */

  function allRatings() {
    const data = read(KEYS.ratings, {});
    return data && typeof data === "object" ? data : {};
  }

  function ratingSummary(modId, baseRating, baseReviews) {
    const data = allRatings()[modId] || {};
    const list = Object.values(data);
    const user = currentUser();
    const userStars = user && data[user.id] ? data[user.id].stars : 0;
    const sum = list.reduce((total, r) => total + (Number(r.stars) || 0), 0);
    const count = list.length;
    const totalReviews = Math.max(0, Number(baseReviews) || 0);
    const average = totalReviews + count
      ? ((Number(baseRating) || 0) * totalReviews + sum) / (totalReviews + count)
      : Number(baseRating) || 0;
    return {
      average: Math.round(average * 10) / 10,
      count,
      totalReviews: totalReviews + count,
      userStars
    };
  }

  function rateMod(modId, stars) {
    const user = currentUser();
    if (!user) return { ok: false, error: "Sign in to rate this mod." };
    const value = Math.max(1, Math.min(5, Math.round(Number(stars) || 0)));
    const data = allRatings();
    if (!data[modId] || typeof data[modId] !== "object") data[modId] = {};
    data[modId][user.id] = { stars: value, date: new Date().toISOString() };
    write(KEYS.ratings, data);
    const mod = getMod(modId);
    if (mod) {
      pushNotification("Rating recorded", `You rated ${mod.title} ${value} out of 5. Thanks for helping the community.`, "rating", `mod.html?id=${modId}`);
    }
    return { ok: true, value };
  }

  /* --------------------------------- follows -------------------------------- */

  function follows() {
    const list = read(KEYS.follows, []);
    return new Set(Array.isArray(list) ? list : []);
  }

  function isFollowing(authorId) {
    return follows().has(authorId);
  }

  function toggleFollow(authorId) {
    const set = follows();
    const on = !set.has(authorId);
    if (on) set.add(authorId);
    else set.delete(authorId);
    write(KEYS.follows, Array.from(set));
    notifyUI("mv:follows");
    const author = typeof getAuthor === "function" ? getAuthor(authorId) : null;
    if (author) {
      pushNotification(
        on ? `Following ${author.name}` : `Unfollowed ${author.name}`,
        on ? "Their new releases will appear in your notifications." : "You can follow them again at any time.",
        "follow",
        `author.html?id=${authorId}`
      );
    }
    return on;
  }

  function followingCount() {
    return follows().size;
  }

  /* ------------------------------ notifications ----------------------------- */

  function notifications() {
    const list = read(KEYS.notifications, []);
    return Array.isArray(list) ? list : [];
  }

  function pushNotification(title, text, type = "system", link = "") {
    if (!currentUser()) return null;
    const entry = {
      id: "n-" + Date.now().toString(36) + Math.random().toString(36).slice(2, 5),
      title: String(title).slice(0, 80),
      text: String(text).slice(0, 240),
      type,
      link,
      date: new Date().toISOString(),
      read: false
    };
    const list = notifications();
    list.unshift(entry);
    write(KEYS.notifications, list.slice(0, 60));
    notifyUI("mv:notifications");
    return entry;
  }

  function unreadCount() {
    return notifications().filter((n) => !n.read).length;
  }

  function markNotificationRead(id) {
    const list = notifications();
    const entry = list.find((n) => n.id === id);
    if (entry) entry.read = true;
    write(KEYS.notifications, list);
    notifyUI("mv:notifications");
    return entry;
  }

  function markAllNotificationsRead() {
    const list = notifications().map((n) => ({ ...n, read: true }));
    write(KEYS.notifications, list);
    notifyUI("mv:notifications");
    return true;
  }

  function clearNotifications() {
    write(KEYS.notifications, []);
    notifyUI("mv:notifications");
    return true;
  }

  function removeNotification(id) {
    const list = notifications().filter((n) => n.id !== id);
    write(KEYS.notifications, list);
    notifyUI("mv:notifications");
    return true;
  }

  /* -------------------------------- downloads ------------------------------- */

  function logDownload(modId) {
    const mod = getMod(modId);
    if (!mod) return null;
    mod.downloads += 1;
    if (mod.userUpload) {
      const stored = userMods.find((m) => m.id === mod.id);
      if (stored) {
        stored.downloads = mod.downloads;
        write(KEYS.mods, userMods);
      }
    }
    refresh();
    if (currentUser()) {
      pushNotification("Download complete", `${mod.title} was prepared for download. You can find it in your library.`, "download", `mod.html?id=${mod.id}`);
    }
    return mod;
  }

  /* -------------------------------- premium --------------------------------- */

  function premiumInfo() {
    const info = read(KEYS.premium, null);
    return info && info.active ? info : null;
  }

  function isPremium() {
    return Boolean(premiumInfo());
  }

  function subscribe(plan) {
    const monthly = plan !== "yearly";
    const now = new Date();
    const renews = new Date(now);
    if (monthly) renews.setMonth(renews.getMonth() + 1);
    else renews.setFullYear(renews.getFullYear() + 1);

    const info = {
      active: true,
      plan: monthly ? "monthly" : "yearly",
      price: monthly ? 4.99 : 39.99,
      since: now.toISOString(),
      renews: renews.toISOString()
    };
    write(KEYS.premium, info);
    refresh();
    pushNotification("Premium activated", `Your ${info.plan} plan is live. The entire Premium vault is unlocked.`, "premium", "premium.html");
    notifyUI("mv:premium");
    return info;
  }

  function cancelPremium() {
    write(KEYS.premium, { active: false });
    notifyUI("mv:premium");
    return true;
  }

  function clearAll() {
    Object.values(KEYS).forEach((key) => {
      try { window.localStorage.removeItem(key); } catch (err) { /* ignore */ }
    });
    userMods = [];
    /* Keep the first-run flag so a reset returns to a signed-out state
       instead of instantly auto-signing the demo account back in. */
    write(KEYS.seeded, { demoAccount: true });
    refresh();
    notifyUI("mv:auth");
    notifyUI("mv:notifications");
  }

  /* Seed the demo creator, uploads, favorites and notifications on first visit. */
  try {
    ensureDemoAccount();
  } catch (err) {
    /* private mode or storage disabled — the catalogue still works */
  }

  return {
    KEYS,
    USER_AUTHOR,
    all,
    myMods,
    addMod,
    removeMod,
    isFavorite,
    favorites,
    favoriteMods,
    toggleFavorite,
    favoriteCount,
    clearFavorites,
    comments,
    addComment,
    allRatings,
    ratingSummary,
    rateMod,
    follows,
    isFollowing,
    toggleFollow,
    followingCount,
    notifications,
    pushNotification,
    unreadCount,
    markNotificationRead,
    markAllNotificationsRead,
    clearNotifications,
    removeNotification,
    logDownload,
    premiumInfo,
    isPremium,
    subscribe,
    cancelPremium,
    currentUser,
    login,
    register,
    logout,
    updateProfile,
    changePassword,
    getUserAuthor,
    creatorDirectory,
    ensureDemoAccount,
    clearAll,
    refresh,
    escapeHTML
  };
})();
