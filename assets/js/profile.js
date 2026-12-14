/* ==========================================================================
   MODVERSE — profile dashboard
   Published mods, favorites, account stats and profile/password editing.
   ========================================================================== */

(function () {
  const { $, $$, I } = MV;

  const root = $("#profileRoot");
  if (!root) return;

  let pendingAvatar = null;
  let resetArmed = false;
  let currentSection = "published";

  const esc = MVStore.escapeHTML;

  function emptyState(icon, title, text, cta = "") {
    return `<div class="profile-empty">
      ${icon}
      <h3>${title}</h3>
      <p>${text}</p>
      ${cta}
    </div>`;
  }

  function statGrid(stats) {
    return `<div class="profile-stats">
      <div class="profile-stat"><strong>${stats.mods.length}</strong><span>Published mods</span></div>
      <div class="profile-stat"><strong>${fmtNum(stats.downloads)}</strong><span>Total downloads</span></div>
      <div class="profile-stat"><strong>${stats.favorites}</strong><span>Favorites</span></div>
      <div class="profile-stat"><strong>${stats.premium ? "Premium" : "Free"}</strong><span>Plan status</span></div>
    </div>`;
  }

  function notifRow(n) {
    return `<a class="notif-row ${n.read ? "" : "is-unread"}" href="${n.link || "notifications.html"}">
      <span class="notif-row__icon">${notifIcon(n.type)}</span>
      <div class="notif-row__main">
        <div class="notif-row__title">${esc(n.title)}</div>
        <div class="notif-row__text">${esc(n.text)}</div>
        <div class="notif-row__meta"><time>${MV.timeAgo(n.date)}</time></div>
      </div>
    </a>`;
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

  function render() {
    const user = MVStore.currentUser();
    if (!user) {
      root.innerHTML = `<div class="empty-state">
        <div class="empty-state__icon">${I.user}</div>
        <h3>Sign in to open your profile</h3>
        <p>Your published mods, favorites, ratings and notifications are tied to a free MODVERSE account.</p>
        <a class="btn btn--primary" href="auth.html?next=profile.html">Sign in or create an account ${I.arrowRight}</a>
      </div>`;
      return;
    }

    const author = MVStore.getUserAuthor(user.id) || { ...user, name: user.nickname };
    const mods = MVStore.myMods();
    const favorites = MVStore.favoriteMods();
    const premium = MVStore.isPremium();
    const notifications = MVStore.notifications();
    const downloads = mods.reduce((sum, m) => sum + (Number(m.downloads) || 0), 0);
    const stats = { mods, favorites: favorites.length, downloads, premium };
    if (pendingAvatar === null) pendingAvatar = user.avatar || "";

    const joined = user.joined
      ? new Date(user.joined).toLocaleDateString("en-US", { month: "long", day: "numeric", year: "numeric" })
      : user.joinedLabel || "Recently";

    const premiumBadge = premium
      ? `<span class="badge badge--premium">${I.crown} Premium member</span>`
      : `<span class="badge">Free member</span>`;

    const publishedMarkup = mods.length
      ? `<div class="mod-grid">${mods.map((m, i) => MV.modCard(m, i)).join("")}</div>`
      : emptyState(
          I.upload,
          "No published mods yet",
          "Your first upload appears here and on your public creator page.",
          `<a class="btn btn--primary btn--sm" href="upload.html">${I.plus} Publish a mod</a>`
        );

    const favoritesMarkup = favorites.length
      ? `<div class="mod-grid">${favorites.map((m, i) => MV.modCard(m, i)).join("")}</div>`
      : emptyState(
          I.heart,
          "Your collection is empty",
          "Save mods with the heart button and they will show up here.",
          `<a class="btn btn--ghost btn--sm" href="explore.html">Browse the catalogue ${I.arrowRight}</a>`
        );

    const settingsMarkup = `
      <form class="auth-form" id="profileForm" novalidate>
        <div class="avatar-editor">
          <span class="avatar-editor__preview" id="avatarPreview">${MV.avatar({ ...author, avatar: pendingAvatar })}</span>
          <div class="avatar-editor__copy">
            <strong>Profile picture</strong>
            <span>Square images work best. Resized to 256 × 256 and stored in this browser.</span>
            <div class="avatar-editor__buttons">
              <button class="btn btn--ghost btn--sm" type="button" id="avatarPick">${I.camera} Upload image</button>
              <button class="btn btn--quiet btn--sm" type="button" id="avatarRemove" ${pendingAvatar ? "" : "disabled"}>Remove</button>
            </div>
            <input type="file" id="avatarInput" accept="image/png,image/jpeg,image/webp" hidden>
          </div>
        </div>

        <div class="field-row">
          <div class="field">
            <label for="profileNickname">Nickname <span class="req">*</span></label>
            <input type="text" id="profileNickname" name="nickname" maxlength="28" value="${esc(user.nickname)}" required>
          </div>
          <div class="field">
            <label for="profileRole">Role</label>
            <input type="text" id="profileRole" name="role" maxlength="60" value="${esc(user.role || "Community creator")}" placeholder="Lighting artist, vehicle modder…">
          </div>
        </div>

        <div class="field-row">
          <div class="field">
            <label for="profileLocation">Location</label>
            <input type="text" id="profileLocation" name="location" maxlength="60" value="${esc(user.location || "")}" placeholder="City, country">
          </div>
          <div class="field">
            <label for="profileWebsite">Website <small>optional</small></label>
            <input type="url" id="profileWebsite" name="website" maxlength="120" value="${esc(user.website || "")}" placeholder="https://">
          </div>
        </div>

        <div class="field">
          <label for="profileBio">Bio <small>up to 280 characters</small></label>
          <textarea id="profileBio" name="bio" maxlength="280" style="min-height:104px">${esc(user.bio || "")}</textarea>
        </div>

        <div class="field-row">
          <div class="field">
            <label for="socialX">X / Twitter</label>
            <input type="text" id="socialX" value="${esc((user.socials && user.socials.x) || "")}" placeholder="@handle">
          </div>
          <div class="field">
            <label for="socialDiscord">Discord</label>
            <input type="text" id="socialDiscord" value="${esc((user.socials && user.socials.discord) || "")}" placeholder="username">
          </div>
        </div>

        <div class="field">
          <label for="socialYouTube">YouTube channel</label>
          <input type="text" id="socialYouTube" value="${esc((user.socials && user.socials.youtube) || "")}" placeholder="@channel">
        </div>

        <div class="form-actions" style="margin-top:18px">
          <p>Changes update the header, comments, ratings and your public creator page.</p>
          <button class="btn btn--primary" type="submit">${I.check} Save profile</button>
        </div>
      </form>

      <div class="form-section" style="margin-top:28px;padding-top:24px;border-top:1px solid rgba(255,255,255,.07)">
        <div class="form-section__title"><span>2</span> Change password</div>
        <form class="auth-form" id="passwordForm" novalidate>
          <div class="field-row">
            <div class="field">
              <label for="currentPassword">Current password</label>
              <input type="password" id="currentPassword" autocomplete="current-password" required>
            </div>
            <div class="field">
              <label for="newPassword">New password</label>
              <input type="password" id="newPassword" autocomplete="new-password" required>
            </div>
          </div>
          <div class="field">
            <label for="confirmPassword">Confirm new password</label>
            <input type="password" id="confirmPassword" autocomplete="new-password" required>
          </div>
          <button class="btn btn--ghost btn--sm" type="submit">${I.shield} Update password</button>
        </form>
      </div>

      <div class="form-section" style="margin-top:28px;padding-top:24px;border-top:1px solid rgba(255,255,255,.07)">
        <div class="form-section__title"><span>3</span> Demo data</div>
        <p style="font-size:.72rem;color:var(--muted-2);line-height:1.7;margin-bottom:12px">Removing demo data clears accounts, uploads, favorites, ratings, comments, follows, notifications and Premium status from this browser. It cannot be undone.</p>
        <button class="btn btn--quiet btn--sm" type="button" id="resetDemo">${I.trash} Reset demo data</button>
      </div>
    `;

    root.innerHTML = `
      <div class="profile-hero" data-reveal>
        <div class="profile-cover"></div>
        <div class="profile-body">
          <span class="profile-avatar">${MV.avatar(author)}</span>
          <div class="profile-id">
            <h1>${esc(user.nickname)} ${I.verified}</h1>
            <div class="profile-id__role">${esc(user.role || "Community creator")}</div>
            <p class="profile-id__bio">${esc(user.bio || "You have not added a bio yet. Tell creators what you build.")}</p>
            <div class="profile-badges">
              <span class="badge badge--violet">${I.sparkles} Demo account</span>
              ${premiumBadge}
              <span class="badge">${I.shield} Browser only</span>
            </div>
            <div class="profile-meta">
              <span>${I.calendar} Joined ${esc(joined)}</span>
              <span>${I.mapPin} ${esc(user.location || "Location not set")}</span>
              <span>${I.mail} ${esc(user.email)}</span>
            </div>
          </div>
          <div class="profile-actions">
            <a class="btn btn--ghost btn--sm" href="author.html?id=${user.id}">${I.globe} Public page</a>
            <button class="btn btn--primary btn--sm" type="button" data-open-settings>${I.edit} Edit profile</button>
          </div>
        </div>
        ${statGrid(stats)}
      </div>

      <div class="profile-tabs" role="tablist" aria-label="Profile sections">
        <button class="profile-tab is-active" type="button" role="tab" data-profile-tab="published">${I.grid} Published <small>${mods.length}</small></button>
        <button class="profile-tab" type="button" role="tab" data-profile-tab="favorites">${I.heart} Favorites <small>${favorites.length}</small></button>
        <button class="profile-tab" type="button" role="tab" data-profile-tab="settings">${I.settings} Settings</button>
      </div>

      <div class="profile-grid">
        <div>
          <section class="profile-panel" data-profile-section="published">
            <div class="profile-panel__head"><h2>Published mods</h2><span>${mods.length} live in this browser</span></div>
            ${publishedMarkup}
          </section>

          <section class="profile-panel" data-profile-section="favorites" hidden>
            <div class="profile-panel__head"><h2>Saved favorites</h2><span>${favorites.length} mods</span></div>
            ${favoritesMarkup}
          </section>

          <section class="profile-panel" data-profile-section="settings" hidden>
            <div class="profile-panel__head"><h2>Profile settings</h2><span>Stored locally</span></div>
            ${settingsMarkup}
          </section>
        </div>

        <aside>
          <div class="profile-panel">
            <div class="profile-panel__head"><h2>Quick links</h2></div>
            <div class="account-menu-list">
              <a href="favorites.html">${I.heart}<span>Favorites</span><small>${favorites.length}</small></a>
              <a href="notifications.html">${I.bell}<span>Notifications</span><small>${MVStore.unreadCount()}</small></a>
              <a href="upload.html">${I.upload}<span>Upload a mod</span></a>
              <a href="author.html?id=${user.id}">${I.globe}<span>Public creator page</span></a>
              <a href="premium.html">${I.crown}<span>${premium ? "Manage Premium" : "Explore Premium"}</span></a>
            </div>
          </div>

          <div class="profile-panel" style="margin-top:16px">
            <div class="profile-panel__head"><h2>Recent activity</h2><a href="notifications.html" style="font-size:.66rem;color:var(--violet-soft)">View all</a></div>
            ${notifications.length
              ? notifications.slice(0, 4).map(notifRow).join("")
              : `<p style="font-size:.72rem;color:var(--muted-2);line-height:1.7">No activity yet. Favorite a mod, rate something or publish your first release to see notifications here.</p>`}
          </div>

          <div class="profile-panel" style="margin-top:16px">
            <div class="profile-panel__head"><h2>Demo limits</h2></div>
            <p style="font-size:.7rem;color:var(--muted-2);line-height:1.7">This account is stored in your browser only. Passwords are hashed locally, but this is not production-grade security. Clearing site data removes the account.</p>
          </div>
        </aside>
      </div>
    `;

    attach();
    MV.initReveal();
  }

  function switchSection(name) {
    currentSection = name;
    $$("[data-profile-tab]").forEach((tab) => tab.classList.toggle("is-active", tab.dataset.profileTab === name));
    $$("[data-profile-section]").forEach((section) => {
      section.hidden = section.dataset.profileSection !== name;
    });
    const active = $(`[data-profile-section="${name}"]`);
    if (active && name !== "published") active.scrollIntoView({ behavior: "smooth", block: "start" });
  }

  function attach() {
    $$("[data-profile-tab]").forEach((tab) => {
      tab.addEventListener("click", () => switchSection(tab.dataset.profileTab));
    });

    const openSettings = $("[data-open-settings]");
    if (openSettings) openSettings.addEventListener("click", () => switchSection("settings"));

    const pick = $("#avatarPick");
    const input = $("#avatarInput");
    if (pick && input) {
      pick.addEventListener("click", () => input.click());
      input.addEventListener("change", () => {
        const file = input.files && input.files[0];
        if (!file) return;
        if (file.size > 5 * 1024 * 1024) {
          MV.toast("Image is too large", "Choose an image under 5 MB.", "violet");
          return;
        }
        const reader = new FileReader();
        reader.onload = () => {
          const image = new Image();
          image.onload = () => {
            const side = Math.min(image.width, image.height);
            const sx = (image.width - side) / 2;
            const sy = (image.height - side) / 2;
            const canvas = document.createElement("canvas");
            canvas.width = 256;
            canvas.height = 256;
            const ctx = canvas.getContext("2d");
            ctx.drawImage(image, sx, sy, side, side, 0, 0, 256, 256);
            pendingAvatar = canvas.toDataURL("image/jpeg", 0.82);
            const preview = $("#avatarPreview");
            if (preview) {
              const user = MVStore.currentUser();
              preview.innerHTML = MV.avatar({
                name: user ? user.nickname : "You",
                avatar: pendingAvatar,
                colors: (user && user.colors) || ["#8b5cf6", "#22d3ee"]
              });
            }
            const remove = $("#avatarRemove");
            if (remove) remove.disabled = false;
          };
          image.onerror = () => MV.toast("Could not read image", "Try a JPG, PNG or WebP file.", "violet");
          image.src = reader.result;
        };
        reader.readAsDataURL(file);
      });
    }

    const remove = $("#avatarRemove");
    if (remove) {
      remove.addEventListener("click", () => {
        pendingAvatar = "";
        const user = MVStore.currentUser();
        const preview = $("#avatarPreview");
        if (preview && user) preview.innerHTML = MV.avatar({ name: user.nickname, avatar: "", colors: user.colors });
        remove.disabled = true;
      });
    }

    const form = $("#profileForm");
    if (form) {
      form.addEventListener("submit", (e) => {
        e.preventDefault();
        const nickname = $("#profileNickname").value.trim();
        if (nickname.length < 2) {
          MV.toast("Nickname is too short", "Use at least two characters.", "violet");
          return;
        }
        const website = $("#profileWebsite").value.trim();
        if (website && !/^https?:\/\//i.test(website)) {
          MV.toast("Check the website URL", "Start it with http:// or https://.", "violet");
          return;
        }
        const result = MVStore.updateProfile({
          nickname,
          role: $("#profileRole").value.trim(),
          location: $("#profileLocation").value.trim(),
          website,
          bio: $("#profileBio").value.trim(),
          avatar: pendingAvatar === null ? undefined : pendingAvatar,
          socials: {
            x: $("#socialX").value.trim(),
            discord: $("#socialDiscord").value.trim(),
            youtube: $("#socialYouTube").value.trim()
          }
        });
        if (!result.ok) {
          MV.toast("Could not save", result.error, "violet");
          return;
        }
        MV.toast("Profile updated", "Your changes are live across MODVERSE.", "violet");
        MV.refreshAccountUI();
        render();
        switchSection(currentSection);
      });
    }

    const passwordForm = $("#passwordForm");
    if (passwordForm) {
      passwordForm.addEventListener("submit", (e) => {
        e.preventDefault();
        const current = $("#currentPassword").value;
        const next = $("#newPassword").value;
        const confirm = $("#confirmPassword").value;
        if (next !== confirm) {
          MV.toast("Passwords do not match", "Re-type the new password in both fields.", "violet");
          return;
        }
        const result = MVStore.changePassword(current, next);
        if (!result.ok) {
          MV.toast("Password not changed", result.error, "violet");
          return;
        }
        passwordForm.reset();
        MVStore.pushNotification("Password updated", "Your demo password was changed in this browser.", "system", "profile.html");
        MV.toast("Password updated", "Use the new password next time you sign in.");
      });
    }

    const reset = $("#resetDemo");
    if (reset) {
      reset.addEventListener("click", () => {
        if (!resetArmed) {
          resetArmed = true;
          reset.classList.add("is-armed");
          reset.textContent = "Click again to erase everything";
          setTimeout(() => {
            resetArmed = false;
            if (reset.isConnected) {
              reset.classList.remove("is-armed");
              reset.innerHTML = I.trash + " Reset demo data";
            }
          }, 4000);
          return;
        }
        MVStore.clearAll();
        window.location.assign("index.html");
      });
    }
  }

  render();
})();
