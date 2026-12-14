/* ==========================================================================
   MODVERSE — Premium membership page
   ========================================================================== */

(function () {
  const { $, $$, I } = MV;

  const esc = (value) => String(value == null ? "" : value).replace(/[&<>"']/g, (ch) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[ch]));

  const vault = $("#premiumVault");
  const status = $("#premiumStatus");

  function formatDate(iso) {
    if (!iso) return "next month";
    const date = new Date(iso);
    if (Number.isNaN(date.getTime())) return "next month";
    return date.toLocaleDateString("en-US", { month: "long", day: "numeric", year: "numeric" });
  }

  function planLabel(plan) {
    return plan === "yearly" ? "Yearly" : "Monthly";
  }

  function planPrice(plan) {
    return plan === "yearly" ? "$39.99 / year" : "$4.99 / month";
  }

  /* --------------------------------- vault --------------------------------- */

  function renderVault() {
    if (!vault) return;
    const list = MODS.filter((m) => m.premium).sort((a, b) => b.rating - a.rating || b.downloads - a.downloads).slice(0, 8);
    vault.innerHTML = list.map((m, i) => MV.modCard(m, i)).join("");
    MV.initReveal();
  }

  function renderCount() {
    const el = $("#premiumModCount");
    if (el) el.textContent = MODS.filter((m) => m.premium).length;
  }

  /* -------------------------------- status -------------------------------- */

  function renderStatus() {
    if (!status) return;
    const info = MVStore.premiumInfo();
    if (!info) {
      status.hidden = true;
      status.innerHTML = "";
      return;
    }
    status.hidden = false;
    status.innerHTML = `
      <div class="premium-active">
        <span class="premium-active__icon">${I.crown}</span>
        <div class="premium-active__text">
          <strong>Premium is active</strong>
          <span>${planLabel(info.plan)} plan · ${planPrice(info.plan)} · renews ${formatDate(info.renews)} · demo subscription</span>
        </div>
        <span class="badge badge--premium">${I.check} Member</span>
        <button class="btn btn--quiet btn--sm" data-cancel-premium>Cancel plan</button>
      </div>
    `;
  }

  function renderPlanButtons() {
    const info = MVStore.premiumInfo();
    $$(".price-card [data-plan]").forEach((btn) => {
      const plan = btn.dataset.plan;
      if (!info) {
        btn.textContent = `Choose ${planLabel(plan).toLowerCase()}`;
        btn.disabled = false;
        btn.classList.remove("is-current");
        return;
      }
      if (info.plan === plan) {
        btn.textContent = "Current plan";
        btn.disabled = true;
        btn.classList.add("is-current");
      } else {
        btn.textContent = `Switch to ${planLabel(plan).toLowerCase()}`;
        btn.disabled = false;
        btn.classList.remove("is-current");
      }
    });
  }

  function renderAll() {
    renderCount();
    renderVault();
    renderStatus();
    renderPlanButtons();
  }

  renderAll();

  /* ------------------------------- checkout -------------------------------- */

  function injectCheckout() {
    if ($("#mvCheckout")) return;
    document.body.insertAdjacentHTML("beforeend", `
      <div class="overlay" id="mvCheckout" role="dialog" aria-modal="true" aria-label="Premium demo checkout">
        <div class="overlay__panel modal-panel checkout-panel" id="checkoutPanel"></div>
      </div>
    `);
    $("#mvCheckout").addEventListener("click", (e) => {
      if (e.target.id === "mvCheckout") closeCheckout();
    });
  }

  function closeCheckout() {
    const overlay = $("#mvCheckout");
    if (!overlay) return;
    overlay.classList.remove("is-open");
    document.body.style.overflow = "";
  }

  function openCheckout(plan) {
    const monthly = plan !== "yearly";
    const existing = MVStore.premiumInfo();
    if (existing && existing.plan === plan) {
      MV.toast("You're already on this plan", `${planLabel(plan)} Premium is active — no need to subscribe again.`, "violet");
      return;
    }

    injectCheckout();
    const panel = $("#checkoutPanel");
    panel.classList.remove("modal-panel--premium");
    panel.innerHTML = `
      <button class="panel-close" data-close-checkout aria-label="Close">${I.close}</button>
      <div class="checkout-head">
        <span class="checkout-head__crown">${I.crown}</span>
        <div>
          <span class="eyebrow">Demo checkout</span>
          <h3>Premium · ${planLabel(plan)}</h3>
          <p>${planPrice(plan)} · cancel anytime · no real payment</p>
        </div>
      </div>

      <div class="checkout-summary">
        <div><span>Plan</span><strong>${planLabel(plan)}</strong></div>
        <div><span>Billed</span><strong>${monthly ? "$4.99 every month" : "$39.99 every year"}</strong></div>
        <div><span>Renews</span><strong>${formatDate(new Date(Date.now() + (monthly ? 30 : 365) * 86400000).toISOString())}</strong></div>
        <div><span>Today's total</span><strong class="gold-text">${monthly ? "$4.99" : "$39.99"}</strong></div>
      </div>

      <form class="checkout-form" id="checkoutForm">
        <div class="field">
          <label for="checkoutEmail">Email</label>
          <input type="email" id="checkoutEmail" name="email" value="demo@modverse.gg" required>
        </div>
        <div class="field">
          <label for="checkoutCard">Card number</label>
          <input type="text" id="checkoutCard" name="card" value="4242 4242 4242 4242" inputmode="numeric" maxlength="19" required>
        </div>
        <div class="field-row">
          <div class="field">
            <label for="checkoutExpiry">Expiry</label>
            <input type="text" id="checkoutExpiry" name="expiry" value="12/29" maxlength="5" required>
          </div>
          <div class="field">
            <label for="checkoutCvc">CVC</label>
            <input type="text" id="checkoutCvc" name="cvc" value="123" inputmode="numeric" maxlength="4" required>
          </div>
        </div>
        <p class="checkout-demo-note">${I.shield} Demo mode — these values are prefilled. No card is charged and nothing is stored.</p>
        <button class="btn btn--primary btn--block" type="submit">Start subscription · ${monthly ? "$4.99" : "$39.99"}</button>
      </form>
    `;

    $("#checkoutForm").addEventListener("submit", (e) => {
      e.preventDefault();
      if (!e.target.reportValidity()) return;
      const submit = $("button[type='submit']", e.target);
      submit.disabled = true;
      submit.innerHTML = `${I.refresh} Processing demo payment…`;
      e.target.classList.add("is-processing");

      setTimeout(() => {
        MVStore.subscribe(plan);
        renderAll();
        const info = MVStore.premiumInfo();
        panel.innerHTML = `
          <button class="panel-close" data-close-checkout aria-label="Close">${I.close}</button>
          <div class="checkout-success">
            <span class="checkout-success__icon">${I.crown}</span>
            <span class="eyebrow">Subscription active</span>
            <h3>You're Premium.</h3>
            <p>The ${planLabel(plan).toLowerCase()} plan is active until <strong>${formatDate(info.renews)}</strong>. Every locked mod in the vault now downloads in one click.</p>
            <div class="checkout-success__perks">
              <span>${I.check} Premium vault</span>
              <span>${I.check} Ad-free</span>
              <span>${I.check} Profile badge</span>
            </div>
            <div class="checkout-success__actions">
              <button class="btn btn--primary" data-close-checkout>Start downloading</button>
              <a class="btn btn--ghost" href="explore.html">Explore the catalogue</a>
            </div>
            <p class="checkout-demo-note">Demo subscription — no payment was processed.</p>
          </div>
        `;
        MV.toast("Welcome to Premium", `${planLabel(plan)} plan activated — demo subscription, no charge.`);
      }, 1400);
    });

    $("#mvCheckout").classList.add("is-open");
    document.body.style.overflow = "hidden";
  }

  /* ------------------------------- listeners ------------------------------- */

  $$("[data-scroll-plans]").forEach((btn) => {
    btn.addEventListener("click", () => {
      const plans = $("#plans");
      if (plans) plans.scrollIntoView({ behavior: "smooth", block: "start" });
    });
  });

  document.addEventListener("click", (e) => {
    if (e.target.closest("[data-close-checkout]")) {
      closeCheckout();
      return;
    }

    const planBtn = e.target.closest("[data-plan]");
    if (planBtn) {
      e.preventDefault();
      openCheckout(planBtn.dataset.plan);
      return;
    }

    const cancel = e.target.closest("[data-cancel-premium]");
    if (cancel) {
      if (cancel.dataset.armed === "1") {
        MVStore.cancelPremium();
        renderAll();
        MV.toast("Premium cancelled", "Your demo subscription is inactive. The vault is locked again.", "violet");
        return;
      }
      cancel.dataset.armed = "1";
      cancel.textContent = "Confirm cancel";
      cancel.classList.add("is-armed");
      setTimeout(() => {
        if (!cancel.isConnected || cancel.dataset.armed !== "1") return;
        cancel.dataset.armed = "";
        cancel.textContent = "Cancel plan";
        cancel.classList.remove("is-armed");
      }, 2800);
    }
  });

  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape") closeCheckout();
  });
})();
