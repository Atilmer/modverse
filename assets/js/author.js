/* ==========================================================================
   MODVERSE — public creator page
   Creator hero, follow action, published mods and related creators.
   ========================================================================== */

(function () {
  const { $, $$, I } = MV;

  const root = $("#authorPage");
  if (!root) return;

  const params = new URLSearchParams(window.location.search);
  const id = params.get("id");
  const known = id && (AUTHORS.some((a) => a.id === id) || MVStore.getUserAuthor(id) || (MVStore.USER_AUTHOR && id === MVStore.USER_AUTHOR.id));

  if (!known) {
    document.title = "Creator not found — MODVERSE";
    root.innerHTML = `
      <section class="page-hero">
        <div class="container">
          <nav class="breadcrumbs" aria-label="Breadcrumb">
            <a href="index.html">Home</a>
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="m9 6 6 6-6 6"/></svg>
            <a href="authors.html">Creators</a>
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="m9 6 6 6-6 6"/></svg>
            <span>Not found</span>
          </nav>
          <div class="empty-state" style="margin-top:20px">
            <div class="empty-state__icon">${I.users}</div>
            <h3>This creator does not exist</h3>
            <p>The profile link may be outdated, or the account was removed from this browser.</p>
            <a class="btn btn--primary" href="authors.html">Browse the creator directory ${I.arrowRight}</a>
          </div>
        </div>
      </section>`;
    return;
  }

  const author = getAuthor(id);
  const user = MVStore.currentUser();
  const isMe = Boolean(user && user.id === id);
  const mods = MODS.filter((m) => m.authorId === id);
  const following = MVStore.isFollowing(id);
  const followers = (Number(author.followers) || 0) + (following && !isMe ? 1 : 0);
  const joined = author.joined || "2020";
  const handle = author.handle || "@" + id;

  document.title = `${author.name} — MODVERSE creator`;

  const others = MVStore.creatorDirectory()
    .filter((a) => a.id !== id)
    .sort((a, b) => (a.rank || 99) - (b.rank || 99))
    .slice(0, 3);

  const socials = author.socials || {};
  const socialLinks = [
    socials.x ? { icon: I.twitter, label: socials.x, name: "X / Twitter" } : null,
    socials.discord ? { icon: I.discord, label: socials.discord, name: "Discord" } : null,
    socials.youtube ? { icon: I.youtube, label: socials.youtube, name: "YouTube" } : null
  ].filter(Boolean);

  const modsMarkup = mods.length
    ? `<div class="mod-grid">${mods.map((m, i) => MV.modCard(m, i)).join("")}</div>`
    : `<div class="profile-empty">
        ${I.upload}
        <h3>No mods published yet</h3>
        <p>${isMe ? "Your creator page is ready. Publish your first mod to fill this grid." : "This creator has not published a release in the demo catalogue yet."}</p>
        <a class="btn btn--primary btn--sm" href="${isMe ? "upload.html" : "explore.html"}">${isMe ? "Publish a mod" : "Explore other mods"} ${I.arrowRight}</a>
      </div>`;

  root.innerHTML = `
    <section class="author-hero">
      <div class="container">
        <nav class="breadcrumbs" aria-label="Breadcrumb">
          <a href="index.html">Home</a>
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="m9 6 6 6-6 6"/></svg>
          <a href="authors.html">Creators</a>
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="m9 6 6 6-6 6"/></svg>
          <span>${MVStore.escapeHTML(author.name)}</span>
        </nav>

        <div class="author-head">
          <span class="avatar-ring">${MV.avatar(author)}</span>
          <div class="author-head__main">
            <h1>${MVStore.escapeHTML(author.name)} ${I.verified}</h1>
            <div class="author-head__handle">${MVStore.escapeHTML(handle)}${author.real ? " · " + MVStore.escapeHTML(author.real) : ""}</div>
            <div class="profile-id__role" style="margin-top:2px">${MVStore.escapeHTML(author.role || "Community creator")}</div>
            <p class="author-head__bio">${MVStore.escapeHTML(author.bio || `${author.name} is a MODVERSE creator.`)}</p>
            <div class="profile-badges">
              ${(author.badges || []).map((b) => `<span class="badge">${I.checkCircle} ${MVStore.escapeHTML(b)}</span>`).join("")}
              ${isMe ? `<span class="badge badge--violet">${I.user} This is you</span>` : ""}
            </div>
            <div class="profile-meta">
              <span>${I.mapPin} ${MVStore.escapeHTML(author.location || "Remote")}</span>
              <span>${I.calendar} Joined ${MVStore.escapeHTML(joined)}</span>
              <span>${I.gamepad} ${mods.length} mod${mods.length === 1 ? "" : "s"} in the catalogue</span>
            </div>
            ${socialLinks.length ? `<div class="author-socials">
              ${socialLinks.map((s) => `<a href="#" data-demo-toast data-message="External creator links are disabled in this demo." title="${MVStore.escapeHTML(s.name)}">${s.icon} ${MVStore.escapeHTML(s.label)}</a>`).join("")}
            </div>` : ""}
          </div>
          <div class="author-head__actions">
            ${isMe
              ? `<a class="btn btn--primary" href="profile.html">${I.settings} Manage profile</a>
                 <a class="btn btn--ghost" href="upload.html">${I.upload} Upload a mod</a>`
              : `<button class="btn ${following ? "btn--ghost is-following" : "btn--primary"}" type="button" data-author-follow="${id}">${following ? I.check + " Following" : I.plus + " Follow creator"}</button>
                 <button class="btn btn--ghost" type="button" data-demo-toast data-message="Direct messages are not included in this demo.">${I.send} Message</button>`}
          </div>
        </div>

        <div class="author-stat-grid">
          <div class="author-stat"><strong>${fmtNum(author.mods || mods.length)}</strong><span>Published mods</span></div>
          <div class="author-stat"><strong>${fmtNum(author.downloads || mods.reduce((s, m) => s + m.downloads, 0))}</strong><span>Downloads</span></div>
          <div class="author-stat"><strong id="authorFollowerCount">${fmtNum(followers)}</strong><span>Followers</span></div>
          <div class="author-stat"><strong>#${String(author.rank || 99).padStart(2, "0")}</strong><span>Creator rank</span></div>
        </div>
      </div>
    </section>

    <section class="author-section">
      <div class="container">
        <div class="section-head" style="margin-bottom:22px">
          <div>
            <span class="eyebrow">Portfolio</span>
            <h2 class="section-title" style="font-size:clamp(1.6rem,2.8vw,2.2rem)">Mods by <em>${MVStore.escapeHTML(author.name)}</em></h2>
          </div>
          <a class="link-arrow" href="explore.html?author=${id}">All releases in Explore ${I.arrowRight}</a>
        </div>
        ${modsMarkup}
      </div>
    </section>

    <section class="section section--tight" style="padding-top:0">
      <div class="container">
        <div class="section-head" style="margin-bottom:22px">
          <div>
            <span class="eyebrow">Keep exploring</span>
            <h2 class="section-title" style="font-size:clamp(1.5rem,2.5vw,2rem)">More <em>creators</em></h2>
          </div>
          <a class="link-arrow" href="authors.html">Full directory ${I.arrowRight}</a>
        </div>
        <div class="author-grid">${others.map((a, i) => MV.authorCard(a, i)).join("")}</div>
      </div>
    </section>
  `;

  const followBtn = $("[data-author-follow]");
  if (followBtn) {
    followBtn.addEventListener("click", (e) => {
      e.preventDefault();
      e.stopPropagation();
      const on = MVStore.toggleFollow(id);
      const counter = $("#authorFollowerCount");
      const base = Number(author.followers) || 0;
      if (counter) counter.textContent = fmtNum(base + (on ? 1 : 0));
      followBtn.innerHTML = on ? I.check + " Following" : I.plus + " Follow creator";
      followBtn.classList.toggle("btn--primary", !on);
      followBtn.classList.toggle("btn--ghost", on);
      followBtn.classList.toggle("is-following", on);
    });
  }

  MV.initReveal();
})();
