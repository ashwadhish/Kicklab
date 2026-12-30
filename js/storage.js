const CSS_KEYS = {
  cart: 'css_cart_v1',
  wishlist: 'css_wishlist_v1',
  designs: 'css_designs_v1',
  stores: 'css_stores_v1',
  user: 'css_user_v1',
  orders: 'css_orders_v1'
};

function formatINR(value) {
  return '₹' + Number(value || 0).toLocaleString('en-IN');
}

function readStorage(key, fallback) {
  try {
    const raw = localStorage.getItem(key);
    return raw ? JSON.parse(raw) : fallback;
  } catch {
    return fallback;
  }
}

function writeStorage(key, value) {
  localStorage.setItem(key, JSON.stringify(value));
}

function getCart() {
  return readStorage(CSS_KEYS.cart, []);
}

function getWishlist() {
  return readStorage(CSS_KEYS.wishlist, []);
}

function addToCart(id) {
  const item = SEED_SNEAKERS.find(s => s.id === id);
  if (!item) return;
  const cart = getCart();
  const existing = cart.find(c => c.id === id);
  if (existing) existing.qty += 1;
  else cart.push({ ...item, size: 'UK 9', qty: 1 });
  writeStorage(CSS_KEYS.cart, cart);
  updateBadges();
  if (typeof renderCartDrawer === 'function') renderCartDrawer();
  if (typeof showToast === 'function') showToast(`Added ${item.name} to cart`);
}

function toggleWishlist(id) {
  const wish = getWishlist();
  const idx = wish.indexOf(id);
  if (idx >= 0) {
    wish.splice(idx, 1);
    if (typeof showToast === 'function') showToast('Removed from wishlist');
  } else {
    wish.push(id);
    if (typeof showToast === 'function') showToast('Saved to wishlist');
  }
  writeStorage(CSS_KEYS.wishlist, wish);
  updateBadges();
  if (typeof renderWishlistDrawer === 'function') renderWishlistDrawer();
  document.querySelectorAll(`[data-wish="${id}"]`).forEach(btn => {
    btn.classList.toggle('active', wish.includes(id));
  });
}

function updateCartQty(id, delta) {
  let cart = getCart();
  const target = cart.find(c => c.id === id);
  if (!target) return;
  target.qty += delta;
  if (target.qty <= 0) cart = cart.filter(c => c.id !== id);
  writeStorage(CSS_KEYS.cart, cart);
  updateBadges();
  if (typeof renderCartDrawer === 'function') renderCartDrawer();
}

function updateBadges() {
  const cartCount = getCart().reduce((sum, i) => sum + i.qty, 0);
  const wishCount = getWishlist().length;
  const cEl = document.getElementById('cart-count');
  const wEl = document.getElementById('wish-count');
  if (cEl) cEl.textContent = cartCount;
  if (wEl) wEl.textContent = wishCount;
}