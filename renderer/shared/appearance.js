(() => {
  const BASE_FONTS = ['Segoe UI', 'Arial', 'Tiny5', 'Pixel Ultima', 'monospace'];

  function sanitize(value) {
    return String(value || '')
      .replace(/["'\\\r\n\t]/g, ' ')
      .replace(/\s+/g, ' ')
      .trim()
      .slice(0, 80);
  }

  function applyFont(family) {
    const clean = sanitize(family);
    const root = document.documentElement;
    for (const name of ['--font-body', '--font-display', '--font-task', '--font-custom']) {
      root.style.removeProperty(name);
    }
    root.removeAttribute('data-custom-font');
    if (!clean) return;
    const stack = `"${clean}", ${BASE_FONTS.map((name) => (name.includes(' ') ? `"${name}"` : name)).join(', ')}`;
    root.style.setProperty('--font-custom', stack);
  }

  async function init() {
    if (!window.api || typeof window.api.getAppearance !== 'function') return;
    try {
      const cfg = await window.api.getAppearance();
      applyFont(cfg && cfg.fontFamily);
    } catch (err) {
      // ignore appearance load errors
    }
    if (typeof window.api.onAppearanceChanged === 'function') {
      window.api.onAppearanceChanged((cfg) => applyFont(cfg && cfg.fontFamily));
    }
  }

  window.ppAppearance = { applyFont, sanitize };
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', init);
  else init();
})();
