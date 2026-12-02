/* ============================================================
   Island Alchemist — shared chrome & page bootstrap
   Injects header/footer (bilingual), wires the language toggle
   and mobile menu, and runs each page's renderers.
   ============================================================ */

const NAV = [
  ["home", "index.html"],
  ["catalog", "catalog.html"],
  ["about", "about.html"],
  ["how", "how-to-buy.html"],
  ["faq", "faq.html"],
  ["contact", "contact.html"]
];

function renderHeader() {
  const page = document.body.dataset.page;
  const root = document.getElementById("site-header");
  root.innerHTML = `
  <div class="announce">${t("g.announce")}</div>
  <header class="site-header">
    <div class="inner">
      <a class="brand" href="index.html">✿ Island Alchemist
        <span class="sub">Pre-loved · Hong Kong</span>
      </a>
      <button class="menu-btn" id="menu-btn" aria-label="${t("g.menu")}">☰</button>
      <nav class="nav-links" id="nav-links">
        ${NAV.map(([key, href]) =>
          `<a href="${href}" class="${page === key ? "active" : ""}">${t("nav." + key)}</a>`).join("")}
      </nav>
      <div class="header-actions">
        <div class="lang-toggle" id="lang-toggle">
          <button data-lang="en" class="${CURRENT_LANG === "en" ? "active" : ""}">${t("g.lang_en")}</button>
          <button data-lang="zh" class="${CURRENT_LANG === "zh" ? "active" : ""}">${t("g.lang_zh")}</button>
        </div>
        <button class="cart-btn" data-open-drawer aria-label="${t("g.cart_aria")}">
          🧺<span class="cart-count hidden">0</span>
        </button>
      </div>
    </div>
  </header>`;

  root.querySelectorAll("#lang-toggle button").forEach(b =>
    b.addEventListener("click", () => { if (b.dataset.lang !== CURRENT_LANG) setLang(b.dataset.lang); }));

  const menuBtn = document.getElementById("menu-btn");
  const nav = document.getElementById("nav-links");
  menuBtn.addEventListener("click", () => nav.classList.toggle("open"));
  nav.addEventListener("click", ev => { if (ev.target.closest("a")) nav.classList.remove("open"); });
}

function renderFooter() {
  const footer = document.getElementById("site-footer");
  const year = "© 2026 Island Alchemist · Hong Kong";
  footer.innerHTML = `
  <div class="inner">
    <div>
      <strong>✿ Island Alchemist</strong>
      <p class="footer-tagline" style="margin-top:.5rem">${t("ft.tagline")}</p>
    </div>
    <div>
      <h4>${t("ft.explore")}</h4>
      <a href="index.html">${t("nav.home")}</a>
      <a href="catalog.html">${t("nav.catalog")}</a>
      <a href="about.html">${t("nav.about")}</a>
    </div>
    <div>
      <h4>${t("ft.help")}</h4>
      <a href="how-to-buy.html">${t("ft.buy")}</a>
      <a href="faq.html">${t("ft.faq")}</a>
      <a href="contact.html">${t("nav.contact")}</a>
      <a href="mailto:${SHOP_EMAIL}">✉️ ${SHOP_EMAIL}</a>
    </div>
  </div>
  <div class="footer-bottom">${t("ft.rights")}</div>`;
}

/* Replace text of every [data-i18n] / placeholder attrs in static HTML */
function applyStaticI18n() {
  document.querySelectorAll("[data-i18n]").forEach(el => el.textContent = t(el.dataset.i18n));
  document.querySelectorAll("[data-i18n-html]").forEach(el => el.innerHTML = t(el.dataset.i18nHtml));
  document.querySelectorAll("[data-i18n-ph]").forEach(el => el.placeholder = t(el.dataset.i18nPh));
}

/* ---------- Contact page generic message form ---------- */
function initContactForm() {
  const form = document.getElementById("contact-form");
  if (!form) return;
  form.addEventListener("submit", ev => {
    ev.preventDefault();
    const name = document.getElementById("cm-name").value.trim() || "-";
    const contact = document.getElementById("cm-contact").value.trim() || "-";
    const msg = document.getElementById("cm-msg").value.trim();
    const subject = encodeURIComponent("General inquiry — Island Alchemist website");
    const body = encodeURIComponent(`${name}\nContact: ${contact}\n\n${msg}`);
    window.location.href = `mailto:${SHOP_EMAIL}?subject=${subject}&body=${body}`;
    document.getElementById("contact-success").classList.add("show");
  });
}

/* ---------- Page bootstrap ---------- */
document.addEventListener("DOMContentLoaded", () => {
  document.documentElement.lang = CURRENT_LANG === "zh" ? "zh-HK" : "en";
  renderHeader();
  renderFooter();
  initCartUI();          /* drawer, badges, sticky bar (cart.js) */
  applyStaticI18n();     /* static text in the page's own sections */

  const page = document.body.dataset.page;

  if (page === "home" && document.getElementById("featured-grid")) {
    document.getElementById("featured-grid").innerHTML =
      ITEMS.slice(0, 6).map(itemCardHTML).join("");
  }

  if (page === "catalog") {
    fillFilterOptions();
    renderCatalog();
    initCatalogFilters();
  }

  initContactForm();
});
