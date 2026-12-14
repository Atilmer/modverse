/* ==========================================================================
   MODVERSE — explore / catalogue page
   Search across titles, games, creators, categories and tags. Quick filters,
   game/creator dropdowns and sorting all mutate the rendered catalogue.
   ========================================================================== */

(function () {
  const { $, $$, I } = MV;

  const params = new URLSearchParams(window.location.search);
  const state = {
    q: params.get("q") || "",
    category: params.get("category") || "all",
    type: params.get("type") || "all",
    sort: params.get("sort") || "downloads",
    filter: params.get("filter") || "all",
    game: params.get("game") || "all",
    author: params.get("author") || "all"
  };

  if (state.sort === "new") state.sort = "newest";
  if (!["downloads", "newest", "rating", "az"].includes(state.sort)) state.sort = "downloads";
  if (!CATEGORIES.some((c) => c.id === state.category)) state.category = "all";
  if (state.type !== "all" && !MOD_TYPES.some((t) => t.id === state.type)) state.type = "all";
  if (!["all", "popular", "new", "top", "free", "premium"].includes(state.filter)) state.filter = "all";
  if (state.game !== "all" && !GAMES.some((g) => g.id === state.game)) state.game = "all";
  const knownAuthors = typeof MVStore !== "undefined" ? MVStore.creatorDirectory() : AUTHORS;
  if (state.author !== "all" && !knownAuthors.some((a) => a.id === state.author)) state.author = "all";

  const grid = $("#exploreGrid");
  const countEl = $("#resultsCount");
  const emptyEl = $("#emptyState");
  const searchInput = $("#exploreSearch");
  const clearBtn = $("#searchClear");
  const sortSelect = $("#sortSelect");
  const filterBar = $("#filterBar");
  const typeBar = $("#typeBar");
  const quickBar = $("#quickBar");
  const gameSelect = $("#gameSelect");
  const authorSelect = $("#authorSelect");
  const hint = $("#activeFilterHint");

  const modCountEl = $("#exploreModCount");
  const gameCountEl = $("#exploreGameCount");
  if (modCountEl) modCountEl.textContent = MODS.length;
  if (gameCountEl) gameCountEl.textContent = GAMES.length;

  const esc = (s) => String(s == null ? "" : s).replace(/[&<>"']/g, (ch) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[ch]));

  const QUICK = [
    { id: "all", label: "All mods", icon: I.grid },
    { id: "popular", label: "Popular", icon: I.bolt },
    { id: "new", label: "New", icon: I.sparkles },
    { id: "top", label: "High rating", icon: I.star },
    { id: "free", label: "Free", icon: I.download },
    { id: "premium", label: "Premium", icon: I.crown }
  ];

  /* ---------------------------- populate selects ---------------------------- */

  [...GAMES]
    .sort((a, b) => a.name.localeCompare(b.name))
    .forEach((game) => {
      const option = document.createElement("option");
      option.value = game.id;
      option.textContent = `${game.name} (${game.modCount})`;
      gameSelect.appendChild(option);
    });

  const directory = typeof MVStore !== "undefined" ? MVStore.creatorDirectory() : AUTHORS;
  [...directory]
    .sort((a, b) => a.name.localeCompare(b.name))
    .forEach((author) => {
      const option = document.createElement("option");
      option.value = author.id;
      option.textContent = author.name;
      authorSelect.appendChild(option);
    });

  gameSelect.value = state.game;
  authorSelect.value = state.author;

  /* -------------------------------- filters -------------------------------- */

  function renderFilters() {
    quickBar.innerHTML = QUICK.map((filter) => `
      <button class="filter-chip filter-chip--quick ${state.filter === filter.id ? "is-active" : ""}" data-quick="${filter.id}">
        ${filter.icon}<span>${filter.label}</span>
      </button>
    `).join("");

    filterBar.innerHTML = [
      `<button class="filter-chip ${state.category === "all" ? "is-active" : ""}" data-cat="all">All genres</button>`,
      ...CATEGORIES.map((c) => `<button class="filter-chip ${state.category === c.id ? "is-active" : ""}" data-cat="${c.id}">${c.glyph} ${c.name}</button>`)
    ].join("");

    typeBar.innerHTML = [
      `<button class="filter-chip ${state.type === "all" ? "is-active" : ""}" data-type="all">All types</button>`,
      ...MOD_TYPES.map((t) => `<button class="filter-chip ${state.type === t.id ? "is-active" : ""}" data-type="${t.id}">${t.glyph} ${t.name}</button>`)
    ].join("");
  }

  function quickPass(m, threshold) {
    switch (state.filter) {
      case "popular": return m.downloads >= threshold;
      case "new": return m.updatedDays <= 14;
      case "top": return m.rating >= 4.6;
      case "free": return !m.premium;
      case "premium": return Boolean(m.premium);
      default: return true;
    }
  }

  function matches(m, threshold) {
    if (state.category !== "all" && m.category !== state.category) return false;
    if (state.type !== "all" && m.type !== state.type) return false;
    if (state.game !== "all" && m.gameId !== state.game) return false;
    if (state.author !== "all" && m.authorId !== state.author) return false;
    if (!quickPass(m, threshold)) return false;
    if (state.q.trim()) {
      const q = state.q.trim().toLowerCase();
      const author = getAuthor(m.authorId).name.toLowerCase();
      const searchable = [
        m.title,
        m.game,
        m.gameId ? (getGame(m.gameId)?.alias || "") : "",
        author,
        m.tags.join(" "),
        getCategory(m.category)?.name || "",
        getType(m.type)?.name || ""
      ].join(" ").toLowerCase();
      if (!searchable.includes(q)) return false;
    }
    return true;
  }

  function sorted(list) {
    const l = [...list];
    switch (state.sort) {
      case "newest": return l.sort((a, b) => a.updatedDays - b.updatedDays);
      case "rating": return l.sort((a, b) => b.rating - a.rating || b.reviews - a.reviews);
      case "az": return l.sort((a, b) => a.title.localeCompare(b.title));
      default: return l.sort((a, b) => b.downloads - a.downloads);
    }
  }

  function topQuarterThreshold() {
    const values = MODS.map((m) => m.downloads).sort((a, b) => b - a);
    return values[Math.max(0, Math.floor(values.length * 0.25) - 1)] || 0;
  }

  function syncURL() {
    const p = new URLSearchParams();
    if (state.q) p.set("q", state.q);
    if (state.category !== "all") p.set("category", state.category);
    if (state.type !== "all") p.set("type", state.type);
    if (state.sort !== "downloads") p.set("sort", state.sort);
    if (state.filter !== "all") p.set("filter", state.filter);
    if (state.game !== "all") p.set("game", state.game);
    if (state.author !== "all") p.set("author", state.author);
    const qs = p.toString();
    history.replaceState(null, "", "explore.html" + (qs ? "?" + qs : ""));
  }

  function render() {
    const threshold = topQuarterThreshold();
    const list = sorted(MODS.filter((m) => matches(m, threshold)));

    grid.innerHTML = list.map((m, i) => MV.modCard(m, i)).join("");

    const catLabel = state.category === "all" ? "" : ` in <strong>${getCategory(state.category).name}</strong>`;
    const typeLabel = state.type === "all" ? "" : ` · <strong>${getType(state.type).name}</strong>`;
    const gameLabel = state.game === "all" ? "" : ` · <strong>${getGame(state.game).name}</strong>`;
    const authorLabel = state.author === "all" ? "" : ` · by <strong>${esc(getAuthor(state.author).name)}</strong>`;
    const filterLabel = state.filter === "all" ? "" : ` · <strong>${QUICK.find((f) => f.id === state.filter).label}</strong>`;
    countEl.innerHTML = `Showing <strong>${list.length}</strong> of ${MODS.length} demo mods${catLabel}${typeLabel}${gameLabel}${authorLabel}${filterLabel}${state.q ? ` matching “${esc(state.q)}”` : ""}`;

    emptyEl.innerHTML = list.length
      ? ""
      : `<div class="empty-state">
          <div class="empty-state__icon">
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"><circle cx="11" cy="11" r="7"/><path d="m20 20-3.5-3.5"/></svg>
          </div>
          <h3>No mods found</h3>
          <p>Try a different keyword, game, creator, category or quick filter.</p>
          <button class="btn btn--ghost" data-reset-filters>Reset all filters</button>
        </div>`;

    clearBtn.classList.toggle("is-visible", Boolean(state.q));
    $$(".filter-chip", filterBar).forEach((chip) => chip.classList.toggle("is-active", chip.dataset.cat === state.category));
    $$(".filter-chip", typeBar).forEach((chip) => chip.classList.toggle("is-active", chip.dataset.type === state.type));
    $$("[data-quick]", quickBar).forEach((chip) => chip.classList.toggle("is-active", chip.dataset.quick === state.filter));

    const hints = [];
    if (state.filter === "popular") hints.push("top 25% by downloads");
    if (state.filter === "new") hints.push("updated in the last 14 days");
    if (state.filter === "top") hints.push("rated 4.6 or higher");
    if (state.filter === "free") hints.push("free downloads only");
    if (state.filter === "premium") hints.push("Premium vault releases");
    hint.textContent = hints.length
      ? `Active: ${hints.join(" · ")}.`
      : "Search matches titles, games, creators, categories and tags.";

    syncURL();
    MV.initReveal();
  }

  quickBar.addEventListener("click", (e) => {
    const chip = e.target.closest("[data-quick]");
    if (!chip) return;
    state.filter = chip.dataset.quick;
    render();
  });

  filterBar.addEventListener("click", (e) => {
    const chip = e.target.closest("[data-cat]");
    if (!chip) return;
    state.category = chip.dataset.cat;
    render();
  });

  typeBar.addEventListener("click", (e) => {
    const chip = e.target.closest("[data-type]");
    if (!chip) return;
    state.type = chip.dataset.type;
    render();
  });

  gameSelect.addEventListener("change", (e) => {
    state.game = e.target.value;
    render();
  });

  authorSelect.addEventListener("change", (e) => {
    state.author = e.target.value;
    render();
  });

  let debounce;
  searchInput.addEventListener("input", (e) => {
    state.q = e.target.value;
    clearTimeout(debounce);
    debounce = setTimeout(render, 140);
  });

  clearBtn.addEventListener("click", () => {
    state.q = "";
    searchInput.value = "";
    searchInput.focus();
    render();
  });

  sortSelect.addEventListener("change", (e) => {
    state.sort = e.target.value;
    render();
  });

  emptyEl.addEventListener("click", (e) => {
    if (e.target.closest("[data-reset-filters]")) {
      state.q = "";
      state.category = "all";
      state.type = "all";
      state.sort = "downloads";
      state.filter = "all";
      state.game = "all";
      state.author = "all";
      searchInput.value = "";
      sortSelect.value = "downloads";
      gameSelect.value = "all";
      authorSelect.value = "all";
      render();
    }
  });

  /* initial state from URL */
  searchInput.value = state.q;
  sortSelect.value = state.sort;
  renderFilters();
  render();
})();
