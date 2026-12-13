/* ==========================================================================
   MODVERSE — mod detail page
   ========================================================================== */

(function () {
  const { $, $$, I } = MV;

  const params = new URLSearchParams(window.location.search);
  const wantedId = params.get("id");
  const m = wantedId ? getMod(wantedId) : (MODS.find((x) => x.spotlight) || MODS[0]);
  const root = $("#modPage");

  if (!m) {
    root.innerHTML = `
      <section class="page-hero">
        <div class="container">
          <nav class="breadcrumbs"><a href="index.html">Home</a> ${I.chevronRight} <a href="explore.html">Explore</a> ${I.chevronRight} <span>Not found</span></nav>
          <div class="empty-state" style="margin-top:20px">
            <div class="empty-state__icon">${I.search}</div>
            <h3>This mod has vanished into the void</h3>
            <p>The link may be outdated or the mod was removed by its creator.</p>
            <a class="btn btn--primary" href="explore.html">Browse all mods ${I.arrowRight}</a>
          </div>
        </div>
      </section>
    `;
    document.title = "Mod not found — MODVERSE";
    return;
  }

  const a = getAuthor(m.authorId);
  const cat = getCategory(m.category);
  const type = getType(m.type) || MOD_TYPES[0];
  const game = m.gameId ? getGame(m.gameId) : getGameByName(m.game);
  const shareURL = window.location.origin + window.location.pathname + "?id=" + m.id;

  document.title = `${m.title} — ${m.game} mod · MODVERSE`;
  const meta = document.querySelector('meta[name="description"]');
  if (meta) meta.setAttribute("content", m.blurb);

  const shotColors = [
    m.colors,
    [m.colors[1], m.colors[2], m.colors[0]],
    [m.colors[2], m.colors[0], m.colors[1]],
    [m.colors[0], m.colors[2], m.colors[1]]
  ];
  const shotCaptions = [
    `${m.game} — in-engine capture`,
    "Night lighting & weather pass",
    `v${m.version} content showcase`,
    "Performance overlay · 120 FPS"
  ];

  const related = MODS.filter((x) => x.id !== m.id && (x.category === m.category || x.game === m.game)).slice(0, 3);
  if (related.length < 3) {
    MODS.forEach((x) => {
      if (related.length < 3 && x.id !== m.id && !related.includes(x)) related.push(x);
    });
  }

  root.innerHTML = `
    <section class="detail-hero">
      <div class="container">
        <nav class="breadcrumbs" aria-label="Breadcrumb">
          <a href="index.html">Home</a>
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="m9 6 6 6-6 6"/></svg>
          <a href="explore.html">Explore</a>
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="m9 6 6 6-6 6"/></svg>
          ${game ? `<a href="game.html?id=${game.id}">${game.name}</a>
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="m9 6 6 6-6 6"/></svg>` : ""}
          <a href="explore.html?category=${cat.id}">${cat.name}</a>
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="m9 6 6 6-6 6"/></svg>
          <span>${m.title}</span>
        </nav>

        <div class="detail-grid">
          <div class="detail-gallery" data-reveal>
            <div class="detail-gallery__main" id="galleryMain">
              <div id="galleryArt"></div>
              <div class="art-badges">
                <span class="badge badge--violet">✦ ${m.featured ? "Featured" : "Editor pick"}</span>
              </div>
              <div class="gallery-caption"><span class="dot"></span><span id="galleryCaption"></span></div>
            </div>
            <div class="detail-thumbs" id="galleryThumbs"></div>
          </div>

          <div class="detail-info" data-reveal style="--reveal-delay:110ms" id="detailInfo"></div>
        </div>
      </div>
    </section>

    <section class="detail-content">
      <div class="container">
        <div class="detail-tabbar" role="tablist" aria-label="Mod information">
          <button class="detail-tab is-active" data-panel="overview" role="tab">Overview</button>
          <button class="detail-tab" data-panel="changelog" role="tab">Changelog</button>
          <button class="detail-tab" data-panel="reviews" role="tab">Reviews <small>${fmtNum(m.reviews)}</small></button>
          <button class="detail-tab" data-panel="files" role="tab">Files <small>4</small></button>
        </div>

        <div class="detail-layout">
          <div>
            <div class="panel" data-panel-content="overview" id="panelOverview"></div>
            <div class="panel" data-panel-content="changelog" id="panelChangelog" hidden></div>
            <div class="panel" data-panel-content="reviews" id="panelReviews" hidden></div>
            <div class="panel" data-panel-content="files" id="panelFiles" hidden></div>
          </div>
          <aside id="detailAside"></aside>
        </div>

        <div class="related-section">
          <div class="section-head" style="margin-bottom:24px">
            <div>
              <span class="eyebrow">Same universe</span>
              <h2 class="section-title" style="font-size:clamp(1.6rem,2.8vw,2.3rem)">More like <em>this</em></h2>
            </div>
            <a class="link-arrow" href="${game ? `game.html?id=${game.id}` : `explore.html?category=${cat.id}`}">${game ? `All ${game.name} mods` : "View category"} ${I.arrowRight}</a>
          </div>
          <div class="mod-grid" id="relatedGrid"></div>
        </div>
      </div>
    </section>
  `;

  /* ------------------------------- gallery ------------------------------- */

  function renderShot(index) {
    $("#galleryArt").innerHTML = MV.artBlock(shotColors[index], m.glyph, "", "", "art--wide");
    $("#galleryCaption").textContent = shotCaptions[index];
    $$(".thumb").forEach((t, i) => t.classList.toggle("is-active", i === index));
  }

  $("#galleryThumbs").innerHTML = shotColors
    .map((colors, i) => `
      <button class="thumb ${i === 0 ? "is-active" : ""}" data-shot="${i}" aria-label="View screenshot ${i + 1}">
        ${MV.artBlock(colors, m.glyph, "")}
      </button>`)
    .join("");

  $("#galleryThumbs").addEventListener("click", (e) => {
    const btn = e.target.closest("[data-shot]");
    if (btn) renderShot(Number(btn.dataset.shot));
  });

  renderShot(0);

  /* -------------------------------- info --------------------------------- */

  $("#detailInfo").innerHTML = `
    <div class="detail-info__badges">
      ${m.featured ? `<span class="badge badge--violet">✦ Featured</span>` : ""}
      ${m.premium ? `<span class="badge badge--premium">${I.crown} Premium</span>` : `<span class="badge badge--cyan">Free</span>`}
      <span class="badge">${type.glyph} ${type.name}</span>
      <span class="badge">${cat.name}</span>
      <span class="badge" style="color:#a7f3d0;border-color:rgba(52,211,153,.3);background:rgba(52,211,153,.08)">${I.shield} Virus scanned</span>
    </div>

    <div class="detail-game">${game ? `<a href="game.html?id=${game.id}" style="color:inherit">${m.game}</a>` : m.game} <span>· ${type.name}</span></div>
    <h1 class="detail-title">${m.title}</h1>
    <p class="detail-desc">${m.blurb}</p>

    <a class="detail-author" href="explore.html?q=${encodeURIComponent(a.name)}">
      ${MV.avatar(a)}
      <div>
        <strong>${a.name} <span style="color:var(--violet-soft)">${I.verified.replace("<svg", '<svg style="width:12px;height:12px;display:inline;vertical-align:-1px"')}</span></strong>
        <span>${a.role} · ${a.mods} mods published</span>
      </div>
      <span class="detail-author__badge">${I.check} Verified</span>
    </a>

    <div class="detail-stats">
      <div class="detail-stat"><strong>${I.star.replace("<svg", '<svg class="rating-star"')}${m.rating}</strong><span>${fmtFull(m.reviews)} reviews</span></div>
      <div class="detail-stat"><strong>${I.download}${fmtNum(m.downloads)}</strong><span>Downloads</span></div>
      <div class="detail-stat"><strong>${I.heart}${fmtNum(m.likes)}</strong><span>Likes</span></div>
    </div>

    <div class="detail-actions">
      <button class="btn btn--primary btn--lg" data-download="${m.id}">${I.download} ${m.premium ? "Premium download" : "Download"} · ${m.size}</button>
      <button class="btn btn--ghost btn--lg" data-collect="${m.id}">${I.heart} Save</button>
      <button class="icon-btn" style="width:54px;height:54px" data-copy="${shareURL}" aria-label="Copy link" title="Copy link">${I.copy}</button>
    </div>

    <dl class="detail-meta">
      <div><dt>Version</dt><dd>${m.version}</dd></div>
      <div><dt>File size</dt><dd>${m.size}</dd></div>
      <div><dt>Mod type</dt><dd>${type.name}</dd></div>
      <div><dt>Game</dt><dd>${m.game}</dd></div>
      <div><dt>Last updated</dt><dd>${m.updated}</dd></div>
      <div><dt>Published</dt><dd>${m.published}</dd></div>
      <div><dt>Category</dt><dd>${cat.name}</dd></div>
      <div><dt>Downloads</dt><dd>${fmtFull(m.downloads)}</dd></div>
      <div><dt>License</dt><dd>${m.premium ? "Premium · included with plan" : "Free · Attribution"}</dd></div>
      <div><dt>Access</dt><dd>${m.premium ? "Premium" : "Free"}</dd></div>
    </dl>

    <div class="detail-tags">
      ${m.tags.map((t) => `<a class="tag" href="explore.html?q=${encodeURIComponent(t)}">${t}</a>`).join("")}
    </div>
  `;

  /* ------------------------------- overview ------------------------------ */

  const featureIcons = [I.bolt, I.layers, I.shield, I.refresh];
  const featureCopy = [
    "Hand-authored content built from scratch — no reused vanilla assets.",
    "Balanced against the base game and tested on a clean save.",
    "Seamless integration with existing saves and popular mods.",
    "Actively maintained with a public changelog and bug tracker."
  ];

  $("#panelOverview").innerHTML = `
    <div class="panel__head">
      <h2>About this mod</h2>
      <span class="badge">v${m.version}</span>
    </div>
    <div class="prose">
      <p>${m.description}</p>
      <p>Installation is straightforward: drop the archive into your mod manager, enable the plugin and load a save.
      A clean install is recommended. The creator ships a full README, a troubleshooting guide and a Discord thread for support.</p>
    </div>

    <h3>What's inside</h3>
    <div class="feature-grid">
      ${m.tags.slice(0, 4).map((tag, i) => `
        <div class="feature-item">
          ${featureIcons[i]}
          <div><strong>${tag}</strong>${featureCopy[i]}</div>
        </div>`).join("")}
    </div>

    <h3>Installation</h3>
    <div class="prose">
      <ul>
        <li>Verify your <strong>${m.game}</strong> installation and update to the latest patch.</li>
        <li>Download the <strong>${m.size}</strong> archive from this page and let your mod manager import it.</li>
        <li>Enable <strong>${m.title}</strong> in the load order — place it after the base game files.</li>
        <li>Launch the game and load any save. A new game is only required for the intro sequence.</li>
      </ul>
    </div>
    <div class="legal-note">${I.info} Always back up your saves before installing large overhauls. This is a demo project — files on this page are fictional.</div>
  `;

  /* ------------------------------ changelog ------------------------------ */

  const bump = (v, delta) => {
    const p = v.split(".");
    p[p.length - 1] = String(Math.max(0, parseInt(p[p.length - 1], 10) + delta));
    return p.join(".");
  };

  $("#panelChangelog").innerHTML = `
    <div class="panel__head"><h2>Changelog</h2><span class="panel__sub">Semantic versioning</span></div>
    <div class="changelog">
      <div class="changelog__item">
        <div class="changelog__head"><strong>v${m.version}</strong><span>· ${m.updated}</span><span class="badge badge--cyan" style="height:20px">Latest</span></div>
        <ul>
          <li>Rebalanced ${m.tags[0].toLowerCase()} values based on 1,200+ community reports.</li>
          <li>Fixed a rare crash when loading an existing save with the mod enabled.</li>
          <li>Improved performance by 8–12% in dense areas.</li>
        </ul>
      </div>
      <div class="changelog__item">
        <div class="changelog__head"><strong>v${bump(m.version, -1)}</strong><span>· 3 weeks ago</span></div>
        <ul>
          <li>Added two new ${m.tags[1].toLowerCase()} variants and a hidden questline.</li>
          <li>Updated textures to the new 4K pipeline.</li>
          <li>Localisation pass: EN, DE, FR, PL, RU, JP.</li>
        </ul>
      </div>
      <div class="changelog__item">
        <div class="changelog__head"><strong>v${bump(m.version, -2)}</strong><span>· 2 months ago</span></div>
        <ul>
          <li>Initial public release.</li>
          <li>Base compatibility with the latest game patch.</li>
        </ul>
      </div>
    </div>
  `;

  /* -------------------------------- reviews ------------------------------ */

  const reviewData = [
    {
      name: "kael.exe", colors: ["#8b5cf6", "#22d3ee"], stars: 5, date: "2 days ago",
      text: `Installed this on a clean save and ${m.title} immediately feels like official content. The ${m.tags[0].toLowerCase()} work is on another level — I keep stopping to take screenshots.`
    },
    {
      name: "mira_v", colors: ["#f472b6", "#8b5cf6"], stars: 5, date: "5 days ago",
      text: `Zero crashes across a 40-hour playthrough and the performance is genuinely better than vanilla. ${a.name} deserves every download.`
    },
    {
      name: "tundra", colors: ["#34d399", "#0ea5e9"], stars: 4, date: "1 week ago",
      text: `Beautiful ${m.tags[1].toLowerCase()} overhaul, though the install took me a minute to get right. Read the README and you'll be fine. Would love a lighter version for older GPUs.`
    }
  ];

  $("#panelReviews").innerHTML = `
    <div class="panel__head"><h2>Community reviews</h2><span class="panel__sub">${fmtFull(m.reviews)} verified reviews</span></div>
    <div class="rating-summary">
      <div>
        <div class="rating-summary__value">${m.rating}</div>
        <div class="stars">★★★★★</div>
        <div class="rating-summary__meta">out of 5</div>
      </div>
      <div class="rating-bars">
        <div class="rating-bar"><span>5★</span><div class="rating-bar__track"><div class="rating-bar__fill" style="width:79%"></div></div><span>79%</span></div>
        <div class="rating-bar"><span>4★</span><div class="rating-bar__track"><div class="rating-bar__fill" style="width:14%"></div></div><span>14%</span></div>
        <div class="rating-bar"><span>3★</span><div class="rating-bar__track"><div class="rating-bar__fill" style="width:4%"></div></div><span>4%</span></div>
        <div class="rating-bar"><span>2★</span><div class="rating-bar__track"><div class="rating-bar__fill" style="width:2%"></div></div><span>2%</span></div>
        <div class="rating-bar"><span>1★</span><div class="rating-bar__track"><div class="rating-bar__fill" style="width:1%"></div></div><span>1%</span></div>
      </div>
    </div>
    <div class="review__head" style="margin-top:14px">
      <button class="btn btn--ghost btn--sm" data-demo-toast data-message="Review form is disabled in this demo build.">Write a review</button>
      <span style="margin-left:auto;font-size:.66rem;color:var(--muted-2)">Sorted by most helpful</span>
    </div>
    ${reviewData.map((r) => `
      <article class="review">
        <div class="review__head">
          <span class="avatar" style="--a1:${r.colors[0]};--a2:${r.colors[1]}">${r.name.slice(0, 2).toUpperCase()}</span>
          <div><div class="review__name">${r.name}</div><div class="review__date">${r.date} · verified download</div></div>
          <div class="review__stars" aria-label="${r.stars} out of 5">${"★".repeat(r.stars)}${"☆".repeat(5 - r.stars)}</div>
        </div>
        <p class="review__body">${r.text}</p>
        <div class="review__foot">
          <button data-demo-toast data-message="Thanks — feedback recorded in demo mode.">${I.heart} Helpful (${Math.floor(Math.random() * 180) + 24})</button>
          <button data-demo-toast data-message="Replies are disabled in this demo build.">Reply</button>
        </div>
      </article>
    `).join("")}
  `;

  /* --------------------------------- files -------------------------------- */

  const slug = m.id;
  $("#panelFiles").innerHTML = `
    <div class="panel__head"><h2>Files</h2><span class="panel__sub">Scanned ${m.updated}</span></div>
    <ul class="file-list">
      <li><span>${I.file} ${slug}-${m.version}.zip</span><strong>${m.size} · main</strong></li>
      <li><span>${I.file} ${slug}-4k-textures.zip <span class="badge badge--violet" style="height:19px">Optional</span></span><strong>1.4 GB</strong></li>
      <li><span>${I.file} README.pdf</span><strong>240 KB</strong></li>
      <li><span>${I.file} checksum.sha256</span><strong>1 KB</strong></li>
    </ul>
    <div class="legal-note">${I.shield} All files are scanned with 68 antivirus engines before publishing. Checksums are published with every release.</div>
    <div style="margin-top:16px"><button class="btn btn--ghost" data-download="${m.id}">${I.download} Download all files</button></div>
  `;

  /* -------------------------------- aside -------------------------------- */

  $("#detailAside").innerHTML = `
    <div class="panel">
      <div class="panel__head"><h3 style="font-size:.82rem;letter-spacing:.1em;text-transform:uppercase;color:var(--muted-2)">Created by</h3></div>
      <div class="creator-mini">
        <span class="avatar-ring">${MV.avatar(a, "avatar--lg")}</span>
        <div><strong>${a.name}</strong><span>${a.real}</span></div>
      </div>
      <div class="creator-mini__stats">
        <div><strong>${a.mods}</strong><span>Mods</span></div>
        <div><strong>${fmtNum(a.downloads)}</strong><span>Downloads</span></div>
        <div><strong>${fmtNum(a.followers)}</strong><span>Followers</span></div>
      </div>
      <button class="btn btn--ghost btn--sm btn--block" style="margin-top:14px" data-follow="${a.id}">Follow creator</button>
    </div>

    <div class="panel">
      <div class="panel__head"><h3 style="font-size:.82rem;letter-spacing:.1em;text-transform:uppercase;color:var(--muted-2)">Requirements</h3></div>
      <ul class="side-list">
        <li>${I.gamepad}<span>Base game<br><strong>${game ? `<a href="game.html?id=${game.id}" style="color:inherit">${m.game}</a>` : m.game}</strong></span></li>
        <li>${I.shield}<span>Game version<br><strong>Latest patch</strong></span></li>
        <li>${I.file}<span>Free disk space<br><strong>${m.size}</strong></span></li>
        <li>${I.bolt}<span>Recommended GPU<br><strong>GTX 1060 / RX 580</strong></span></li>
        <li>${I.layers}<span>Mod manager<br><strong>Vortex or Mod Organizer 2</strong></span></li>
      </ul>
    </div>

    <div class="panel">
      <div class="panel__head"><h3 style="font-size:.82rem;letter-spacing:.1em;text-transform:uppercase;color:var(--muted-2)">Share</h3></div>
      <div class="share-row">
        <button data-copy="${shareURL}" aria-label="Copy link" title="Copy link">${I.copy}</button>
        <button data-demo-toast data-message="External sharing is disabled in this demo build." aria-label="Share on X" title="Share on X">${I.twitter}</button>
        <button data-demo-toast data-message="External sharing is disabled in this demo build." aria-label="Share on Discord" title="Share on Discord">${I.discord}</button>
        <button data-demo-toast data-message="External sharing is disabled in this demo build." aria-label="Share via email" title="Share via email">${I.mail}</button>
      </div>
      <button class="btn btn--quiet btn--sm btn--block" style="margin-top:12px" data-demo-toast data-message="Report submitted to the demo moderation queue.">Report this mod</button>
    </div>
  `;

  /* -------------------------------- related ------------------------------- */

  $("#relatedGrid").innerHTML = related.map((r, i) => MV.modCard(r, i)).join("");

  /* --------------------------------- tabs --------------------------------- */

  document.querySelector(".detail-tabbar").addEventListener("click", (e) => {
    const btn = e.target.closest("[data-panel]");
    if (!btn) return;
    $$(".detail-tab").forEach((b) => b.classList.remove("is-active"));
    btn.classList.add("is-active");
    $$("[data-panel-content]").forEach((p) => {
      p.hidden = p.dataset.panelContent !== btn.dataset.panel;
    });
  });

  MV.initReveal();
})();
