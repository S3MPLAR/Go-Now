(() => {
  const api = window.api;
  const t = (key, params) => window.i18n.t(key, params);

  const rmTitle = document.getElementById('rmTitle');
  const rmTime = document.getElementById('rmTime');
  const rmBody = document.getElementById('rmBody');
  const rmLinkRow = document.getElementById('rmLinkRow');
  const rmLinkBtn = document.getElementById('rmLinkBtn');
  const btnSnooze = document.getElementById('btnSnooze');
  const snoozePanel = document.getElementById('snoozePanel');
  const snoozePresetGrid = document.getElementById('snoozePresetGrid');
  const snoozeClose = document.getElementById('snoozeClose');
  const card = document.querySelector('.reminder-card');

  const URL_PATTERN = /https?:\/\/[^\s<>"']+/gi;

  let currentTask = null;
  let acting = false;
  let soundToken = 0;
  let snoozePresets = [10];

  function formatSnoozeDuration(minutes, withPlus = false) {
    const value = Number(minutes) || 0;
    const prefix = withPlus ? '+' : '';
    if (value > 0 && value % 1440 === 0) return `${prefix}${value / 1440} ${t('snooze.unitDay')}`;
    if (value > 0 && value % 60 === 0) return `${prefix}${value / 60} ${t('snooze.unitHour')}`;
    return `${prefix}${value} ${t('snooze.unitMin')}`;
  }

  function defaultSnoozeMinutes() {
    const first = Number(snoozePresets[0]);
    if (Number.isFinite(first)) return Math.min(366 * 24 * 60, Math.max(1, Math.round(first)));
    return 10;
  }

  function renderSnoozePresets() {
    if (!snoozePresetGrid) return;
    snoozePresetGrid.replaceChildren();
    const presets = Array.isArray(snoozePresets) && snoozePresets.length ? snoozePresets : [10];
    presets.forEach((minutes, index) => {
      const button = document.createElement('button');
      button.type = 'button';
      button.className = index === 0 ? 'pixel-btn small' : 'pixel-btn ghost small';
      button.dataset.snoozeMinutes = String(minutes);
      button.textContent = formatSnoozeDuration(minutes, true);
      button.addEventListener('click', () => act('snooze', { minutes: Number(minutes) }));
      snoozePresetGrid.appendChild(button);
    });
  }

  function openSnoozePanel(open) {
    if (!snoozePanel) return;
    snoozePanel.hidden = !open;
  }

  function syncSnoozeButton() {
    if (!btnSnooze) return;
    const presets = Array.isArray(snoozePresets) ? snoozePresets : [];
    const label =
      presets.length > 1
        ? t('snooze.snoozeChoose')
        : t('snooze.snoozeFor', { value: formatSnoozeDuration(defaultSnoozeMinutes()) });
    btnSnooze.title = label;
    btnSnooze.setAttribute('aria-label', label);
  }

  async function loadSnoozePresets() {
    if (!api.getSnoozePresets) {
      renderSnoozePresets();
      syncSnoozeButton();
      return;
    }
    try {
      const list = await api.getSnoozePresets();
      if (Array.isArray(list) && list.length) snoozePresets = list;
    } catch (err) {
      // keep fallback presets
    }
    renderSnoozePresets();
    if (snoozePresets.length <= 1) openSnoozePanel(false);
    syncSnoozeButton();
  }

  function animateIn() {
    if (!card) return;
    card.classList.remove('leaving');
    card.classList.remove('entering');
    void card.offsetWidth;
    card.classList.add('entering');
  }

  function animateOut(callback) {
    if (!card) {
      callback();
      return;
    }
    card.classList.remove('entering');
    void card.offsetWidth;
    card.classList.add('leaving');
    setTimeout(callback, 170);
  }

  function act(action, options) {
    if (acting) return;
    acting = true;
    soundToken += 1;
    if (window.ppSound) window.ppSound.stop();
    animateOut(async () => {
      try {
        await api.reminderAction(action, options);
      } catch (err) {
        console.error('[reminder] action failed:', err.message);
        acting = false;
        if (card) {
          card.classList.remove('leaving');
          animateIn();
        }
      }
    });
  }

  function stripTrailing(url) {
    return url.replace(/[.,;:!?)\]]+$/, '');
  }

  function firstUrl(text) {
    if (!text) return null;
    const match = String(text).match(URL_PATTERN);
    return match && match.length ? stripTrailing(match[0]) : null;
  }

  function appendTextWithLinks(element, text) {
    element.replaceChildren();
    if (!text) return;
    const re = new RegExp(URL_PATTERN.source, 'gi');
    let lastIndex = 0;
    let match;
    while ((match = re.exec(text)) !== null) {
      const raw = match[0];
      const url = stripTrailing(raw);
      if (match.index > lastIndex) {
        element.appendChild(document.createTextNode(text.slice(lastIndex, match.index)));
      }
      const link = document.createElement('a');
      link.href = '#';
      link.className = 'rm-link';
      link.textContent = url;
      link.title = t('reminder.linkTitle');
      link.addEventListener('click', (event) => {
        event.preventDefault();
        api.openLink(url);
      });
      element.appendChild(link);
      const tail = raw.slice(url.length);
      if (tail) element.appendChild(document.createTextNode(tail));
      lastIndex = match.index + raw.length;
    }
    if (lastIndex < text.length) {
      element.appendChild(document.createTextNode(text.slice(lastIndex)));
    }
  }

  function formatWhen(task) {
    const [y, m, d] = task.date.split('-');
    const time = task.time ? t('reminder.at', { time: task.time }) : t('reminder.allDay');
    return `${d}.${m}.${y} · ${time}`;
  }

  function render(task, show = false) {
    if (!task) return;
    currentTask = task;
    if (show) {
      acting = false;
      openSnoozePanel(false);
    }
    rmTitle.textContent = task.title;
    rmTime.textContent = formatWhen(task);

    const note = task.note || '';
    if (note) {
      rmBody.hidden = false;
      appendTextWithLinks(rmBody, note);
    } else {
      rmBody.hidden = true;
      rmBody.replaceChildren();
    }

    const url = firstUrl(note) || firstUrl(task.title);
    if (url) {
      rmLinkRow.hidden = false;
      rmLinkBtn.textContent = url;
      rmLinkBtn.onclick = () => api.openLink(url);
    } else {
      rmLinkRow.hidden = true;
      rmLinkBtn.onclick = null;
      rmLinkBtn.textContent = '';
    }
  }

  async function playNotificationSound(task) {
    const current = ++soundToken;
    let volume = 0.8;
    try {
      const info = await api.getSound();
      const id = task && task.soundId ? task.soundId : info && info.value ? info.value : 'soft';
      volume = info && Number.isFinite(Number(info.volume)) ? Number(info.volume) / 100 : 0.8;
      const custom = info && Array.isArray(info.custom) && info.custom.some((item) => item.id === id);
      let dataUrl = null;
      if (custom) {
        const data = await api.getSoundData(id);
        if (data && data.dataUrl) dataUrl = data.dataUrl;
      }
      if (current !== soundToken || acting) return;
      await window.ppSound.play(id, dataUrl, volume);
    } catch (err) {
      console.error('[reminder] sound failed:', err.message);
      if (current !== soundToken || acting) return;
      try {
        await window.ppSound.play('soft', null, volume);
      } catch (fallbackErr) {
        // ignore
      }
    }
  }

  document.getElementById('rmOpen').addEventListener('click', () => api.openPlanner());
  document.getElementById('btnDone').addEventListener('click', () => act('done'));
  if (btnSnooze) {
    btnSnooze.addEventListener('click', () => {
      const presets = Array.isArray(snoozePresets) ? snoozePresets : [];
      if (presets.length <= 1 || !snoozePanel) {
        act('snooze', { minutes: defaultSnoozeMinutes() });
        return;
      }
      const opening = snoozePanel.hidden;
      if (opening) renderSnoozePresets();
      openSnoozePanel(opening);
    });
  }
  if (snoozeClose) snoozeClose.addEventListener('click', () => openSnoozePanel(false));
  document.addEventListener('keydown', (event) => {
    if (event.key === 'Escape' && snoozePanel && !snoozePanel.hidden) {
      event.preventDefault();
      openSnoozePanel(false);
    }
  });

  function syncReminderHint(target) {
    if (!card) return;
    const interactive = target && typeof target.closest === 'function' && target.closest('button, a, input, label');
    if (interactive) {
      if (card.hasAttribute('title')) card.removeAttribute('title');
      return;
    }
    const hint = t('reminder.openHint');
    if (card.title !== hint) card.title = hint;
  }

  if (card) {
    card.removeAttribute('title');
    card.addEventListener('pointermove', (event) => syncReminderHint(event.target));
    card.addEventListener('mouseover', (event) => syncReminderHint(event.target));
    card.addEventListener('mouseleave', () => card.removeAttribute('title'));
    card.addEventListener('dblclick', (event) => {
      if (acting) return;
      if (event.target.closest('button, a, input, label')) return;
      api.openPlanner();
    });
  }
  api.onReminderShow((task) => {
    if (!task) return;
    render(task, true);
    loadSnoozePresets();
    playNotificationSound(task);
    animateIn();
  });
  loadSnoozePresets();
  api.reminderCurrent().then((task) => {
    if (task) render(task);
  });
  api.getTheme().then((theme) => {
    document.documentElement.dataset.theme = theme || 'peach';
  });
  api.onThemeChanged((theme) => {
    document.documentElement.dataset.theme = theme;
  });
  window.i18n.onLanguageChange(() => {
    if (card && card.hasAttribute('title')) card.title = t('reminder.openHint');
    renderSnoozePresets();
    syncSnoozeButton();
    if (!currentTask) return;
    rmTime.textContent = formatWhen(currentTask);
    rmLinkBtn.title = t('reminder.linkTitle');
    rmBody.querySelectorAll('.rm-link').forEach((link) => {
      link.title = t('reminder.linkTitle');
    });
  });
})();
