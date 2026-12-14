/* ==========================================================================
   MODVERSE — creator directory
   Search and sort fictional studios plus the signed-in demo creator.
   ========================================================================== */

(function () {
  const { $, $$, I } = MV;

  const grid = $("#authorsGrid");
  const search = $("#creatorSearch");
  const clear = $("#creatorSearchClear");
  const sortSelect = $("#creatorSort");
  const countEl = $("#directoryCount");
  const modsEl = $("#directoryMods");
  const downloadsEl = $("#directoryDownloads");
  const followingEl = $("#directoryFollowing");

  const state = { q: "", sort: "rank" };

  function esc(value) {
    return MVStore.escapeHTML(value);
  }

  function stats(directory) {
    if (countEl) countEl.textContent = directory.length;
    if (modsEl) modsEl.textContent = fmtNum(directory.reduce((sum, a) => sum + (a.mods || 0), 0));
    if (downloadsEl) downloadsEl.textContent = fmtNum(directory.reduce((sum, a) => sum + (a.downloads || 0), 0));
    if (followingEl) followingEl.textContent = MVStore.followingCount();
  }

  function sortList(list) {
    const copy = [...list];
    if (state.sort === "downloads") return copy.sort((a, b) => (b.downloads || 0) - (a.downloads || 0));
    if (state.sort === "mods") return copy.sort((a, b) => (b.mods || 0) - (a.mods || 0));
    if (state.sort === "az") return copy.sort((a, b) => a.name.localeCompare(b.name));
    return copy.sort((a, b) => (a.rank || 99) - (b.rank || 99) || (b.downloads || 0) - (a.downloads || 0));
  }

  function render() {
    const directory = MVStore.creatorDirectory();
    stats(directory);

    const q = state.q.trim().toLowerCase();
    const filtered = directory.filter((a) => {
      if (!q) return true;
      const haystack = [
        a.name,
        a.real,
        a.role,
        a.handle,
        a.location,
        a.bio,
        (a.badges || []).join(" ")
      ].join(" ").toLowerCase();
      return haystack.includes(q);
    });

    const list = sortList(filtered);
    clear.classList.toggle("is-visible", Boolean(state.q));

    if (!list.length) {
      grid.innerHTML = `<div class="empty-state" style="grid-column:1/-1">
        <div class="empty-state__icon">${I.users}</div>
        <h3>No creators matched “${esc(state.q)}”</h3>
        <p>Try a studio name, a role such as “lighting”, or a handle like “@novaforge”.</p>
        <button class="btn btn--ghost" type="button" data-clear-creator-search>Clear search</button>
      </div>`;
      return;
    }

    grid.innerHTML = list.map((a, i) => MV.authorCard(a, i)).join("");
    MV.initReveal();
  }

  let debounce;
  search.addEventListener("input", () => {
    state.q = search.value;
    clearTimeout(debounce);
    debounce = setTimeout(render, 120);
  });

  clear.addEventListener("click", () => {
    state.q = "";
    search.value = "";
    search.focus();
    render();
  });

  sortSelect.addEventListener("change", () => {
    state.sort = sortSelect.value;
    render();
  });

  grid.addEventListener("click", (e) => {
    if (e.target.closest("[data-clear-creator-search]")) {
      state.q = "";
      search.value = "";
      render();
    }
  });

  window.addEventListener("mv:follows", () => {
    if (followingEl) followingEl.textContent = MVStore.followingCount();
  });

  render();
})();
