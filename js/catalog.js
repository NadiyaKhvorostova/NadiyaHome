
function productCard(product, depth = "") {
  return `
    <article class="product-card">
      <img src="${depth}images/${product.slug}.jpg" alt="${product.name}">
      <div class="product-body">
        <div class="product-topline">
          <span class="badge">${product.category}</span>
          <span class="rating">★ ${product.rating}</span>
        </div>
        <h3>${product.name}</h3>
        <p class="muted">${product.desc}</p>
        <div class="product-meta">
          <span>${product.stock ? "В наявності" : "Немає в наявності"}</span>
          <span>${product.category}</span>
        </div>
        <div class="price">${formatPrice(product.price)}</div>
        <div class="product-actions">
          <a class="btn btn-secondary" href="${depth}products/${product.slug}.html">Детальніше</a>
          <button ${product.stock ? "" : "disabled"} data-add-to-cart="${product.id}">Додати до кошика</button>
        </div>
      </div>
    </article>
  `;
}
function renderFeatured(selector, count) {
  const container = document.querySelector(selector);
  if (!container) return;
  container.innerHTML = PRODUCTS.slice(0, count).map(product => productCard(product)).join("");
}
function renderCatalog() {
  const catalog = document.querySelector("#catalog-grid");
  if (!catalog) return;

  const searchValue = document.querySelector("#searchInput").value.trim().toLowerCase();
  const categoryValue = document.querySelector("#categoryFilter").value;
  const stockValue = document.querySelector("#stockFilter").value;
  const priceValue = document.querySelector("#priceFilter").value;
  const sortValue = document.querySelector("#sortFilter").value;

  let items = [...PRODUCTS].filter(product => {
    const matchesSearch = product.name.toLowerCase().includes(searchValue) || product.desc.toLowerCase().includes(searchValue);
    const matchesCategory = categoryValue ? product.category === categoryValue : true;
    const matchesStock = stockValue === "in" ? product.stock : stockValue === "out" ? !product.stock : true;

    let matchesPrice = true;
    if (priceValue === "0-199") matchesPrice = product.price <= 199;
    if (priceValue === "200-299") matchesPrice = product.price >= 200 && product.price <= 299;
    if (priceValue === "300+") matchesPrice = product.price >= 300;

    return matchesSearch && matchesCategory && matchesStock && matchesPrice;
  });

  if (sortValue === "price-asc") items.sort((a,b) => a.price - b.price);
  if (sortValue === "name-asc") items.sort((a,b) => a.name.localeCompare(b.name, "uk"));

  if (!items.length) {
    catalog.innerHTML = `<div class="empty-state">За вашим запитом товари не знайдено.</div>`;
    return;
  }
  catalog.innerHTML = items.map(product => productCard(product)).join("");
}
document.addEventListener("DOMContentLoaded", () => {
  renderFeatured("#featured-products", 6);
  if (document.querySelector("#catalog-grid")) {
    renderCatalog();
    ["#searchInput","#categoryFilter","#stockFilter","#priceFilter","#sortFilter"].forEach(selector => {
      const el = document.querySelector(selector);
      if (el) el.addEventListener("input", renderCatalog);
      if (el) el.addEventListener("change", renderCatalog);
    });
  }
});
