/* ==========================================================================
   MODVERSE — upload / creator studio page
   ========================================================================== */

(function () {
  const { $, $$, I } = MV;
  const form = $("#uploadForm");
  const success = $("#uploadSuccess");
  const submitBtn = $("#submitMod");
  let submitting = false;

  /* populate selects + game datalist */
  const catSelect = $("#modCategory");
  CATEGORIES.forEach((c) => {
    const opt = document.createElement("option");
    opt.value = c.id;
    opt.textContent = c.name;
    catSelect.appendChild(opt);
  });

  $("#gameList").innerHTML = GAME_NAMES.map((g) => `<option value="${g}"></option>`).join("");

  const typeSelect = $("#modType");
  MOD_TYPES.forEach((t) => {
    const opt = document.createElement("option");
    opt.value = t.id;
    opt.textContent = `${t.glyph} ${t.name}`;
    typeSelect.appendChild(opt);
  });

  /* dropzones */
  $$("[data-dropzone]").forEach((zone) => {
    const input = $("[data-file-input]", zone);
    const name = $(".js-file-name", zone);

    input.addEventListener("change", () => {
      name.textContent = input.files && input.files[0] ? "✓ " + input.files[0].name : "";
    });

    ["dragenter", "dragover"].forEach((ev) =>
      zone.addEventListener(ev, (e) => { e.preventDefault(); zone.classList.add("is-drag"); })
    );
    ["dragleave", "drop"].forEach((ev) =>
      zone.addEventListener(ev, (e) => { e.preventDefault(); zone.classList.remove("is-drag"); })
    );
    zone.addEventListener("drop", (e) => {
      const file = e.dataTransfer.files && e.dataTransfer.files[0];
      if (file && name) name.textContent = "✓ " + file.name;
    });
  });

  /* simulated submission */
  form.addEventListener("submit", (e) => {
    e.preventDefault();
    if (!form.checkValidity()) {
      form.reportValidity();
      MV.toast("Missing details", "Fill in every required field before submitting.", "violet");
      return;
    }
    if (submitting) return;
    submitting = true;

    const title = $("#modTitle").value.trim() || "Your mod";
    const original = submitBtn.innerHTML;
    submitBtn.disabled = true;
    let progress = 0;

    const timer = setInterval(() => {
      progress = Math.min(100, progress + Math.random() * 18 + 8);
      submitBtn.innerHTML = `${I.upload} Uploading… ${Math.round(progress)}%`;
      if (progress >= 100) {
        clearInterval(timer);
        submitBtn.innerHTML = `${I.check} Submitted for review`;
        setTimeout(() => {
          form.style.display = "none";
          success.classList.add("is-visible");
          $("#successCopy").innerHTML = `<strong style="color:#fff">${title}</strong> is now in the moderation queue. We'll email you within 24 hours — you can keep editing the description from the creator studio.`;
          success.scrollIntoView({ behavior: "smooth", block: "center" });
          MV.toast("Submitted for review", `${title} · our team will review it within 24 hours.`);
          submitBtn.innerHTML = original;
          submitBtn.disabled = false;
          submitting = false;
        }, 420);
      }
    }, 240);
  });

  $("#uploadAnother").addEventListener("click", () => {
    form.reset();
    $$(".js-file-name").forEach((n) => (n.textContent = ""));
    success.classList.remove("is-visible");
    form.style.display = "";
    submitting = false;
    form.scrollIntoView({ behavior: "smooth", block: "start" });
    MV.toast("Form cleared", "Ready for your next release.", "violet");
  });
})();
