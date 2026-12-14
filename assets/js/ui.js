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
    lock: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><rect x="4" y="10" width="16" height="11" rx="2.5"/><path d="M8 10V7a4 4 0 0 1 8 0v3"/><path d="M12 15v2"/></svg>',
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
    refresh: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M21 12a9 9 0 1 1-2.6-6.4"/><path d="M21 3v6h-6"/></svg>',
    bell: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M18 8a6 6 0 0 0-12 0c0 7-3 8-3 8h18s-3-1-3-8"/><path d="M13.7 21a2 2 0 0 1-3.4 0"/></svg>',
    user: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="8" r="4"/><path d="M4 21v-1a6 6 0 0 1 6-6h4a6 6 0 0 1 6 6v1"/></svg>',
    settings: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="3"/><path d="M19.4 15a1.7 1.7 0 0 0 .3 1.9l.1.1a2 2 0 1 1-2.8 2.8l-.1-.1a1.7 1.7 0 0 0-1.9-.3 1.7 1.7 0 0 0-1 1.5V21a2 2 0 1 1-4 0v-.1a1.7 1.7 0 0 0-1.1-1.5 1.7 1.7 0 0 0-1.9.3l-.1.1a2 2 0 1 1-2.8-2.8l.1-.1a1.7 1.7 0 0 0 .3-1.9 1.7 1.7 0 0 0-1.5-1H3a2 2 0 1 1 0-4h.1a1.7 1.7 0 0 0 1.5-1.1 1.7 1.7 0 0 0-.3-1.9l-.1-.1a2 2 0 1 1 2.8-2.8l.1.1a1.7 1.7 0 0 0 1.9.3H9a1.7 1.7 0 0 0 1-1.5V3a2 2 0 1 1 4 0v.1a1.7 1.7 0 0 0 1 1.5 1.7 1.7 0 0 0 1.9-.3l.1-.1a2 2 0 1 1 2.8 2.8l-.1.1a1.7 1.7 0 0 0-.3 1.9V9a1.7 1.7 0 0 0 1.5 1H21a2 2 0 1 1 0 4h-.1a1.7 1.7 0 0 0-1.5 1Z"/></svg>',
    logOut: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4"/><path d="m16 17 5-5-5-5"/><path d="M21 12H9"/></svg>',
    calendar: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><rect x="3" y="4" width="18" height="17" rx="3"/><path d="M8 2v4M16 2v4M3 10h18"/></svg>',
    edit: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M12 20h9"/><path d="M16.5 3.5a2.1 2.1 0 0 1 3 3L7 19l-4 1 1-4Z"/></svg>',
    camera: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M4 8h3l2-3h6l2 3h3a2 2 0 0 1 2 2v8a2 2 0 0 1-2 2H4a2 2 0 0 1-2-2v-8a2 2 0 0 1 2-2Z"/><circle cx="12" cy="13" r="4"/></svg>',
    mapPin: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M20 10c0 6-8 12-8 12S4 16 4 10a8 8 0 1 1 16 0Z"/><circle cx="12" cy="10" r="2.5"/></svg>',
    link: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M10 13a5 5 0 0 0 7.5.5l2-2a5 5 0 0 0-7-7l-1.2 1.2"/><path d="M14 11a5 5 0 0 0-7.5-.5l-2 2a5 5 0 0 0 7 7l1.2-1.2"/></svg>',
    send: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="m22 2-7 20-4-9-9-4 20-7Z"/><path d="M22 2 11 13"/></svg>',
    plus: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round"><path d="M12 5v14M5 12h14"/></svg>',
    trash: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M3 6h18"/><path d="M8 6V4a1 1 0 0 1 1-1h6a1 1 0 0 1 1 1v2"/><path d="m19 6-1 14a2 2 0 0 1-2 2H8a2 2 0 0 1-2-2L5 6"/><path d="M10 11v6M14 11v6"/></svg>',
    heartFill: '<svg viewBox="0 0 24 24" fill="currentColor"><path d="M20.8 5.6a5.4 5.4 0 0 0-7.6 0L12 6.8l-1.2-1.2a5.4 5.4 0 0 0-7.6 7.6l8.8 8.8 8.8-8.8a5.4 5.4 0 0 0 0-7.6Z"/></svg>',
    checkCircle: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="9"/><path d="m8 12 2.5 2.5L16 9"/></svg>',
    arrowLeft: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M20 12H5"/><path d="m11 18-6-6 6-6"/></svg>'
  };

  /* ------------------------------- markup -------------------------------- */

  function avatar(author, extra = "") {
    if (!author) return "";
    const initialsText = initials(author.name);
    const image = author.avatar
      ? `<img src="${author.avatar}" alt="" loading="lazy">`
      : initialsText;
    return `<span class="avatar ${extra}" style="--a1:${author.colors[0]};--a2:${author.colors[1]}">${image}</span>`;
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
    const locked = m.premium && !(typeof MVStore !== "undefined" && MVStore.isPremium());
    const inner = `
        <div class="art-badges">
          ${m.featured ? `<span class="badge badge--violet">✦ Featured</span>` : `<span class="badge">${getCategory(m.category).name}</span>`}
          <span class="badge badge--push">v${m.version}</span>
        </div>
        <button class="mod-card__quick ${locked ? "is-locked" : ""}" data-download="${m.id}" aria-label="Download ${m.title}" title="${locked ? "Premium mod — unlock to download" : "Quick download"}">${locked ? I.lock : I.download}</button>
      `;
    return `<article class="mod-card ${locked ? "is-locked" : ""}" data-reveal style="--reveal-delay:${(index % 6) * 55}ms">
      ${m.cover
        ? `<div class="art art--photo" style="--c1:${m.colors[0]};--c2:${m.colors[1]};--c3:${m.colors[2]}">
            <img class="art-photo" src="${m.cover}" alt="${m.title} cover" loading="lazy">
            ${inner}
            <div class="art-game">${m.game}</div>
            <div class="art-noise"></div>
          </div>`
        : artBlock(m.colors, m.glyph, m.game, inner)}
      <div class="mod-card__body">
        <h3 class="mod-card__title"><a href="mod.html?id=${m.id}">${m.title}</a></h3>
        <div class="mod-card__meta">
          <span class="mod-card__type">${type.glyph} ${type.name}</span>
          <span class="mod-card__sep">·</span>
          <span>${m.size}</span>
          <span class="mod-card__price ${m.premium ? "is-premium" : ""} ${locked ? "is-locked" : ""}">${m.premium ? (locked ? I.lock : I.crown) + " Premium" : "Free"}</span>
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
    /* Portrait box art keeps every library instantly recognisable; the wide
       capsule art is reserved for the game hero. */
    const art = g.cover || g.wide;
    const media = art
      ? `<div class="game-card__cover game-card__cover--photo">
          <img class="game-card__img" src="${art}" alt="${g.name} cover art" loading="lazy">
          <div class="game-card__shade"></div>
          <span class="game-card__count">${g.modCount} mods</span>
          <span class="game-card__year">${g.year}</span>
        </div>`
      : `<div class="game-card__cover">
          ${artBlock(g.colors, g.glyph, "", `
            <span class="game-card__count">${g.modCount} mods</span>
            <span class="game-card__year">${g.year}</span>
          `)}
        </div>`;
    return `<a class="game-card" href="game.html?id=${g.id}" data-reveal style="--reveal-delay:${(index % 8) * 40}ms">
      ${media}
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
    const following = typeof MVStore !== "undefined" && MVStore.isFollowing(a.id);
    return `<article class="author-card" data-reveal style="--reveal-delay:${index * 50}ms;--glow:${a.colors[0]}44">
      <span class="author-card__rank">#${String(a.rank || 99).padStart(2, "0")}</span>
      <a class="author-card__head" href="author.html?id=${a.id}">
        <span class="avatar-ring">${avatar(a)}</span>
        <div>
          <div class="author-card__name">${a.name} <span style="color:var(--violet-soft);font-size:.6rem">${I.verified.replace("<svg", '<svg style="width:11px;height:11px;display:inline;vertical-align:-1px"')}</span></div>
          <div class="author-card__real">${a.real || ""}</div>
          <div class="author-card__role">${a.role}</div>
        </div>
      </a>
      <div class="author-card__stats">
        <div><strong>${fmtNum(a.downloads)}</strong><span>Downloads</span></div>
        <div><strong>${fmtNum(a.followers)}</strong><span>Followers</span></div>
      </div>
      <div class="author-card__foot">
        <a class="author-card__mods" href="author.html?id=${a.id}">${a.mods} mods published</a>
        <button class="follow-btn ${following ? "is-following" : ""}" data-follow="${a.id}">${following ? "Following" : "Follow"}</button>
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
    const esc = (value) => String(value == null ? "" : value).replace(/[&<>"']/g, (ch) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[ch]));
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

    const directory = typeof MVStore !== "undefined" ? MVStore.creatorDirectory() : AUTHORS;
    const authorHits = query
      ? directory.filter((a) => (a.name + " " + (a.real || "") + " " + a.role).toLowerCase().includes(query)).slice(0, 3)
      : [];

    const categoryHits = query
      ? CATEGORIES.filter((c) => c.name.toLowerCase().includes(query)).slice(0, 3)
      : [];

    if (!list.length && !gameHits.length && !authorHits.length && !categoryHits.length) {
      body.innerHTML = `<div class="search-empty">No results for “${esc(q)}”.<br>Try a game like <strong>Skyrim</strong>, <strong>GTA</strong> or <strong>Minecraft</strong>.</div>`;
      return;
    }

    body.innerHTML = `
      ${categoryHits.length ? `
        <div class="search-label">Categories</div>
        ${categoryHits.map((c) => `
          <a class="search-result" href="explore.html?category=${c.id}">
            ${artBlock(c.colors, c.glyph, "")}
            <div class="search-result__main">
              <div class="search-result__title">${c.name}</div>
              <div class="search-result__meta">${fmtFull(c.count)} mods · ${c.games} games</div>
            </div>
            <span class="search-result__go">Browse ${I.chevronRight}</span>
          </a>
        `).join("")}
      ` : ""}
      ${authorHits.length ? `
        <div class="search-label">Creators</div>
        ${authorHits.map((a) => `
          <a class="search-result" href="author.html?id=${a.id}">
            ${avatar(a)}
            <div class="search-result__main">
              <div class="search-result__title">${a.name}</div>
              <div class="search-result__meta">${a.role} · ${a.mods} mods · ${fmtNum(a.downloads)} downloads</div>
            </div>
            <span class="search-result__go">View profile ${I.chevronRight}</span>
          </a>
        `).join("")}
      ` : ""}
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
    if (m.premium && !(typeof MVStore !== "undefined" && MVStore.isPremium())) {
      openPremiumUpsell(m);
      return;
    }
    injectOverlays();
    if (activeTimer) { clearInterval(activeTimer); activeTimer = null; }
    const a = getAuthor(m.authorId);
    const panel = $("#mvModalPanel");
    panel.classList.remove("modal-panel--premium");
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

  function openPremiumUpsell(m) {
    injectOverlays();
    const panel = $("#mvModalPanel");
    panel.classList.add("modal-panel--premium");
    panel.innerHTML = `
      <button class="panel-close" data-close-modal aria-label="Close">${I.close}</button>
      <div class="premium-upsell">
        <span class="premium-upsell__crown">${I.crown}</span>
        <span class="premium-upsell__eyebrow">MODVERSE Premium</span>
        <h3>Unlock <em>${m.title}</em></h3>
        <p>This release lives in the Premium vault. Subscribe to download it — plus every other premium mod, collection and drop.</p>

        <div class="premium-upsell__mod">
          ${artBlock(m.colors, m.glyph, "")}
          <div>
            <strong>${m.title}</strong>
            <span>${m.game} · ${m.size} · v${m.version}</span>
          </div>
          <span class="badge badge--premium">${I.lock} Locked</span>
        </div>

        <ul class="premium-upsell__benefits">
          <li>${I.check}<span>Download every Premium mod on the marketplace</span></li>
          <li>${I.check}<span>Exclusive collections, early drops and 4K packs</span></li>
          <li>${I.check}<span>Ad-free browsing and an animated profile badge</span></li>
          <li>${I.check}<span>Advanced profile tools and priority support</span></li>
        </ul>

        <div class="premium-upsell__plans">
          <button class="premium-plan" data-subscribe="monthly" data-return-mod="${m.id}">
            <span>Monthly</span>
            <strong>$4.99</strong>
            <small>per month</small>
          </button>
          <button class="premium-plan premium-plan--featured" data-subscribe="yearly" data-return-mod="${m.id}">
            <span>Yearly <em>Save 33%</em></span>
            <strong>$39.99</strong>
            <small>per year</small>
          </button>
        </div>

        <div class="premium-upsell__foot">
          <span>${I.shield} Demo checkout — no real payment</span>
          <a href="premium.html">Compare plans ${I.arrowRight}</a>
        </div>
      </div>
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

  /* ------------------------------ account chrome ---------------------------- */

  function timeAgo(iso) {
    const then = new Date(iso).getTime();
    if (!then || Number.isNaN(then)) return "just now";
    const diff = Math.max(0, Date.now() - then);
    const mins = Math.floor(diff / 60000);
    if (mins < 1) return "just now";
    if (mins < 60) return `${mins}m ago`;
    const hours = Math.floor(mins / 60);
    if (hours < 24) return `${hours}h ago`;
    const days = Math.floor(hours / 24);
    if (days < 7) return `${days}d ago`;
    return new Date(iso).toLocaleDateString("en-US", { month: "short", day: "numeric" });
  }

  function notifIcon(type) {
    if (type === "download") return I.download;
    if (type === "favorite") return I.heartFill;
    if (type === "follow") return I.user;
    if (type === "premium") return I.crown;
    if (type === "comment") return I.send;
    if (type === "rating") return I.star;
    if (type === "upload") return I.upload;
    return I.sparkles;
  }

  function userAsAuthor(user) {
    if (!user) return null;
    return {
      ...user,
      name: user.nickname || "Creator",
      avatar: user.avatar || "",
      colors: user.colors || ["#8b5cf6", "#22d3ee"]
    };
  }

  function notificationMarkup() {
    if (typeof MVStore === "undefined") return "";
    const list = MVStore.notifications();
    const user = MVStore.currentUser();
    if (!user) return "";
    const unread = list.filter((n) => !n.read).length;
    return `
      <div class="notif-pop" id="mvNotifPop" hidden>
        <div class="notif-pop__head">
          <div><strong>Notifications</strong><span>${unread ? `${unread} unread` : "You're all caught up"}</span></div>
          <button type="button" class="notif-mark" data-mark-all-notifications ${list.length ? "" : "disabled"}>Mark all read</button>
        </div>
        <div class="notif-pop__list">
          ${list.length ? list.slice(0, 6).map((n) => `
            <a class="notif-item ${n.read ? "is-read" : ""}" href="${n.link || "notifications.html"}" data-notif-id="${n.id}">
              <span class="notif-item__icon notif-item__icon--${n.type || "system"}">${notifIcon(n.type)}</span>
              <div class="notif-item__body">
                <strong>${MVStore.escapeHTML(n.title)}</strong>
                <p>${MVStore.escapeHTML(n.text)}</p>
                <time>${timeAgo(n.date)}</time>
              </div>
              ${n.read ? "" : '<span class="notif-dot" aria-hidden="true"></span>'}
            </a>
          `).join("") : `
            <div class="notif-empty">${I.bell}<strong>No notifications yet</strong><span>Favorites, comments and drops will show up here.</span></div>
          `}
        </div>
        <div class="notif-pop__foot">
          <a href="notifications.html">View all notifications ${I.arrowRight}</a>
        </div>
      </div>
    `;
  }

  function accountMarkup() {
    if (typeof MVStore === "undefined") return "";
    const user = MVStore.currentUser();
    if (!user) {
      return `<a class="btn btn--ghost btn--sm signin-btn" href="auth.html">Sign in</a>
        <a class="btn btn--ghost btn--sm join-btn" href="auth.html#register">Create account</a>`;
    }
    const author = userAsAuthor(user);
    const unread = MVStore.unreadCount();
    const favs = MVStore.favoriteCount();
    return `
      <a class="icon-btn header-fav-btn" href="favorites.html" aria-label="Favorites" title="Favorites">
        ${I.heart}${favs ? `<span class="header-count">${favs > 99 ? "99+" : favs}</span>` : ""}
      </a>
      <button class="icon-btn header-bell-btn" id="mvNotifBtn" type="button" aria-label="Notifications" aria-expanded="false" title="Notifications">
        ${I.bell}${unread ? `<span class="header-count header-count--bell">${unread > 9 ? "9+" : unread}</span>` : ""}
      </button>
      <div class="profile-menu-wrap">
        <button class="profile-chip" id="mvProfileBtn" type="button" aria-expanded="false" aria-haspopup="menu">
          ${avatar(author, "avatar--sm")}
          <span class="profile-chip__name">${MVStore.escapeHTML(user.nickname)}</span>
          ${I.chevronDown}
        </button>
        <div class="account-pop" id="mvAccountMenu" hidden>
          <div class="account-pop__head">
            ${avatar(author, "avatar--lg")}
            <div>
              <strong>${MVStore.escapeHTML(user.nickname)}</strong>
              <span>${MVStore.escapeHTML(user.email)}</span>
              ${MVStore.isPremium() ? `<span class="badge badge--premium account-pop__badge">${I.crown} Premium</span>` : `<span class="badge account-pop__badge">Free member</span>`}
            </div>
          </div>
          <div class="account-pop__links">
            <a href="profile.html">${I.user}<span>My profile</span></a>
            <a href="favorites.html">${I.heart}<span>Favorites</span><small>${favs}</small></a>
            <a href="notifications.html">${I.bell}<span>Notifications</span><small>${unread}</small></a>
            <a href="author.html?id=${user.id}">${I.globe}<span>Public creator page</span></a>
            <a href="premium.html">${I.crown}<span>Premium</span></a>
          </div>
          <div class="account-pop__foot">
            <a class="btn btn--primary btn--sm btn--block" href="upload.html">${I.upload} Upload a mod</a>
            <button class="btn btn--quiet btn--sm btn--block" type="button" data-logout>${I.logOut} Sign out</button>
          </div>
        </div>
      </div>
    `;
  }

  function refreshAccountUI() {
    if (typeof MVStore === "undefined") return;
    const header = $(".site-header");
    if (!header) return;
    const actions = $(".header-actions", header);
    if (!actions) return;
    const user = MVStore.currentUser();

    $$(".account-slot", actions).forEach((el) => el.remove());
    const slot = document.createElement("div");
    slot.className = "account-slot";
    slot.innerHTML = accountMarkup();
    const upload = actions.querySelector('a[href="upload.html"]');
    actions.insertBefore(slot, upload || actions.lastElementChild);

    $$(".signin-btn", actions).forEach((btn) => {
      if (!slot.contains(btn)) btn.remove();
    });

    const oldNotif = $("#mvNotifPop");
    if (oldNotif) oldNotif.remove();
    const notifHost = document.createElement("div");
    notifHost.innerHTML = notificationMarkup();
    if (notifHost.firstElementChild) header.appendChild(notifHost.firstElementChild);

    const bell = $("#mvNotifBtn");
    if (bell) {
      bell.addEventListener("click", (e) => {
        e.stopPropagation();
        const pop = $("#mvNotifPop");
        const menu = $("#mvAccountMenu");
        if (menu) menu.hidden = true;
        if (pop) {
          pop.hidden = !pop.hidden;
          bell.setAttribute("aria-expanded", String(!pop.hidden));
        }
      });
    }

    const profileBtn = $("#mvProfileBtn");
    if (profileBtn) {
      profileBtn.addEventListener("click", (e) => {
        e.stopPropagation();
        const menu = $("#mvAccountMenu");
        const pop = $("#mvNotifPop");
        if (pop) pop.hidden = true;
        if (menu) {
          menu.hidden = !menu.hidden;
          profileBtn.setAttribute("aria-expanded", String(!menu.hidden));
        }
      });
    }

    /* Keep sign-in / registration reachable from the slide-down menu, since
       the compact header hides the sign-in pill on tablets and phones. */
    const mobile = $(".mobile-nav", header);
    if (mobile) {
      $$("[data-mobile-auth]", mobile).forEach((el) => el.remove());
      if (!user) {
        const start = mobile.querySelector(".btn");
        const links = [
          ["auth.html", "Sign in", "login"],
          ["auth.html#register", "Create free account", "register"]
        ];
        links.forEach(([href, label, kind]) => {
          const a = document.createElement("a");
          a.href = href;
          a.dataset.mobileAuth = kind;
          a.innerHTML = `${label} <span>→</span>`;
          mobile.insertBefore(a, start);
        });
      }
    }
  }

  function initNavigationExtras() {
    const path = window.location.pathname.split("/").pop() || "index.html";

    $$(".main-nav .nav-link").forEach((link) => {
      const label = link.textContent.trim();
      if (label === "Creators") link.setAttribute("href", "authors.html");
      if (label === "Categories" && path !== "index.html") link.setAttribute("href", "index.html#categories");
    });

    const mobile = $(".mobile-nav");
    if (mobile) {
      $$('a[href="#creators"]', mobile).forEach((a) => a.setAttribute("href", "authors.html"));
      if (path !== "index.html") {
        $$('a[href^="#"]', mobile).forEach((a) => a.setAttribute("href", "index.html" + a.getAttribute("href")));
      }
      if (!$('[href="authors.html"]', mobile)) {
        const anchor = $('[href="games.html"]', mobile);
        const extra = document.createElement("a");
        extra.href = "authors.html";
        extra.setAttribute("data-nav", "");
        extra.innerHTML = 'Creators <span>→</span>';
        if (anchor && anchor.nextSibling) mobile.insertBefore(extra, anchor.nextSibling);
        else mobile.appendChild(extra);
      }
    }
  }

  function initAccountEvents() {
    document.addEventListener("click", (e) => {
      if (!e.target.closest("#mvNotifPop") && !e.target.closest("#mvNotifBtn")) {
        const pop = $("#mvNotifPop");
        if (pop) pop.hidden = true;
        const bell = $("#mvNotifBtn");
        if (bell) bell.setAttribute("aria-expanded", "false");
      }
      if (!e.target.closest("#mvAccountMenu") && !e.target.closest("#mvProfileBtn")) {
        const menu = $("#mvAccountMenu");
        if (menu) menu.hidden = true;
        const btn = $("#mvProfileBtn");
        if (btn) btn.setAttribute("aria-expanded", "false");
      }
    });

    document.addEventListener("click", (e) => {
      const notif = e.target.closest("[data-notif-id]");
      if (notif && typeof MVStore !== "undefined") {
        MVStore.markNotificationRead(notif.dataset.notifId);
      }
      if (e.target.closest("[data-mark-all-notifications]")) {
        e.preventDefault();
        if (typeof MVStore !== "undefined") MVStore.markAllNotificationsRead();
        toast("Notifications cleared", "Everything is marked as read.", "violet");
      }
      if (e.target.closest("[data-logout]")) {
        e.preventDefault();
        if (typeof MVStore !== "undefined") MVStore.logout();
        toast("Signed out", "Your demo data stays saved in this browser.", "violet");
        setTimeout(() => window.location.reload(), 450);
      }
    });

    window.addEventListener("mv:auth", refreshAccountUI);
    window.addEventListener("mv:notifications", refreshAccountUI);
    window.addEventListener("mv:premium", refreshAccountUI);
    window.addEventListener("mv:favorites", refreshAccountUI);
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

    $$("[data-search-open]").forEach((btn) => btn.addEventListener("click", openSearch));

    initNavigationExtras();
    refreshAccountUI();

    const path = window.location.pathname.split("/").pop() || "index.html";
    $$(".nav-link, .mobile-nav a[data-nav]").forEach((link) => {
      const href = link.getAttribute("href") || "";
      const subPage = (path === "game.html" && href === "games.html") || (path === "mod.html" && href === "explore.html") || (path === "author.html" && href === "authors.html");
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
    initAccountEvents();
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

      const sub = e.target.closest("[data-subscribe]");
      if (sub) {
        e.preventDefault();
        if (typeof MVStore === "undefined" || MVStore.isPremium()) return;
        const plan = sub.dataset.subscribe || "monthly";
        $$("[data-subscribe]").forEach((b) => { b.disabled = true; b.classList.add("is-disabled"); });
        sub.classList.add("is-processing");
        const small = sub.querySelector("small");
        if (small) small.textContent = "Activating demo plan…";
        setTimeout(() => {
          MVStore.subscribe(plan);
          toast("Premium activated", `${plan === "yearly" ? "Yearly" : "Monthly"} plan unlocked — demo subscription, no charge.`);
          const back = sub.dataset.returnMod;
          if (back && getMod(back)) openDownload(back);
          else closeModal();
        }, 1000);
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
            const doneMod = typeof MVStore !== "undefined" ? MVStore.logDownload(start.dataset.startDownload) : getMod(start.dataset.startDownload);
            toast("Download started", `${doneMod ? doneMod.title : "Your mod"} · demo archive prepared.`);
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
        const id = collect.dataset.collect;
        const on = typeof MVStore !== "undefined" ? MVStore.toggleFavorite(id) : true;
        collect.innerHTML = (on ? I.heartFill : I.heart) + (on ? " Saved to collection" : " Add to collection");
        collect.style.color = on ? "var(--green)" : "";
        toast(on ? "Added to collection" : "Removed from collection", on ? "Find it under Favorites in your profile." : "The mod was removed from your favorites.", "violet");
        return;
      }

      const follow = e.target.closest("[data-follow]");
      if (follow) {
        const on = typeof MVStore !== "undefined" ? MVStore.toggleFollow(follow.dataset.follow) : !follow.classList.contains("is-following");
        follow.classList.toggle("is-following", on);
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
    openSearch, closeSearch, openDownload, openPremiumUpsell, closeModal, toast, refreshAccountUI, timeAgo,
    initGlobal, initReveal, initCounters
  };
})();

document.addEventListener("DOMContentLoaded", MV.initGlobal);
