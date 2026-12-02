/* ============================================================
   Island Alchemist — catalog rendering & filtering
   (also provides the shared item-card renderer used on Home)
   ============================================================ */

function itemCardHTML(item) {
  const added = isInCart(item.id);
  return `
  <article class="item-card" data-id="${item.id}">
    <div class="item-photo" style="background:${TONES[item.tone]}">${item.emoji}</div>
    <div class="item-body">
      <div class="item-title">${item.name[CURRENT_LANG]}</div>
      <div class="tags">
        <span class="tag cat">${t("cat." + item.category)}</span>
        <span class="tag">${t("size." + item.size)}</span>
        <span class="tag grade-${item.grade}">${t("grade." + item.grade)}</span>
      </div>
      <div class="item-price">HK$${item.price}</div>
      <button class="btn btn-primary btn-small add-btn ${added ? "added" : ""}" data-add-id="${item.id}">
        ${added ? t("cat.added") : t("cat.add")}
      </button>
    </div>
  </article>`;
}

function renderCatalog() {
  const grid = document.getElementById("catalog-grid");
  if (!grid) return;
  const fCat  = (document.getElementById("f-cat") || {}).value || "all";
  const fSize = (document.getElementById("f-size") || {}).value || "all";
  const fGrade= (document.getElementById("f-grade") || {}).value || "all";

  const matches = ITEMS.filter(it =>
    (fCat === "all" || it.category === fCat) &&
    (fSize === "all" || it.size === fSize) &&
    (fGrade === "all" || it.grade === fGrade)
  );

  grid.innerHTML = matches.length
    ? matches.map(itemCardHTML).join("")
    : `<p class="item-count" style="grid-column:1/-1">${t("cat.none")}</p>`;

  const countEl = document.getElementById("catalog-count");
  if (countEl) {
    countEl.textContent = t("cat.count", { shown: matches.length, total: ITEMS.length });
  }
}

function initCatalogFilters() {
  const bar = document.getElementById("filter-bar");
  if (!bar) return;
  ["f-cat", "f-size", "f-grade"].forEach(id => {
    document.getElementById(id).addEventListener("change", renderCatalog);
  });
  document.getElementById("reset-filters").addEventListener("click", () => {
    ["f-cat", "f-size", "f-grade"].forEach(id => document.getElementById(id).value = "all");
    renderCatalog();
  });
}

/* Category / size / grade <option> labels live in the dictionary */
function fillFilterOptions() {
  const cat = document.getElementById("f-cat");
  if (!cat) return;
  const cats  = ["tops", "bottoms", "outerwear", "dresses", "toys"];
  const sizes = ["0-6m", "6-12m", "1-2y", "2-4y", "4-6y"];
  const grades= ["ln", "gu", "pc"];
  cat.innerHTML = `<option value="all">${t("cat.all")}</option>` +
    cats.map(c => `<option value="${c}">${t("cat." + c)}</option>`).join("");
  document.getElementById("f-size").innerHTML =
    `<option value="all">${t("cat.all")}</option>` +
    sizes.map(s => `<option value="${s}">${t("size." + s)}</option>`).join("");
  document.getElementById("f-grade").innerHTML =
    `<option value="all">${t("cat.all")}</option>` +
    grades.map(g => `<option value="${g}">${t("grade." + g)}</option>`).join("");
}
