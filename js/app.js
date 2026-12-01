/* VIRAL UNLIMITED — frontend interactions + Supabase Auth
   Public publishable key only. Never put a service_role/secret key in this file. */
(() => {
  "use strict";

  const SUPABASE_URL = "https://qxptvluhypydwzeiquan.supabase.co";
  const SUPABASE_PUBLISHABLE_KEY = "sb_publishable_qFh5MLyH2vjN1QIEFkv3WQ_b6wpgEoK";
  const supabaseClient = window.supabase?.createClient
    ? window.supabase.createClient(SUPABASE_URL, SUPABASE_PUBLISHABLE_KEY)
    : null;
  let currentSession = null;

  const products = [
    { id: 1, image: "https://images.unsplash.com/photo-1596526131083-e8c633c948d2?auto=format&fit=crop&w=900&q=85", name: "Professional Email Hosting", category: "Email", glyph: "@", tag: "EMAIL", price: "₦4,500", description: "Business email hosting setup for a domain you own.", details: ["Domain ownership required", "Mailbox setup assistance", "Provider terms apply"] },
    { id: 2, image: "https://images.unsplash.com/photo-1497366754035-f200968a6e72?auto=format&fit=crop&w=900&q=85", name: "Email Workspace Setup", category: "Email", glyph: "✉", tag: "SETUP", price: "₦6,000", description: "Configuration support for a professional email workspace.", details: ["Setup and configuration", "For eligible business accounts", "No consumer account transfers"] },
    { id: 3, image: "https://images.unsplash.com/photo-1614680376573-df3480f0c6ff?auto=format&fit=crop&w=900&q=85", name: "Discord Server Setup", category: "Discord", glyph: "◉", tag: "COMMUNITY", price: "₦5,000", description: "A tailored Discord community setup for your project.", details: ["Channel structure", "Roles and permissions", "Community setup guidance"] },
    { id: 4, image: "https://images.unsplash.com/photo-1521737711867-e3b97375f902?auto=format&fit=crop&w=900&q=85", name: "Discord Community Support", category: "Discord", glyph: "⌘", tag: "SUPPORT", price: "₦3,500", description: "Help organising and improving an existing community.", details: ["Server review", "Role and channel recommendations", "No fake engagement"] },
    { id: 5, image: "https://images.unsplash.com/photo-1558494949-ef010cbdcc31?auto=format&fit=crop&w=900&q=85", name: "VPN Setup Assistance", category: "VPN", glyph: "⌑", tag: "PRIVACY", price: "₦3,000", description: "Guidance configuring a legitimate VPN subscription on your device.", details: ["Device configuration guidance", "Use a reputable provider", "No guarantee of anonymity"] },
    { id: 6, image: "https://images.unsplash.com/photo-1518770660439-4636190af475?auto=format&fit=crop&w=900&q=85", name: "Proxy Configuration Help", category: "VPN", glyph: "⇄", tag: "NETWORK", price: "₦3,500", description: "Configuration assistance for authorised proxy services.", details: ["Configuration support", "Use only lawful services", "Provider availability may vary"] },
    { id: 7, image: "https://images.unsplash.com/photo-1558618666-fcd25c85cd64?auto=format&fit=crop&w=900&q=85", name: "SMS Provider Integration", category: "SMS", glyph: "▤", tag: "DEVELOPMENT", price: "₦8,000", description: "Technical setup for a legitimate SMS API in your application.", details: ["API integration assistance", "Provider account required", "Not for bypassing verification or platform safeguards"] },
    { id: 8, image: "https://images.unsplash.com/photo-1611162617474-5b21e879e113?auto=format&fit=crop&w=900&q=85", name: "Social Media Profile Setup", category: "Social", glyph: "↗", tag: "SOCIAL", price: "₦4,000", description: "Profile optimisation and setup guidance for your brand.", details: ["Profile presentation", "Bio and link setup", "No fake followers or engagement"] }
  ];

  const $ = (selector, root = document) => root.querySelector(selector);
  const productGrid = $("#productGrid");
  const productCount = $("#productCount");
  const categoryTabs = $("#categoryTabs");
  const searchInput = $("#searchInput");
  const modalBackdrop = $("#modalBackdrop");
  const modalContent = $("#modalContent");
  const toast = $("#toast");
  let activeCategory = "All";
  let toastTimer;

  function showToast(message) {
    if (!toast) return;
    toast.textContent = message;
    toast.classList.add("show");
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => toast.classList.remove("show"), 2800);
  }

  function renderProducts() {
    if (!productGrid) return;
    const query = (searchInput?.value || "").trim().toLowerCase();
    const filtered = products.filter(product => {
      const categoryMatch = activeCategory === "All" || product.category === activeCategory;
      const searchMatch = !query || `${product.name} ${product.description} ${product.category}`.toLowerCase().includes(query);
      return categoryMatch && searchMatch;
    });

    productGrid.innerHTML = filtered.length ? filtered.map(product => `
      <article class="product-card">
        <div class="product-visual">
          <img src="${product.image}" alt="${escapeHTML(product.name)}" loading="lazy">
          <span class="product-tag">${product.tag}</span>
        </div>
        <div class="product-info">
          <span class="product-category">${product.category}</span>
          <h3>${escapeHTML(product.name)}</h3>
          <p>${escapeHTML(product.description)}</p>
          <div class="product-meta">
            <div class="product-price">${product.price}<small>Illustrative price</small></div>
            <span class="stock">Preview</span>
          </div>
          <div class="product-actions">
            <button class="btn btn-soft btn-small" type="button" data-action="details" data-id="${product.id}">Details</button>
            <button class="btn btn-primary btn-small" type="button" data-action="buy" data-id="${product.id}">Get started</button>
          </div>
        </div>
      </article>
    `).join("") : `<div class="empty-state">No products match your search. Try another keyword or category.</div>`;

    if (productCount) productCount.textContent = String(filtered.length);
  }

  function escapeHTML(value) {
    return String(value).replace(/[&<>"']/g, char => ({
      "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;"
    })[char]);
  }

  function openModal(content) {
    if (!modalBackdrop || !modalContent) return;
    modalContent.innerHTML = content;
    modalBackdrop.hidden = false;
    document.body.style.overflow = "hidden";
  }

  function closeModal() {
    if (!modalBackdrop) return;
    modalBackdrop.hidden = true;
    document.body.style.overflow = "";
  }

  function showProduct(product, action) {
    openModal(`
      <div class="modal-product-icon">${product.glyph}</div>
      <div class="eyebrow">${escapeHTML(product.category)}</div>
      <h2 id="modalTitle">${escapeHTML(product.name)}</h2>
      <p>${escapeHTML(product.description)}</p>
      <ul class="detail-list">${product.details.map(item => `<li>${escapeHTML(item)}</li>`).join("")}</ul>
      <div class="modal-price">${product.price}</div>
      <p>This is a catalogue preview. No order or payment will be created.</p>
      <button class="btn btn-primary" type="button" data-modal-action="preview">${action === "buy" ? "Continue (preview only)" : "Close details"}</button>
    `);
  }

  function showAuth(mode) {
    const isRegister = mode === "register";
    openModal(`
      <div class="eyebrow">VIRAL UNLIMITED ACCOUNT</div>
      <h2 id="modalTitle">${isRegister ? "Create your account" : "Welcome back"}</h2>
      <p>${isRegister ? "Register with your email address to get started." : "Log in to your VIRAL UNLIMITED account."}</p>
      <form id="authForm" data-auth-mode="${mode}">
        ${isRegister ? `<label class="form-field"><span>Full name</span><input type="text" name="name" autocomplete="name" placeholder="Your name" minlength="2" maxlength="80" required></label>` : ""}
        <label class="form-field"><span>Email address</span><input type="email" name="email" autocomplete="email" placeholder="you@example.com" required></label>
        <label class="form-field"><span>Password</span><input type="password" name="password" autocomplete="${isRegister ? "new-password" : "current-password"}" placeholder="${isRegister ? "At least 8 characters" : "Enter password"}" minlength="${isRegister ? "8" : "1"}" required></label>
        <button class="btn btn-primary" type="submit">${isRegister ? "Create account" : "Log in"}</button>
      </form>
      <p class="auth-switch">${isRegister ? `Already registered? <button type="button" class="text-link" data-switch-auth="login">Log in</button>` : `New here? <button type="button" class="text-link" data-switch-auth="register">Create an account</button>`}</p>
    `);
  }

  async function refreshAuthUI() {
    if (!supabaseClient) return;
    const { data } = await supabaseClient.auth.getSession();
    currentSession = data?.session || null;
    const loginButton = $("#loginButton");
    const registerButton = $("#registerButton");
    if (currentSession) {
      if (loginButton) loginButton.textContent = currentSession.user.email || "My account";
      if (registerButton) registerButton.textContent = "Log out";
    } else {
      if (loginButton) loginButton.textContent = "Log in";
      if (registerButton) registerButton.textContent = "Create account";
    }
  }

  async function submitAuthForm(form) {
    if (!supabaseClient) {
      showToast("The sign-in service could not load. Please refresh and try again.");
      return;
    }
    const submitButton = form.querySelector('button[type="submit"]');
    const originalText = submitButton?.textContent || "Continue";
    if (submitButton) { submitButton.disabled = true; submitButton.textContent = "Please wait…"; }
    const values = new FormData(form);
    const email = String(values.get("email") || "").trim();
    const password = String(values.get("password") || "");
    const mode = form.dataset.authMode;
    let result;
    if (mode === "register") {
      const fullName = String(values.get("name") || "").trim();
      result = await supabaseClient.auth.signUp({
        email,
        password,
        options: { data: { full_name: fullName, name: fullName } }
      });
    } else {
      result = await supabaseClient.auth.signInWithPassword({ email, password });
    }
    if (submitButton) { submitButton.disabled = false; submitButton.textContent = originalText; }
    if (result.error) {
      showToast(result.error.message || "Authentication failed. Please try again.");
      return;
    }
    closeModal();
    if (mode === "register" && !result.data.session) {
      showToast("Account created. Check your email for the confirmation link before logging in.");
    } else {
      showToast(mode === "register" ? "Your account is ready." : "You are now logged in.");
    }
    await refreshAuthUI();
  }

  categoryTabs?.addEventListener("click", event => {
    const button = event.target.closest("[data-category]");
    if (!button) return;
    activeCategory = button.dataset.category || "All";
    categoryTabs.querySelectorAll(".category-tab").forEach(tab => tab.classList.toggle("active", tab === button));
    renderProducts();
  });

  searchInput?.addEventListener("input", renderProducts);

  productGrid?.addEventListener("click", event => {
    const button = event.target.closest("button[data-action]");
    if (!button) return;
    const product = products.find(item => item.id === Number(button.dataset.id));
    if (!product) return;
    showProduct(product, button.dataset.action);
  });

  $("#loginButton")?.addEventListener("click", () => {
    if (currentSession) showToast(`Logged in as ${currentSession.user.email || "your account"}. Account dashboard is coming in the next phase.`);
    else showAuth("login");
  });
  $("#registerButton")?.addEventListener("click", async () => {
    if (currentSession) {
      const { error } = await supabaseClient.auth.signOut();
      if (error) showToast(error.message);
      else { currentSession = null; await refreshAuthUI(); showToast("You have logged out."); }
    } else showAuth("register");
  });
  $("#walletButton")?.addEventListener("click", () => showToast("Wallet preview only. Live wallet funding is not enabled."));
  $("#mobileMenuBtn")?.addEventListener("click", () => showToast("Use the page sections to navigate the preview."));

  $("#modalClose")?.addEventListener("click", closeModal);
  modalBackdrop?.addEventListener("click", event => {
    if (event.target === modalBackdrop) closeModal();
  });
  document.addEventListener("keydown", event => {
    if (event.key === "Escape") closeModal();
  });

  modalContent?.addEventListener("click", event => {
    const switchButton = event.target.closest("[data-switch-auth]");
    if (switchButton) { showAuth(switchButton.dataset.switchAuth); return; }
    const action = event.target.closest("[data-modal-action]")?.dataset.modalAction;
    if (!action) return;
    closeModal();
    if (action === "preview") showToast("Preview only: ordering and payment are not enabled.");
  });

  modalContent?.addEventListener("submit", event => {
    if (event.target.id !== "authForm") return;
    event.preventDefault();
    submitAuthForm(event.target).catch(error => showToast(error.message || "Something went wrong. Please try again."));
  });

  const year = $("#year");
  if (year) year.textContent = String(new Date().getFullYear());

  renderProducts();
  if (supabaseClient) {
    refreshAuthUI();
    supabaseClient.auth.onAuthStateChange((_event, session) => {
      currentSession = session;
      refreshAuthUI();
    });
  } else {
    console.error("Supabase client did not load. Check the network connection or CDN availability.");
  }
})();
