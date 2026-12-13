/* ==========================================================================
   MODVERSE — explore / catalogue page
   ========================================================================== */

(function () {
  const { $, $$ } = MV;

  const params = new URLSearchParams(window.location.search);
  const state = {
    q: params.get("q") || "",
    category: params.get("category") || "all",
    type: params.get("type") || "all",
    sort: params.get("sort") || "downloads"
  };

  if (state.sort === "new") state.sort = "newest";
  if (!["downloads", "newest", "rating", "az"].includes(state.sort)) state.sort = "downloads";
  if (!CATEGORIES.some((c) => c.id === state.category)) state.category = "all";
  if (state.type !== "all" && !MOD_TYPES.some((t) => t.id === state.type)) state.type = "all";

  const grid = $("#exploreGrid");
  const countEl = $("#resultsCount");
  const emptyEl = $("#emptyState");
  const searchInput = $("#exploreSearch");
  const clearBtn = $("#searchClear");
  const sortSelect = $("#sortSelect");
  const filterBar = $("#filterBar");
  const typeBar = $("#typeBar");

  const esc = (s) => s.replace(/[&<>"']/g, (ch) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[ch]));

  function renderFilters() {
    filterBar.innerHTML = [
      `<button class="filter-chip ${state.category === "all" ? "is-active" : ""}" data-cat="all">All genres</button>`,
      ...CATEGORIES.map((c) => `<button class="filter-chip ${state.category === c.id ? "is-active" : ""}" data-cat="${c.id}">${c.glyph} ${c.name}</button>`)
    ].join("");

    typeBar.innerHTML = [
      `<button class="filter-chip ${state.type === "all" ? "is-active" : ""}" data-type="all">All types</button>`,
      ...MOD_TYPES.map((t) => `<button class="filter-chip ${state.type === t.id ? "is-active" : ""}" data-type="${t.id}">${t.glyph} ${t.name}</button>`)
    ].join("");
  }

  function matches(m) {
    if (state.category !== "all" && m.category !== state.category) return false;
    if (state.type !== "all" && m.type !== state.type) return false;
    if (state.q.trim()) {
      const q = state.q.trim().toLowerCase();
      const author = getAuthor(m.authorId).name.toLowerCase();
      return (m.title + " " + m.game + " " + (m.gameId ? (getGame(m.gameId)?.alias || "") : "") + " " + author + " " + m.tags.join(" ") + " " + getCategory(m.category).name + " " + getType(m.type).name)
        .toLowerCase()
        .includes(q);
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

  function syncURL() {
    const p = new URLSearchParams();
    if (state.q) p.set("q", state.q);
    if (state.category !== "all") p.set("category", state.category);
    if (state.type !== "all") p.set("type", state.type);
    if (state.sort !== "downloads") p.set("sort", state.sort);
    const qs = p.toString();
    history.replaceState(null, "", "explore.html" + (qs ? "?" + qs : ""));
  }

  function render() {
    const list = sorted(MODS.filter(matches));

    grid.innerHTML = list.map((m, i) => MV.modCard(m, i)).join("");

    const catLabel = state.category === "all" ? "" : ` in <strong>${getCategory(state.category).name}</strong>`;
    const typeLabel = state.type === "all" ? "" : ` · <strong>${getType(state.type).name}</strong>`;
    countEl.innerHTML = `Showing <strong>${list.length}</strong> of ${MODS.length} demo mods${catLabel}${typeLabel}${state.q ? ` matching “${esc(state.q)}”` : ""}`;

    emptyEl.innerHTML = list.length
      ? ""
      : `<div class="empty-state">
          <div class="empty-state__icon">
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"><circle cx="11" cy="11" r="7"/><path d="m20 20-3.5-3.5"/></svg>
          </div>
          <h3>No mods found</h3>
          <p>Try a different keyword, category or sort order.</p>
          <button class="btn btn--ghost" data-reset-filters>Reset filters</button>
        </div>`;

    clearBtn.classList.toggle("is-visible", Boolean(state.q));
    $$(".filter-chip", filterBar).forEach((chip) => {
      chip.classList.toggle("is-active", chip.dataset.cat === state.category);
    });
    $$(".filter-chip", typeBar).forEach((chip) => {
      chip.classList.toggle("is-active", chip.dataset.type === state.type);
    });

    syncURL();
    MV.initReveal();
  }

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
      searchInput.value = "";
      sortSelect.value = "downloads";
      render();
    }
  });

  /* initial state from URL */
  searchInput.value = state.q;
  sortSelect.value = state.sort;
  renderFilters();
  render();
})();
