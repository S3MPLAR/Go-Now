(() => {
  try {
    const theme = new URLSearchParams(window.location.search).get('theme');
    if (theme) document.documentElement.dataset.theme = theme;
    const motion = localStorage.getItem('gonow-motion');
    if (motion === 'system' || motion === 'minimal' || motion === 'off') {
      document.documentElement.dataset.motion = motion;
    }
  } catch (err) {
    // ignore
  }
})();
