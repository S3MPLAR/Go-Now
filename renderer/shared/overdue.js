(() => {
  const DEFAULT_SETTINGS = {
    highlight: true,
    colors: {
      blue: '#3b82f6',
      orange: '#f59e0b',
      red: '#dc2626'
    }
  };
  const ORANGE_AFTER_DAYS = 1;
  const RED_AFTER_DAYS = 3;

  function normalizeColor(value, fallback) {
    const text = typeof value === 'string' ? value.trim() : '';
    return /^#[0-9a-f]{6}$/i.test(text) ? text.toLowerCase() : fallback;
  }

  function normalize(raw) {
    const source = raw && typeof raw === 'object' ? raw : {};
    const highlight = source.highlight !== undefined ? source.highlight !== false : source.overdueHighlight !== false;
    const colors = source.colors && typeof source.colors === 'object' ? source.colors : {};
    return {
      highlight,
      colors: {
        blue: normalizeColor(colors.blue, DEFAULT_SETTINGS.colors.blue),
        orange: normalizeColor(colors.orange, DEFAULT_SETTINGS.colors.orange),
        red: normalizeColor(colors.red, DEFAULT_SETTINGS.colors.red)
      }
    };
  }

  function localDate(now) {
    const pad = (value) => String(value).padStart(2, '0');
    return `${now.getFullYear()}-${pad(now.getMonth() + 1)}-${pad(now.getDate())}`;
  }

  function overdueLevel(task, rawSettings, now = new Date()) {
    const settings = normalize(rawSettings);
    if (!settings.highlight || !task || task.done || task.archived || !task.date) return null;
    const today = localDate(now);
    if (task.date > today) return null;
    let diffDays = 0;
    if (task.date === today) {
      if (!task.time) return null;
      const match = /^(\d{1,2}):(\d{2})$/.exec(String(task.time));
      if (!match) return null;
      const dueMinutes = Number(match[1]) * 60 + Number(match[2]);
      const nowMinutes = now.getHours() * 60 + now.getMinutes();
      if (nowMinutes <= dueMinutes) return null;
    } else {
      const [year, month, day] = String(task.date).split('-').map(Number);
      if (!year || !month || !day) return null;
      const dueUtc = Date.UTC(year, month - 1, day);
      const todayUtc = Date.UTC(now.getFullYear(), now.getMonth(), now.getDate());
      diffDays = Math.round((todayUtc - dueUtc) / 86400000);
      if (diffDays < 1) diffDays = 1;
    }
    if (diffDays >= RED_AFTER_DAYS) return 'red';
    if (diffDays >= ORANGE_AFTER_DAYS) return 'orange';
    return 'blue';
  }

  function applyToElement(element, task, rawSettings, now = new Date()) {
    if (!element) return null;
    const settings = normalize(rawSettings);
    const level = overdueLevel(task, settings, now);
    for (const key of ['blue', 'orange', 'red']) {
      element.classList.toggle(`overdue-${key}`, level === key);
    }
    element.classList.toggle('overdue', !!level);
    if (level) {
      element.style.setProperty('--overdue-color', settings.colors[level]);
      element.dataset.overdue = level;
    } else {
      element.style.removeProperty('--overdue-color');
      delete element.dataset.overdue;
    }
    return level;
  }

  window.overdue = {
    DEFAULT_SETTINGS,
    normalize,
    overdueLevel,
    applyToElement
  };
})();
