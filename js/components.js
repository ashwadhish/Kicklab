function initSharedChrome(activePage) {
  renderNavbar(activePage);
  renderFooter();
  injectDrawersAndModals();
  updateBadges();
  bindGlobalUI();

  if (typeof window.loadThemeConfig === 'function') {
    window.loadThemeConfig().then(() => {
      renderNavbar(activePage);
      updateBadges();
      bindGlobalUI();
    });
  }
}