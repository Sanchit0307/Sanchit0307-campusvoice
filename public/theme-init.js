(function () {
  try {
    var stored = localStorage.getItem('campusvoice_theme');
    var isDark = stored === 'dark' || (!stored && window.matchMedia && window.matchMedia('(prefers-color-scheme: dark)').matches);
    if (isDark) {
      document.documentElement.setAttribute('data-theme', 'dark');
    } else {
      document.documentElement.removeAttribute('data-theme');
    }
  } catch {
    // Graceful fallback when localStorage is unavailable
  }
})();
