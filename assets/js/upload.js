/* ==========================================================================
   MODVERSE — upload / creator studio page
   ========================================================================== */

(function () {
  const { $, $$, I } = MV;
  const form = $("#uploadForm");
  const success = $("#uploadSuccess");
  const submitBtn = $("#submitMod");
  let submitting = false;
  let coverData = "";

  if (!MVStore.currentUser()) {
    window.location.replace("auth.html?next=" + encodeURIComponent("upload.html"));
    return;
  }

  const esc = (value) => String(value == null ? "" : value).replace(/[&<>"']/g, (ch) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[ch]));

  /* ---------------------------- populate selects ---------------------------- */

  CATEGORIES.forEach((c) => {
    const opt = document.createElement("option");
    opt.value = c.id;
    opt.textContent = c.name;
    $("#modCategory").appendChild(opt);
  });

  [...GAMES]
    .sort((a, b) => a.name.localeCompare(b.name))
    .forEach((g) => {
      const opt = document.createElement("option");
      opt.value = g.id;
      opt.textContent = g.name;
      $("#modGame").appendChild(opt);
    });

  MOD_TYPES.forEach((t) => {
    const opt = document.createElement("option");
    opt.value = t.id;
    opt.textContent = `${t.glyph} ${t.name}`;
    $("#modType").appendChild(opt);
  });

  /* ------------------------------- access choice ---------------------------- */

  function syncAccess() {
    $$(".access-option").forEach((label) => {
      const radio = $("input", label);
      label.classList.toggle("is-selected", radio.checked);
    });
  }

  $$('input[name="access"]').forEach((radio) => radio.addEventListener("change", syncAccess));
  syncAccess();

  /* --------------------------------- helpers -------------------------------- */

  function formatBytes(bytes) {
    if (!bytes) return "";
    const units = ["B", "KB", "MB", "GB", "TB"];
    let value = bytes;
    let index = 0;
    while (value >= 1024 && index < units.length - 1) {
      value /= 1024;
      index++;
    }
    const rounded = value >= 10 ? value.toFixed(0) : value.toFixed(1);
    return `${rounded.replace(/\.0$/, "")} ${units[index]}`;
  }

  function readCover(file) {
    return new Promise((resolve) => {
      const reader = new FileReader();
      reader.onload = () => {
        const image = new Image();
        image.onload = () => {
          const maxW = 960;
          const maxH = 540;
          const scale = Math.min(1, maxW / image.width, maxH / image.height);
          const canvas = document.createElement("canvas");
          canvas.width = Math.max(1, Math.round(image.width * scale));
          canvas.height = Math.max(1, Math.round(image.height * scale));
          const ctx = canvas.getContext("2d");
          ctx.drawImage(image, 0, 0, canvas.width, canvas.height);
          try {
            resolve(canvas.toDataURL("image/jpeg", 0.72));
          } catch (err) {
            resolve(reader.result);
          }
        };
        image.onerror = () => resolve(reader.result);
        image.src = reader.result;
      };
      reader.onerror = () => resolve("");
      reader.readAsDataURL(file);
    });
  }

  /* -------------------------------- dropzones ------------------------------- */

  $$("[data-dropzone]").forEach((zone) => {
    const input = $("[data-file-input]", zone);
    const name = $(".js-file-name", zone);

    input.addEventListener("change", () => {
      name.textContent = input.files && input.files[0] ? "✓ " + input.files[0].name : "";
    });

    const acceptDrop = (file) => {
      if (!file) return;
      if (name) name.textContent = "✓ " + file.name;
      try {
        const transfer = new DataTransfer();
        transfer.items.add(file);
        input.files = transfer.files;
        input.dispatchEvent(new Event("change", { bubbles: true }));
      } catch (err) {
        /* browsers without DataTransfer still show the filename */
      }
    };

    ["dragenter", "dragover"].forEach((ev) =>
      zone.addEventListener(ev, (e) => { e.preventDefault(); zone.classList.add("is-drag"); })
    );
    ["dragleave", "drop"].forEach((ev) =>
      zone.addEventListener(ev, (e) => { e.preventDefault(); zone.classList.remove("is-drag"); })
    );
    zone.addEventListener("drop", (e) => {
      const file = e.dataTransfer.files && e.dataTransfer.files[0];
      acceptDrop(file);
    });
  });

  const coverInput = $("[data-cover-input]");
  coverInput.addEventListener("change", async () => {
    const file = coverInput.files && coverInput.files[0];
    if (!file) return;
    coverData = await readCover(file);
    const preview = $("[data-cover-preview]");
    if (preview && coverData) {
      $("img", preview).src = coverData;
      preview.hidden = false;
    }
  });

  const archiveInput = $("[data-archive-input]");
  archiveInput.addEventListener("change", () => {
    const file = archiveInput.files && archiveInput.files[0];
    if (file) $("#modSize").value = formatBytes(file.size);
  });

  /* ------------------------------- upload list ------------------------------ */

  function renderUploads() {
    const panel = $("#yourUploadsPanel");
    const root = $("#yourUploads");
    if (!panel || !root) return;
    const list = MVStore.myMods().slice().reverse();
    panel.hidden = list.length === 0;
    root.innerHTML = list
      .map((m) => `
        <div class="upload-mini">
          <a class="upload-mini__art" href="mod.html?id=${m.id}" aria-hidden="true" tabindex="-1">
            ${m.cover ? `<img src="${m.cover}" alt="">` : MV.artBlock(m.colors, m.glyph, "")}
          </a>
          <div class="upload-mini__main">
            <a href="mod.html?id=${m.id}">${esc(m.title)}</a>
            <span>${esc(m.game)} · ${esc(m.size)} · ${m.premium ? "Premium" : "Free"}</span>
          </div>
          <button class="upload-mini__del" type="button" data-remove-user-mod="${m.id}" aria-label="Remove ${esc(m.title)}" title="Remove upload">${I.close}</button>
        </div>
      `)
      .join("");
  }

  $("#yourUploads").addEventListener("click", (e) => {
    const btn = e.target.closest("[data-remove-user-mod]");
    if (!btn) return;
    const id = btn.dataset.removeUserMod;
    if (btn.dataset.armed === "1") {
      MVStore.removeMod(id);
      renderUploads();
      MV.toast("Upload removed", "The mod was deleted from your browser catalogue.", "violet");
      return;
    }
    btn.dataset.armed = "1";
    btn.classList.add("is-armed");
    btn.textContent = "Confirm";
    setTimeout(() => {
      if (!btn.isConnected || btn.dataset.armed !== "1") return;
      btn.dataset.armed = "";
      btn.classList.remove("is-armed");
      btn.innerHTML = I.close;
    }, 2600);
  });

  renderUploads();

  /* -------------------------------- publishing ------------------------------ */

  form.addEventListener("submit", (e) => {
    e.preventDefault();
    if (!form.checkValidity()) {
      form.reportValidity();
      MV.toast("Missing details", "Fill in every required field before publishing.", "violet");
      return;
    }
    if (submitting) return;

    const game = getGame($("#modGame").value);
    if (!game) {
      MV.toast("Pick a game", "Choose the game this mod belongs to.", "violet");
      $("#modGame").focus();
      return;
    }

    submitting = true;
    const title = $("#modTitle").value.trim() || "Your mod";
    const original = submitBtn.innerHTML;
    submitBtn.disabled = true;

    const steps = ["Scanning archive…", "Checking compatibility…", "Publishing to catalogue…"];
    let step = 0;
    submitBtn.innerHTML = `${I.upload} ${steps[0]}`;

    const timer = setInterval(() => {
      step++;
      if (step < steps.length) {
        submitBtn.innerHTML = `${I.upload} ${steps[step]} ${Math.round((step / steps.length) * 100)}%`;
        return;
      }
      clearInterval(timer);
      submitBtn.innerHTML = `${I.check} Published`;
      setTimeout(() => {
        const typeInfo = getType($("#modType").value) || MOD_TYPES[0];
        const premium = $('input[name="access"]:checked').value === "premium";
        const tags = $("#modTags")
          .value.split(",")
          .map((tag) => tag.trim())
          .filter(Boolean)
          .slice(0, 5);
        if (!tags.length) tags.push(typeInfo.name);
        if (!tags.includes(game.tag)) tags.push(game.tag);

        const mod = MVStore.addMod({
          id: title,
          title,
          gameId: game.id,
          game: game.name,
          category: $("#modCategory").value,
          type: typeInfo.id,
          version: $("#modVersion").value.trim() || "1.0.0",
          size: $("#modSize").value.trim() || "120 MB",
          blurb: $("#modShort").value.trim(),
          description: $("#modFull").value.trim(),
          install: $("#modInstall").value.trim(),
          tags: tags.slice(0, 6),
          colors: [game.colors[1], game.colors[0], game.colors[2]],
          glyph: typeInfo.glyph,
          cover: coverData,
          premium,
          price: premium ? "premium" : "free"
        });

        form.style.display = "none";
        success.classList.add("is-visible");
        $("#successCopy").innerHTML = `<strong style="color:#fff">${esc(title)}</strong> is now live in <a href="game.html?id=${game.id}" style="color:var(--violet-soft)">${esc(game.name)}</a>. It already appears in Explore, search and the game library. This demo upload is stored in your browser.`;
        $("#successView").href = `mod.html?id=${mod.id}`;
        const card = $("#successCard");
        card.innerHTML = MV.modCard(mod, 0);
        $$("[data-reveal]", card).forEach((el) => el.classList.add("is-visible"));
        success.scrollIntoView({ behavior: "smooth", block: "center" });
        MV.toast("Mod published", `${title} is live in ${game.name}.`);
        submitBtn.innerHTML = original;
        submitBtn.disabled = false;
        submitting = false;
        coverData = "";
        renderUploads();
      }, 260);
    }, 420);
  });

  $("#uploadAnother").addEventListener("click", () => {
    form.reset();
    coverData = "";
    $$(".js-file-name").forEach((n) => (n.textContent = ""));
    const preview = $("[data-cover-preview]");
    if (preview) {
      preview.hidden = true;
      $("img", preview).removeAttribute("src");
    }
    syncAccess();
    success.classList.remove("is-visible");
    form.style.display = "";
    submitting = false;
    form.scrollIntoView({ behavior: "smooth", block: "start" });
    MV.toast("Form cleared", "Ready for your next release.", "violet");
  });
})();
