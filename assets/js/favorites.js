/* ==========================================================================
   MODVERSE — favorites collection
   Sort and remove saved mods. Collection is stored in LocalStorage.
   ========================================================================== */

(function () {
  const { $, $$, I } = MV;

  const grid = $("#favoritesGrid");
  const countEl = $("#favoritesCount");
  const sortSelect = $("#favoritesSort");
  const clearBtn = $("#clearFavorites");
  let sort = "downloads";

  function item(m, i) {
    return `<div class="fav-item" data-reveal style="--reveal-delay:${(i % 6) * 45}ms">
      ${MV.modCard(m, i)}
      <button class="fav-remove" type="button" data-remove-fav="${m.id}" aria-label="Remove ${MVStore.escapeHTML(m.title)} from favorites" title="Remove from favorites">${I.close}</button>
    </div>`;
  }

  function empty() {
    return `<div class="empty-state" style="grid-column:1/-1">
      <div class="empty-state__icon">${I.heart}</div>
      <h3>No favorites in this collection</h3>
      <p>Save mods with the heart icon and they will appear here — sorted however you like.</p>
      <a class="btn btn--primary" href="explore.html">Browse the catalogue ${I.arrowRight}</a>
    </div>`;
  }

  function render() {
    if (!MVStore.currentUser()) {
      countEl.textContent = "Sign in to view your collection.";
      grid.innerHTML = `<div class="empty-state" style="grid-column:1/-1">
        <div class="empty-state__icon">${I.user}</div>
        <h3>Your collection needs an account</h3>
        <p>Favorites are tied to a free demo account and stored in this browser.</p>
        <a class="btn btn--primary" href="auth.html?next=favorites.html">Sign in ${I.arrowRight}</a>
      </div>`;
      if (clearBtn) clearBtn.disabled = true;
      return;
    }

    const list = MVStore.favoriteMods();
    if (clearBtn) clearBtn.disabled = list.length === 0;
    if (!list.length) {
      countEl.innerHTML = `Showing <strong>0</strong> favorites`;
      grid.innerHTML = empty();
      return;
    }

    const sorted = [...list].sort((a, b) => {
      if (sort === "rating") return b.rating - a.rating || b.reviews - a.reviews;
      if (sort === "newest") return a.updatedDays - b.updatedDays;
      if (sort === "az") return a.title.localeCompare(b.title);
      return b.downloads - a.downloads;
    });

    const sortLabel = sortSelect.options[sortSelect.selectedIndex].textContent;
    countEl.innerHTML = `Showing <strong>${sorted.length}</strong> favorite${sorted.length === 1 ? "" : "s"} · ${sortLabel.toLowerCase()}`;
    grid.innerHTML = sorted.map(item).join("");
    MV.initReveal();
  }

  sortSelect.addEventListener("change", () => {
    sort = sortSelect.value;
    render();
  });

  grid.addEventListener("click", (e) => {
    const btn = e.target.closest("[data-remove-fav]");
    if (!btn) return;
    const mod = getMod(btn.dataset.removeFav);
    MVStore.toggleFavorite(btn.dataset.removeFav);
    MV.toast("Removed from favorites", mod ? `${mod.title} left your collection.` : "The mod left your collection.", "violet");
    render();
  });

  if (clearBtn) {
    clearBtn.addEventListener("click", () => {
      const count = MVStore.favoriteCount();
      if (!count) return;
      if (!clearBtn.dataset.armed) {
        clearBtn.dataset.armed = "1";
        clearBtn.textContent = `Confirm remove ${count} mods`;
        setTimeout(() => {
          if (!clearBtn.isConnected) return;
          clearBtn.dataset.armed = "";
          clearBtn.innerHTML = I.trash + " Clear collection";
        }, 3600);
        return;
      }
      MVStore.clearFavorites();
      clearBtn.dataset.armed = "";
      clearBtn.innerHTML = I.trash + " Clear collection";
      render();
      MV.toast("Collection cleared", "Your favorites list is empty. Nothing else was deleted.", "violet");
    });
  }

  render();
})();
