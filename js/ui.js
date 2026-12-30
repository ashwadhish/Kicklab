function showToast(msg) {
  let toast = document.getElementById('toast');
  if (!toast) {
    toast = document.createElement('div');
    toast.id = 'toast';
    toast.className = 'toast';
    document.body.appendChild(toast);
  }
  toast.textContent = msg;
  toast.classList.add('show');
  clearTimeout(window.__cssToastTimer);
  window.__cssToastTimer = setTimeout(() => toast.classList.remove('show'), 2400);
}

function renderNavbar(activePage = 'home') {
  const header = document.getElementById('site-header');
  if (!header) return;
  const theme = window.CSS_THEME || {};
  const navLinks = theme.navLinks || [
    { key: 'home', label: 'Home', href: 'index.html' },
    { key: 'shop', label: 'Shop', href: 'shop.html' },
    { key: 'customize', label: 'Customize', href: 'customize.html' },
    { key: 'stores', label: 'Stores', href: 'stores.html' },
    { key: 'locations', label: 'Locations', href: 'locations.html' },
    { key: 'about', label: 'About Us', href: 'about.html' },
    { key: 'contact', label: 'Contact', href: 'contact.html' }
  ];

  header.className = 'site-header';
  header.innerHTML = `
    <div class="container nav-inner">
      <a href="index.html" class="brand-logo" aria-label="Custom Sneaker Studio Home">
        <span class="brand-mark">${theme.brand?.mark || 'CS'}</span>
        <span>${theme.brand?.name || 'CUSTOM SNEAKER STUDIO'}</span>
      </a>
      <ul class="nav-links">
        ${navLinks.map(n => `<li><a href="${n.href}" class="${activePage === n.key ? 'active' : ''}">${n.label}</a></li>`).join('')}
      </ul>
      <div class="nav-actions">
        <button class="icon-btn" id="open-search-btn" aria-label="Search sneakers">
          <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><circle cx="11" cy="11" r="8"/><path d="m21 21-4.3-4.3"/></svg>
        </button>
        <button class="icon-btn" id="open-wish-btn" aria-label="Wishlist">
          <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M19 14c1.49-1.46 3-3.21 3-5.5A5.5 5.5 0 0 0 16.5 3c-1.76 0-3 .5-4.5 2-1.5-1.5-2.74-2-4.5-2A5.5 5.5 0 0 0 2 8.5c0 2.3 1.5 4.05 3 5.5l7 7Z"/></svg>
          <span class="badge-count" id="wish-count">0</span>
        </button>
        <button class="icon-btn" id="open-cart-btn" aria-label="Shopping cart">
          <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><circle cx="8" cy="21" r="1"/><circle cx="19" cy="21" r="1"/><path d="M2.05 2.05h2l2.66 12.42a2 2 0 0 0 2 1.58h9.78a2 2 0 0 0 1.95-1.57l1.65-7.43H5.12"/></svg>
          <span class="badge-count" id="cart-count">0</span>
        </button>
        <a href="account.html" class="icon-btn" aria-label="User profile">
          <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M19 21v-2a4 4 0 0 0-4-4H9a4 4 0 0 0-4 4v2"/><circle cx="12" cy="7" r="4"/></svg>
        </a>
        <a href="auth.html" class="btn btn-primary btn-sm nav-login-btn">Login / Sign Up</a>
        <button class="icon-btn hamburger" id="hamburger-btn" aria-label="Toggle menu">
          <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><line x1="3" y1="6" x2="21" y2="6"/><line x1="3" y1="12" x2="21" y2="12"/><line x1="3" y1="18" x2="21" y2="18"/></svg>
        </button>
      </div>
    </div>
    <div class="mobile-menu" id="mobile-menu">
      ${navLinks.map(n => `<a href="${n.href}">${n.label}</a>`).join('')}
      <a href="auth.html" class="btn btn-primary btn-sm">Login / Sign Up</a>
    </div>
  `;
}

function renderFooter() {
  const footer = document.getElementById('site-footer');
  if (!footer) return;
  footer.className = 'site-footer';
  footer.innerHTML = `
    <div class="container">
      <div class="footer-grid">
        <div>
          <div class="brand-logo" style="margin-bottom:14px;">
            <span class="brand-mark">CS</span>
            <span>CUSTOM SNEAKER STUDIO</span>
          </div>
          <p style="color:var(--text-muted);max-width:300px;font-size:0.9rem;">
            Your Style. Your Sneakers. Your Rules. One platform connecting independent sneaker stores, custom creators, and streetwear culture.
          </p>
        </div>
        <div class="footer-col">
          <h4>Platform</h4>
          <ul>
            <li><a href="about.html">About Us</a></li>
            <li><a href="shop.html">Shop Marketplace</a></li>
            <li><a href="customize.html">Design Studio</a></li>
            <li><a href="locations.html">Find Stores</a></li>
          </ul>
        </div>
        <div class="footer-col">
          <h4>Partners & Support</h4>
          <ul>
            <li><a href="stores.html">Become a Seller</a></li>
            <li><a href="delivery.html">Delivery Information</a></li>
            <li><a href="payments.html">Payment Methods</a></li>
            <li><a href="legal.html">Returns & Refunds</a></li>
          </ul>
        </div>
        <div class="footer-col">
          <h4>Legal & Social</h4>
          <ul>
            <li><a href="legal.html">Privacy Policy</a></li>
            <li><a href="legal.html">Terms & Conditions</a></li>
            <li><a href="https://instagram.com" target="_blank" rel="noopener">Instagram</a></li>
            <li><a href="https://youtube.com" target="_blank" rel="noopener">YouTube</a></li>
          </ul>
        </div>
      </div>
      <div class="footer-bottom">
        <span>© 2026 Custom Sneaker Studio. All rights reserved.</span>
        <span>Demo Marketplace Build • Payments & Store Verification Simulated</span>
      </div>
    </div>
  `;
}

function injectDrawersAndModals() {
  if (document.getElementById('global-overlay')) return;
  document.body.insertAdjacentHTML('beforeend', `
    <div class="overlay" id="global-overlay"></div>
    <aside class="drawer" id="cart-drawer" aria-label="Shopping Cart">
      <div class="drawer-header">
        <h3 style="font-family:var(--font-display);">Your Cart</h3>
        <button class="icon-btn" data-close-drawers aria-label="Close cart">✕</button>
      </div>
      <div class="drawer-body" id="cart-drawer-body"></div>
      <div class="drawer-footer">
        <div style="display:flex;justify-content:space-between;margin-bottom:14px;font-weight:700;">
          <span>Subtotal</span>
          <span id="cart-subtotal">₹0</span>
        </div>
        <a href="checkout.html" class="btn btn-primary" style="width:100%;">Proceed to Checkout</a>
      </div>
    </aside>
    <aside class="drawer" id="wishlist-drawer" aria-label="Wishlist">
      <div class="drawer-header">
        <h3 style="font-family:var(--font-display);">Saved Wishlist</h3>
        <button class="icon-btn" data-close-drawers aria-label="Close wishlist">✕</button>
      </div>
      <div class="drawer-body" id="wish-drawer-body"></div>
    </aside>
    <div class="modal" id="search-modal" role="dialog" aria-label="Search sneakers">
      <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:14px;">
        <h3 style="font-family:var(--font-display);">Search Sneakers & Stores</h3>
        <button class="icon-btn" data-close-drawers aria-label="Close search">✕</button>
      </div>
      <input id="global-search-input" type="search" placeholder="Search by name, brand, category, or city..." style="width:100%;padding:14px 18px;border-radius:var(--radius-pill);border:1px solid var(--border-dark);background:var(--bg-primary);margin-bottom:16px;" />
      <div id="global-search-results" style="display:flex;flex-direction:column;gap:10px;max-height:300px;overflow-y:auto;"></div>
    </div>
  `);
}

function renderCartDrawer() {
  const body = document.getElementById('cart-drawer-body');
  const subEl = document.getElementById('cart-subtotal');
  if (!body) return;
  const cart = getCart();
  if (!cart.length) {
    body.innerHTML = `<p style="color:var(--text-muted);text-align:center;margin-top:40px;">Your cart is empty. Explore drops or customize a pair.</p>`;
    if (subEl) subEl.textContent = formatINR(0);
    return;
  }
  const subtotal = cart.reduce((s, i) => s + i.price * i.qty, 0);
  if (subEl) subEl.textContent = formatINR(subtotal);
  body.innerHTML = cart.map(item => `
    <div class="drawer-item">
      <img src="${item.image}" alt="${item.name}">
      <div style="flex:1;">
        <div style="font-weight:700;font-size:0.92rem;">${item.name}</div>
        <div style="font-size:0.78rem;color:var(--text-muted);">${item.store} • ${item.size}</div>
        <div style="display:flex;align-items:center;justify-content:space-between;margin-top:8px;">
          <span style="color:var(--accent);font-weight:700;">${formatINR(item.price * item.qty)}</span>
          <div style="display:flex;align-items:center;gap:8px;">
            <button class="icon-btn" style="width:26px;height:26px;" onclick="updateCartQty('${item.id}', -1)">−</button>
            <span>${item.qty}</span>
            <button class="icon-btn" style="width:26px;height:26px;" onclick="updateCartQty('${item.id}', 1)">+</button>
          </div>
        </div>
      </div>
    </div>
  `).join('');
}

function renderWishlistDrawer() {
  const body = document.getElementById('wish-drawer-body');
  if (!body) return;
  const wishIds = getWishlist();
  const items = SEED_SNEAKERS.filter(s => wishIds.includes(s.id));
  if (!items.length) {
    body.innerHTML = `<p style="color:var(--text-muted);text-align:center;margin-top:40px;">No saved sneakers yet.</p>`;
    return;
  }
  body.innerHTML = items.map(item => `
    <div class="drawer-item">
      <img src="${item.image}" alt="${item.name}">
      <div style="flex:1;">
        <div style="font-weight:700;font-size:0.92rem;">${item.name}</div>
        <div style="font-size:0.8rem;color:var(--accent);margin:4px 0;">${formatINR(item.price)}</div>
        <button class="btn btn-primary btn-sm" onclick="addToCart('${item.id}')">Move to Cart</button>
      </div>
    </div>
  `).join('');
}

function bindGlobalUI() {
  const overlay = document.getElementById('global-overlay');
  const cartDrawer = document.getElementById('cart-drawer');
  const wishDrawer = document.getElementById('wishlist-drawer');
  const searchModal = document.getElementById('search-modal');

  const closeAll = () => {
    overlay?.classList.remove('open');
    cartDrawer?.classList.remove('open');
    wishDrawer?.classList.remove('open');
    searchModal?.classList.remove('open');
  };

  document.getElementById('open-cart-btn')?.addEventListener('click', () => {
    closeAll(); renderCartDrawer(); overlay.classList.add('open'); cartDrawer.classList.add('open');
  });
  document.getElementById('open-wish-btn')?.addEventListener('click', () => {
    closeAll(); renderWishlistDrawer(); overlay.classList.add('open'); wishDrawer.classList.add('open');
  });
  document.getElementById('open-search-btn')?.addEventListener('click', () => {
    closeAll(); overlay.classList.add('open'); searchModal.classList.add('open');
    document.getElementById('global-search-input')?.focus();
  });
  document.getElementById('hamburger-btn')?.addEventListener('click', () => {
    document.getElementById('mobile-menu')?.classList.toggle('open');
  });
  overlay?.addEventListener('click', closeAll);
  document.querySelectorAll('[data-close-drawers]').forEach(b => b.addEventListener('click', closeAll));

  const searchInput = document.getElementById('global-search-input');
  const searchResults = document.getElementById('global-search-results');
  searchInput?.addEventListener('input', (e) => {
    const q = e.target.value.trim().toLowerCase();
    const matches = SEED_SNEAKERS.filter(s =>
      s.name.toLowerCase().includes(q) ||
      s.brand.toLowerCase().includes(q) ||
      s.category.toLowerCase().includes(q) ||
      s.city.toLowerCase().includes(q)
    );
    searchResults.innerHTML = matches.length
      ? matches.map(m => `
        <div class="drawer-item" style="align-items:center;">
          <img src="${m.image}" alt="${m.name}" style="width:52px;height:52px;">
          <div style="flex:1;">
            <div style="font-weight:700;font-size:0.9rem;">${m.name}</div>
            <div style="font-size:0.78rem;color:var(--text-muted);">${m.brand} • ${m.store}</div>
          </div>
          <button class="btn btn-primary btn-sm" onclick="addToCart('${m.id}')">${formatINR(m.price)}</button>
        </div>`).join('')
      : `<p style="color:var(--text-muted);padding:12px;">No matching sneakers found.</p>`;
  });
}