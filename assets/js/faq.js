/* ==========================================================================
   MODVERSE — help centre
   Search, topic filters and accordion behaviour for the FAQ page.
   ========================================================================== */

(function () {
  const { $, $$ } = MV;

  const root = $("#faqRoot");
  const search = $("#faqSearch");
  const clear = $("#faqSearchClear");
  const empty = $("#faqEmpty");
  if (!root) return;

  let topic = "all";
  let query = "";

  const items = $$(".faq-item", root);
  const groups = $$(".faq-group", root);

  function normalise(value) {
    return String(value || "").toLowerCase().trim();
  }

  function apply() {
    const q = normalise(query);
    let visible = 0;

    groups.forEach((group) => {
      const groupTopic = group.dataset.faqGroup;
      const topicMatch = topic === "all" || topic === groupTopic;
      let groupVisible = 0;

      $$(".faq-item", group).forEach((item) => {
        const text = normalise(item.textContent);
        const matches = topicMatch && (!q || text.includes(q));
        item.classList.toggle("faq-hidden", !matches);
        if (matches) {
          groupVisible++;
          visible++;
        }
      });

      group.classList.toggle("faq-hidden", groupVisible === 0);
    });

    if (empty) empty.hidden = visible !== 0;
    if (clear) clear.classList.toggle("is-visible", Boolean(query));
  }

  function setTopic(next) {
    topic = next;
    $$("[data-faq-filter]").forEach((chip) => {
      chip.classList.toggle("is-active", chip.dataset.faqFilter === next);
    });
    apply();
  }

  $$("[data-faq-filter]").forEach((chip) => {
    chip.addEventListener("click", () => setTopic(chip.dataset.faqFilter));
  });

  if (search) {
    let debounce;
    search.addEventListener("input", () => {
      query = search.value;
      clearTimeout(debounce);
      debounce = setTimeout(apply, 110);
    });

    search.addEventListener("keydown", (e) => {
      if (e.key === "Escape") {
        query = "";
        search.value = "";
        apply();
      }
    });
  }

  if (clear) {
    clear.addEventListener("click", () => {
      query = "";
      if (search) {
        search.value = "";
        search.focus();
      }
      apply();
    });
  }

  root.addEventListener("click", (e) => {
    const summary = e.target.closest("summary");
    if (!summary) return;
    const item = summary.parentElement;
    /* Accordion: close the other answers in the same group. */
    $$(".faq-item[open]", item.parentElement).forEach((other) => {
      if (other !== item) other.open = false;
    });
  });

  const openFromHash = () => {
    const hash = window.location.hash.replace("#", "");
    if (!hash) return;
    const target = document.getElementById(hash);
    if (target && target.classList.contains("faq-item")) {
      target.open = true;
      target.scrollIntoView({ behavior: "smooth", block: "center" });
    }
  };

  if (items.length) apply();
  window.addEventListener("hashchange", openFromHash);
  setTimeout(openFromHash, 120);

  void items;
})();
