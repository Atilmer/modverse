/* ==========================================================================
   MODVERSE — homepage renderer
   ========================================================================== */

(function () {
  const { $, modCard, spotlight } = MV;

  const sorts = {
    trending: (a, b) => (b.featured ? 1 : 0) - (a.featured ? 1 : 0) || b.downloads - a.downloads,
    new: (a, b) => a.updatedDays - b.updatedDays,
    top: (a, b) => b.rating - a.rating || b.reviews - a.reviews,
    free: (a, b) => b.downloads - a.downloads
  };

  function renderPopular(tab = "trending") {
    const list = [...MODS].sort(sorts[tab]);
    const spot = (tab === "trending" && MODS.find((m) => m.spotlight)) || list[0];
    const rest = list.filter((m) => m.id !== spot.id).slice(0, 6);

    $("#spotlightRoot").innerHTML = spotlight(spot);
    $("#popularGrid").innerHTML = rest.map((m, i) => modCard(m, i)).join("");
    MV.initReveal();
  }

  function renderCategories() {
    const root = $("#categoryGrid");
    if (root) root.innerHTML = CATEGORIES.map((c, i) => MV.categoryCard(c, i)).join("");
  }

  function renderGames() {
    const root = $("#homeGameGrid");
    if (!root || typeof GAMES === "undefined") return;
    root.innerHTML = topGames(8).map((g, i) => MV.gameCard(g, i)).join("");
  }

  function renderAuthors() {
    const root = $("#authorGrid");
    if (root) root.innerHTML = AUTHORS.map((a, i) => MV.authorCard(a, i)).join("");
  }

  function renderReleases() {
    const root = $("#releaseList");
    if (root) {
      const fresh = [...MODS]
        .filter((m) => m.updatedDays <= 7)
        .sort((a, b) => a.updatedDays - b.updatedDays)
        .slice(0, 6);
      root.innerHTML = fresh.map((m) => MV.releaseRow(m)).join("");
    }

    const ticker = $("#tickerList");
    if (ticker) ticker.innerHTML = TICKER.map((t) => MV.tickerItem(t)).join("");
  }

  function initTabs() {
    const tabs = MV.$$("[data-tab]");
    tabs.forEach((btn) => {
      btn.addEventListener("click", () => {
        if (btn.classList.contains("is-active")) return;
        tabs.forEach((b) => {
          b.classList.remove("is-active");
          b.setAttribute("aria-selected", "false");
        });
        btn.classList.add("is-active");
        btn.setAttribute("aria-selected", "true");
        renderPopular(btn.dataset.tab);

        const grid = $("#popularGrid");
        if (grid) {
          grid.style.opacity = "0";
          requestAnimationFrame(() => {
            grid.style.transition = "opacity .4s ease";
            grid.style.opacity = "1";
          });
        }
      });
    });
  }

  renderPopular("trending");
  renderCategories();
  renderGames();
  renderAuthors();
  renderReleases();
  initTabs();
})();
