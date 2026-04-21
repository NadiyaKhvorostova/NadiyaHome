
function renderCart() {
  const cartItemsWrap = document.querySelector("#cart-items");
  const summaryWrap = document.querySelector("#cart-summary");
  if (!cartItemsWrap || !summaryWrap) return;

  const cart = getCart();
  if (!cart.length) {
    cartItemsWrap.innerHTML = `<div class="empty-state"><h2>Кошик порожній</h2><p class="muted">Додайте товари з каталогу, щоб побачити їх тут.</p><a href="catalog.html" class="btn">Перейти до каталогу</a></div>`;
    summaryWrap.innerHTML = `
      <div class="summary-row"><span>Кількість товарів</span><strong>0</strong></div>
      <div class="summary-row"><span>Загальна сума</span><strong>0 грн</strong></div>
    `;
    return;
  }

  let totalQty = 0;
  let totalPrice = 0;

  cartItemsWrap.innerHTML = cart.map(item => {
    const product = getProductById(item.id);
    if (!product) return "";
    totalQty += item.qty;
    totalPrice += item.qty * product.price;
    return `
      <article class="cart-item">
        <img src="images/${product.slug}.jpg" alt="${product.name}">
        <div>
          <span class="badge">${product.category}</span>
          <h3>${product.name}</h3>
          <p class="muted">${product.desc}</p>
          <div class="price">${formatPrice(product.price)}</div>
          <div class="qty-controls">
            <button data-cart-minus="${product.id}">−</button>
            <strong>${item.qty}</strong>
            <button data-cart-plus="${product.id}">+</button>
            <button class="btn btn-secondary" data-cart-remove="${product.id}">Видалити</button>
          </div>
        </div>
        <div><strong>${formatPrice(product.price * item.qty)}</strong></div>
      </article>
    `;
  }).join("");

  summaryWrap.innerHTML = `
    <div class="summary-row"><span>Кількість товарів</span><strong>${totalQty}</strong></div>
    <div class="summary-row"><span>Загальна сума</span><strong>${formatPrice(totalPrice)}</strong></div>
    <button data-clear-cart>Очистити кошик</button>
    <p class="muted">Замовлення оформлюється менеджером після підтвердження деталей.</p>
  `;
}
document.addEventListener("DOMContentLoaded", renderCart);
