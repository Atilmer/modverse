/* ==========================================================================
   MODVERSE — games library index
   ========================================================================== */

(function () {
  const { $, $$ } = MV;

  const params = new URLSearchParams(window.location.search);
  const state = {
    q: params.get("q") || "",
    sort: params.get("sort") || "mods"
  };
  if (!["mods", "downloads", "az", "newest"].includes(state.sort)) state.sort = "mods";

  const grid = $("#gamesGrid");
  const countEl = $("#gameResults");
  const emptyEl = $("#gamesEmpty");
  const searchInput = $("#gameSearch");
  const clearBtn = $("#gameSearchClear");
  const sortSelect = $("#gameSort");

  const totals = window.MODVERSE_TOTALS || { mods: MODS.length, games: GAMES.length, types: MOD_TYPES.length };
  $("#gamesCount").textContent = totals.games;
  $("#gamesModsCount").textContent = totals.mods;
  $("#typesCount").textContent = totals.types;

  const esc = (s) => s.replace(/[&<>"']/g, (ch) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[ch]));

  function matches(g) {
    if (!state.q.trim()) return true;
    const q = state.q.trim().toLowerCase();
    return (g.name + " " + g.dev + " " + g.genres + " " + g.tagline + " " + (g.alias || "")).toLowerCase().includes(q);
  }

  function sorted(list) {
    const l = [...list];
    switch (state.sort) {
      case "downloads": return l.sort((a, b) => b.downloads - a.downloads);
      case "az": return l.sort((a, b) => a.name.localeCompare(b.name));
      case "newest": return l.sort((a, b) => b.year - a.year || a.name.localeCompare(b.name));
      default: return l.sort((a, b) => b.modCount - a.modCount || b.downloads - a.downloads);
    }
  }

  function syncURL() {
    const p = new URLSearchParams();
    if (state.q) p.set("q", state.q);
    if (state.sort !== "mods") p.set("sort", state.sort);
    const qs = p.toString();
    history.replaceState(null, "", "games.html" + (qs ? "?" + qs : ""));
  }

  function render() {
    const list = sorted(GAMES.filter(matches));

    grid.innerHTML = list.map((g, i) => MV.gameCard(g, i)).join("");
    countEl.innerHTML = `Showing <strong>${list.length}</strong> of ${GAMES.length} game libraries${state.q ? ` matching “${esc(state.q)}”` : ""}`;
    emptyEl.innerHTML = list.length
      ? ""
      : `<div class="empty-state">
          <div class="empty-state__icon">
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M6 11h4M8 9v4"/><path d="M15.5 12h.01M18 10h.01"/><rect x="2" y="6" width="20" height="12" rx="5"/></svg>
          </div>
          <h3>No games matched</h3>
          <p>Try a different title, developer or genre — or request a new library.</p>
          <button class="btn btn--ghost" data-reset-games>Reset search</button>
        </div>`;

    clearBtn.classList.toggle("is-visible", Boolean(state.q));
    syncURL();
    MV.initReveal();
  }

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
    if (e.target.closest("[data-reset-games]")) {
      state.q = "";
      searchInput.value = "";
      state.sort = "mods";
      sortSelect.value = "mods";
      render();
    }
  });

  searchInput.value = state.q;
  sortSelect.value = state.sort;
  render();
})();
