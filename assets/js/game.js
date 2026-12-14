/* ==========================================================================
   MODVERSE — single game library page
   ========================================================================== */

(function () {
  const { $, $$, I } = MV;

  const params = new URLSearchParams(window.location.search);
  const g = params.get("id") ? getGame(params.get("id")) : GAMES[0];
  const root = $("#gamePage");

  if (!g) {
    root.innerHTML = `
      <section class="page-hero">
        <div class="container">
          <nav class="breadcrumbs"><a href="index.html">Home</a> ${I.chevronRight} <a href="games.html">Games</a> ${I.chevronRight} <span>Not found</span></nav>
          <div class="empty-state" style="margin-top:20px">
            <div class="empty-state__icon">${I.gamepad}</div>
            <h3>This game library doesn't exist</h3>
            <p>The link may be outdated — or the game was removed from the catalogue.</p>
            <a class="btn btn--primary" href="games.html">Browse all games ${I.arrowRight}</a>
          </div>
        </div>
      </section>`;
    document.title = "Game not found — MODVERSE";
    return;
  }

  const mods = gameMods(g.id);
  const avg = (mods.reduce((sum, m) => sum + m.rating, 0) / Math.max(1, mods.length)).toFixed(1);
  const creators = new Set(mods.map((m) => m.authorId)).size;
  const types = MOD_TYPES.filter((t) => mods.some((m) => m.type === t.id));
  const shareURL = window.location.origin + window.location.pathname + "?id=" + g.id;

  document.title = `${g.name} mods — MODVERSE`;
  const meta = document.querySelector('meta[name="description"]');
  if (meta) meta.setAttribute("content", `Download ${mods.length} hand-picked mods for ${g.name}: graphics, vehicles, maps, gameplay and more.`);

  const related = GAMES.filter((x) => x.id !== g.id && x.genre === g.genre).slice(0, 4);
  GAMES.forEach((x) => {
    if (related.length < 4 && x.id !== g.id && !related.includes(x)) related.push(x);
  });

  root.innerHTML = `
    <section class="page-hero game-hero">
      <div class="container">
        <nav class="breadcrumbs" aria-label="Breadcrumb">
          <a href="index.html">Home</a>
          ${I.chevronRight}
          <a href="games.html">Games</a>
          ${I.chevronRight}
          <span>${g.name}</span>
        </nav>

        <div class="game-hero__grid">
          <div class="game-cover ${g.wide ? "game-cover--photo" : ""}" data-reveal>
            ${g.wide
              ? `<img class="game-cover__img" src="${g.wide}" alt="${g.name} cover art">
                 <div class="game-cover__shade"></div>`
              : MV.artBlock(g.colors, g.glyph, "", "", "art--wide")}
            <div class="game-cover__badges">
              <span class="badge badge--violet">${g.modCount} mods</span>
              <span class="badge badge--push">${g.year}</span>
            </div>
            <div class="game-cover__title">${g.name}</div>
          </div>

          <div class="game-info" data-reveal style="--reveal-delay:100ms">
            <div class="detail-info__badges">
              <span class="badge badge--cyan">Verified library</span>
              <span class="badge">${g.genres}</span>
              <span class="badge">${g.dev}</span>
            </div>

            <span class="eyebrow" style="margin-bottom:10px">Game library</span>
            <h1 class="game-title">${g.name}</h1>
            <p class="game-tagline">${g.tagline}</p>

            <div class="game-stats">
              <div><strong>${g.modCount}</strong><span>Mods</span></div>
              <div><strong>${fmtNum(g.downloads)}</strong><span>Downloads</span></div>
              <div><strong>${avg}</strong><span>Avg rating</span></div>
              <div><strong>${creators}</strong><span>Creators</span></div>
            </div>

            <div class="detail-actions">
              <a class="btn btn--primary btn--lg" href="#gameLibrary">Browse ${g.modCount} mods ${I.arrowRight}</a>
              <a class="btn btn--ghost btn--lg" href="upload.html">${I.upload} Upload a mod</a>
              <button class="icon-btn" style="width:54px;height:54px" data-copy="${shareURL}" aria-label="Copy link" title="Copy link">${I.copy}</button>
            </div>

            <dl class="game-facts">
              <div><dt>Developer</dt><dd>${g.dev}</dd></div>
              <div><dt>Released</dt><dd>${g.year}</dd></div>
              <div><dt>Platform</dt><dd>PC · Steam</dd></div>
            </dl>
          </div>
        </div>
      </div>
    </section>

    <section class="section game-library" id="gameLibrary">
      <div class="container">
        <div class="section-head" style="margin-bottom:22px">
          <div data-reveal>
            <span class="eyebrow">${g.modCount} releases indexed</span>
            <h2 class="section-title" style="font-size:clamp(1.7rem,3vw,2.5rem)">Mods for <em>${g.name}</em></h2>
            <p class="section-sub">Every mod is virus-scanned, version-checked and rated by players. Use the filters to find your next install.</p>
          </div>
          <span class="badge badge--premium" data-reveal style="height:30px">${I.shield} 100% scanned</span>
        </div>

        <div class="explore-toolbar">
          <div class="explore-search">
            ${I.search}
            <input type="search" id="gameModSearch" placeholder="Search this library…" autocomplete="off" aria-label="Search mods in ${g.name}">
            <button class="search-clear" id="gameModClear" aria-label="Clear search">${I.close}</button>
          </div>
          <div class="select-wrap">
            <select id="gameModSort" aria-label="Sort mods">
              <option value="downloads">Most downloaded</option>
              <option value="newest">Newest first</option>
              <option value="rating">Top rated</option>
              <option value="az">A → Z</option>
            </select>
          </div>
        </div>

        <div class="filter-bar" id="gameTypeBar" role="group" aria-label="Filter by mod type"></div>

        <div class="results-bar">
          <span class="results-count" id="gameModResults"></span>
          <span class="results-count" style="display:flex;align-items:center;gap:7px">
            <span style="width:6px;height:6px;border-radius:50%;background:var(--green);box-shadow:0 0 8px var(--green)"></span>
            Library synced 3 min ago
          </span>
        </div>

        <div class="mod-grid game-mod-grid" id="gameModGrid"></div>
        <div id="gameModsEmpty"></div>
      </div>
    </section>

    <section class="section section--tight related-section">
      <div class="container">
        <div class="section-head" style="margin-bottom:24px">
          <div data-reveal>
            <span class="eyebrow">Keep exploring</span>
            <h2 class="section-title" style="font-size:clamp(1.6rem,2.8vw,2.3rem)">More <em>libraries</em></h2>
          </div>
          <a class="link-arrow" href="games.html">All ${GAMES.length} games ${I.arrowRight}</a>
        </div>
        <div class="game-grid" id="gameRelated"></div>
      </div>
    </section>
  `;

  /* ------------------------------ filtering ------------------------------ */

  const state = {
    q: params.get("q") || "",
    type: params.get("type") || "all",
    sort: params.get("sort") || "downloads"
  };
  if (!["downloads", "newest", "rating", "az"].includes(state.sort)) state.sort = "downloads";
  if (state.type !== "all" && !types.some((t) => t.id === state.type)) state.type = "all";

  const grid = $("#gameModGrid");
  const countEl = $("#gameModResults");
  const emptyEl = $("#gameModsEmpty");
  const searchInput = $("#gameModSearch");
  const clearBtn = $("#gameModClear");
  const sortSelect = $("#gameModSort");
  const filterBar = $("#gameTypeBar");

  const esc = (s) => s.replace(/[&<>"']/g, (ch) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[ch]));

  function typeCount(id) {
    return mods.filter((m) => m.type === id).length;
  }

  function renderChips() {
    filterBar.innerHTML = [
      `<button class="filter-chip ${state.type === "all" ? "is-active" : ""}" data-type="all">All mods <small>${mods.length}</small></button>`,
      ...types.map((t) => `<button class="filter-chip ${state.type === t.id ? "is-active" : ""}" data-type="${t.id}">${t.glyph} ${t.name} <small>${typeCount(t.id)}</small></button>`)
    ].join("");
  }

  function matches(m) {
    if (state.type !== "all" && m.type !== state.type) return false;
    if (!state.q.trim()) return true;
    const q = state.q.trim().toLowerCase();
    const author = getAuthor(m.authorId).name.toLowerCase();
    return (m.title + " " + m.blurb + " " + author + " " + m.tags.join(" ") + " " + getType(m.type).name)
      .toLowerCase()
      .includes(q);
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
    p.set("id", g.id);
    if (state.q) p.set("q", state.q);
    if (state.type !== "all") p.set("type", state.type);
    if (state.sort !== "downloads") p.set("sort", state.sort);
    history.replaceState(null, "", "game.html?" + p.toString());
  }

  function render() {
    const list = sorted(mods.filter(matches));

    grid.innerHTML = list.map((m, i) => MV.modCard(m, i)).join("");

    const typeLabel = state.type === "all" ? "" : ` in <strong>${getType(state.type).name}</strong>`;
    countEl.innerHTML = `Showing <strong>${list.length}</strong> of ${mods.length} mods${typeLabel}${state.q ? ` matching “${esc(state.q)}”` : ""}`;

    emptyEl.innerHTML = list.length
      ? ""
      : `<div class="empty-state">
          <div class="empty-state__icon">${I.search}</div>
          <h3>No mods matched</h3>
          <p>Try a different keyword or reset the type filter.</p>
          <button class="btn btn--ghost" data-reset-library>Reset filters</button>
        </div>`;

    clearBtn.classList.toggle("is-visible", Boolean(state.q));
    $$(".filter-chip", filterBar).forEach((chip) => chip.classList.toggle("is-active", chip.dataset.type === state.type));

    syncURL();
    MV.initReveal();
  }

  filterBar.addEventListener("click", (e) => {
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
    if (e.target.closest("[data-reset-library]")) {
      state.q = "";
      state.type = "all";
      state.sort = "downloads";
      searchInput.value = "";
      sortSelect.value = "downloads";
      render();
    }
  });

  /* -------------------------------- related -------------------------------- */

  $("#gameRelated").innerHTML = related.map((r, i) => MV.gameCard(r, i)).join("");

  searchInput.value = state.q;
  sortSelect.value = state.sort;
  renderChips();
  render();
})();
