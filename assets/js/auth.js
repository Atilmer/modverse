/* ==========================================================================
   MODVERSE — demo authentication
   Local accounts, sessions and the seeded demo creator. No network calls.
   ========================================================================== */

(function () {
  const { $, $$, I } = MV;

  const loginForm = $("#loginForm");
  const registerForm = $("#registerForm");
  const alertBox = $("#authAlert");
  const noticeBox = $("#authNotice");

  const params = new URLSearchParams(window.location.search);
  const rawNext = params.get("next") || "profile.html";
  const next = /^[a-z0-9._-]+\.html(?:\?[^#]*)?$/i.test(rawNext) && !/^https?:/i.test(rawNext) ? rawNext : "profile.html";

  function showTab(name) {
    $$("[data-auth-tab]").forEach((tab) => {
      const active = tab.dataset.authTab === name;
      tab.classList.toggle("is-active", active);
      tab.setAttribute("aria-selected", String(active));
    });
    loginForm.hidden = name !== "login";
    registerForm.hidden = name !== "register";
    if (alertBox) alertBox.hidden = true;
    const focus = name === "login" ? $("#loginEmail") : $("#registerNickname");
    if (focus) setTimeout(() => focus.focus(), 60);
  }

  function fail(message) {
    if (!alertBox) return;
    alertBox.textContent = message;
    alertBox.hidden = false;
    alertBox.scrollIntoView({ behavior: "smooth", block: "center" });
  }

  function go(user) {
    const destination = next && next !== "auth.html" ? next : "profile.html";
    if (noticeBox) {
      noticeBox.hidden = false;
      noticeBox.innerHTML = `Signed in as <strong>${MVStore.escapeHTML(user.nickname)}</strong>. Taking you to your profile…`;
    }
    setTimeout(() => window.location.assign(destination), 520);
  }

  $$("[data-auth-tab]").forEach((tab) => {
    tab.addEventListener("click", () => {
      showTab(tab.dataset.authTab);
      const target = tab.dataset.authTab === "register" ? "#register" : "#login";
      if (window.history && window.history.replaceState) {
        window.history.replaceState(null, "", window.location.pathname + window.location.search + target);
      }
    });
  });

  document.addEventListener("click", (e) => {
    const link = e.target.closest("[data-auth-switch]");
    if (!link) return;
    e.preventDefault();
    showTab(link.dataset.authSwitch);
    const target = link.dataset.authSwitch === "register" ? "#register" : "#login";
    if (window.history && window.history.replaceState) {
      window.history.replaceState(null, "", window.location.pathname + window.location.search + target);
    }
  });

  loginForm.addEventListener("submit", (e) => {
    e.preventDefault();
    const email = $("#loginEmail").value.trim();
    const password = $("#loginPassword").value;
    if (!email || !password) {
      fail("Enter both your email address and password.");
      return;
    }
    const result = MVStore.login(email, password);
    if (!result.ok) {
      fail(result.error);
      return;
    }
    go(result.user);
  });

  registerForm.addEventListener("submit", (e) => {
    e.preventDefault();
    const nickname = $("#registerNickname").value.trim();
    const email = $("#registerEmail").value.trim();
    const password = $("#registerPassword").value;
    const confirm = $("#registerConfirm").value;
    const bio = $("#registerBio").value.trim();

    if (nickname.length < 2) {
      fail("Your nickname needs at least 2 characters.");
      return;
    }
    if (password.length < 6) {
      fail("Use at least 6 characters for your password.");
      return;
    }
    if (password !== confirm) {
      fail("Those passwords don't match. Check both fields.");
      return;
    }

    const result = MVStore.register({ nickname, email, password, bio });
    if (!result.ok) {
      fail(result.error);
      return;
    }
    go(result.user);
  });

  const demoBtn = $("#demoLogin");
  if (demoBtn) {
    demoBtn.addEventListener("click", () => {
      const account = MVStore.ensureDemoAccount();
      const result = MVStore.login("demo@modverse.gg", "demo1234");
      if (!result.ok) {
        fail(result.error || "The demo account could not be prepared. Check that browser storage is enabled.");
        return;
      }
      go(result.user);
    });
  }

  const user = MVStore.currentUser();
  if (user && noticeBox) {
    noticeBox.hidden = false;
    noticeBox.innerHTML = `You are already signed in as <strong>${MVStore.escapeHTML(user.nickname)}</strong>.
      <a href="${next}" style="color:#a7f3d0;text-decoration:underline">Continue to ${next === "upload.html" ? "the creator studio" : "your profile"}</a>
      or <button type="button" id="authSignOut" style="color:#a7f3d0;text-decoration:underline">sign out</button>.`;

    const signOut = $("#authSignOut");
    if (signOut) {
      signOut.addEventListener("click", () => {
        MVStore.logout();
        MV.toast("Signed out", "You can sign back in at any time.", "violet");
        setTimeout(() => window.location.reload(), 420);
      });
    }
  }

  if (params.get("next")) {
    const hint = $("#loginForm .auth-hint");
    if (hint) hint.innerHTML = `Sign in to continue to <strong>${next}</strong>. No account? <a href="#register" data-auth-switch="register">Create one free</a>.`;
    const registerHint = $("#registerForm .auth-hint");
    if (registerHint) registerHint.innerHTML = `Create your free account to continue to <strong>${next}</strong>. Already registered? <a href="#login" data-auth-switch="login">Sign in instead</a>.`;
  }

  /* #register (for example from the header's “Create account” link) opens the
     registration form immediately instead of asking for a tab click. */
  const startTab = params.get("tab") === "register" || window.location.hash === "#register" ? "register" : "login";
  if (startTab === "register") showTab("register");

  window.addEventListener("hashchange", () => {
    if (window.location.hash === "#register") showTab("register");
    if (window.location.hash === "#login") showTab("login");
  });

  /* Icons referenced only so unused-var linting stays quiet in future edits. */
  void I;
})();
