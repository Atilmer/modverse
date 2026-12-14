/* ==========================================================================
   MODVERSE — notification inbox
   Filter, mark read, remove and clear local demo notifications.
   ========================================================================== */

(function () {
  const { $, $$, I } = MV;

  const list = $("#notificationList");
  const allCount = $("#notifAllCount");
  const unreadCount = $("#notifUnreadCount");
  let filter = "all";

  const LABELS = {
    download: "Download",
    upload: "Publish",
    favorite: "Favorite",
    follow: "Creator",
    comment: "Comment",
    rating: "Rating",
    premium: "Premium",
    welcome: "Account",
    system: "System"
  };

  function icon(type) {
    if (type === "download") return I.download;
    if (type === "upload") return I.upload;
    if (type === "favorite") return I.heartFill;
    if (type === "follow") return I.user;
    if (type === "comment") return I.send;
    if (type === "rating") return I.star;
    if (type === "premium") return I.crown;
    if (type === "welcome") return I.sparkles;
    return I.bell;
  }

  function match(n) {
    if (filter === "unread") return !n.read;
    if (filter === "mods") return ["download", "upload", "favorite", "rating", "premium"].includes(n.type);
    if (filter === "social") return ["follow", "comment"].includes(n.type);
    return true;
  }

  function render() {
    const user = MVStore.currentUser();
    if (!user) {
      list.innerHTML = `<div class="profile-empty">
        ${I.bell}
        <h3>Sign in to see your notifications</h3>
        <p>Activity is tied to a demo account and saved in this browser.</p>
        <a class="btn btn--primary btn--sm" href="auth.html?next=notifications.html">Sign in ${I.arrowRight}</a>
      </div>`;
      return;
    }

    const all = MVStore.notifications();
    if (allCount) allCount.textContent = all.length;
    if (unreadCount) unreadCount.textContent = all.filter((n) => !n.read).length;

    const visible = all.filter(match);

    if (!visible.length) {
      list.innerHTML = `<div class="profile-empty">
        ${I.bell}
        <h3>${filter === "unread" ? "Nothing unread" : "No activity here yet"}</h3>
        <p>${filter === "unread" ? "You are all caught up. New ratings and comments will appear here." : "Favorite a mod, post a comment, rate something or publish a release to start your activity feed."}</p>
        <a class="btn btn--ghost btn--sm" href="explore.html">Explore mods ${I.arrowRight}</a>
      </div>`;
      return;
    }

    list.innerHTML = visible.map((n) => `
      <article class="notif-row ${n.read ? "" : "is-unread"}">
        <span class="notif-row__icon">${icon(n.type)}</span>
        <div class="notif-row__main">
          <div class="notif-row__title">${MVStore.escapeHTML(n.title)}</div>
          <div class="notif-row__text">${MVStore.escapeHTML(n.text)}</div>
          <div class="notif-row__meta">
            <time datetime="${MVStore.escapeHTML(n.date)}">${MV.timeAgo(n.date)}</time>
            <span>·</span>
            <span>${LABELS[n.type] || "System"}</span>
            ${n.link ? `<a href="${n.link}" data-notif-open="${n.id}">Open ${I.arrowRight}</a>` : ""}
          </div>
        </div>
        <div class="notif-row__actions">
          ${n.read ? "" : `<button type="button" data-notif-read="${n.id}" aria-label="Mark as read" title="Mark as read">${I.check}</button>`}
          <button type="button" data-notif-remove="${n.id}" aria-label="Remove notification" title="Remove">${I.trash}</button>
        </div>
      </article>
    `).join("");
  }

  $$("[data-notif-filter]").forEach((tab) => {
    tab.addEventListener("click", () => {
      filter = tab.dataset.notifFilter;
      $$("[data-notif-filter]").forEach((t) => t.classList.toggle("is-active", t === tab));
      render();
    });
  });

  list.addEventListener("click", (e) => {
    const read = e.target.closest("[data-notif-read]");
    if (read) {
      MVStore.markNotificationRead(read.dataset.notifRead);
      render();
      return;
    }

    const remove = e.target.closest("[data-notif-remove]");
    if (remove) {
      MVStore.removeNotification(remove.dataset.notifRemove);
      render();
      MV.toast("Notification removed", "It will not come back in this demo.", "violet");
      return;
    }

    const open = e.target.closest("[data-notif-open]");
    if (open) {
      MVStore.markNotificationRead(open.dataset.notifOpen);
    }
  });

  const markAll = $("#markAllPage");
  if (markAll) {
    markAll.addEventListener("click", () => {
      if (!MVStore.currentUser()) {
        MV.toast("Sign in first", "Notifications belong to your demo account.", "violet");
        return;
      }
      MVStore.markAllNotificationsRead();
      render();
      MV.toast("Inbox cleared", "Every notification is marked as read.");
    });
  }

  const clearAll = $("#clearAllNotifications");
  if (clearAll) {
    clearAll.addEventListener("click", () => {
      if (!MVStore.notifications().length) {
        MV.toast("Inbox is empty", "There is nothing to clear.", "violet");
        return;
      }
      if (!clearAll.dataset.armed) {
        clearAll.dataset.armed = "1";
        clearAll.textContent = "Confirm clear";
        setTimeout(() => {
          if (!clearAll.isConnected) return;
          clearAll.dataset.armed = "";
          clearAll.innerHTML = I.trash + " Clear all";
        }, 3600);
        return;
      }
      MVStore.clearNotifications();
      render();
      MV.toast("Notifications cleared", "Your activity inbox is empty.");
      clearAll.dataset.armed = "";
      clearAll.innerHTML = I.trash + " Clear all";
    });
  }

  window.addEventListener("mv:notifications", () => {
    const active = $("[data-notif-filter].is-active");
    if (active) filter = active.dataset.notifFilter;
    if (list) {
      /* Do not rebuild while the page itself triggered the update; the
         render calls above already refreshed counts and rows. */
    }
  });

  render();
})();
