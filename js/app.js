/* ============================================================
   Island Alchemist — inquiry cart, drawer & order form
   Cart state persists in localStorage so selections survive
   page navigation. "Order" = email inquiry (no online payment).
   ============================================================ */
const CART_KEY = "ia_cart";
const DISTRICTS = ["central","wanchai","eastern","southern","yautsim","shamshuipo",
  "kowlooncity","wongtaisin","kwuntong","kwaitsing","tsuenwan","tuenmun",
  "yuenlong","north","taipo","shatin","saikung","islands","locker"];

function getCart() {
  try { return JSON.parse(localStorage.getItem(CART_KEY)) || []; }
  catch { return []; }
}
function saveCart(ids) { localStorage.setItem(CART_KEY, JSON.stringify(ids)); }
function isInCart(id) { return getCart().includes(id); }

function addToCart(id) {
  const cart = getCart();
  if (!cart.includes(id)) {
    cart.push(id);
    saveCart(cart);
  }
  updateCartUI();
  refreshItemButtons();
}
function removeFromCart(id) {
  saveCart(getCart().filter(x => x !== id));
  updateCartUI();
  refreshItemButtons();
}
function clearCart() {
  saveCart([]);
  updateCartUI();
  refreshItemButtons();
}
function cartCount() { return getCart().length; }
function cartSubtotal() {
  return getCart().reduce((sum, id) => {
    const it = ITEMS.find(x => x.id === id);
    return sum + (it ? it.price : 0);
  }, 0);
}

/* Re-render add-buttons visible on the page (catalog / featured) */
function refreshItemButtons() {
  document.querySelectorAll("[data-add-id]").forEach(btn => {
    const added = isInCart(btn.dataset.addId);
    btn.classList.toggle("added", added);
    btn.textContent = added ? t("cat.added") : t("cat.add");
  });
}

/* Build the email-order summary text */
function buildOrderSummary(form) {
  const lines = getCart().map(id => {
    const it = ITEMS.find(x => x.id === id);
    return `• ${it.name[CURRENT_LANG]} — ${t("size." + it.size)} — ${t("grade." + it.grade)} — HK$${it.price}`;
  });
  const sub = cartSubtotal();
  const free = sub >= FREE_SHIPPING_THRESHOLD;
  return [
    `${form.name}`,
    `Contact: ${form.contact}`,
    `Delivery area: ${t("d." + form.district)}`,
    `Address: ${form.address || "-"}`,
    form.notes ? `Notes: ${form.notes}` : "",
    "",
    "--- Order items ---",
    ...lines,
    "",
    `Subtotal: HK$${sub}`,
    free ? "Shipping: FREE (order over HK$200)" : "Shipping: courier fee to be confirmed"
  ].filter(l => l !== "").join("\n");
}

function submitInquiry(ev) {
  ev.preventDefault();
  const form = {
    name: document.getElementById("cf-name").value.trim(),
    contact: document.getElementById("cf-contact").value.trim(),
    district: document.getElementById("cf-district").value,
    address: document.getElementById("cf-address").value.trim(),
    notes: document.getElementById("cf-notes").value.trim()
  };
  if (!form.name || !form.contact || !form.district) return false;

  const subject = encodeURIComponent(t("c.summary_subject"));
  const body = encodeURIComponent(buildOrderSummary(form));
  window.location.href = `mailto:${SHOP_EMAIL}?subject=${subject}&body=${body}`;

  const msg = document.getElementById("drawer-success");
  if (msg) msg.classList.add("show");
  return false;
}

/* ---------- Drawer rendering ---------- */
function renderDrawer() {
  const root = document.getElementById("drawer-root");
  if (!root) return;
  const districtOptions = DISTRICTS.map(d => `<option value="${d}">${t("d." + d)}</option>`).join("");

  root.innerHTML = `
  <div class="drawer-overlay" id="drawer-overlay"></div>
  <aside class="cart-drawer" id="cart-drawer" aria-label="${t("c.title")}">
    <div class="drawer-head">
      <h2>🧺 ${t("c.title")}</h2>
      <button class="drawer-close" data-close-drawer aria-label="${t("g.close")}">✕</button>
    </div>
    <div class="drawer-body">
      <div id="cart-items-area"></div>
      <div id="cart-form-area"></div>
      <p class="success-msg" id="drawer-success">${t("c.success")}</p>
    </div>
  </aside>`;

  document.getElementById("drawer-overlay").addEventListener("click", closeDrawer);
  root.querySelector("[data-close-drawer]").addEventListener("click", closeDrawer);
  fillCartContents();
}

function fillCartContents() {
  const cart = getCart();
  const itemsArea = document.getElementById("cart-items-area");
  const formArea  = document.getElementById("cart-form-area");
  if (!itemsArea) return;

  /* Keep the form's typed values across re-renders */
  const keep = {};
  ["cf-name","cf-contact","cf-district","cf-address","cf-notes"].forEach(id => {
    const el = document.getElementById(id);
    if (el) keep[id] = el.value;
  });

  if (!cart.length) {
    itemsArea.innerHTML = `
      <div class="drawer-empty">
        <span class="big">🧺</span>
        ${t("c.empty")}<br><br>${t("c.empty_hint")}
      </div>
      <div style="text-align:center">
        <a class="btn btn-primary" data-close-drawer2 href="catalog.html">${t("c.browse")}</a>
      </div>`;
    itemsArea.querySelector("[data-close-drawer2]").addEventListener("click", closeDrawer);
    formArea.innerHTML = "";
    return;
  }

  const sub = cartSubtotal();
  const free = sub >= FREE_SHIPPING_THRESHOLD;
  const remaining = FREE_SHIPPING_THRESHOLD - sub;
  const progressPct = Math.min(100, Math.round(sub / FREE_SHIPPING_THRESHOLD * 100));

  itemsArea.innerHTML = `
    <div class="ship-progress">
      <div class="label">${free ? t("c.progress_done") : t("c.progress_left", { x: remaining })}</div>
      <div class="progress-track"><div class="progress-fill" style="width:${progressPct}%"></div></div>
    </div>
    ${cart.map(id => {
      const it = ITEMS.find(x => x.id === id);
      return `
      <div class="cart-line">
        <div>
          ${it.emoji} ${it.name[CURRENT_LANG]}
          <div class="meta">${t("size." + it.size)} · ${t("grade." + it.grade)}</div>
        </div>
        <div style="text-align:right">
          <div class="line-price">HK$${it.price}</div>
          <button class="line-remove" data-remove-id="${id}" aria-label="${t("c.clear")}">✕</button>
        </div>
      </div>`;
    }).join("")}
    <div class="cart-totals">
      <div class="row"><span>${t("c.subtotal")}</span><span>HK$${sub}</span></div>
      <div class="row"><span>${free ? t("c.ship_free") : t("c.ship_tbd")}</span></div>
      <div class="row grand"><span>${free ? t("c.total_free", { x: sub }) : t("c.subtotal") + `: HK$` + sub}</span></div>
      <button class="clear-link" data-clear-cart>${t("c.clear")}</button>
    </div>`;

  itemsArea.querySelectorAll("[data-remove-id]").forEach(b =>
    b.addEventListener("click", () => removeFromCart(b.dataset.removeId)));
  itemsArea.querySelector("[data-clear-cart]").addEventListener("click", clearCart);

  formArea.innerHTML = `
    <form class="drawer-form" id="inquiry-form" novalidate>
      <h3>✍️ ${t("c.form_title")}</h3>
      <div class="field">
        <label for="cf-name">${t("c.name")} <span class="req">*</span></label>
        <input id="cf-name" required placeholder="${t("c.name_ph")}" value="${keep["cf-name"] || ""}">
      </div>
      <div class="field">
        <label for="cf-contact">${t("c.contact")} <span class="req">*</span></label>
        <input id="cf-contact" required placeholder="${t("c.contact_ph")}" value="${keep["cf-contact"] || ""}">
      </div>
      <div class="field">
        <label for="cf-district">${t("c.district")} <span class="req">*</span></label>
        <select id="cf-district" required>
          <option value="">${t("c.district_ph")}</option>
          ${districtOptions}
        </select>
      </div>
      <div class="field">
        <label for="cf-address">${t("c.address")}</label>
        <input id="cf-address" placeholder="${t("c.address_ph")}" value="${keep["cf-address"] || ""}">
      </div>
      <div class="field">
        <label for="cf-notes">${t("c.notes")}</label>
        <textarea id="cf-notes" placeholder="${t("c.notes_ph")}">${keep["cf-notes"] || ""}</textarea>
      </div>
      <button type="submit" class="btn btn-terra" style="width:100%">📨 ${t("c.submit")}</button>
      <p class="form-note">${t("c.send_note")}</p>
    </form>`;

  document.getElementById("inquiry-form").addEventListener("submit", submitInquiry);
  if (keep["cf-district"]) document.getElementById("cf-district").value = keep["cf-district"];
}

/* ---------- Open / close ---------- */
function openDrawer() {
  document.getElementById("cart-drawer").classList.add("open");
  document.getElementById("drawer-overlay").classList.add("open");
  document.body.classList.add("drawer-open");
}
function closeDrawer() {
  document.getElementById("cart-drawer").classList.remove("open");
  document.getElementById("drawer-overlay").classList.remove("open");
  document.body.classList.remove("drawer-open");
}

/* ---------- Badges + mobile sticky bar ---------- */
function updateCartUI() {
  const n = cartCount();
  document.querySelectorAll(".cart-count").forEach(el => {
    el.textContent = n;
    el.classList.toggle("hidden", n === 0);
  });
  const sticky = document.getElementById("sticky-cart");
  if (sticky) {
    const show = n > 0;
    sticky.classList.toggle("show", show);
    document.body.classList.toggle("has-sticky-cart", show);
    if (show) {
      const sub = cartSubtotal();
      sticky.querySelector(".summary").innerHTML =
        `<strong>${t("c.title")} · ${n} ${t("g.items")} · HK$${sub}</strong>
         ${sub >= FREE_SHIPPING_THRESHOLD ? t("c.progress_done") : t("c.progress_left", { x: FREE_SHIPPING_THRESHOLD - sub })}`;
    }
  }
  fillCartContents();
}

function renderStickyBar() {
  const el = document.createElement("div");
  el.id = "sticky-cart";
  el.className = "sticky-cart";
  el.innerHTML = `
    <div class="summary"></div>
    <button class="btn btn-primary btn-small">🧺 ${t("c.title")}</button>`;
  el.querySelector("button").addEventListener("click", openDrawer);
  document.body.appendChild(el);
}

function initCartUI() {
  renderStickyBar();
  renderDrawer();
  document.addEventListener("click", ev => {
    const add = ev.target.closest("[data-add-id]");
    if (add) { addToCart(add.dataset.addId); openDrawer(); }
  });
  document.addEventListener("click", ev => {
    if (ev.target.closest("[data-open-drawer]")) openDrawer();
  });
  updateCartUI();
}
