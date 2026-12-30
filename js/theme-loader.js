(function () {
  const DEFAULT_THEME = {
    brand: { name: 'CUSTOM SNEAKER STUDIO', mark: 'CS', footerTagline: 'Your Style. Your Sneakers. Your Rules.' },
    colors: {
      bgPrimary: '#101010', bgSecondary: '#161616', bgElevated: '#1f1f1f',
      bgLight: '#F5F3EF', bgWhite: '#FFFFFF', textLight: '#F5F3EF',
      textDark: '#101010', textMuted: '#B8B8B8', textMutedDark: '#555555',
      accent: '#D5FF38', accentHover: '#c2eb28'
    },
    typography: { display: "'Space Grotesk', system-ui, sans-serif", body: "'Inter', system-ui, sans-serif" },
    radii: { sm: '8px', md: '16px', lg: '24px', pill: '999px' },
    studio: {
      palette: ['#101010', '#F5F3EF', '#D5FF38', '#B8B8B8', '#FF3B30', '#0A84FF', '#FF9F0A', '#7C3AED'],
      defaultModel: 'Apex Volt Silhouette',
      defaultBasePrice: 12999,
      fees: { leatherOrSuede: 1200, pattern: 799, customText: 499, graphicUpload: 999 }
    },
    checkout: { taxRate: 0.18, coupons: { CSS10: 0.1, KICKS15: 0.15 }, shipping: { standard: 199, express: 499 } },
    trackingStages: ['Order placed', 'Order confirmed', 'Processing', 'Packed', 'Shipped', 'Out for delivery', 'Delivered'],
    navLinks: [
      { key: 'home', label: 'Home', href: 'index.html' },
      { key: 'shop', label: 'Shop', href: 'shop.html' },
      { key: 'customize', label: 'Customize', href: 'customize.html' },
      { key: 'stores', label: 'Stores', href: 'stores.html' },
      { key: 'locations', label: 'Locations', href: 'locations.html' },
      { key: 'about', label: 'About Us', href: 'about.html' },
      { key: 'contact', label: 'Contact', href: 'contact.html' }
    ],
    footerLinks: {
      platform: [
        { label: 'About Us', href: 'about.html' },
        { label: 'Shop Marketplace', href: 'shop.html' },
        { label: 'Design Studio', href: 'customize.html' },
        { label: 'Find Stores', href: 'locations.html' }
      ],
      partners: [
        { label: 'Become a Seller', href: 'stores.html' },
        { label: 'Delivery Information', href: 'delivery.html' },
        { label: 'Payment Methods', href: 'payments.html' },
        { label: 'Returns & Refunds', href: 'legal.html' }
      ],
      legal: [
        { label: 'Privacy Policy', href: 'legal.html' },
        { label: 'Terms & Conditions', href: 'legal.html' },
        { label: 'Instagram', href: 'https://instagram.com', external: true },
        { label: 'YouTube', href: 'https://youtube.com', external: true }
      ]
    }
  };

  function isPlainObject(v) {
    return v !== null && typeof v === 'object' && !Array.isArray(v);
  }

  function deepMerge(base, override) {
    const out = { ...base };
    if (!isPlainObject(override)) return out;
    Object.keys(override).forEach((key) => {
      const bVal = base[key];
      const oVal = override[key];
      if (isPlainObject(bVal) && isPlainObject(oVal)) {
        out[key] = deepMerge(bVal, oVal);
      } else if (oVal !== undefined) {
        out[key] = oVal;
      }
    });
    return out;
  }

  function resolveThemeUrl() {
    const script = document.currentScript || document.querySelector('script[src*="theme-loader.js"]');
    if (script && script.src) {
      try {
        return new URL('theme.json', script.src).href;
      } catch {
        // Fall through to relative path
      }
    }
    return 'shared/theme.json';
  }

  window.CSS_THEME = deepMerge(DEFAULT_THEME, {});

  function applyThemeVars(theme) {
    const root = document.documentElement;
    const c = theme.colors || {};
    const r = theme.radii || {};
    const map = {
      '--bg-primary': c.bgPrimary, '--bg-secondary': c.bgSecondary, '--bg-elevated': c.bgElevated,
      '--bg-light': c.bgLight, '--bg-white': c.bgWhite, '--text-light': c.textLight,
      '--text-dark': c.textDark, '--text-muted': c.textMuted, '--text-muted-dark': c.textMutedDark,
      '--accent': c.accent, '--accent-hover': c.accentHover,
      '--radius-sm': r.sm, '--radius-md': r.md, '--radius-lg': r.lg, '--radius-pill': r.pill
    };
    Object.entries(map).forEach(([k, v]) => {
      if (typeof v === 'string' && v.trim()) root.style.setProperty(k, v.trim());
    });
    if (theme.typography?.display) root.style.setProperty('--font-display', theme.typography.display);
    if (theme.typography?.body) root.style.setProperty('--font-body', theme.typography.body);
  }

  function hydrateFooterFromTheme(theme) {
    const footer = document.getElementById('site-footer');
    if (!footer || !theme.footerLinks) return;
    const cols = [
      { title: 'Platform', items: theme.footerLinks.platform || [] },
      { title: 'Partners & Support', items: theme.footerLinks.partners || [] },
      { title: 'Legal & Social', items: theme.footerLinks.legal || [] }
    ];
    footer.className = 'site-footer';
    footer.innerHTML = `
      <div class="container">
        <div class="footer-grid">
          <div>
            <div class="brand-logo" style="margin-bottom:14px;">
              <span class="brand-mark">${theme.brand?.mark || 'CS'}</span>
              <span>${theme.brand?.name || 'CUSTOM SNEAKER STUDIO'}</span>
            </div>
            <p style="color:var(--text-muted);max-width:300px;font-size:0.9rem;">
              ${theme.brand?.footerTagline || 'Your Style. Your Sneakers. Your Rules.'}
            </p>
          </div>
          ${cols.map(col => `
            <div class="footer-col">
              <h4>${col.title}</h4>
              <ul>
                ${col.items.map(link => `
                  <li><a href="${link.href}" ${link.external ? 'target="_blank" rel="noopener"' : ''}>${link.label}</a></li>
                `).join('')}
              </ul>
            </div>
          `).join('')}
        </div>
        <div class="footer-bottom">
          <span>© 2026 ${theme.brand?.name || 'Custom Sneaker Studio'}. All rights reserved.</span>
          <span>Theme-driven from shared/theme.json • Demo Marketplace Build</span>
        </div>
      </div>
    `;
  }

  window.loadThemeConfig = async function () {
    applyThemeVars(window.CSS_THEME);

    if (window.location.protocol === 'file:') {
      hydrateFooterFromTheme(window.CSS_THEME);
      return window.CSS_THEME;
    }

    try {
      const res = await fetch(resolveThemeUrl(), { cache: 'no-store' });
      if (!res.ok) throw new Error(`HTTP ${res.status}`);
      const loaded = await res.json();
      window.CSS_THEME = deepMerge(DEFAULT_THEME, loaded);
      applyThemeVars(window.CSS_THEME);
      hydrateFooterFromTheme(window.CSS_THEME);
      document.dispatchEvent(new CustomEvent('css:theme-loaded', { detail: window.CSS_THEME }));
      return window.CSS_THEME;
    } catch (err) {
      console.warn('[theme-loader] Using default theme:', err && err.message ? err.message : err);
      hydrateFooterFromTheme(window.CSS_THEME);
      return window.CSS_THEME;
    }
  };
})();