/* ==========================================================================
   MODVERSE — UI engine (icons, renderers, overlays, interactions)
   ========================================================================== */

const MV = (() => {
  const $ = (sel, ctx = document) => ctx.querySelector(sel);
  const $$ = (sel, ctx = document) => Array.from(ctx.querySelectorAll(sel));

  const I = {
    search: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"><circle cx="11" cy="11" r="7"/><path d="m20 20-3.5-3.5"/></svg>',
    download: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M12 3v12"/><path d="m7 10 5 5 5-5"/><path d="M5 21h14"/></svg>',
    arrowRight: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M4 12h15"/><path d="m13 6 6 6-6 6"/></svg>',
    arrowUpRight: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M7 17 17 7"/><path d="M8 7h9v9"/></svg>',
    star: '<svg viewBox="0 0 24 24" fill="currentColor" stroke="none"><path d="m12 2.6 2.9 5.9 6.5.9-4.7 4.6 1.1 6.5L12 17.4l-5.8 3.1 1.1-6.5-4.7-4.6 6.5-.9z"/></svg>',
    starOutline: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linejoin="round"><path d="m12 2.6 2.9 5.9 6.5.9-4.7 4.6 1.1 6.5L12 17.4l-5.8 3.1 1.1-6.5-4.7-4.6 6.5-.9z"/></svg>',
    heart: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M20.8 5.6a5.4 5.4 0 0 0-7.6 0L12 6.8l-1.2-1.2a5.4 5.4 0 0 0-7.6 7.6l8.8 8.8 8.8-8.8a5.4 5.4 0 0 0 0-7.6Z"/></svg>',
    users: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2"/><circle cx="9" cy="7" r="4"/><path d="M22 21v-2a4 4 0 0 0-3-3.9"/><path d="M16 3.1a4 4 0 0 1 0 7.8"/></svg>',
    gamepad: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M6 11h4M8 9v4"/><path d="M15.5 12h.01M18 10h.01"/><rect x="2" y="6" width="20" height="12" rx="5"/></svg>',
    bolt: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M13 2 4 14h7l-1 8 9-12h-7l1-8Z"/></svg>',
    check: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="m4.5 12.5 5 5 10-11"/></svg>',
    close: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round"><path d="M5 5l14 14M19 5 5 19"/></svg>',
    menu: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"><path d="M3 6h18M3 12h18M3 18h18"/></svg>',
    upload: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M12 17V3"/><path d="m7 8 5-5 5 5"/><path d="M4 15v4a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2v-4"/></svg>',
    sparkles: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"><path d="m12 3 1.9 5.1L19 10l-5.1 1.9L12 17l-1.9-5.1L5 10l5.1-1.9L12 3Z"/><path d="M19 16.5 19.8 19l2.5.8-2.5.8L19 23l-.8-2.4-2.5-.8 2.5-.8.8-2.5Z"/></svg>',
    crown: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linejoin="round"><path d="M3 8l4 4 5-7 5 7 4-4-2 11H5L3 8Z"/><path d="M5 19h14"/></svg>',
    shield: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linejoin="round"><path d="M12 2.5 20 6v6c0 5-3.4 8.3-8 9.5C7.4 20.3 4 17 4 12V6l8-3.5Z"/><path d="m9 12 2 2 4-4"/></svg>',
    verified: '<svg viewBox="0 0 24 24" fill="currentColor"><path d="m12 1.8 2.6 2 3.3-.5 1.4 3 3 1.4-.5 3.3 2 2.6-2 2.6.5 3.3-3 1.4-1.4 3-3.3-.5-2.6 2-2.6-2-3.3.5-1.4-3-3-1.4.5-3.3-2-2.6 2-2.6-.5-3.3 3-1.4 1.4-3 3.3.5L12 1.8Z"/><path d="m7.8 12 2.8 2.8 5.6-5.6" fill="none" stroke="#0a0a11" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/></svg>',
    copy: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linejoin="round"><rect x="9" y="9" width="11" height="11" rx="2"/><path d="M5 15H4a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h9a2 2 0 0 1 2 2v1"/></svg>',
    share: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><circle cx="18" cy="5" r="3"/><circle cx="6" cy="12" r="3"/><circle cx="18" cy="19" r="3"/><path d="m8.6 13.5 6.8 4M15.4 6.5l-6.8 4"/></svg>',
    clock: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"><circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/></svg>',
    file: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linejoin="round"><path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8l-6-6Z"/><path d="M14 2v6h6"/></svg>',
    info: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"><circle cx="12" cy="12" r="9"/><path d="M12 11v5M12 8h.01"/></svg>',
    eye: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linejoin="round"><path d="M2 12s3.6-7 10-7 10 7 10 7-3.6 7-10 7-10-7-10-7Z"/><circle cx="12" cy="12" r="3"/></svg>',
    award: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linejoin="round"><circle cx="12" cy="9" r="6"/><path d="m8.5 14-1.5 8 5-3 5 3-1.5-8"/></svg>',
    grid: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linejoin="round"><rect x="3" y="3" width="7" height="7" rx="1.5"/><rect x="14" y="3" width="7" height="7" rx="1.5"/><rect x="3" y="14" width="7" height="7" rx="1.5"/><rect x="14" y="14" width="7" height="7" rx="1.5"/></svg>',
    list: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"><path d="M8 6h13M8 12h13M8 18h13M3 6h.01M3 12h.01M3 18h.01"/></svg>',
    chevronDown: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><path d="m6 9 6 6 6-6"/></svg>',
    chevronRight: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><path d="m9 6 6 6-6 6"/></svg>',
    external: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M18 13v7H4V6h7"/><path d="M15 3h6v6"/><path d="M10 14 21 3"/></svg>',
    mail: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linejoin="round"><rect x="2" y="4" width="20" height="16" rx="3"/><path d="m3 7 9 6 9-6"/></svg>',
    discord: '<svg viewBox="0 0 24 24" fill="currentColor"><path d="M19.3 5.3A16.9 16.9 0 0 0 15.1 4l-.3.6a12.6 12.6 0 0 1 3.7 1.4 12.5 12.5 0 0 0-10.9 0A12.6 12.6 0 0 1 11.2 4l-.3-.6a16.9 16.9 0 0 0-4.2 1.3C4.1 8.6 3.4 11.8 3.7 15a17 17 0 0 0 5.1 2.6l.7-1.1a10 10 0 0 1-1.8-.9l.4-.3a12 12 0 0 0 10 0l.4.3c-.6.4-1.2.7-1.8.9l.7 1.1A17 17 0 0 0 23 15c.3-3.2-.4-6.4-3.7-9.7ZM9.5 13.3c-.8 0-1.5-.7-1.5-1.6s.7-1.6 1.5-1.6 1.5.7 1.5 1.6-.7 1.6-1.5 1.6Zm5 0c-.8 0-1.5-.7-1.5-1.6s.7-1.6 1.5-1.6 1.5.7 1.5 1.6-.7 1.6-1.5 1.6Z"/></svg>',
    twitter: '<svg viewBox="0 0 24 24" fill="currentColor"><path d="M18.9 2H22l-6.8 7.8L23.2 22h-6.3l-4.9-6.4L6.4 22H3.3l7.3-8.3L2.8 2h6.5l4.4 5.8L18.9 2Zm-1.1 18h1.7L7.3 3.8H5.5L17.8 20Z"/></svg>',
    youtube: '<svg viewBox="0 0 24 24" fill="currentColor"><path d="M23 7.2a3.2 3.2 0 0 0-2.2-2.3C19 4.4 12 4.4 12 4.4s-7 0-8.8.5A3.2 3.2 0 0 0 1 7.2 34 34 0 0 0 .5 12 34 34 0 0 0 1 16.8a3.2 3.2 0 0 0 2.2 2.3c1.8.5 8.8.5 8.8.5s7 0 8.8-.5a3.2 3.2 0 0 0 2.2-2.3A34 34 0 0 0 23.5 12 34 34 0 0 0 23 7.2ZM9.7 15.5v-7l6 3.5-6 3.5Z"/></svg>',
    twitch: '<svg viewBox="0 0 24 24" fill="currentColor"><path d="M4.3 2 2.5 6.3V20h5v3h3l3-3h4.5L23 15V2H4.3Zm16.4 12-3.5 3.5h-5L9 20.7V17H4.8V4h15.9v10ZM15 7h2v6h-2V7Zm-5.5 0h2v6h-2V7Z"/></svg>',
    globe: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7"><circle cx="12" cy="12" r="9"/><path d="M3 12h18M12 3a15 15 0 0 1 0 18 15 15 0 0 1 0-18Z"/></svg>',
    layers: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linejoin="round"><path d="m12 2 9 5-9 5-9-5 9-5Z"/><path d="m3 12 9 5 9-5"/><path d="m3 17 9 5 9-5"/></svg>',
    play: '<svg viewBox="0 0 24 24" fill="currentColor"><path d="M8 5v14l11-7L8 5Z"/></svg>',
    filter: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"><path d="M4 6h16M7 12h10M10 18h4"/></svg>',
    refresh: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M21 12a9 9 0 1 1-2.6-6.4"/><path d="M21 3v6h-6"/></svg>'
  };

  /* ------------------------------- markup -------------------------------- */

  function avatar(author, extra = "") {
    if (!author) return "";
    const initialsText = initials(author.name);
    return `<span class="avatar ${extra}" style="--a1:${author.colors[0]};--a2:${author.colors[1]}">${initialsText}</span>`;
  }

  function artBlock(colors, glyph, label, inner = "", extraClass = "") {
    return `<div class="art ${extraClass}" style="--c1:${colors[0]};--c2:${colors[1]};--c3:${colors[2]}">
      <div class="art-rays"></div>
      <div class="art-grid"></div>
      <div class="art-emblem"><span>${glyph}</span></div>
      <div class="art-noise"></div>
      ${label ? `<div class="art-game">${label}</div>` : ""}
      ${inner}
    </div>`;
  }

  function modCard(m, index = 0) {
    const a = getAuthor(m.authorId);
    const type = getType(m.type) || MOD_TYPES[0];
    return `<article class="mod-card" data-reveal style="--reveal-delay:${(index % 6) * 55}ms">
      ${artBlock(m.colors, m.glyph, m.game, `
        <div class="art-badges">
          ${m.featured ? `<span class="badge badge--violet">✦ Featured</span>` : `<span class="badge">${getCategory(m.category).name}</span>`}
          <span class="badge badge--push">v${m.version}</span>
        </div>
        <button class="mod-card__quick" data-download="${m.id}" aria-label="Download ${m.title}" title="Quick download">${I.download}</button>
      `)}
      <div class="mod-card__body">
        <h3 class="mod-card__title"><a href="mod.html?id=${m.id}">${m.title}</a></h3>
        <div class="mod-card__meta">
          <span class="mod-card__type">${type.glyph} ${type.name}</span>
          <span class="mod-card__sep">·</span>
          <span>${m.size}</span>
          <span class="mod-card__price ${m.premium ? "is-premium" : ""}">${m.premium ? I.crown + " Premium" : "Free"}</span>
        </div>
        <div class="mod-card__foot">
          <div class="mod-card__author">${avatar(a, "avatar--sm")}<span>${a.name}</span></div>
          <div class="mod-card__stats">
            <span>${I.star.replace("<svg", '<svg class="rating-star"')}<b>${m.rating}</b></span>
            <span>${I.download}${fmtNum(m.downloads)}</span>
          </div>
        </div>
      </div>
    </article>`;
  }

  function gameCard(g, index = 0) {
    return `<a class="game-card" href="game.html?id=${g.id}" data-reveal style="--reveal-delay:${(index % 8) * 40}ms">
      <div class="game-card__cover">
        ${artBlock(g.colors, g.glyph, "", `
          <span class="game-card__count">${g.modCount} mods</span>
          <span class="game-card__year">${g.year}</span>
        `)}
      </div>
      <div class="game-card__body">
        <h3 class="game-card__name">${g.name}</h3>
        <p class="game-card__meta">${g.genres} · ${g.dev}</p>
        <span class="game-card__cta">Browse mods ${I.arrowRight}</span>
      </div>
    </a>`;
  }

  function spotlight(m) {
    const a = getAuthor(m.authorId);
    return `<article class="spotlight" data-reveal>
      <a class="spotlight__art" href="mod.html?id=${m.id}" aria-label="${m.title}">
        ${artBlock(m.colors, m.glyph, m.game, `
          <span class="spotlight__tag"><span class="dot"></span> Editor's spotlight</span>
        `, "art--wide")}
      </a>
      <div class="spotlight__body">
        <span class="spotlight__game">${m.game} · ${getCategory(m.category).name}</span>
        <h3 class="spotlight__title"><a href="mod.html?id=${m.id}">${m.title}</a></h3>
        <p class="spotlight__desc">${m.blurb}</p>
        <div class="spotlight__meta">
          <span>${I.star.replace("<svg", '<svg class="rating-star"')}<b style="color:#fff">${m.rating}</b> (${fmtNum(m.reviews)})</span>
          <span>${I.download}${fmtNum(m.downloads)} downloads</span>
          <span>${I.clock}Updated ${m.updated}</span>
        </div>
        <div class="spotlight__author">
          ${avatar(a)}
          <div><strong>${a.name}</strong><span>${a.role}</span></div>
        </div>
        <div class="spotlight__actions">
          <a class="btn btn--primary" href="mod.html?id=${m.id}">View mod ${I.arrowRight}</a>
          <button class="btn btn--ghost" data-download="${m.id}">${I.download} Download</button>
        </div>
      </div>
    </article>`;
  }

  function categoryCard(cat, index) {
    return `<a class="cat-card" href="explore.html?category=${cat.id}" data-reveal style="--reveal-delay:${index * 45}ms">
      ${artBlock(cat.colors, cat.glyph, "")}
      <div class="cat-card__top">
        <span class="cat-card__icon">${cat.glyph}</span>
        <span class="cat-card__index">${String(index + 1).padStart(2, "0")}</span>
      </div>
      <h3 class="cat-card__name">${cat.name}</h3>
      <div class="cat-card__meta">
        <span>${fmtFull(cat.count)} mods</span>
        <span>·</span>
        <span>${cat.games} games</span>
      </div>
    </a>`;
  }

  function authorCard(a, index) {
    return `<article class="author-card" data-reveal style="--reveal-delay:${index * 50}ms;--glow:${a.colors[0]}44">
      <span class="author-card__rank">#${String(a.rank).padStart(2, "0")}</span>
      <div class="author-card__head">
        <span class="avatar-ring">${avatar(a)}</span>
        <div>
          <div class="author-card__name">${a.name} <span style="color:var(--violet-soft);font-size:.6rem">${I.verified.replace("<svg", '<svg style="width:11px;height:11px;display:inline;vertical-align:-1px"')}</span></div>
          <div class="author-card__real">${a.real}</div>
          <div class="author-card__role">${a.role}</div>
        </div>
      </div>
      <div class="author-card__stats">
        <div><strong>${fmtNum(a.downloads)}</strong><span>Downloads</span></div>
        <div><strong>${fmtNum(a.followers)}</strong><span>Followers</span></div>
      </div>
      <div class="author-card__foot">
        <span class="author-card__mods">${a.mods} mods published</span>
        <button class="follow-btn" data-follow="${a.id}">Follow</button>
      </div>
    </article>`;
  }

  function releaseRow(m) {
    const a = getAuthor(m.authorId);
    return `<div class="release-row">
      <div class="release-row__art">${artBlock(m.colors, m.glyph, "")}</div>
      <div>
        <div class="release-row__title"><a href="mod.html?id=${m.id}">${m.title}</a></div>
        <div class="release-row__meta">
          <span>${m.game}</span><span>·</span><span>${a.name}</span><span>·</span><span>${m.updated}</span>
        </div>
      </div>
      <span class="release-row__version">v${m.version} · ${m.size}</span>
      <button class="release-row__get" data-download="${m.id}" aria-label="Download ${m.title}">${I.download}</button>
    </div>`;
  }

  function tickerItem(t) {
    return `<li class="ticker-item">
      <span class="avatar" style="--a1:#8b5cf6;--a2:#22d3ee">${t.user[0].toUpperCase()}</span>
      <p><strong>${t.user}</strong> grabbed <span>${t.mod}</span></p>
      <time>${t.time}</time>
    </li>`;
  }

  /* ------------------------------- overlays ------------------------------- */

  function injectOverlays() {
    if ($("#mvSearch")) return;
    document.body.insertAdjacentHTML("beforeend", `
      <div class="overlay" id="mvSearch" role="dialog" aria-modal="true" aria-label="Search MODVERSE">
        <div class="overlay__panel search-panel">
          <div class="search-input-row">
            ${I.search}
            <input type="search" id="mvSearchInput" placeholder="Search mods, games or creators…" autocomplete="off" aria-label="Search mods">
            <kbd>Esc</kbd>
          </div>
          <div class="search-body" id="mvSearchBody"></div>
          <div class="search-foot">
            <span><kbd>↵</kbd> open first result</span>
            <span>${MODS.length} demo mods indexed</span>
          </div>
        </div>
      </div>

      <div class="overlay" id="mvModal" role="dialog" aria-modal="true" aria-label="Download mod">
        <div class="overlay__panel modal-panel" id="mvModalPanel"></div>
      </div>

      <div class="toast-stack" id="mvToasts" aria-live="polite"></div>
      <div id="mvScrollProgress" style="position:fixed;top:0;left:0;height:2px;width:0;z-index:150;background:var(--grad);box-shadow:0 0 12px rgba(139,92,246,.8);pointer-events:none;transition:width .1s linear"></div>
    `);

    $("#mvSearch").addEventListener("click", (e) => { if (e.target.id === "mvSearch") closeSearch(); });
    $("#mvModal").addEventListener("click", (e) => { if (e.target.id === "mvModal") closeModal(); });
    $("#mvSearchInput").addEventListener("input", (e) => renderSearch(e.target.value));
    $("#mvSearchInput").addEventListener("keydown", (e) => {
      if (e.key === "Enter") {
        const first = $("#mvSearchBody a.search-result");
        if (first) window.location.href = first.getAttribute("href");
      }
    });
  }

  function openSearch() {
    injectOverlays();
    const overlay = $("#mvSearch");
    overlay.classList.add("is-open");
    document.body.style.overflow = "hidden";
    renderSearch("");
    setTimeout(() => $("#mvSearchInput").focus(), 60);
  }

  function closeSearch() {
    const overlay = $("#mvSearch");
    if (!overlay) return;
    overlay.classList.remove("is-open");
    document.body.style.overflow = "";
  }

  function renderSearch(q) {
    const body = $("#mvSearchBody");
    if (!body) return;
    const query = q.trim().toLowerCase();
    let list = MODS;
    if (query) {
      list = MODS.filter((m) =>
        (m.title + " " + m.game + " " + (m.gameId ? (getGame(m.gameId)?.alias || "") : "") + " " + m.tags.join(" ") + " " + getAuthor(m.authorId).name).toLowerCase().includes(query)
      );
    } else {
      list = [...MODS].sort((a, b) => b.downloads - a.downloads).slice(0, 5);
    }

    const gameHits = query
      ? GAMES.filter((g) => (g.name + " " + g.dev + " " + g.genres + " " + (g.alias || "")).toLowerCase().includes(query)).slice(0, 3)
      : [];

    if (!list.length && !gameHits.length) {
      body.innerHTML = `<div class="search-empty">No results for “${q}”.<br>Try a game like <strong>Skyrim</strong>, <strong>GTA</strong> or <strong>Minecraft</strong>.</div>`;
      return;
    }

    body.innerHTML = `
      ${gameHits.length ? `
        <div class="search-label">Games</div>
        ${gameHits.map((g) => `
          <a class="search-result" href="game.html?id=${g.id}">
            ${artBlock(g.colors, g.glyph, "")}
            <div class="search-result__main">
              <div class="search-result__title">${g.name}</div>
              <div class="search-result__meta">${g.modCount} mods · ${g.genres}</div>
            </div>
            <span class="search-result__go">Browse ${I.chevronRight}</span>
          </a>
        `).join("")}
      ` : ""}
      ${list.length ? `
        <div class="search-label">${query ? `${list.length} mod result${list.length > 1 ? "s" : ""}` : "Most downloaded right now"}</div>
        ${list.slice(0, 8).map((m) => `
          <a class="search-result" href="mod.html?id=${m.id}">
            ${artBlock(m.colors, m.glyph, "")}
            <div class="search-result__main">
              <div class="search-result__title">${m.title}</div>
              <div class="search-result__meta">${m.game} · ${fmtNum(m.downloads)} downloads · v${m.version}</div>
            </div>
            <span class="search-result__go">Open ${I.chevronRight}</span>
          </a>
        `).join("")}
      ` : ""}
    `;
  }

  let activeTimer = null;

  function openDownload(modId) {
    const m = getMod(modId);
    if (!m) return;
    injectOverlays();
    if (activeTimer) { clearInterval(activeTimer); activeTimer = null; }
    const a = getAuthor(m.authorId);
    const panel = $("#mvModalPanel");
    panel.innerHTML = `
      <button class="panel-close" data-close-modal aria-label="Close">${I.close}</button>
      <div class="modal-head">
        <span class="modal-head__icon">${I.download}</span>
        <div>
          <h3>Download ${m.title}</h3>
          <p>${m.premium ? "Premium · included with your plan" : "Free"} · Verified safe · ${fmtFull(m.downloads)} downloads</p>
        </div>
      </div>
      <div class="modal-cover">
        ${artBlock(m.colors, m.glyph, "")}
        <div>
          <div class="modal-cover__title">${m.title}</div>
          <div class="modal-cover__meta">${m.game} · by ${a.name}</div>
        </div>
      </div>
      <div class="file-meta">
        <div><span>Version</span><strong>${m.version}</strong></div>
        <div><span>File size</span><strong>${m.size}</strong></div>
        <div><span>Updated</span><strong>${m.updated}</strong></div>
        <div><span>Requires</span><strong>${m.game}</strong></div>
      </div>
      <div class="download-progress" id="mvProgress">
        <div class="progress-track"><div class="progress-fill" id="mvProgressFill"></div></div>
        <div class="progress-meta"><span id="mvProgressLabel">Preparing secure download…</span><strong id="mvProgressPct">0%</strong></div>
      </div>
      <div class="modal-actions">
        <button class="btn btn--primary" data-start-download="${m.id}">${I.download} Start download</button>
        <button class="btn btn--ghost" data-collect="${m.id}">${I.heart} Add to collection</button>
      </div>
      <p class="modal-note">${I.shield} Demo project: no real file will be downloaded. In production this link would serve a virus-scanned archive.</p>
    `;
    const overlay = $("#mvModal");
    overlay.classList.add("is-open");
    document.body.style.overflow = "hidden";
  }

  function closeModal() {
    const overlay = $("#mvModal");
    if (!overlay) return;
    overlay.classList.remove("is-open");
    document.body.style.overflow = "";
    if (activeTimer) { clearInterval(activeTimer); activeTimer = null; }
  }

  function toast(title, text, variant = "success") {
    injectOverlays();
    const stack = $("#mvToasts");
    const el = document.createElement("div");
    el.className = "toast";
    el.innerHTML = `
      <span class="toast__icon ${variant === "violet" ? "toast__icon--violet" : ""}">${variant === "violet" ? I.sparkles : I.check}</span>
      <div class="toast__text"><strong>${title}</strong><span>${text}</span></div>
    `;
    stack.appendChild(el);
    requestAnimationFrame(() => el.classList.add("is-visible"));
    setTimeout(() => {
      el.classList.add("is-leaving");
      setTimeout(() => el.remove(), 320);
    }, 4200);
  }

  /* ----------------------------- interactions ----------------------------- */

  function initHeader() {
    const header = $(".site-header");
    if (!header) return;
    const onScroll = () => header.classList.toggle("is-scrolled", window.scrollY > 14);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });

    const toggle = $(".nav-toggle");
    if (toggle) {
      toggle.addEventListener("click", () => {
        const open = header.classList.toggle("is-open");
        toggle.setAttribute("aria-expanded", String(open));
        toggle.innerHTML = open ? I.close : I.menu;
      });
    }

    const searchBtn = $("[data-search-open]");
    if (searchBtn) searchBtn.addEventListener("click", openSearch);

    const path = window.location.pathname.split("/").pop() || "index.html";
    $$(".nav-link, .mobile-nav a[data-nav]").forEach((link) => {
      const href = link.getAttribute("href") || "";
      const subPage = (path === "game.html" && href === "games.html") || (path === "mod.html" && href === "explore.html");
      if (href === path || subPage) link.classList.add("is-active");
    });
  }

  function initScroll() {
    const bar = $("#mvScrollProgress");
    if (bar) {
      const update = () => {
        const h = document.documentElement.scrollHeight - window.innerHeight;
        bar.style.width = (h > 0 ? (window.scrollY / h) * 100 : 0) + "%";
      };
      update();
      window.addEventListener("scroll", update, { passive: true });
      window.addEventListener("resize", update);
    }
  }

  function initReveal() {
    const items = $$("[data-reveal]");
    if (!items.length) return;
    if (!("IntersectionObserver" in window)) {
      items.forEach((el) => el.classList.add("is-visible"));
      return;
    }
    const io = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("is-visible");
          io.unobserve(entry.target);
        }
      });
    }, { rootMargin: "0px 0px -8% 0px", threshold: 0.05 });
    items.forEach((el) => io.observe(el));
  }

  function initCounters() {
    const counters = $$("[data-counter]");
    if (!counters.length) return;
    const animate = (el) => {
      const target = parseFloat(el.dataset.counter);
      const decimals = parseInt(el.dataset.decimals || "0", 10);
      const suffix = el.dataset.suffix || "";
      const duration = 1600;
      const start = performance.now();
      const step = (now) => {
        const p = Math.min((now - start) / duration, 1);
        const eased = 1 - Math.pow(1 - p, 3);
        const current = target * eased;
        el.textContent = (decimals ? current.toFixed(decimals) : Math.round(current).toLocaleString("en-US")) + suffix;
        if (p < 1) requestAnimationFrame(step);
        else el.textContent = (decimals ? target.toFixed(decimals) : Math.round(target).toLocaleString("en-US")) + suffix;
      };
      requestAnimationFrame(step);
    };
    const io = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          animate(entry.target);
          io.unobserve(entry.target);
        }
      });
    }, { threshold: 0.4 });
    counters.forEach((el) => io.observe(el));
  }

  function initDeck() {
    const visual = $("[data-deck]");
    const deck = visual ? $(".hero-deck", visual) : null;
    if (!visual || !deck || !window.matchMedia("(pointer: fine)").matches) return;
    visual.addEventListener("mousemove", (e) => {
      const r = visual.getBoundingClientRect();
      const x = (e.clientX - r.left) / r.width - 0.5;
      const y = (e.clientY - r.top) / r.height - 0.5;
      deck.style.transform = `rotateY(${x * 12}deg) rotateX(${-y * 10}deg)`;
    });
    visual.addEventListener("mouseleave", () => { deck.style.transform = ""; });
  }

  function initGlobal() {
    injectOverlays();
    initHeader();
    initScroll();
    initReveal();
    initCounters();
    initDeck();

    document.addEventListener("keydown", (e) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === "k") {
        e.preventDefault();
        openSearch();
      }
      if (e.key === "Escape") {
        closeSearch();
        closeModal();
        const header = $(".site-header");
        if (header && header.classList.contains("is-open")) {
          header.classList.remove("is-open");
          const toggle = $(".nav-toggle");
          if (toggle) { toggle.innerHTML = I.menu; toggle.setAttribute("aria-expanded", "false"); }
        }
      }
    });

    document.addEventListener("click", (e) => {
      const demo = e.target.closest("[data-demo-toast]");
      if (demo) {
        e.preventDefault();
        toast("Demo mode", demo.dataset.message || "This action is disabled in the showcase build.", "violet");
        return;
      }

      const dl = e.target.closest("[data-download]");
      if (dl) {
        e.preventDefault();
        openDownload(dl.dataset.download);
        return;
      }

      if (e.target.closest("[data-close-modal]")) { closeModal(); return; }

      const start = e.target.closest("[data-start-download]");
      if (start) {
        const bar = $("#mvProgress");
        const fill = $("#mvProgressFill");
        const pct = $("#mvProgressPct");
        const label = $("#mvProgressLabel");
        if (!bar || bar.classList.contains("is-active")) return;
        bar.classList.add("is-active");
        start.disabled = true;
        start.style.opacity = "0.65";
        let p = 0;
        activeTimer = setInterval(() => {
          p += Math.random() * 11 + 4;
          if (p >= 100) {
            p = 100;
            clearInterval(activeTimer);
            activeTimer = null;
            label.textContent = "Download complete — demo build";
            start.innerHTML = I.check + " Download started";
            toast("Download started", `${getMod(start.dataset.startDownload).title} · demo archive prepared.`);
          } else {
            label.textContent = p > 60 ? "Verifying checksum…" : "Downloading archive…";
          }
          fill.style.width = p + "%";
          pct.textContent = Math.round(p) + "%";
        }, 220);
        return;
      }

      const collect = e.target.closest("[data-collect]");
      if (collect) {
        collect.innerHTML = I.check + " Saved to collection";
        collect.style.color = "var(--green)";
        toast("Added to collection", "Find it under your library. (Demo action)", "violet");
        return;
      }

      const follow = e.target.closest("[data-follow]");
      if (follow) {
        const on = follow.classList.toggle("is-following");
        follow.textContent = on ? "Following" : "Follow";
        const a = getAuthor(follow.dataset.follow);
        toast(on ? "Following " + a.name : "Unfollowed", on ? "You'll see their new drops first." : "You can follow again anytime.", "violet");
        return;
      }

      const copy = e.target.closest("[data-copy]");
      if (copy) {
        const text = copy.dataset.copy;
        if (navigator.clipboard) navigator.clipboard.writeText(text).catch(() => {});
        toast("Copied to clipboard", text.length > 48 ? text.slice(0, 48) + "…" : text, "violet");
      }
    });

    document.addEventListener("submit", (e) => {
      const form = e.target;
      if (form.matches("[data-newsletter]")) {
        e.preventDefault();
        const input = $("input", form);
        if (!input.value.includes("@")) {
          toast("Check your email", "That address doesn't look right.", "violet");
          input.focus();
          return;
        }
        toast("You're on the list", "Weekly mod drops, every Friday. (Demo)");
        form.reset();
      }
    });
  }

  return {
    $, $$, I,
    artBlock, avatar, modCard, gameCard, spotlight, categoryCard, authorCard, releaseRow, tickerItem,
    openSearch, closeSearch, openDownload, closeModal, toast,
    initGlobal, initReveal, initCounters
  };
})();

document.addEventListener("DOMContentLoaded", MV.initGlobal);
