
function getCart() {
  try {
    return JSON.parse(localStorage.getItem("nadiyaHomeCart")) || [];
  } catch (e) {
    return [];
  }
}
function saveCart(cart) {
  localStorage.setItem("nadiyaHomeCart", JSON.stringify(cart));
  updateCartCount();
}
function updateCartCount() {
  const count = getCart().reduce((sum, item) => sum + item.qty, 0);
  document.querySelectorAll("#cart-count").forEach(el => el.textContent = count);
}
function getProductById(id) {
  return PRODUCTS.find(item => item.id === id);
}
function addToCart(id) {
  const product = getProductById(id);
  if (!product || !product.stock) return;
  const cart = getCart();
  const existing = cart.find(item => item.id === id);
  if (existing) {
    existing.qty += 1;
  } else {
    cart.push({ id, qty: 1 });
  }
  saveCart(cart);
  showToast(`Товар "${product.name}" додано до кошика`);
}
function changeQty(id, delta) {
  const cart = getCart();
  const item = cart.find(entry => entry.id === id);
  if (!item) return;
  item.qty += delta;
  if (item.qty <= 0) {
    const filtered = cart.filter(entry => entry.id !== id);
    saveCart(filtered);
  } else {
    saveCart(cart);
  }
  if (typeof renderCart === "function") renderCart();
}
function removeFromCart(id) {
  saveCart(getCart().filter(item => item.id !== id));
  if (typeof renderCart === "function") renderCart();
}
function clearCart() {
  saveCart([]);
  if (typeof renderCart === "function") renderCart();
}
function formatPrice(value) {
  return `${value.toLocaleString("uk-UA")} грн`;
}
function showToast(message) {
  const oldToast = document.querySelector(".toast");
  if (oldToast) oldToast.remove();
  const toast = document.createElement("div");
  toast.className = "toast";
  toast.textContent = message;
  Object.assign(toast.style, {
    position: "fixed",
    right: "20px",
    bottom: "20px",
    background: "#5d7650",
    color: "#fff",
    padding: "14px 18px",
    borderRadius: "16px",
    boxShadow: "0 12px 30px rgba(0,0,0,0.15)",
    zIndex: "999"
  });
  document.body.appendChild(toast);
  setTimeout(() => toast.remove(), 2200);
}
document.addEventListener("click", (event) => {
  const addBtn = event.target.closest("[data-add-to-cart]");
  if (addBtn) addToCart(addBtn.dataset.addToCart);

  const plusBtn = event.target.closest("[data-cart-plus]");
  if (plusBtn) changeQty(plusBtn.dataset.cartPlus, 1);

  const minusBtn = event.target.closest("[data-cart-minus]");
  if (minusBtn) changeQty(minusBtn.dataset.cartMinus, -1);

  const removeBtn = event.target.closest("[data-cart-remove]");
  if (removeBtn) removeFromCart(removeBtn.dataset.cartRemove);

  const clearBtn = event.target.closest("[data-clear-cart]");
  if (clearBtn) clearCart();
});
document.addEventListener("DOMContentLoaded", updateCartCount);
