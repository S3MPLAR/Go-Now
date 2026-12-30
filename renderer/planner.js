(() => {
  const api = window.api;
  const t = (key, params) => window.i18n.t(key, params);

  const dayView = document.getElementById('dayView');
  const weekView = document.getElementById('weekView');
  const monthView = document.getElementById('monthView');
  const monthGrid = document.getElementById('monthGrid');
  const monthWeekdays = document.getElementById('monthWeekdays');
  const monthEmpty = document.getElementById('monthEmpty');
  const dayTitle = document.getElementById('dayTitle');
  const dayStats = document.getElementById('dayStats');
  const dayList = document.getElementById('dayList');
  const dayEmpty = document.getElementById('dayEmpty');
  const overdueWrap = document.getElementById('overdueWrap');
  const overdueList = document.getElementById('overdueList');
  const noDueWrap = document.getElementById('noDueWrap');
  const noDueList = document.getElementById('noDueList');
  const weekGrid = document.getElementById('weekGrid');
  const rangeLabel = document.getElementById('rangeLabel');
  const tabDay = document.getElementById('tabDay');
  const tabWeek = document.getElementById('tabWeek');
  const tabMonth = document.getElementById('tabMonth');
  const searchView = document.getElementById('searchView');
  const searchInput = document.getElementById('searchInput');
  const searchInputWrap = document.getElementById('searchInputWrap');
  const searchTagsMenu = document.getElementById('searchTagsMenu');
  const filterChips = document.getElementById('filterChips');
  const activeTagChip = document.getElementById('activeTagChip');
  const searchTagModeSelect = document.getElementById('searchTagMode');
  const savedSearchMenu = document.getElementById('savedSearchMenu');
  const savedSearchList = document.getElementById('savedSearchList');
  const saveSearchBtn = document.getElementById('saveSearchBtn');
  const searchStats = document.getElementById('searchStats');
  const searchResults = document.getElementById('searchResults');
  const searchEmpty = document.getElementById('searchEmpty');
  const clearDoneBtn = document.getElementById('clearDoneBtn');
  const purgeArchiveBtn = document.getElementById('purgeArchiveBtn');
  const toast = document.getElementById('toast');
  const toastText = document.getElementById('toastText');
  const toastUndo = document.getElementById('toastUndo');
  const toastProgress = document.getElementById('toastProgress');
  const motionModeSelect = document.getElementById('motionMode');
  const statsToggle = document.getElementById('statsToggle');
  const statsBody = document.getElementById('statsBody');
  const statsCard = statsToggle.closest('.stats-card');
  const statToday = document.getElementById('statToday');
  const statWeek = document.getElementById('statWeek');
  const statsChart = document.getElementById('statsChart');
  const statsHint = document.getElementById('statsHint');
  const titleInput = document.getElementById('titleInput');
  const templateSelect = document.getElementById('templateSelect');
  const templateSaveBtn = document.getElementById('templateSaveBtn');
  const templateDeleteBtn = document.getElementById('templateDeleteBtn');
  const dateInput = document.getElementById('dateInput');
  const timeInput = document.getElementById('timeInput');
  const repeatInput = document.getElementById('repeatInput');
  const repeatBtn = document.getElementById('repeatBtn');
  const repeatInterval = document.getElementById('repeatInterval');
  const tagsInput = document.getElementById('tagsInput');
  const tagsToggle = document.getElementById('tagsToggle');
  const importantToggle = document.getElementById('importantToggle');
  const noteInput = document.getElementById('noteInput');
  const noNotifyToggle = document.getElementById('noNotifyToggle');
  const noNotifyHint = document.getElementById('noNotifyHint');
  const noDueToggle = document.getElementById('noDueToggle');
  const noDueHint = document.getElementById('noDueHint');
  const IMPORTANT_TAG = 'важное';

  function growNote() {
    noteInput.style.height = 'auto';
    noteInput.style.height = `${noteInput.scrollHeight}px`;
  }
  const addCardTitle = document.getElementById('addCardTitle');
  const addSubmit = document.getElementById('addSubmit');
  const cancelEdit = document.getElementById('cancelEdit');
  const hotkeyInput = document.getElementById('hotkeyInput');
  const hotkeyHint = document.getElementById('hotkeyHint');
  const quickHotkeyInput = document.getElementById('quickHotkeyInput');
  const quickHotkeyHint = document.getElementById('quickHotkeyHint');
  const hotkeyResetBtn = document.getElementById('hotkeyReset');
  const quickHotkeyResetBtn = document.getElementById('quickHotkeyReset');
  const addForm = document.getElementById('addForm');
  const autostartToggle = document.getElementById('autostartToggle');
  const openPlannerToggle = document.getElementById('openPlannerToggle');
  const exportBtn = document.getElementById('exportBtn');
  const importBtn = document.getElementById('importBtn');
  const exportSettingsBtn = document.getElementById('exportSettingsBtn');
  const importSettingsBtn = document.getElementById('importSettingsBtn');
  const exportIcsBtn = document.getElementById('exportIcsBtn');
  const importIcsBtn = document.getElementById('importIcsBtn');
  const exportCsvBtn = document.getElementById('exportCsvBtn');
  const exportMdBtn = document.getElementById('exportMdBtn');
  const bulkToggle = document.getElementById('bulkToggle');
  const bulkBar = document.getElementById('bulkBar');
  const bulkCount = document.getElementById('bulkCount');
  const bulkDone = document.getElementById('bulkDone');
  const bulkUndo = document.getElementById('bulkUndo');
  const bulkToday = document.getElementById('bulkToday');
  const bulkDelete = document.getElementById('bulkDelete');
  const bulkExit = document.getElementById('bulkExit');
  const bulkDragToggle = document.getElementById('bulkDragToggle');
  const cleanupSelect = document.getElementById('cleanupSelect');
  const cleanupHint = document.getElementById('cleanupHint');
  const dataHint = document.getElementById('dataHint');
  const appVersion = document.getElementById('appVersion');
  const updateBtn = document.getElementById('updateBtn');
  const updateHint = document.getElementById('updateHint');
  const mcpBtn = document.getElementById('mcpBtn');
  const paletteOverlay = document.getElementById('paletteOverlay');
  const paletteInput = document.getElementById('paletteInput');
  const paletteList = document.getElementById('paletteList');
  const mcpOverlay = document.getElementById('mcpOverlay');
  const mcpClose = document.getElementById('mcpClose');
  const mcpClients = document.getElementById('mcpClients');
  const mcpMissing = document.getElementById('mcpMissing');
  const brandLogo = document.getElementById('brandLogo');
  const logoPreview = document.getElementById('logoPreview');
  const logoHint = document.getElementById('logoHint');
  const themePicker = document.getElementById('themePicker');
  const themeSelectBtn = document.getElementById('themeSelectBtn');
  const themeSelectDot = document.getElementById('themeSelectDot');
  const themeSelectLabel = document.getElementById('themeSelectLabel');
  const themeMenu = document.getElementById('themeMenu');
  const languageRow = document.getElementById('languageRow');
  const logoChooseBtn = document.getElementById('logoChooseBtn');
  const logoResetBtn = document.getElementById('logoResetBtn');
  const soundSelectBtn = document.getElementById('soundSelectBtn');
  const soundSelectLabel = document.getElementById('soundSelectLabel');
  const soundPreviewBtn = document.getElementById('soundPreviewBtn');
  const soundVolume = document.getElementById('soundVolume');
  const soundVolumeValue = document.getElementById('soundVolumeValue');
  const soundHint = document.getElementById('soundHint');
  const soundNameOverlay = document.getElementById('soundNameOverlay');
  const soundNameInput = document.getElementById('soundNameInput');
  const soundNameHint = document.getElementById('soundNameHint');
  const soundNameSave = document.getElementById('soundNameSave');
  const soundNameCancel = document.getElementById('soundNameCancel');
  const tagSoundTagBtn = document.getElementById('tagSoundTagBtn');
  const tagSoundTagLabel = document.getElementById('tagSoundTagLabel');
  const tagSoundSoundBtn = document.getElementById('tagSoundSoundBtn');
  const tagSoundSoundLabel = document.getElementById('tagSoundSoundLabel');
  const tagSoundSave = document.getElementById('tagSoundSave');
  const tagSoundList = document.getElementById('tagSoundList');
  const tagSoundHint = document.getElementById('tagSoundHint');
  const settingsToggle = document.getElementById('settingsToggle');
  const settingsBody = document.getElementById('settingsBody');
  const settingsCard = settingsToggle.closest('.settings-card');
  const pinBtn = document.getElementById('pinBtn');
  const pinHint = document.getElementById('pinHint');
  const widgetOnTopLine = document.getElementById('widgetOnTopLine');
  const widgetOnTopToggle = document.getElementById('widgetOnTopToggle');
  const overdueHighlightToggle = document.getElementById('overdueHighlightToggle');
  const overdueBlueColor = document.getElementById('overdueBlueColor');
  const overdueOrangeColor = document.getElementById('overdueOrangeColor');
  const overdueRedColor = document.getElementById('overdueRedColor');
  const overdueHint = document.getElementById('overdueHint');
  const fontFamilyInput = document.getElementById('fontFamilyInput');
  const widgetOpacity = document.getElementById('widgetOpacity');
  const widgetOpacityValue = document.getElementById('widgetOpacityValue');
  const quickOpacity = document.getElementById('quickOpacity');
  const quickOpacityValue = document.getElementById('quickOpacityValue');
  const snoozePresetList = document.getElementById('snoozePresetList');
  const snoozePresetValue = document.getElementById('snoozePresetValue');
  const snoozePresetUnit = document.getElementById('snoozePresetUnit');
  const snoozePresetAdd = document.getElementById('snoozePresetAdd');
  const snoozePresetCancel = document.getElementById('snoozePresetCancel');

  let allTasks = [];
  let archivedTasks = [];
  let canPinWidget = true;
  let widgetState = { visible: false, pinned: false };
  let selectedDate = todayString();
  let view = 'day';
  let editingId = null;
  let pendingEditTaskId = null;
  let dragTaskId = null;
  let searchQuery = '';
  let searchFilter = 'all';
  let activeTag = null;
  let searchDebounce = null;
  let searchTagOptions = [];
  let searchTagIndex = -1;
  let searchTagMode = 'all';
  let savedSearches = [];
  let savedSearchOptions = [];
  let savedSearchIndex = -1;
  let savedSearchButtonTimer = null;
  let toastTimer = null;
  let toastAction = null;
  let knownTags = [];
  let hiddenTags = [];
  let refreshInFlight = null;
  let refreshAgain = false;
  let refreshPendingHidden = false;
  let lastUpdateState = null;
  let overdueSettings = window.overdue.normalize(null);
  let snoozePresets = [10];
  let editingSnoozeIndex = null;
  let lastToday = todayString();
  let overdueTimer = null;
  let appearanceTimer = null;
  let bulkMode = false;
  let bulkDragSelect = true;
  let bulkPainting = false;
  let bulkPaintSelect = true;
  let bulkPendingStart = null;
  let bulkSuppressClick = false;
  let bulkTaskDragPending = null;
  let bulkTaskDrag = null;
  const selectedTaskIds = new Set();

  const MOTION_MODES = ['system', 'minimal', 'off'];
  const motionQuery = window.matchMedia('(prefers-reduced-motion: reduce)');
  let motionMode = 'system';
  try {
    const storedMotion = localStorage.getItem('gonow-motion');
    if (MOTION_MODES.includes(storedMotion)) motionMode = storedMotion;
  } catch (err) {
    // ignore storage errors
  }
  document.documentElement.dataset.motion = motionMode;

  const VIEW_ORDER = { day: 0, week: 1, month: 2 };
  let hasRenderedDay = false;
  let pendingFlipRects = null;
  let pendingViewMotion = null;
  let toastDeadline = 0;
  let toastRemaining = 3000;
  const seenTaskIds = new Set();
  const seenOverdueIds = new Set();

  function motionAllowed() {
    return motionMode !== 'off' && !(motionMode === 'system' && motionQuery.matches);
  }

  function fullMotionAllowed() {
    return motionAllowed() && motionMode !== 'minimal';
  }

  function setMotionMode(mode) {
    motionMode = MOTION_MODES.includes(mode) ? mode : 'system';
    document.documentElement.dataset.motion = motionMode;
    if (motionModeSelect) motionModeSelect.value = motionMode;
    try {
      localStorage.setItem('gonow-motion', motionMode);
    } catch (err) {
      // ignore storage errors
    }
  }

  function wait(ms) {
    return new Promise((resolve) => setTimeout(resolve, ms));
  }

  function captureListRects(container) {
    const rects = new Map();
    if (!container) return rects;
    container.querySelectorAll('[data-id]').forEach((node) => {
      rects.set(node.dataset.id, node.getBoundingClientRect());
    });
    return rects;
  }

  function playFlip(container, rects) {
    if (!container || !rects || !motionAllowed() || typeof Element.prototype.animate !== 'function') return;
    container.querySelectorAll('[data-id]').forEach((node) => {
      const old = rects.get(node.dataset.id);
      if (!old) return;
      const next = node.getBoundingClientRect();
      const dx = old.left - next.left;
      const dy = old.top - next.top;
      if (Math.abs(dx) < 1 && Math.abs(dy) < 1) return;
      node.animate([{ transform: `translate(${dx}px, ${dy}px)` }, { transform: 'translate(0, 0)' }], {
        duration: 190,
        easing: 'cubic-bezier(0.2, 0.8, 0.2, 1)'
      });
    });
  }

  function hideWithMotion(element, after) {
    if (!element) {
      if (after) after();
      return;
    }
    const finish = () => {
      element.classList.remove('is-closing');
      element.hidden = true;
      if (after) after();
    };
    if (element.hidden) {
      finish();
      return;
    }
    if (!motionAllowed() || typeof Element.prototype.animate !== 'function') {
      finish();
      return;
    }
    if (element.classList.contains('is-closing')) return;
    element.classList.add('is-closing');
    element._hideToken = (element._hideToken || 0) + 1;
    const token = element._hideToken;
    setTimeout(() => {
      if (element._hideToken !== token) return;
      finish();
    }, 130);
  }

  function showOverlay(element) {
    if (!element) return;
    element._hideToken = (element._hideToken || 0) + 1;
    element.classList.remove('is-closing');
    element.hidden = false;
  }

  function toggleCollapsible(body, open) {
    if (!body) return;
    if (open === !body.hidden && !body.getAnimations().length) return;
    if (!motionAllowed() || typeof Element.prototype.animate !== 'function') {
      body.hidden = !open;
      return;
    }
    body.getAnimations().forEach((animation) => animation.cancel());
    if (open) {
      body.hidden = false;
      const height = body.scrollHeight;
      body.style.overflow = 'hidden';
      const animation = body.animate(
        [
          { height: '0px', opacity: 0 },
          { height: `${height}px`, opacity: 1 }
        ],
        { duration: 90, easing: 'cubic-bezier(0.2, 0.8, 0.2, 1)' }
      );
      const clear = () => {
        body.style.overflow = '';
        body.style.height = '';
      };
      animation.onfinish = clear;
      animation.oncancel = clear;
    } else {
      const height = body.scrollHeight;
      body.style.height = `${height}px`;
      body.style.overflow = 'hidden';
      const animation = body.animate(
        [
          { height: `${height}px`, opacity: 1 },
          { height: '0px', opacity: 0 }
        ],
        { duration: 70, easing: 'cubic-bezier(0.2, 0.8, 0.2, 1)' }
      );
      animation.onfinish = () => {
        body.hidden = true;
        body.style.height = '';
        body.style.overflow = '';
      };
    }
  }

  function spawnPixelBurst(anchor) {
    if (!fullMotionAllowed() || !anchor) return;
    const rect = anchor.getBoundingClientRect();
    const x = rect.left + rect.width / 2;
    const y = rect.top + rect.height / 2;
    const colors = ['var(--pink-deep)', 'var(--rose)', 'var(--peach-deep)', 'var(--overdue-color, #d97706)'];
    for (let index = 0; index < 10; index += 1) {
      const spark = document.createElement('span');
      spark.className = 'pixel-spark';
      spark.style.left = `${x}px`;
      spark.style.top = `${y}px`;
      spark.style.background = colors[index % colors.length];
      const angle = (Math.PI * 2 * index) / 10 + Math.random() * 0.3;
      const distance = 22 + Math.random() * 18;
      spark.style.setProperty('--dx', `${Math.round(Math.cos(angle) * distance)}px`);
      spark.style.setProperty('--dy', `${Math.round(Math.sin(angle) * distance)}px`);
      document.body.appendChild(spark);
      setTimeout(() => spark.remove(), 450);
    }
  }

  function spawnPaperPlane(anchor) {
    if (!fullMotionAllowed() || !anchor) return;
    const rect = anchor.getBoundingClientRect();
    const plane = document.createElement('span');
    plane.className = 'paper-plane';
    plane.style.left = `${rect.left + rect.width / 2}px`;
    plane.style.top = `${rect.top + rect.height / 2}px`;
    document.body.appendChild(plane);
    setTimeout(() => plane.remove(), 450);
  }

  function animateCount(element, target) {
    if (!element) return;
    const next = Number(target) || 0;
    const previous = Number(element.dataset.value ?? element.textContent) || 0;
    element.dataset.value = String(next);
    if (!motionAllowed() || previous === next) {
      element.textContent = String(next);
      return;
    }
    element.classList.remove('stat-pop');
    void element.offsetWidth;
    element.classList.add('stat-pop');
    const started = performance.now();
    const step = (now) => {
      const progress = Math.min(1, (now - started) / 320);
      element.textContent = String(Math.round(previous + (next - previous) * progress));
      if (progress < 1) requestAnimationFrame(step);
    };
    requestAnimationFrame(step);
  }

  function hideToast() {
    clearTimeout(toastTimer);
    toast.hidden = true;
    toast.classList.remove('toast-update');
    toastAction = null;
  }

  function scheduleToastHide(ms) {
    clearTimeout(toastTimer);
    toastDeadline = Date.now() + ms;
    toastTimer = setTimeout(hideToast, ms);
  }

  function showToast(message, action) {
    clearTimeout(toastTimer);
    toastText.textContent = message;
    toastAction = action || null;
    toastUndo.hidden = !toastAction;
    toast.hidden = false;
    toast.classList.remove('toast-update');
    void toast.offsetWidth;
    toast.classList.add('toast-update');
    if (toastProgress) {
      toastProgress.style.animation = 'none';
      void toastProgress.offsetWidth;
      toastProgress.style.animation = '';
    }
    toastRemaining = 3000;
    scheduleToastHide(3000);
  }

  toast.addEventListener('mouseenter', () => {
    if (toast.hidden) return;
    toastRemaining = Math.max(0, toastDeadline - Date.now());
    clearTimeout(toastTimer);
  });
  toast.addEventListener('mouseleave', () => {
    if (toast.hidden) return;
    scheduleToastHide(toastRemaining);
  });

  toastUndo.addEventListener('click', async () => {
    const action = toastAction;
    hideToast();
    if (action) await action();
  });

  function pad(value) {
    return String(value).padStart(2, '0');
  }

  function toDateString(dt) {
    return `${dt.getFullYear()}-${pad(dt.getMonth() + 1)}-${pad(dt.getDate())}`;
  }

  function todayString() {
    return toDateString(new Date());
  }

  function parseDate(dateStr) {
    const [y, m, d] = dateStr.split('-').map(Number);
    return new Date(y, m - 1, d, 12, 0, 0, 0);
  }

  function addDays(dateStr, days) {
    const dt = parseDate(dateStr);
    dt.setDate(dt.getDate() + days);
    return toDateString(dt);
  }

  function startOfWeek(dateStr) {
    const dt = parseDate(dateStr);
    const offset = (dt.getDay() + 6) % 7;
    dt.setDate(dt.getDate() - offset);
    return toDateString(dt);
  }

  function shiftMonth(dateStr, delta) {
    const dt = parseDate(dateStr);
    const day = dt.getDate();
    const target = new Date(dt.getFullYear(), dt.getMonth() + delta, 1, 12, 0, 0, 0);
    const lastDay = new Date(target.getFullYear(), target.getMonth() + 1, 0).getDate();
    target.setDate(Math.min(day, lastDay));
    return toDateString(target);
  }

  function shortDate(dateStr) {
    const dt = parseDate(dateStr);
    return `${pad(dt.getDate())}.${pad(dt.getMonth() + 1)}`;
  }

  function recurrenceLabel(recurrence, interval) {
    if (recurrence === 'daily') return t('rec.daily');
    if (recurrence === 'weekly') return t('rec.weekly');
    if (recurrence === 'monthly') return t('rec.monthly');
    if (recurrence === 'weekdays') return t('rec.weekdays');
    if (recurrence === 'everyN') return t('rec.everyN', { count: interval || 2 });
    return '';
  }

  function sortTasks(tasks) {
    return [...tasks].sort((a, b) => {
      if (a.done !== b.done) return a.done ? 1 : -1;
      const ai = a.important ? 1 : 0;
      const bi = b.important ? 1 : 0;
      if (ai !== bi) return bi - ai;
      const ao = Number.isFinite(a.order) ? a.order : Number.MAX_SAFE_INTEGER;
      const bo = Number.isFinite(b.order) ? b.order : Number.MAX_SAFE_INTEGER;
      if (ao !== bo) return ao - bo;
      const at = a.time || '99:99';
      const bt = b.time || '99:99';
      if (at !== bt) return at < bt ? -1 : 1;
      return (a.createdAt || '') < (b.createdAt || '') ? -1 : 1;
    });
  }

  function tasksFor(dateStr) {
    return sortTasks(allTasks.filter((task) => task.date === dateStr));
  }

  async function refresh() {
    if (document.hidden) {
      refreshPendingHidden = true;
      return;
    }
    if (refreshInFlight) {
      refreshAgain = true;
      return refreshInFlight;
    }
    refreshInFlight = (async () => {
      const snapshot = await api.getState();
      allTasks = Array.isArray(snapshot.tasks) ? snapshot.tasks : [];
      archivedTasks = Array.isArray(snapshot.archived) ? snapshot.archived : [];
      for (const id of [...selectedTaskIds]) {
        if (!allTasks.some((task) => task.id === id)) selectedTaskIds.delete(id);
      }
      hiddenTags = Array.isArray(snapshot.hiddenTags) ? snapshot.hiddenTags : [];
      if (snapshot.overdue) overdueSettings = window.overdue.normalize(snapshot.overdue);
      collectTags();
      renderStats();
      render();
      applyPendingEditTask();
    })();
    try {
      await refreshInFlight;
    } catch (err) {
      console.error('[planner] refresh failed:', err && err.message ? err.message : err);
    } finally {
      refreshInFlight = null;
      if (refreshAgain) {
        refreshAgain = false;
        refresh();
      }
    }
  }

  function openTaskForEdit(taskId) {
    if (!taskId) return false;
    const task = allTasks.find((item) => item.id === taskId) || archivedTasks.find((item) => item.id === taskId);
    if (!task) return false;
    pendingEditTaskId = null;
    clearSearch();
    view = 'day';
    if (task.date) selectedDate = task.date;
    render();
    startEdit(task);
    return true;
  }

  function applyPendingEditTask() {
    if (!pendingEditTaskId) return;
    openTaskForEdit(pendingEditTaskId);
  }

  function requestTaskEdit(taskId) {
    if (!taskId) return;
    pendingEditTaskId = String(taskId);
    openTaskForEdit(pendingEditTaskId);
  }

  function doneDateKey(task) {
    if (!task.done || !task.doneAt) return null;
    const dt = new Date(task.doneAt);
    if (Number.isNaN(dt.getTime())) return null;
    return toDateString(dt);
  }

  function renderStats() {
    const counts = new Map();
    for (const task of allTasks.concat(archivedTasks)) {
      const key = doneDateKey(task);
      if (key) counts.set(key, (counts.get(key) || 0) + 1);
    }
    const today = todayString();
    const todayCount = counts.get(today) || 0;
    const days = [];
    let weekCount = 0;
    for (let i = 6; i >= 0; i -= 1) {
      const key = addDays(today, -i);
      const count = counts.get(key) || 0;
      weekCount += count;
      days.push({ key, count });
    }
    animateCount(statToday, todayCount);
    animateCount(statWeek, weekCount);

    statsChart.replaceChildren();
    const max = Math.max(1, ...days.map((day) => day.count));
    for (const [dayIndex, day] of days.entries()) {
      const bar = document.createElement('div');
      bar.className = 'stats-bar';
      bar.title = `${formatGroupDate(day.key)}: ${day.count}`;

      const track = document.createElement('div');
      track.className = 'stats-bar-track';
      const fill = document.createElement('div');
      fill.className = 'stats-bar-fill';
      fill.style.height = `${Math.round((day.count / max) * 100)}%`;
      fill.style.setProperty('--bar-i', String(dayIndex));
      track.appendChild(fill);

      const label = document.createElement('span');
      label.className = 'stats-bar-label';
      label.textContent = window.i18n.weekdayShort(parseDate(day.key).getDay());

      bar.append(track, label);
      statsChart.appendChild(bar);
    }
    const cleanup = cleanupSelect.value;
    statsHint.textContent = cleanup === 'never' ? '' : t('stats.window', { days: cleanup });
  }

  function collectTags() {
    const seen = new Map();
    const hidden = new Set((hiddenTags || []).map((tag) => tag.toLowerCase()));
    for (const task of allTasks.concat(archivedTasks)) {
      for (const tag of task.tags || []) {
        const key = tag.toLowerCase();
        if (hidden.has(key)) continue;
        if (!seen.has(key)) seen.set(key, tag);
      }
    }
    knownTags = [...seen.values()].sort((a, b) => a.localeCompare(b));
  }

  function isSearchActive() {
    return !!searchQuery.trim() || !!activeTag || searchFilter !== 'all';
  }

  function canSaveCurrentSearch() {
    return isSearchActive() || !!searchInput.value.trim();
  }

  function updateOverdueClasses(now = new Date()) {
    const byId = new Map();
    for (const task of allTasks) byId.set(task.id, task);
    for (const task of archivedTasks) byId.set(task.id, task);
    document.querySelectorAll('[data-id]').forEach((row) => {
      const task = byId.get(row.dataset.id);
      if (task) window.overdue.applyToElement(row, task, overdueSettings, now);
    });
  }

  function applyOverdueSettings(raw) {
    overdueSettings = window.overdue.normalize(raw);
    if (overdueHighlightToggle) overdueHighlightToggle.checked = overdueSettings.highlight;
    if (overdueBlueColor) overdueBlueColor.value = overdueSettings.colors.blue;
    if (overdueOrangeColor) overdueOrangeColor.value = overdueSettings.colors.orange;
    if (overdueRedColor) overdueRedColor.value = overdueSettings.colors.red;
    if (overdueHint) overdueHint.textContent = t('overdue.hint');
    updateOverdueClasses();
  }

  async function loadOverdue() {
    if (!api.getOverdue) return;
    try {
      applyOverdueSettings(await api.getOverdue());
    } catch (err) {
      applyOverdueSettings(overdueSettings);
    }
  }

  function formatSnoozePreset(minutes) {
    const value = Number(minutes) || 0;
    if (value > 0 && value % 1440 === 0) return `+${value / 1440} ${t('snooze.unitDay')}`;
    if (value > 0 && value % 60 === 0) return `+${value / 60} ${t('snooze.unitHour')}`;
    return `+${value} ${t('snooze.unitMin')}`;
  }

  function splitSnoozePreset(minutes) {
    const value = Number(minutes) || 0;
    if (value > 0 && value % 1440 === 0) return { value: value / 1440, unit: 1440 };
    if (value > 0 && value % 60 === 0) return { value: value / 60, unit: 60 };
    return { value, unit: 1 };
  }

  function syncSnoozePresetEditorUi() {
    if (snoozePresetAdd) snoozePresetAdd.textContent = editingSnoozeIndex === null ? t('snooze.add') : t('button.save');
    if (snoozePresetCancel) snoozePresetCancel.hidden = editingSnoozeIndex === null;
  }

  function resetSnoozePresetEditor(clearFields = true) {
    editingSnoozeIndex = null;
    if (clearFields) {
      if (snoozePresetValue) snoozePresetValue.value = '';
      if (snoozePresetUnit) snoozePresetUnit.value = '1';
    }
    syncSnoozePresetEditorUi();
  }

  function startEditSnoozePreset(index) {
    const minutes = snoozePresets[index];
    if (minutes == null) return;
    editingSnoozeIndex = index;
    if (snoozePresetValue && snoozePresetUnit) {
      const split = splitSnoozePreset(minutes);
      snoozePresetValue.value = String(split.value);
      snoozePresetUnit.value = String(split.unit);
    }
    syncSnoozePresetEditorUi();
    renderSnoozePresets();
    if (snoozePresetValue) {
      snoozePresetValue.focus();
      if (typeof snoozePresetValue.select === 'function') snoozePresetValue.select();
    }
  }

  function renderSnoozePresets() {
    if (!snoozePresetList) return;
    syncSnoozePresetEditorUi();
    snoozePresetList.replaceChildren();
    if (!snoozePresets.length) {
      const empty = document.createElement('span');
      empty.className = 'snooze-preset-empty';
      empty.textContent = t('snooze.presetsEmpty');
      snoozePresetList.appendChild(empty);
      return;
    }
    snoozePresets.forEach((minutes, index) => {
      const isDefault = index === 0;
      const isEditing = editingSnoozeIndex === index;
      const chip = document.createElement('span');
      chip.className = `snooze-preset-chip${isDefault ? ' default' : ''}${isEditing ? ' editing' : ''}`;
      const edit = document.createElement('button');
      edit.type = 'button';
      edit.className = isDefault ? 'snooze-preset-btn default' : 'snooze-preset-btn';
      edit.textContent = formatSnoozePreset(minutes);
      edit.title = t(isDefault ? 'snooze.defaultHint' : 'snooze.editHint');
      edit.setAttribute('aria-label', `${edit.title}: ${edit.textContent}`);
      edit.setAttribute('aria-pressed', isEditing ? 'true' : 'false');
      edit.addEventListener('click', () => startEditSnoozePreset(index));
      chip.appendChild(edit);
      if (!isDefault) {
        const remove = document.createElement('button');
        remove.type = 'button';
        remove.className = 'snooze-preset-remove';
        remove.textContent = '×';
        remove.title = t('snooze.remove');
        remove.setAttribute('aria-label', remove.title);
        remove.addEventListener('click', async () => {
          const next = snoozePresets.filter((_, itemIndex) => itemIndex !== index);
          if (editingSnoozeIndex === index) resetSnoozePresetEditor(true);
          await saveSnoozePresets(next);
        });
        chip.appendChild(remove);
      }
      snoozePresetList.appendChild(chip);
    });
  }

  async function loadSnoozePresets() {
    if (!api.getSnoozePresets) {
      renderSnoozePresets();
      return;
    }
    try {
      const list = await api.getSnoozePresets();
      if (Array.isArray(list) && list.length) snoozePresets = list;
    } catch (err) {
      // keep current presets
    }
    renderSnoozePresets();
  }

  async function saveSnoozePresets(next) {
    if (!api.setSnoozePresets) return;
    try {
      const saved = await api.setSnoozePresets(next);
      if (Array.isArray(saved) && saved.length) snoozePresets = saved;
    } catch (err) {
      // keep current presets
    }
    renderSnoozePresets();
  }

  if (snoozePresetAdd) {
    snoozePresetAdd.addEventListener('click', async () => {
      if (!snoozePresetValue || !snoozePresetUnit) return;
      const raw = Number(snoozePresetValue.value);
      if (!Number.isFinite(raw) || raw < 1) {
        snoozePresetValue.focus();
        return;
      }
      const unit = Number(snoozePresetUnit.value) || 1;
      const minutes = Math.min(366 * 24 * 60, Math.max(1, Math.round(raw * unit)));
      if (editingSnoozeIndex !== null) {
        if (snoozePresets.some((item, itemIndex) => itemIndex !== editingSnoozeIndex && item === minutes)) return;
        const next = snoozePresets.map((item, itemIndex) => (itemIndex === editingSnoozeIndex ? minutes : item));
        await saveSnoozePresets(next);
        resetSnoozePresetEditor(true);
        renderSnoozePresets();
        return;
      }
      if (snoozePresets.includes(minutes) || snoozePresets.length >= 8) return;
      const next = [...snoozePresets, minutes];
      await saveSnoozePresets(next);
      snoozePresetValue.value = '';
      snoozePresetValue.focus();
    });
  }
  if (snoozePresetCancel) {
    snoozePresetCancel.addEventListener('click', () => {
      resetSnoozePresetEditor(true);
      renderSnoozePresets();
    });
  }
  if (snoozePresetValue) {
    snoozePresetValue.addEventListener('keydown', (event) => {
      if (event.key === 'Escape' && editingSnoozeIndex !== null) {
        event.preventDefault();
        resetSnoozePresetEditor(true);
        renderSnoozePresets();
        return;
      }
      if (event.key !== 'Enter') return;
      event.preventDefault();
      if (snoozePresetAdd) snoozePresetAdd.click();
    });
  }

  async function saveOverdueFromUi() {
    if (!api.setOverdue) return;
    const payload = {
      highlight: overdueHighlightToggle ? overdueHighlightToggle.checked : overdueSettings.highlight,
      colors: {
        blue: overdueBlueColor ? overdueBlueColor.value : overdueSettings.colors.blue,
        orange: overdueOrangeColor ? overdueOrangeColor.value : overdueSettings.colors.orange,
        red: overdueRedColor ? overdueRedColor.value : overdueSettings.colors.red
      }
    };
    try {
      applyOverdueSettings(await api.setOverdue(payload));
    } catch (err) {
      applyOverdueSettings(overdueSettings);
    }
  }

  function scheduleOverdueTick() {
    if (overdueTimer) clearTimeout(overdueTimer);
    overdueTimer = setTimeout(() => {
      const today = todayString();
      if (today !== lastToday) {
        lastToday = today;
        renderStats();
        render();
      } else {
        updateOverdueClasses();
      }
      scheduleOverdueTick();
    }, 30000);
  }

  function captureViewState() {
    const active = document.activeElement;
    let focusTaskId = null;
    let focusClass = null;
    if (active && active.closest) {
      const row = active.closest('[data-id]');
      if (row) focusTaskId = row.dataset.id || null;
      if (active.classList) {
        focusClass =
          ['checkbox', 'flag-btn', 'dup-btn', 'edit-btn', 'del-btn', 'restore-btn', 'move-btn', 'tag-chip'].find(
            (name) => active.classList.contains(name)
          ) || null;
      }
    }
    return {
      activeId: active && active.id ? active.id : null,
      focusTaskId,
      focusClass,
      scroll: {
        dayList: dayList.scrollTop,
        overdueList: overdueList.scrollTop,
        noDueList: noDueList.scrollTop,
        searchResults: searchResults.scrollTop,
        searchView: searchView.scrollTop,
        dayView: dayView.scrollTop,
        weekGrid: weekGrid.scrollTop,
        monthGrid: monthGrid.scrollTop
      }
    };
  }

  function restoreViewState(state) {
    if (!state) return;
    dayList.scrollTop = state.scroll.dayList;
    overdueList.scrollTop = state.scroll.overdueList;
    noDueList.scrollTop = state.scroll.noDueList;
    searchResults.scrollTop = state.scroll.searchResults;
    searchView.scrollTop = state.scroll.searchView;
    dayView.scrollTop = state.scroll.dayView;
    weekGrid.scrollTop = state.scroll.weekGrid;
    monthGrid.scrollTop = state.scroll.monthGrid;
    if (state.activeId) {
      const byId = document.getElementById(state.activeId);
      if (byId && typeof byId.focus === 'function') {
        byId.focus({ preventScroll: true });
        return;
      }
    }
    if (state.focusTaskId) {
      const row = Array.from(document.querySelectorAll('[data-id]')).find(
        (element) => element.dataset.id === state.focusTaskId
      );
      if (row) {
        const target = state.focusClass ? row.querySelector(`.${state.focusClass}`) : row;
        if (target && typeof target.focus === 'function') target.focus({ preventScroll: true });
      }
    }
  }

  function syncBulkUi() {
    if (!bulkBar) return;
    bulkBar.hidden = !bulkMode;
    if (bulkToggle) bulkToggle.classList.toggle('active', bulkMode);
    const count = selectedTaskIds.size;
    if (bulkCount) {
      bulkCount.textContent = t('bulk.count', { count });
      bulkCount.title = t('bulk.moveHint');
    }
    [bulkDone, bulkUndo, bulkToday, bulkDelete].forEach((button) => {
      if (button) button.disabled = count === 0;
    });
  }

  function playViewMotion(target) {
    if (!pendingViewMotion || !target) return;
    const direction = pendingViewMotion;
    pendingViewMotion = null;
    if (!motionAllowed()) return;
    target.classList.remove('day-view-motion', 'view-in-prev');
    void target.offsetWidth;
    target.classList.add('day-view-motion');
    if (direction === 'prev') target.classList.add('view-in-prev');
    setTimeout(() => target.classList.remove('day-view-motion', 'view-in-prev'), 320);
  }

  function render() {
    const viewState = captureViewState();
    let activeSection = searchView;
    if (isSearchActive()) {
      dayView.hidden = true;
      weekView.hidden = true;
      monthView.hidden = true;
      searchView.hidden = false;
      renderSearch();
    } else {
      searchView.hidden = true;
      if (view === 'day') {
        dayView.hidden = false;
        weekView.hidden = true;
        monthView.hidden = true;
        renderDay();
        activeSection = dayView;
      } else if (view === 'week') {
        dayView.hidden = true;
        weekView.hidden = false;
        monthView.hidden = true;
        renderWeek();
        activeSection = weekView;
      } else {
        dayView.hidden = true;
        weekView.hidden = true;
        monthView.hidden = false;
        renderMonth();
        activeSection = monthView;
      }
    }
    playViewMotion(activeSection);
    for (const tab of [tabDay, tabWeek, tabMonth]) {
      const active = !isSearchActive() && view === tab.dataset.view;
      tab.classList.toggle('active', active);
      tab.setAttribute('aria-selected', active ? 'true' : 'false');
    }
    syncBulkUi();
    restoreViewState(viewState);
  }

  function syncSearchUi() {
    filterChips.querySelectorAll('.filter-chip').forEach((chip) => {
      chip.classList.toggle('active', chip.dataset.filter === searchFilter);
    });
    if (activeTag) {
      activeTagChip.hidden = false;
      activeTagChip.textContent = `#${activeTag} ×`;
    } else {
      activeTagChip.hidden = true;
    }
    if (searchTagModeSelect) {
      const parsed = parseSearchTerms(searchInput.value);
      searchTagModeSelect.hidden = parsed.tags.length < 2;
      searchTagModeSelect.value = searchTagMode;
    }
    if (saveSearchBtn) {
      const canSave = canSaveCurrentSearch();
      saveSearchBtn.hidden = !canSave;
      saveSearchBtn.disabled = !canSave;
    }
    if (savedSearchMenu && !savedSearchMenu.hidden) {
      renderSavedSearches();
      if (!savedSearchOptions.length) hideSavedSearchMenu();
    }
  }

  function clearSearch() {
    searchQuery = '';
    searchInput.value = '';
    searchFilter = 'all';
    activeTag = null;
    searchTagMode = 'all';
    if (searchTagModeSelect) searchTagModeSelect.value = 'all';
    hideSearchTagMenu();
    hideSavedSearchMenu();
    syncSearchUi();
  }

  function setTagFilter(tag) {
    activeTag = activeTag && activeTag.toLowerCase() === tag.toLowerCase() ? null : tag;
    syncSearchUi();
    render();
  }

  function hideSavedSearchMenu() {
    if (!savedSearchMenu) return;
    savedSearchMenu.hidden = true;
    savedSearchIndex = -1;
    if (savedSearchList) {
      savedSearchList.querySelectorAll('.saved-search-option').forEach((button) => {
        button.classList.remove('active');
        button.setAttribute('aria-selected', 'false');
      });
    }
  }

  function savedSearchCriteriaText(item) {
    const parts = [];
    const query = String(item.query || '').trim();
    if (query) parts.push(query);
    if (item.activeTag && !query.toLowerCase().includes(`#${String(item.activeTag).toLowerCase()}`)) {
      parts.push(`#${item.activeTag}`);
    }
    if (item.filter && item.filter !== 'all') {
      const chip = filterChips.querySelector(`.filter-chip[data-filter="${item.filter}"]`);
      parts.push(chip ? chip.textContent.trim().toLowerCase() : String(item.filter));
    }
    return parts.join(' · ') || t('search.title');
  }

  function filteredSavedSearches() {
    const query = searchInput.value.trim().toLowerCase();
    if (!query) return savedSearches;
    const terms = query.split(/\s+/).filter(Boolean);
    return savedSearches.filter((item) => {
      const haystack = [item.name, item.query, item.activeTag, item.filter].filter(Boolean).join(' ').toLowerCase();
      return terms.every((term) => haystack.includes(term));
    });
  }

  function setSavedSearchActive(index) {
    if (!savedSearchOptions.length || !savedSearchList) return;
    savedSearchIndex = (index + savedSearchOptions.length) % savedSearchOptions.length;
    savedSearchList.querySelectorAll('.saved-search-option').forEach((button, itemIndex) => {
      const active = itemIndex === savedSearchIndex;
      button.classList.toggle('active', active);
      button.setAttribute('aria-selected', active ? 'true' : 'false');
    });
    const activeButton = savedSearchList.querySelector('.saved-search-option.active');
    if (activeButton && typeof activeButton.scrollIntoView === 'function') {
      activeButton.scrollIntoView({ block: 'nearest' });
    }
  }

  function applySavedSearch(item) {
    if (!item) return;
    searchQuery = item.query || '';
    searchInput.value = searchQuery;
    searchFilter = item.filter || 'all';
    searchTagMode = item.tagMode === 'any' ? 'any' : 'all';
    activeTag = item.activeTag || null;
    clearTimeout(searchDebounce);
    hideSearchTagMenu();
    hideSavedSearchMenu();
    syncSearchUi();
    render();
  }

  function renderSavedSearches() {
    if (!savedSearchList) return;
    savedSearchOptions = filteredSavedSearches();
    savedSearchIndex = -1;
    savedSearchList.replaceChildren();
    savedSearchOptions.forEach((item, index) => {
      const row = document.createElement('div');
      row.className = 'saved-search-item';
      row.setAttribute('role', 'presentation');
      const option = document.createElement('button');
      option.type = 'button';
      option.className = 'saved-search-option';
      option.dataset.id = item.id;
      option.setAttribute('role', 'option');
      option.setAttribute('aria-selected', 'false');
      const name = document.createElement('span');
      name.className = 'saved-search-name';
      name.textContent = item.name || t('search.title');
      const meta = document.createElement('span');
      meta.className = 'saved-search-meta';
      meta.textContent = savedSearchCriteriaText(item);
      option.append(name, meta);
      option.addEventListener('mousedown', (event) => event.preventDefault());
      option.addEventListener('mouseenter', () => setSavedSearchActive(index));
      option.addEventListener('click', () => applySavedSearch(item));
      const remove = document.createElement('button');
      remove.type = 'button';
      remove.className = 'saved-search-delete';
      remove.dataset.id = item.id;
      remove.title = t('savedSearch.delete');
      remove.setAttribute('aria-label', t('savedSearch.delete'));
      remove.textContent = '\u00d7';
      remove.addEventListener('mousedown', (event) => event.preventDefault());
      remove.addEventListener('click', (event) => {
        event.stopPropagation();
        deleteSavedSearch(item.id);
      });
      row.append(option, remove);
      savedSearchList.appendChild(row);
    });
  }

  async function deleteSavedSearch(id) {
    if (!id) return;
    try {
      await api.deleteSavedSearch(id);
      const updated = await api.getSavedSearches();
      savedSearches = Array.isArray(updated) ? updated : [];
    } catch (err) {
      return;
    }
    renderSavedSearches();
    if (savedSearchMenu && !savedSearchMenu.hidden && !savedSearchOptions.length) {
      hideSavedSearchMenu();
    }
  }

  function showSavedSearchMenu() {
    if (!savedSearchMenu) return;
    if (searchTagsMenu && !searchTagsMenu.hidden) {
      hideSavedSearchMenu();
      return;
    }
    renderSavedSearches();
    if (!savedSearchOptions.length) {
      hideSavedSearchMenu();
      return;
    }
    savedSearchMenu.hidden = false;
  }

  async function loadSavedSearches() {
    try {
      const list = await api.getSavedSearches();
      savedSearches = Array.isArray(list) ? list : [];
    } catch (err) {
      savedSearches = [];
    }
    renderSavedSearches();
  }

  function formatGroupDate(dateStr) {
    if (dateStr === todayString()) return t('nav.today');
    const dt = parseDate(dateStr);
    const year = dt.getFullYear() !== new Date().getFullYear() ? ` ${dt.getFullYear()}` : '';
    return `${window.i18n.weekdayFull(dt.getDay())}, ${dt.getDate()} ${window.i18n.month(dt.getMonth())}${year}`;
  }

  function parseSearchTerms(raw) {
    const tags = [];
    const words = [];
    for (const token of String(raw || '')
      .trim()
      .split(/\s+/)) {
      if (!token) continue;
      if (token.startsWith('#') && token.length > 1) tags.push(token.slice(1).toLowerCase());
      else words.push(token.toLowerCase());
    }
    return { tags, text: words.join(' ') };
  }

  function hideSearchTagMenu() {
    if (!searchTagsMenu) return;
    searchTagsMenu.hidden = true;
    searchTagsMenu.replaceChildren();
    searchTagOptions = [];
    searchTagIndex = -1;
  }

  function searchTagContext() {
    const value = searchInput.value;
    const pos = typeof searchInput.selectionStart === 'number' ? searchInput.selectionStart : value.length;
    const before = value.slice(0, pos);
    const match = /(?:^|\s)#([^\s#]*)$/.exec(before);
    if (!match) return null;
    return { prefix: match[1], start: before.lastIndexOf('#') };
  }

  function setSearchTagActive(index) {
    if (!searchTagOptions.length || !searchTagsMenu) return;
    searchTagIndex = (index + searchTagOptions.length) % searchTagOptions.length;
    searchTagsMenu.querySelectorAll('.search-tag-option').forEach((button, itemIndex) => {
      const active = itemIndex === searchTagIndex;
      button.classList.toggle('active', active);
      button.setAttribute('aria-selected', active ? 'true' : 'false');
    });
    const activeButton = searchTagsMenu.querySelector('.search-tag-option.active');
    if (activeButton && typeof activeButton.scrollIntoView === 'function')
      activeButton.scrollIntoView({ block: 'nearest' });
  }

  function applySearchTag(tag) {
    const value = searchInput.value;
    const pos = typeof searchInput.selectionStart === 'number' ? searchInput.selectionStart : value.length;
    const before = value.slice(0, pos);
    const after = value.slice(pos);
    const match = /(?:^|\s)#([^\s#]*)$/.exec(before);
    if (!match) return;
    const tokenStart = before.lastIndexOf('#');
    const restMatch = /^([^\s#]*)/.exec(after);
    const tokenEnd = pos + (restMatch ? restMatch[1].length : 0);
    const inserted = `#${tag} `;
    searchInput.value = `${value.slice(0, tokenStart)}${inserted}${value.slice(tokenEnd)}`;
    const caret = tokenStart + inserted.length;
    searchInput.setSelectionRange(caret, caret);
    clearTimeout(searchDebounce);
    searchQuery = searchInput.value;
    syncSearchUi();
    render();
    hideSearchTagMenu();
  }

  function updateSearchTagMenu() {
    if (!searchTagsMenu) return;
    const ctx = searchTagContext();
    if (!ctx) {
      hideSearchTagMenu();
      return;
    }
    const value = searchInput.value;
    const activeToken = value.slice(ctx.start).replace(/^#[^\s#]*/, '');
    const used = new Set(parseSearchTerms(`${value.slice(0, ctx.start)} ${activeToken}`).tags);
    const prefix = ctx.prefix.toLowerCase();
    const options = knownTags
      .filter((tag) => {
        const lower = tag.toLowerCase();
        if (used.has(lower)) return false;
        return lower.includes(prefix);
      })
      .slice(0, 12);
    if (!options.length) {
      hideSearchTagMenu();
      return;
    }
    searchTagOptions = options;
    searchTagIndex = 0;
    searchTagsMenu.replaceChildren();
    options.forEach((tag, index) => {
      const button = document.createElement('button');
      button.type = 'button';
      button.className = index === 0 ? 'search-tag-option active' : 'search-tag-option';
      button.setAttribute('role', 'option');
      button.setAttribute('aria-selected', index === 0 ? 'true' : 'false');
      button.textContent = `#${tag}`;
      button.addEventListener('mousedown', (event) => event.preventDefault());
      button.addEventListener('mouseenter', () => setSearchTagActive(index));
      button.addEventListener('click', () => applySearchTag(tag));
      searchTagsMenu.appendChild(button);
    });
    searchTagsMenu.hidden = false;
  }

  function renderSearch() {
    const tag = activeTag ? activeTag.toLowerCase() : null;
    const parsed = parseSearchTerms(searchQuery);
    const today = todayString();
    const source = searchFilter === 'archived' ? archivedTasks : allTasks;
    let tasks = source.filter((task) => {
      const taskTags = (task.tags || []).map((item) => item.toLowerCase());
      if (tag && !taskTags.includes(tag)) return false;
      if (searchFilter === 'active' && task.done) return false;
      if (searchFilter === 'done' && !task.done) return false;
      if (searchFilter === 'important' && !task.important) return false;
      if (searchFilter === 'undated' && task.date) return false;
      if (searchFilter === 'overdue' && (!task.date || task.done || task.date >= today)) return false;
      if (searchFilter === 'today' && task.date !== today) return false;
      if (parsed.tags.length) {
        const matches = (needle) => taskTags.some((item) => item.includes(needle));
        const tagMatches = searchTagMode === 'any' ? parsed.tags.some(matches) : parsed.tags.every(matches);
        if (!tagMatches) return false;
      }
      if (!parsed.text) return true;
      const text = `${task.title || ''}\n${task.note || ''}\n${taskTags.join(' ')}`.toLowerCase();
      return text.includes(parsed.text);
    });
    searchStats.textContent = t('search.count', { count: tasks.length });
    clearDoneBtn.hidden = !(searchFilter === 'done' && tasks.length > 0);
    purgeArchiveBtn.hidden = !(searchFilter === 'archived' && tasks.length > 0);

    const groups = new Map();
    for (const task of tasks) {
      const key = task.date || '';
      if (!groups.has(key)) groups.set(key, []);
      groups.get(key).push(task);
    }
    const keys = [...groups.keys()].sort((a, b) => {
      if (!a) return 1;
      if (!b) return -1;
      return a < b ? -1 : 1;
    });

    const resultsFrag = document.createDocumentFragment();
    for (const key of keys) {
      const group = document.createElement('div');
      group.className = 'search-group';

      const head = document.createElement('button');
      head.type = 'button';
      head.className = 'search-group-head';
      head.textContent = key ? formatGroupDate(key) : t('day.noDue');
      head.title = t('search.openDay');
      head.addEventListener('click', () => {
        clearSearch();
        selectedDate = key || todayString();
        view = 'day';
        render();
      });
      group.appendChild(head);

      const list = document.createElement('ul');
      list.className = 'day-list';
      for (const task of sortTasks(groups.get(key))) list.appendChild(buildDayRow(task));
      group.appendChild(list);
      resultsFrag.appendChild(group);
    }
    searchResults.replaceChildren(resultsFrag);
    searchResults.hidden = tasks.length === 0;
    searchEmpty.hidden = tasks.length > 0;
  }

  function renderDay() {
    const dt = parseDate(selectedDate);
    dayTitle.textContent = `${window.i18n.weekdayFull(dt.getDay())}, ${dt.getDate()} ${window.i18n.month(dt.getMonth())}`;
    rangeLabel.textContent = `${window.i18n.month(dt.getMonth())} ${dt.getFullYear()}`;

    const tasks = tasksFor(selectedDate);
    const today = todayString();
    const overdueTasks = sortTasks(allTasks.filter((task) => task.date && task.date < today && !task.done));
    const noDueTasks = sortTasks(allTasks.filter((task) => !task.date));
    const done = tasks.filter((task) => task.done).length;
    dayStats.textContent = tasks.length ? t('day.stats', { done, total: tasks.length }) : '';

    const oldRects = pendingFlipRects || (motionAllowed() ? captureListRects(dayList) : null);
    pendingFlipRects = null;
    const dayFrag = document.createDocumentFragment();
    for (const task of tasks) dayFrag.appendChild(buildDayRow(task, { draggable: true }));
    dayList.replaceChildren(dayFrag);
    if (hasRenderedDay && motionAllowed()) playFlip(dayList, oldRects);
    dayList.querySelectorAll('.day-item[data-id]').forEach((row) => {
      const id = row.dataset.id;
      if (hasRenderedDay && !seenTaskIds.has(id)) {
        row.classList.add('task-new');
        row.scrollIntoView({ block: 'nearest', behavior: fullMotionAllowed() ? 'smooth' : 'auto' });
      }
      seenTaskIds.add(id);
    });

    const overdueFrag = document.createDocumentFragment();
    for (const task of overdueTasks) overdueFrag.appendChild(buildDayRow(task, { overdue: true }));
    overdueList.replaceChildren(overdueFrag);
    overdueList.querySelectorAll('.day-item[data-id]').forEach((row) => {
      const id = row.dataset.id;
      if (hasRenderedDay && !seenOverdueIds.has(id)) row.classList.add('overdue-pulse');
      seenOverdueIds.add(id);
    });
    hasRenderedDay = true;
    overdueWrap.hidden = overdueTasks.length === 0;

    const noDueFrag = document.createDocumentFragment();
    for (const task of noDueTasks) noDueFrag.appendChild(buildDayRow(task));
    noDueList.replaceChildren(noDueFrag);
    noDueWrap.hidden = noDueTasks.length === 0;

    dayEmpty.hidden = tasks.length > 0 || noDueTasks.length > 0 || overdueTasks.length > 0;
    dayList.hidden = tasks.length === 0;
  }

  function syncBulkCheckUi(id) {
    const selected = selectedTaskIds.has(id);
    document.querySelectorAll('.day-item[data-id], .week-task[data-id]').forEach((row) => {
      if (row.dataset.id !== id) return;
      row.classList.toggle('bulk-selected', selected);
      const check = row.querySelector('.bulk-check');
      if (!check) return;
      check.classList.toggle('checked', selected);
      check.setAttribute('aria-pressed', selected ? 'true' : 'false');
    });
  }

  function setTaskSelected(id, selected) {
    if (selected) selectedTaskIds.add(id);
    else selectedTaskIds.delete(id);
    syncBulkCheckUi(id);
    syncBulkUi();
  }

  function buildBulkCheck(task) {
    const selected = selectedTaskIds.has(task.id);
    const select = document.createElement('button');
    select.type = 'button';
    select.className = `checkbox bulk-check${selected ? ' checked' : ''}`;
    select.title = t('bulk.toggle');
    select.setAttribute('aria-label', select.title);
    select.setAttribute('aria-pressed', selected ? 'true' : 'false');
    select.addEventListener('click', (event) => {
      event.stopPropagation();
      setTaskSelected(task.id, !selectedTaskIds.has(task.id));
    });
    return select;
  }

  let taskTemplates = [];
  let templateButtonTimer = null;

  function buildDayRow(task, options = {}) {
    const isArchived = options.archived === true || task.archived === true;
    const li = document.createElement('li');
    li.className = `${task.done ? 'day-item done' : 'day-item'}${isArchived ? ' archived' : ''}${bulkMode && selectedTaskIds.has(task.id) ? ' bulk-selected' : ''}`;
    li.dataset.id = task.id;
    li.tabIndex = -1;
    window.overdue.applyToElement(li, task, overdueSettings);
    li.addEventListener('mousedown', (event) => {
      if (!event.target.closest('button')) li.focus();
    });

    const check = document.createElement('button');
    check.className = task.done ? 'checkbox checked' : 'checkbox';
    check.type = 'button';
    check.disabled = isArchived;
    check.title = task.done ? t('task.markUndone') : t('task.markDone');
    check.setAttribute('aria-label', check.title);
    check.addEventListener('click', async () => {
      check.disabled = true;
      if (!task.done) {
        spawnPixelBurst(check);
        if (motionAllowed()) {
          li.classList.add('task-completing');
          await wait(160);
        }
      }
      await api.toggleTask(task.id, !task.done);
      if (task.done) {
        showToast(t('toast.restored', { title: task.title }), async () => {
          await api.toggleTask(task.id, true);
        });
      } else {
        showToast(t('toast.done', { title: task.title }), async () => {
          await api.toggleTask(task.id, false);
        });
      }
    });

    const flag = document.createElement('button');
    flag.className = task.important ? 'flag-btn active' : 'flag-btn';
    flag.type = 'button';
    flag.title = t('task.importantToggle');
    flag.setAttribute('aria-pressed', task.important ? 'true' : 'false');
    flag.textContent = '!';
    flag.addEventListener('click', async () => {
      flag.disabled = true;
      const next = !task.important;
      const tags = (Array.isArray(task.tags) ? task.tags : []).filter((tag) => tag.toLowerCase() !== IMPORTANT_TAG);
      if (next && tags.length < 5) tags.push(IMPORTANT_TAG);
      await api.updateTask(task.id, { important: next, tags });
    });

    const body = document.createElement('div');
    body.className = 'day-item-body';

    const top = document.createElement('div');
    top.className = 'day-item-top';

    const title = document.createElement('span');
    title.className = 'day-item-title';
    title.textContent = task.title;
    top.appendChild(title);

    if (task.recurrence !== 'none') {
      const badge = document.createElement('span');
      badge.className = 'badge';
      badge.textContent = recurrenceLabel(task.recurrence, task.recurrenceInterval);
      top.appendChild(badge);
    }

    if (Array.isArray(task.tags) && task.tags.length) {
      const tags = document.createElement('span');
      tags.className = 'task-tags';
      for (const tag of task.tags) {
        const chip = document.createElement('button');
        chip.type = 'button';
        chip.className = 'tag-chip';
        chip.textContent = `#${tag}`;
        chip.title = t('tags.filter');
        chip.addEventListener('click', () => setTagFilter(tag));
        tags.appendChild(chip);
      }
      top.appendChild(tags);
    }

    body.appendChild(top);

    if (task.note) {
      const note = document.createElement('div');
      note.className = 'day-item-note';
      note.textContent = task.note;
      body.appendChild(note);
    }

    li.appendChild(check);
    if (bulkMode) li.insertBefore(buildBulkCheck(task), check);
    if (!isArchived) li.appendChild(flag);
    li.appendChild(body);

    if (task.time) {
      const time = document.createElement('span');
      time.className = 'day-item-time';
      time.textContent = task.time;
      li.appendChild(time);
    }

    if (options.overdue && task.date) {
      const dateBadge = document.createElement('span');
      dateBadge.className = 'day-item-date';
      dateBadge.textContent = shortDate(task.date);
      li.appendChild(dateBadge);

      const move = document.createElement('button');
      move.className = 'move-btn';
      move.type = 'button';
      move.title = t('task.moveToday');
      move.setAttribute('aria-label', move.title);
      move.addEventListener('click', async () => {
        move.disabled = true;
        await api.updateTask(task.id, { date: todayString() });
      });
      li.appendChild(move);
    }

    if (!isArchived) {
      const dup = document.createElement('button');
      dup.className = 'dup-btn';
      dup.type = 'button';
      dup.title = t('task.duplicate');
      dup.setAttribute('aria-label', dup.title);
      dup.addEventListener('click', async () => {
        dup.disabled = true;
        const nextOrder = nextOrderFor(task.date);
        const payload = {
          title: task.title,
          date: task.date,
          time: task.time,
          note: task.note,
          recurrence: task.recurrence,
          recurrenceInterval: task.recurrenceInterval,
          recurrenceDay: task.recurrenceDay,
          notify: task.notify !== false,
          important: !!task.important,
          tags: [...(task.tags || [])]
        };
        if (nextOrder != null) payload.order = nextOrder;
        await api.addTask(payload);
        showToast(t('toast.duplicated', { title: task.title }));
      });
      li.appendChild(dup);

      const edit = document.createElement('button');
      edit.className = 'edit-btn';
      edit.type = 'button';
      edit.title = t('task.edit');
      edit.setAttribute('aria-label', edit.title);
      edit.addEventListener('click', () => startEdit(task));
      li.appendChild(edit);
    }

    if (isArchived) {
      const restore = document.createElement('button');
      restore.className = 'restore-btn';
      restore.type = 'button';
      restore.title = t('archive.restore');
      restore.setAttribute('aria-label', restore.title);
      restore.addEventListener('click', async () => {
        restore.disabled = true;
        await api.unarchiveTask(task.id);
        showToast(t('toast.unarchived', { title: task.title }), async () => {
          await api.archiveTask(task.id);
        });
      });
      li.appendChild(restore);
    }

    const del = document.createElement('button');
    del.className = 'del-btn';
    del.type = 'button';
    del.title = isArchived ? t('archive.deleteForever') : t('task.delete');
    del.setAttribute('aria-label', del.title);
    del.addEventListener('click', async () => {
      if (isArchived && !window.confirm(t('archive.deleteForeverConfirm', { title: task.title }))) return;
      del.disabled = true;
      const snapshot = { ...task };
      await api.removeTask(task.id);
      showToast(t('toast.deleted', { title: task.title }), async () => {
        await api.restoreTask(snapshot);
      });
    });
    li.appendChild(del);

    if (options.draggable && !isArchived) attachDrag(li, task);

    return li;
  }

  function attachDrag(li, task) {
    li.draggable = !bulkMode;
    li.addEventListener('mousedown', (event) => {
      if (bulkMode || event.button !== 0) {
        li.draggable = false;
        return;
      }
      li.draggable = !event.target.closest('button');
    });
    li.addEventListener('dragstart', (event) => {
      if (bulkMode || !li.draggable) {
        event.preventDefault();
        return;
      }
      dragTaskId = task.id;
      event.dataTransfer.effectAllowed = 'move';
      event.dataTransfer.setData('text/plain', task.id);
      li.classList.add('dragging');
    });
    li.addEventListener('dragend', () => {
      li.classList.remove('dragging');
      dragTaskId = null;
      clearDropMarkers();
    });
    li.addEventListener('dragover', (event) => {
      if (!dragTaskId || dragTaskId === task.id) return;
      event.preventDefault();
      const rect = li.getBoundingClientRect();
      const before = event.clientY < rect.top + rect.height / 2;
      li.classList.toggle('drop-before', before);
      li.classList.toggle('drop-after', !before);
    });
    li.addEventListener('dragleave', () => {
      li.classList.remove('drop-before', 'drop-after');
    });
    li.addEventListener('drop', async (event) => {
      event.preventDefault();
      const sourceId = event.dataTransfer.getData('text/plain') || dragTaskId;
      const rect = li.getBoundingClientRect();
      const before = event.clientY < rect.top + rect.height / 2;
      clearDropMarkers();
      if (!sourceId || sourceId === task.id) return;
      await reorderDay(sourceId, task.id, before);
    });
  }

  function clearDropMarkers() {
    document.querySelectorAll('.drop-before, .drop-after').forEach((element) => {
      element.classList.remove('drop-before', 'drop-after');
    });
  }

  async function reorderDay(sourceId, targetId, before) {
    const dayTasks = sortTasks(allTasks.filter((task) => task.date === selectedDate));
    const ids = dayTasks.map((task) => task.id).filter((id) => id !== sourceId);
    const targetIndex = ids.indexOf(targetId);
    if (targetIndex < 0) return;
    ids.splice(before ? targetIndex : targetIndex + 1, 0, sourceId);
    pendingFlipRects = motionAllowed() ? captureListRects(dayList) : null;
    await Promise.all(ids.map((id, index) => api.updateTask(id, { order: index })));
  }

  function renderWeek() {
    const start = startOfWeek(selectedDate);
    const end = addDays(start, 6);
    const startDt = parseDate(start);
    const endDt = parseDate(end);
    if (startDt.getMonth() === endDt.getMonth()) {
      rangeLabel.textContent = `${startDt.getDate()} – ${endDt.getDate()} ${window.i18n.month(endDt.getMonth())} ${endDt.getFullYear()}`;
    } else {
      rangeLabel.textContent = `${startDt.getDate()} ${window.i18n.month(startDt.getMonth())} – ${endDt.getDate()} ${window.i18n.month(endDt.getMonth())} ${endDt.getFullYear()}`;
    }

    const today = todayString();
    const weekFrag = document.createDocumentFragment();

    for (let i = 0; i < 7; i += 1) {
      const dateStr = addDays(start, i);
      const dt = parseDate(dateStr);
      const col = document.createElement('div');
      col.className = 'week-col' + (dateStr === today ? ' today' : '');
      col.dataset.date = dateStr;

      const head = document.createElement('button');
      head.className = 'week-col-head';
      head.type = 'button';
      head.title = t('week.openDay');
      head.textContent = `${window.i18n.weekdayShort(dt.getDay())} ${shortDate(dateStr)}`;
      head.addEventListener('click', () => {
        selectedDate = dateStr;
        view = 'day';
        render();
      });
      col.appendChild(head);

      const body = document.createElement('div');
      body.className = 'week-col-body';

      body.addEventListener('dragover', (event) => {
        if (!dragTaskId) return;
        event.preventDefault();
        col.classList.add('drop-target');
      });
      body.addEventListener('dragleave', (event) => {
        if (event.target === body) col.classList.remove('drop-target');
      });
      body.addEventListener('drop', async (event) => {
        event.preventDefault();
        col.classList.remove('drop-target');
        const id = event.dataTransfer.getData('text/plain') || dragTaskId;
        if (!id) return;
        const task = allTasks.find((item) => item.id === id);
        if (!task || task.date === dateStr) return;
        const maxOrder = allTasks
          .filter((item) => item.date === dateStr && Number.isFinite(item.order))
          .reduce((max, item) => Math.max(max, item.order), -1);
        await api.updateTask(id, { date: dateStr, order: maxOrder + 1 });
      });

      for (const task of tasksFor(dateStr)) {
        body.appendChild(buildWeekTask(task));
      }

      const add = document.createElement('button');
      add.className = 'week-add';
      add.type = 'button';
      add.title = t('week.addDay');
      add.textContent = '+';
      add.addEventListener('click', () => {
        ppPicker.set(dateInput, dateStr);
        titleInput.focus();
      });
      body.appendChild(add);

      col.appendChild(body);
      weekFrag.appendChild(col);
    }
    weekGrid.replaceChildren(weekFrag);
  }

  function openDayFromCalendar(dateStr) {
    clearSearch();
    selectedDate = dateStr;
    view = 'day';
    render();
  }

  function startAddForDate(dateStr) {
    ppPicker.set(dateInput, dateStr);
    titleInput.focus();
    titleInput.scrollIntoView({ block: 'nearest' });
  }

  function renderMonth() {
    const anchor = parseDate(selectedDate);
    const year = anchor.getFullYear();
    const month = anchor.getMonth();
    rangeLabel.textContent = `${window.i18n.month(month)} ${year}`;
    monthGrid.setAttribute('aria-label', t('month.label'));

    const weekdaysFrag = document.createDocumentFragment();
    for (const dayIndex of [1, 2, 3, 4, 5, 6, 0]) {
      const label = document.createElement('div');
      label.className = 'month-weekday';
      label.textContent = window.i18n.weekdayShort(dayIndex);
      weekdaysFrag.appendChild(label);
    }
    monthWeekdays.replaceChildren(weekdaysFrag);

    const first = new Date(year, month, 1, 12, 0, 0, 0);
    const offset = (first.getDay() + 6) % 7;
    const gridStart = addDays(toDateString(first), -offset);
    const tasksByDate = new Map();
    for (const task of allTasks) {
      if (!task.date) continue;
      const list = tasksByDate.get(task.date);
      if (list) list.push(task);
      else tasksByDate.set(task.date, [task]);
    }
    const today = todayString();
    const gridFrag = document.createDocumentFragment();
    let monthTaskCount = 0;
    const maxVisibleTasks = 3;

    for (let i = 0; i < 42; i += 1) {
      const dateStr = addDays(gridStart, i);
      const dt = parseDate(dateStr);
      const inMonth = dt.getFullYear() === year && dt.getMonth() === month;
      const tasks = sortTasks(tasksByDate.get(dateStr) || []);
      if (inMonth) monthTaskCount += tasks.length;

      const cell = document.createElement('div');
      cell.className = `month-cell${inMonth ? '' : ' outside'}${dateStr === today ? ' today' : ''}`;
      cell.dataset.date = dateStr;
      cell.setAttribute('role', 'gridcell');
      cell.setAttribute(
        'aria-label',
        `${window.i18n.weekdayFull(dt.getDay())}, ${dt.getDate()} ${window.i18n.month(dt.getMonth())} ${dt.getFullYear()}`
      );
      cell.addEventListener('dblclick', (event) => {
        if (event.target.closest('button, .week-task')) return;
        startAddForDate(dateStr);
      });
      cell.addEventListener('dragover', (event) => {
        if (!dragTaskId) return;
        event.preventDefault();
        cell.classList.add('drop-target');
      });
      cell.addEventListener('dragleave', (event) => {
        if (event.target === cell) cell.classList.remove('drop-target');
      });
      cell.addEventListener('drop', async (event) => {
        event.preventDefault();
        cell.classList.remove('drop-target');
        const id = event.dataTransfer.getData('text/plain') || dragTaskId;
        if (!id) return;
        const task = allTasks.find((item) => item.id === id);
        if (!task || task.date === dateStr) return;
        const maxOrder = allTasks
          .filter((item) => item.date === dateStr && Number.isFinite(item.order))
          .reduce((max, item) => Math.max(max, item.order), -1);
        await api.updateTask(id, { date: dateStr, order: maxOrder + 1 });
      });

      const head = document.createElement('button');
      head.type = 'button';
      head.className = 'month-day-head';
      head.textContent = String(dt.getDate());
      head.title = t('month.openDay');
      head.setAttribute('aria-label', `${t('month.openDay')}: ${dt.getDate()} ${window.i18n.month(dt.getMonth())}`);
      head.addEventListener('click', () => openDayFromCalendar(dateStr));
      cell.appendChild(head);

      const taskWrap = document.createElement('div');
      taskWrap.className = 'month-cell-tasks';
      for (const task of tasks.slice(0, maxVisibleTasks)) {
        const row = buildWeekTask(task);
        row.classList.add('month-task');
        taskWrap.appendChild(row);
      }
      if (tasks.length > maxVisibleTasks) {
        const more = document.createElement('button');
        more.type = 'button';
        more.className = 'month-more';
        more.textContent = t('month.more', { count: tasks.length - maxVisibleTasks });
        more.addEventListener('click', (event) => {
          event.stopPropagation();
          openDayFromCalendar(dateStr);
        });
        taskWrap.appendChild(more);
      }
      cell.appendChild(taskWrap);

      const add = document.createElement('button');
      add.type = 'button';
      add.className = 'month-add';
      add.textContent = '+';
      add.title = t('month.addDay');
      add.setAttribute('aria-label', t('month.addDay'));
      add.addEventListener('click', (event) => {
        event.stopPropagation();
        startAddForDate(dateStr);
      });
      cell.appendChild(add);

      gridFrag.appendChild(cell);
    }
    monthGrid.replaceChildren(gridFrag);
    monthEmpty.hidden = monthTaskCount > 0;
  }

  function buildWeekTask(task) {
    const row = document.createElement('div');
    row.className = `${task.done ? 'week-task done' : 'week-task'}${bulkMode && selectedTaskIds.has(task.id) ? ' bulk-selected' : ''}`;
    row.dataset.id = task.id;
    row.tabIndex = 0;
    row.title = t('week.editHint');
    row.setAttribute('aria-label', `${task.title}${task.time ? `, ${task.time}` : ''}`);
    window.overdue.applyToElement(row, task, overdueSettings);
    row.draggable = !bulkMode;
    row.addEventListener('mousedown', (event) => {
      if (bulkMode || event.button !== 0) {
        row.draggable = false;
        return;
      }
      row.draggable = !event.target.closest('button');
    });
    row.addEventListener('dblclick', (event) => {
      if (bulkMode || event.target.closest('button')) return;
      event.preventDefault();
      startEdit(task);
    });
    row.addEventListener('dragstart', (event) => {
      if (bulkMode || !row.draggable) {
        event.preventDefault();
        return;
      }
      dragTaskId = task.id;
      event.dataTransfer.effectAllowed = 'move';
      event.dataTransfer.setData('text/plain', task.id);
      row.classList.add('dragging');
    });
    row.addEventListener('dragend', () => {
      row.classList.remove('dragging');
      dragTaskId = null;
      clearDropMarkers();
    });

    const check = document.createElement('button');
    check.className = task.done ? 'checkbox checked' : 'checkbox';
    check.type = 'button';
    check.addEventListener('click', async (event) => {
      event.stopPropagation();
      check.disabled = true;
      await api.toggleTask(task.id, !task.done);
      if (task.done) {
        showToast(t('toast.restored', { title: task.title }), async () => {
          await api.toggleTask(task.id, true);
        });
      } else {
        showToast(t('toast.done', { title: task.title }), async () => {
          await api.toggleTask(task.id, false);
        });
      }
    });

    const title = document.createElement('span');
    title.className = 'week-task-title';
    title.textContent = task.time ? `${task.title} · ${task.time}` : task.title;

    row.appendChild(check);
    if (bulkMode) row.insertBefore(buildBulkCheck(task), check);
    row.appendChild(title);
    row.addEventListener('keydown', (event) => {
      if (event.target !== row) return;
      if (event.key === 'Enter') {
        event.preventDefault();
        if (!bulkMode) startEdit(task);
      } else if (event.key === ' ' || event.key === 'Spacebar') {
        event.preventDefault();
        check.click();
      }
    });
    return row;
  }

  function setView(nextView) {
    clearSearch();
    const fromOrder = VIEW_ORDER[view] ?? 0;
    const nextOrder = VIEW_ORDER[nextView] ?? 0;
    view = nextView;
    pendingViewMotion = nextOrder >= fromOrder ? 'next' : 'prev';
    render();
  }

  function navigate(days) {
    pendingViewMotion = days >= 0 ? 'next' : 'prev';
    if (view === 'month') selectedDate = shiftMonth(selectedDate, days);
    else selectedDate = addDays(selectedDate, view === 'week' ? days * 7 : days);
    render();
  }

  document.getElementById('btnPrev').addEventListener('click', () => {
    clearSearch();
    navigate(-1);
  });
  document.getElementById('btnNext').addEventListener('click', () => {
    clearSearch();
    navigate(1);
  });
  document.getElementById('btnToday').addEventListener('click', () => {
    clearSearch();
    selectedDate = todayString();
    render();
  });

  tabDay.addEventListener('click', () => setView('day'));
  tabWeek.addEventListener('click', () => setView('week'));
  tabMonth.addEventListener('click', () => setView('month'));

  searchInput.addEventListener('input', () => {
    updateSearchTagMenu();
    if (searchInput.value.trim()) showSavedSearchMenu();
    else hideSavedSearchMenu();
    clearTimeout(searchDebounce);
    searchDebounce = setTimeout(() => {
      searchQuery = searchInput.value;
      syncSearchUi();
      render();
    }, 150);
  });

  searchInput.addEventListener('click', () => {
    updateSearchTagMenu();
    showSavedSearchMenu();
  });

  searchInput.addEventListener('focus', () => {
    updateSearchTagMenu();
    showSavedSearchMenu();
  });

  searchInput.addEventListener('keydown', (event) => {
    if (searchTagsMenu && !searchTagsMenu.hidden && searchTagOptions.length) {
      if (event.key === 'ArrowDown') {
        event.preventDefault();
        setSearchTagActive(searchTagIndex + 1);
      } else if (event.key === 'ArrowUp') {
        event.preventDefault();
        setSearchTagActive(searchTagIndex - 1);
      } else if (event.key === 'Enter') {
        event.preventDefault();
        const tag = searchTagOptions[Math.max(0, searchTagIndex)];
        if (tag) applySearchTag(tag);
      } else if (event.key === 'Escape') {
        event.preventDefault();
        hideSearchTagMenu();
      }
      return;
    }
    if (!savedSearchMenu || savedSearchMenu.hidden) return;
    if (event.key === 'ArrowDown') {
      event.preventDefault();
      setSavedSearchActive(savedSearchIndex + 1);
    } else if (event.key === 'ArrowUp') {
      event.preventDefault();
      setSavedSearchActive(savedSearchIndex < 0 ? savedSearchOptions.length - 1 : savedSearchIndex - 1);
    } else if (event.key === 'Enter') {
      const item = savedSearchOptions[savedSearchIndex];
      if (item) {
        event.preventDefault();
        applySavedSearch(item);
      }
    } else if (event.key === 'Escape') {
      event.preventDefault();
      hideSavedSearchMenu();
    }
  });

  if (searchInputWrap) {
    document.addEventListener('mousedown', (event) => {
      if (searchInputWrap.contains(event.target)) return;
      hideSearchTagMenu();
      hideSavedSearchMenu();
    });
  }

  searchInput.addEventListener('search', () => {
    updateSearchTagMenu();
    if (searchInput.value.trim()) showSavedSearchMenu();
    else hideSavedSearchMenu();
    clearTimeout(searchDebounce);
    searchQuery = searchInput.value;
    syncSearchUi();
    render();
  });

  filterChips.addEventListener('click', (event) => {
    const chip = event.target.closest('.filter-chip');
    if (!chip) return;
    searchFilter = chip.dataset.filter;
    syncSearchUi();
    render();
  });

  if (searchTagModeSelect) {
    searchTagModeSelect.addEventListener('change', () => {
      searchTagMode = searchTagModeSelect.value === 'any' ? 'any' : 'all';
      syncSearchUi();
      render();
    });
  }

  if (saveSearchBtn) {
    saveSearchBtn.addEventListener('mousedown', (event) => event.preventDefault());
    saveSearchBtn.addEventListener('click', async () => {
      clearTimeout(searchDebounce);
      searchQuery = searchInput.value;
      if (!isSearchActive()) return;
      syncSearchUi();
      render();
      const activeChip = filterChips.querySelector('.filter-chip.active');
      const name = searchQuery.trim() || (activeChip ? activeChip.textContent.trim() : '') || t('search.title');
      const payload = {
        name,
        query: searchQuery.trim(),
        filter: searchFilter,
        tagMode: searchTagMode,
        activeTag: activeTag || null
      };
      saveSearchBtn.disabled = true;
      try {
        await api.saveSavedSearch(payload);
        const updated = await api.getSavedSearches();
        savedSearches = Array.isArray(updated) ? updated : [];
        renderSavedSearches();
        saveSearchBtn.textContent = t('savedSearch.saved');
      } catch (err) {
        saveSearchBtn.textContent = t('savedSearch.saveError');
      } finally {
        if (saveSearchBtn) saveSearchBtn.disabled = !canSaveCurrentSearch();
        clearTimeout(savedSearchButtonTimer);
        savedSearchButtonTimer = setTimeout(() => {
          if (saveSearchBtn) saveSearchBtn.textContent = t('savedSearch.save');
        }, 1500);
      }
    });
  }

  activeTagChip.addEventListener('click', () => {
    activeTag = null;
    syncSearchUi();
    render();
  });

  clearDoneBtn.addEventListener('click', async () => {
    const doneTasks = allTasks.filter((task) => task.done).map((task) => ({ ...task }));
    if (!doneTasks.length) return;
    if (!window.confirm(t('search.clearDoneConfirm', { count: doneTasks.length }))) return;
    await api.archiveDone(0);
    spawnPaperPlane(clearDoneBtn);
    showToast(t('toast.archivedCount', { count: doneTasks.length }), async () => {
      await api.unarchiveMany(doneTasks.map((task) => task.id));
    });
  });

  purgeArchiveBtn.addEventListener('click', async () => {
    if (!archivedTasks.length) return;
    if (!window.confirm(t('archive.purgeConfirm', { count: archivedTasks.length }))) return;
    const snapshots = archivedTasks.map((task) => ({ ...task }));
    await api.purgeArchived(0);
    showToast(t('toast.purged', { count: snapshots.length }), async () => {
      await api.restoreMany(snapshots);
    });
  });

  function setToggleButton(button, active) {
    if (!button) return;
    button.classList.toggle('active', active);
    button.setAttribute('aria-pressed', active ? 'true' : 'false');
  }

  function getToggleButton(button) {
    return !!button && button.classList.contains('active');
  }

  function setNoNotifyUi(noNotify) {
    setToggleButton(noNotifyToggle, noNotify);
    noNotifyHint.hidden = !noNotify;
  }

  function setNoDueUi(noDue) {
    setToggleButton(noDueToggle, noDue);
    dateInput.disabled = noDue;
    timeInput.disabled = noDue;
    repeatInput.disabled = noDue;
    repeatBtn.disabled = noDue;
    repeatInterval.disabled = noDue;
    noDueHint.hidden = !noDue;
  }

  function setImportantUi(important) {
    setToggleButton(importantToggle, important);
    if (important) ensureImportantTag();
    else removeImportantTag();
  }

  function hasImportantTag() {
    return parseTags(tagsInput.value).some((tag) => tag.toLowerCase() === IMPORTANT_TAG);
  }

  function ensureImportantTag() {
    const tags = parseTags(tagsInput.value);
    if (tags.some((tag) => tag.toLowerCase() === IMPORTANT_TAG)) return;
    if (tags.length >= 5) return;
    tags.push(IMPORTANT_TAG);
    tagsInput.value = tags.join(', ');
  }

  function removeImportantTag() {
    const tags = parseTags(tagsInput.value).filter((tag) => tag.toLowerCase() !== IMPORTANT_TAG);
    tagsInput.value = tags.join(', ');
  }

  const RECURRENCE_VALUES = ['none', 'daily', 'weekly', 'monthly', 'weekdays', 'everyN'];

  function clampInterval(value) {
    const number = Number(value);
    if (!Number.isFinite(number)) return 2;
    return Math.min(365, Math.max(2, Math.round(number)));
  }

  function repeatLabel(value, interval) {
    if (value === 'daily') return t('repeat.daily');
    if (value === 'weekly') return t('repeat.weekly');
    if (value === 'monthly') return t('repeat.monthly');
    if (value === 'weekdays') return t('repeat.weekdays');
    if (value === 'everyN') return t('repeat.everyN', { count: interval });
    return t('repeat.none');
  }

  function setRepeat(value, interval) {
    const next = RECURRENCE_VALUES.includes(value) ? value : 'none';
    repeatInput.value = next;
    if (interval != null) repeatInterval.value = String(clampInterval(interval));
    const count = clampInterval(repeatInterval.value);
    repeatInterval.value = String(count);
    repeatInterval.hidden = next !== 'everyN';
    repeatBtn.textContent = repeatLabel(next, count);
  }

  function parseTags(value) {
    return String(value || '')
      .split(',')
      .map((tag) => tag.trim())
      .filter(Boolean);
  }

  function nextOrderFor(date) {
    const list = allTasks.filter((task) => task.date === date && Number.isFinite(task.order));
    if (!list.length) return null;
    return Math.max(...list.map((task) => task.order)) + 1;
  }

  function startEdit(task) {
    editingId = task.id;
    addCardTitle.textContent = t('edit.title');
    addSubmit.textContent = t('button.save');
    cancelEdit.hidden = false;
    titleInput.value = task.title;
    setNoNotifyUi(task.notify === false);
    setNoDueUi(!task.date);
    ppPicker.set(dateInput, task.date || '');
    ppPicker.set(timeInput, task.time || '');
    setRepeat(task.recurrence || 'none', task.recurrenceInterval || 2);
    tagsInput.value = (task.tags || []).join(', ');
    setImportantUi(!!task.important || hasImportantTag());
    noteInput.value = task.note || '';
    growNote();
    titleInput.focus();
    titleInput.scrollIntoView({ block: 'nearest', behavior: 'smooth' });
  }

  function resetAddMode(clear) {
    editingId = null;
    addCardTitle.textContent = t('add.title');
    addSubmit.textContent = t('button.add');
    cancelEdit.hidden = true;
    if (clear) {
      titleInput.value = '';
      tagsInput.value = '';
      setImportantUi(false);
      noteInput.value = '';
      growNote();
      setNoNotifyUi(false);
      setNoDueUi(false);
      ppPicker.set(dateInput, todayString());
      ppPicker.set(timeInput, '');
      setRepeat('none');
      if (templateSelect) templateSelect.value = '';
      if (templateDeleteBtn) templateDeleteBtn.hidden = true;
    }
  }

  function readTemplateForm() {
    const noDue = getToggleButton(noDueToggle);
    const important = getToggleButton(importantToggle) || hasImportantTag();
    const tags = parseTags(tagsInput.value).filter((tag) => tag.toLowerCase() !== IMPORTANT_TAG);
    if (important && tags.length < 5) tags.push(IMPORTANT_TAG);
    return {
      name: titleInput.value.trim(),
      title: titleInput.value.trim(),
      note: noteInput.value.trim(),
      time: noDue ? null : ppPicker.get(timeInput) || null,
      recurrence: noDue ? 'none' : repeatInput.value,
      recurrenceInterval: noDue || repeatInput.value !== 'everyN' ? null : Number(repeatInterval.value),
      notify: !getToggleButton(noNotifyToggle),
      important,
      tags
    };
  }

  function applyTemplate(tpl) {
    if (!tpl) return;
    titleInput.value = tpl.title || '';
    noteInput.value = tpl.note || '';
    growNote();
    setNoDueUi(false);
    ppPicker.set(timeInput, tpl.time || '');
    setNoNotifyUi(tpl.notify === false);
    tagsInput.value = (tpl.tags || []).filter((tag) => tag.toLowerCase() !== IMPORTANT_TAG).join(', ');
    setRepeat(tpl.recurrence || 'none', tpl.recurrenceInterval || 2);
    setImportantUi(!!tpl.important || (tpl.tags || []).some((tag) => tag.toLowerCase() === IMPORTANT_TAG));
    titleInput.focus();
  }

  function renderTemplateOptions(selectedId) {
    if (!templateSelect) return;
    const current = selectedId !== undefined ? selectedId : templateSelect.value;
    templateSelect.replaceChildren();
    const none = document.createElement('option');
    none.value = '';
    none.textContent = t('template.none');
    templateSelect.appendChild(none);
    for (const tpl of taskTemplates) {
      const option = document.createElement('option');
      option.value = tpl.id;
      option.textContent = tpl.name;
      templateSelect.appendChild(option);
    }
    templateSelect.value = taskTemplates.some((tpl) => tpl.id === current) ? current : '';
    if (templateDeleteBtn) templateDeleteBtn.hidden = !templateSelect.value;
  }

  async function loadTemplates() {
    try {
      const list = await api.getTemplates();
      taskTemplates = Array.isArray(list) ? list : [];
    } catch (err) {
      taskTemplates = [];
    }
    renderTemplateOptions();
  }

  if (templateSelect) {
    templateSelect.addEventListener('change', () => {
      if (templateDeleteBtn) templateDeleteBtn.hidden = !templateSelect.value;
      const selected = taskTemplates.find((tpl) => tpl.id === templateSelect.value);
      if (selected) applyTemplate(selected);
    });
  }

  if (templateSaveBtn) {
    templateSaveBtn.addEventListener('click', async () => {
      const payload = readTemplateForm();
      if (!payload.title) {
        titleInput.focus();
        titleInput.scrollIntoView({ block: 'nearest' });
        return;
      }
      templateSaveBtn.disabled = true;
      try {
        const saved = await api.saveTemplate(payload);
        const updated = await api.getTemplates();
        taskTemplates = Array.isArray(updated) ? updated : taskTemplates;
        renderTemplateOptions(saved && saved.id ? saved.id : '');
        templateSaveBtn.textContent = t('template.saved');
      } catch (err) {
        templateSaveBtn.textContent = t('template.saveError');
      } finally {
        templateSaveBtn.disabled = false;
        clearTimeout(templateButtonTimer);
        templateButtonTimer = setTimeout(() => {
          if (templateSaveBtn) templateSaveBtn.textContent = t('template.save');
        }, 1500);
      }
    });
  }

  if (templateDeleteBtn) {
    templateDeleteBtn.addEventListener('click', async () => {
      const id = templateSelect ? templateSelect.value : '';
      if (!id) return;
      templateDeleteBtn.disabled = true;
      try {
        await api.deleteTemplate(id);
        const updated = await api.getTemplates();
        taskTemplates = Array.isArray(updated) ? updated : [];
        renderTemplateOptions('');
      } catch (err) {
        // ignore
      } finally {
        templateDeleteBtn.disabled = false;
      }
    });
  }

  cancelEdit.addEventListener('click', () => {
    resetAddMode(true);
    render();
  });

  addForm.addEventListener('submit', async (event) => {
    event.preventDefault();
    const title = titleInput.value.trim();
    if (!title) return;
    const noNotify = getToggleButton(noNotifyToggle);
    const noDue = getToggleButton(noDueToggle);
    const important = getToggleButton(importantToggle) || hasImportantTag();
    const tags = parseTags(tagsInput.value);
    if (important && !tags.some((tag) => tag.toLowerCase() === IMPORTANT_TAG) && tags.length < 5) {
      tags.push(IMPORTANT_TAG);
    }
    const payload = {
      title,
      date: noDue ? null : ppPicker.get(dateInput) || todayString(),
      time: noDue ? null : ppPicker.get(timeInput) || null,
      recurrence: noDue ? 'none' : repeatInput.value,
      recurrenceInterval: noDue || repeatInput.value !== 'everyN' ? null : Number(repeatInterval.value),
      notify: !noNotify,
      note: noteInput.value.trim(),
      important,
      tags
    };
    const wasEditing = !!editingId;
    if (!wasEditing && payload.date) {
      const next = nextOrderFor(payload.date);
      if (next != null) payload.order = next;
    }
    if (wasEditing) {
      await api.updateTask(editingId, payload);
    } else {
      await api.addTask(payload);
    }
    resetAddMode(true);
    titleInput.focus();
    if (!wasEditing && view === 'day' && payload.date) selectedDate = payload.date;
  });

  noNotifyToggle.addEventListener('click', () => {
    setNoNotifyUi(!getToggleButton(noNotifyToggle));
  });

  noDueToggle.addEventListener('click', () => {
    setNoDueUi(!getToggleButton(noDueToggle));
  });

  importantToggle.addEventListener('click', () => {
    setImportantUi(!getToggleButton(importantToggle));
  });

  tagsInput.addEventListener('input', () => {
    const has = hasImportantTag();
    if (has !== getToggleButton(importantToggle)) setToggleButton(importantToggle, has);
  });

  addForm.addEventListener('keydown', (event) => {
    if (event.key === 'Escape' && editingId) {
      resetAddMode(true);
      render();
    }
  });

  openPlannerToggle.addEventListener('change', async () => {
    await api.setOpenPlanner(openPlannerToggle.checked);
  });

  async function runExport(fn) {
    const result = await fn();
    if (result && result.count != null) dataHint.textContent = t('data.exported', { count: result.count });
    else if (result && result.error) dataHint.textContent = t('data.failed');
  }

  exportBtn.addEventListener('click', () => runExport(() => api.exportData()));

  importBtn.addEventListener('click', async () => {
    const result = await api.importData();
    if (result && result.count != null) {
      dataHint.textContent = t('data.imported', { count: result.count });
    } else if (result && result.error) {
      dataHint.textContent = t('data.failed');
    }
  });

  if (exportIcsBtn) exportIcsBtn.addEventListener('click', () => runExport(() => api.exportFormat('ics')));
  if (exportCsvBtn) exportCsvBtn.addEventListener('click', () => runExport(() => api.exportFormat('csv')));
  if (exportMdBtn) exportMdBtn.addEventListener('click', () => runExport(() => api.exportFormat('md')));
  if (importIcsBtn) {
    importIcsBtn.addEventListener('click', async () => {
      const result = await api.importIcs();
      if (result && result.count != null) dataHint.textContent = t('data.imported', { count: result.count });
      else if (result && result.error) dataHint.textContent = t('data.failed');
    });
  }

  document.querySelectorAll('.data-group-toggle').forEach((toggle) => {
    toggle.addEventListener('click', () => {
      const body = document.getElementById(toggle.getAttribute('aria-controls'));
      if (!body) return;
      const open = body.hidden;
      toggleCollapsible(body, open);
      toggle.setAttribute('aria-expanded', String(open));
    });
  });

  if (exportSettingsBtn) {
    exportSettingsBtn.addEventListener('click', async () => {
      const result = await api.exportSettings();
      if (result && result.ok) dataHint.textContent = t('settings.exported');
      else if (result && !result.canceled) dataHint.textContent = t('settings.exportError');
    });
  }

  if (importSettingsBtn) {
    importSettingsBtn.addEventListener('click', async () => {
      const result = await api.importSettings();
      if (result && result.ok) {
        dataHint.textContent = t('settings.imported');
        setTimeout(() => window.location.reload(), 500);
      } else if (result && !result.canceled) {
        dataHint.textContent = t('settings.importError');
      }
    });
  }

  function taskRowFromEvent(event) {
    const target = event.target;
    if (!target || typeof target.closest !== 'function') return null;
    return target.closest('.day-item[data-id], .week-task[data-id]');
  }

  function taskRowFromPoint(x, y) {
    const target = document.elementFromPoint(x, y);
    if (!target || typeof target.closest !== 'function') return null;
    return target.closest('.day-item[data-id], .week-task[data-id]');
  }

  function stopBulkPaint() {
    bulkPainting = false;
    bulkPendingStart = null;
    document.body.classList.remove('bulk-painting');
    resetBulkTaskDrag();
  }

  function resetBulkTaskDrag() {
    if (bulkTaskDrag) {
      if (bulkTaskDrag.ghost && bulkTaskDrag.ghost.parentNode) {
        bulkTaskDrag.ghost.parentNode.removeChild(bulkTaskDrag.ghost);
      }
      if (bulkTaskDrag.targetCol) bulkTaskDrag.targetCol.classList.remove('bulk-drop-target');
    }
    document.querySelectorAll('.week-col.bulk-drop-target, .month-cell.bulk-drop-target').forEach((col) => {
      col.classList.remove('bulk-drop-target');
    });
    document.body.classList.remove('bulk-dragging');
    bulkTaskDrag = null;
    bulkTaskDragPending = null;
  }

  function weekColFromPoint(x, y) {
    const target = document.elementFromPoint(x, y);
    if (!target || typeof target.closest !== 'function') return null;
    return target.closest('.week-col[data-date], .month-cell[data-date]');
  }

  function startBulkTaskDrag(event, pending) {
    bulkTaskDragPending = null;
    const ghost = document.createElement('div');
    ghost.className = 'bulk-drag-ghost';
    ghost.textContent = t('bulk.dragMove', { count: pending.ids.length });
    document.body.appendChild(ghost);
    bulkTaskDrag = {
      ids: pending.ids,
      ghost,
      targetCol: null
    };
    document.body.classList.add('bulk-dragging');
    updateBulkTaskDrag(event);
  }

  function updateBulkTaskDrag(event) {
    if (!bulkTaskDrag) return;
    const { ghost } = bulkTaskDrag;
    ghost.style.left = `${Math.round(event.clientX + 12)}px`;
    ghost.style.top = `${Math.round(event.clientY + 12)}px`;
    const col = weekColFromPoint(event.clientX, event.clientY);
    if (col === bulkTaskDrag.targetCol) return;
    if (bulkTaskDrag.targetCol) bulkTaskDrag.targetCol.classList.remove('bulk-drop-target');
    bulkTaskDrag.targetCol = col;
    if (col) col.classList.add('bulk-drop-target');
  }

  async function moveBulkTasksToDate(ids, dateStr) {
    let maxOrder = allTasks
      .filter((item) => item.date === dateStr && Number.isFinite(item.order))
      .reduce((max, item) => Math.max(max, item.order), -1);
    let moved = 0;
    for (const id of ids) {
      const task = allTasks.find((item) => item.id === id);
      if (!task || task.date === dateStr) continue;
      maxOrder += 1;
      await api.updateTask(id, { date: dateStr, order: maxOrder });
      moved += 1;
    }
    return moved;
  }

  async function finishBulkTaskDrag(event) {
    if (!bulkTaskDrag) return;
    const drag = bulkTaskDrag;
    const col = weekColFromPoint(event.clientX, event.clientY);
    const dateStr = col && col.dataset ? col.dataset.date : null;
    resetBulkTaskDrag();
    bulkSuppressClick = true;
    setTimeout(() => {
      bulkSuppressClick = false;
    }, 80);
    if (!dateStr) return;
    const moved = await moveBulkTasksToDate(drag.ids, dateStr);
    if (moved > 0) finishBulkAction();
  }

  function paintBulkRow(row) {
    if (!row) return;
    const id = row.dataset.id;
    if (!id) return;
    if (selectedTaskIds.has(id) !== bulkPaintSelect) setTaskSelected(id, bulkPaintSelect);
  }

  function beginBulkDragFromPending(event) {
    if (!bulkPendingStart) return false;
    if ((event.buttons & 1) === 0) {
      bulkPendingStart = null;
      return false;
    }
    const row = taskRowFromPoint(event.clientX, event.clientY);
    const start = bulkPendingStart;
    const movedFar = Math.hypot(event.clientX - start.x, event.clientY - start.y) >= 4;
    const otherRow = !!row && row.dataset.id !== start.id;
    if (!movedFar && !otherRow) return false;
    event.preventDefault();
    bulkPainting = true;
    bulkPendingStart = null;
    document.body.classList.add('bulk-painting');
    bulkPaintSelect = start.select;
    setTaskSelected(start.id, bulkPaintSelect);
    if (otherRow) paintBulkRow(row);
    return true;
  }

  document.addEventListener(
    'mousedown',
    (event) => {
      if (!bulkMode || event.button !== 0) return;
      const target = event.target;
      if (!target || typeof target.closest !== 'function') return;
      const row = taskRowFromEvent(event);
      if (!row) return;
      const checkbox = target.closest('.bulk-check, .checkbox');
      if (!checkbox && target.closest('button, a, input, label, select, textarea')) return;
      const rowSelected = selectedTaskIds.has(row.dataset.id);
      if (!checkbox && rowSelected && selectedTaskIds.size > 1) {
        event.preventDefault();
        stopBulkPaint();
        bulkTaskDragPending = {
          ids: [...selectedTaskIds],
          sourceId: row.dataset.id,
          startX: event.clientX,
          startY: event.clientY
        };
        return;
      }
      if (!bulkDragSelect) return;
      const select = !rowSelected;
      if (checkbox) {
        bulkPendingStart = { id: row.dataset.id, x: event.clientX, y: event.clientY, select };
        return;
      }
      event.preventDefault();
      bulkPainting = true;
      document.body.classList.add('bulk-painting');
      bulkPaintSelect = select;
      setTaskSelected(row.dataset.id, bulkPaintSelect);
    },
    true
  );

  function onBulkPointerMove(event) {
    if (bulkTaskDragPending) {
      if ((event.buttons & 1) === 0) {
        resetBulkTaskDrag();
        return;
      }
      const pending = bulkTaskDragPending;
      const movedFar = Math.hypot(event.clientX - pending.startX, event.clientY - pending.startY) >= 5;
      if (!movedFar) return;
      startBulkTaskDrag(event, pending);
    }
    if (bulkTaskDrag) {
      if ((event.buttons & 1) === 0) return;
      updateBulkTaskDrag(event);
      return;
    }
    beginBulkDragFromPending(event);
    if (!bulkPainting) return;
    if ((event.buttons & 1) === 0) {
      stopBulkPaint();
      return;
    }
    paintBulkRow(taskRowFromPoint(event.clientX, event.clientY));
  }

  document.addEventListener('mousemove', onBulkPointerMove, true);
  document.addEventListener(
    'mouseover',
    (event) => {
      if (bulkTaskDrag || bulkTaskDragPending) {
        if ((event.buttons & 1) === 0) resetBulkTaskDrag();
        return;
      }
      beginBulkDragFromPending(event);
      if (!bulkPainting) return;
      if ((event.buttons & 1) === 0) {
        stopBulkPaint();
        return;
      }
      paintBulkRow(taskRowFromEvent(event));
    },
    true
  );

  document.addEventListener(
    'mouseup',
    (event) => {
      if (event.button !== 0) return;
      if (bulkTaskDragPending) {
        const pending = bulkTaskDragPending;
        bulkTaskDragPending = null;
        bulkSuppressClick = true;
        setTimeout(() => {
          bulkSuppressClick = false;
        }, 80);
        setTaskSelected(pending.sourceId, false);
        event.preventDefault();
        return;
      }
      if (bulkTaskDrag) {
        event.preventDefault();
        finishBulkTaskDrag(event);
        return;
      }
      if (bulkPainting) {
        bulkSuppressClick = true;
        setTimeout(() => {
          bulkSuppressClick = false;
        }, 80);
      }
      stopBulkPaint();
    },
    true
  );
  document.addEventListener(
    'click',
    (event) => {
      if (!bulkSuppressClick) return;
      bulkSuppressClick = false;
      event.preventDefault();
      event.stopPropagation();
    },
    true
  );
  window.addEventListener('blur', stopBulkPaint);
  document.addEventListener('mouseleave', stopBulkPaint);

  if (bulkDragToggle) {
    bulkDragSelect = bulkDragToggle.checked;
    bulkDragToggle.addEventListener('change', () => {
      bulkDragSelect = bulkDragToggle.checked;
      if (!bulkDragSelect) stopBulkPaint();
    });
  }

  if (bulkToggle) {
    bulkToggle.addEventListener('click', () => {
      bulkMode = !bulkMode;
      stopBulkPaint();
      selectedTaskIds.clear();
      render();
    });
  }

  function finishBulkAction() {
    stopBulkPaint();
    selectedTaskIds.clear();
    syncBulkUi();
    refresh();
  }

  if (bulkDone) {
    bulkDone.addEventListener('click', async () => {
      const ids = [...selectedTaskIds];
      if (!ids.length) return;
      for (const id of ids) await api.toggleTask(id, true);
      finishBulkAction();
    });
  }
  if (bulkUndo) {
    bulkUndo.addEventListener('click', async () => {
      const ids = [...selectedTaskIds];
      if (!ids.length) return;
      for (const id of ids) await api.toggleTask(id, false);
      finishBulkAction();
    });
  }
  if (bulkToday) {
    bulkToday.addEventListener('click', async () => {
      const ids = [...selectedTaskIds];
      if (!ids.length) return;
      const today = todayString();
      for (const id of ids) await api.updateTask(id, { date: today });
      finishBulkAction();
    });
  }
  if (bulkDelete) {
    bulkDelete.addEventListener('click', async () => {
      const ids = [...selectedTaskIds];
      if (!ids.length) return;
      if (!window.confirm(t('bulk.confirmDelete', { count: ids.length }))) return;
      for (const id of ids) await api.removeTask(id);
      finishBulkAction();
    });
  }
  if (bulkExit) {
    bulkExit.addEventListener('click', () => {
      bulkMode = false;
      stopBulkPaint();
      selectedTaskIds.clear();
      render();
    });
  }

  cleanupSelect.addEventListener('change', async () => {
    const result = await api.setCleanup(cleanupSelect.value);
    cleanupSelect.value = result.value;
    cleanupHint.textContent = result.archived ? t('cleanup.archived', { count: result.archived }) : t('cleanup.hint');
    renderStats();
  });

  async function loadCleanup() {
    const value = await api.getCleanup();
    cleanupSelect.value = ['never', '30', '90'].includes(value) ? value : 'never';
  }

  document.getElementById('btnMin').addEventListener('click', () => api.minimizePlanner());
  document.getElementById('btnClose').addEventListener('click', () => api.hidePlanner());

  const btnMax = document.getElementById('btnMax');

  function updateMaxButton(maximized) {
    btnMax.classList.toggle('restore', !!maximized);
    btnMax.title = maximized ? t('window.restore') : t('window.maximize');
    btnMax.setAttribute('aria-label', btnMax.title);
  }

  btnMax.addEventListener('click', async () => {
    const maximized = await api.toggleMaximize();
    updateMaxButton(maximized);
  });

  api.onPlannerMaximized((maximized) => updateMaxButton(maximized));

  noteInput.addEventListener('input', growNote);

  tagsToggle.addEventListener('click', () => {
    if (window.ppPicker && ppPicker.toggleTags) {
      ppPicker.toggleTags(tagsInput, knownTags, tagsToggle, async (tag) => {
        const hidden = await api.hideTag(tag);
        hiddenTags = Array.isArray(hidden) ? hidden : hiddenTags;
        collectTags();
      });
    }
  });

  repeatBtn.addEventListener('click', () => {
    if (repeatBtn.disabled || !window.ppPicker || !ppPicker.openChoices) return;
    ppPicker.openChoices(
      repeatBtn,
      [
        { value: 'none', label: t('repeat.none') },
        { value: 'daily', label: t('repeat.daily') },
        { value: 'weekly', label: t('repeat.weekly') },
        { value: 'monthly', label: t('repeat.monthly') },
        { value: 'weekdays', label: t('repeat.weekdays') },
        { value: 'everyN', label: t('repeat.everyN', { count: clampInterval(repeatInterval.value) }) }
      ],
      repeatInput.value,
      (value) => {
        setRepeat(value);
        if (value === 'everyN') repeatInterval.focus();
      }
    );
  });

  repeatInterval.addEventListener('input', () => {
    if (repeatInput.value === 'everyN') setRepeat('everyN');
  });
  repeatInterval.addEventListener('change', () => {
    if (repeatInput.value === 'everyN') setRepeat('everyN');
  });

  autostartToggle.addEventListener('change', async () => {
    await api.setAutostart(autostartToggle.checked);
  });

  function applyWidgetState(state) {
    widgetState = {
      visible: !!(state && state.visible),
      pinned: !!(state && state.pinned)
    };
    if (!canPinWidget) {
      pinHint.textContent = t('pin.floating');
      return;
    }
    if (widgetState.visible && widgetState.pinned) {
      pinBtn.textContent = t('pin.pinned');
      pinBtn.disabled = true;
      pinHint.textContent = t('pin.hint');
    } else if (!widgetState.visible) {
      pinBtn.textContent = t('pin.show');
      pinBtn.disabled = false;
      pinHint.textContent = t('pin.hiddenHint');
    } else {
      pinBtn.textContent = t('pin.button');
      pinBtn.disabled = false;
      pinHint.textContent = t('pin.hint');
    }
  }

  pinBtn.addEventListener('click', async () => {
    pinBtn.disabled = true;
    pinBtn.textContent = t('pin.pinning');
    try {
      const ok = await api.pinWidget();
      if (ok) {
        applyWidgetState({ visible: true, pinned: true });
      } else {
        pinBtn.textContent = t('pin.button');
        pinBtn.disabled = false;
        pinHint.textContent = t('pin.failed');
      }
    } catch (err) {
      pinBtn.textContent = t('pin.button');
      pinBtn.disabled = false;
      pinHint.textContent = t('pin.failed');
    }
  });

  widgetOnTopToggle.addEventListener('change', async () => {
    const value = await api.setWidgetOnTop(widgetOnTopToggle.checked);
    widgetOnTopToggle.checked = !!value;
  });

  [overdueHighlightToggle, overdueBlueColor, overdueOrangeColor, overdueRedColor].filter(Boolean).forEach((control) => {
    control.addEventListener('change', saveOverdueFromUi);
  });

  const RANGE_THUMB_WIDTH = 14;

  function syncRangeFill(input) {
    if (!input) return;
    const min = Number(input.min || 0);
    const max = Number(input.max || 100);
    const value = Number(input.value);
    const ratio = max > min ? Math.min(1, Math.max(0, (value - min) / (max - min))) : 0;
    const width = input.clientWidth;
    const fill =
      width > RANGE_THUMB_WIDTH
        ? ((RANGE_THUMB_WIDTH / 2 + (width - RANGE_THUMB_WIDTH) * ratio) / width) * 100
        : ratio * 100;
    input.style.setProperty('--range-progress', `${fill.toFixed(2)}%`);
  }

  function setOpacityUi(input, valueEl, value) {
    const number = Number(value);
    const opacity = Number.isFinite(number) ? Math.min(100, Math.max(30, Math.round(number))) : 100;
    if (input) {
      input.value = String(opacity);
      syncRangeFill(input);
      input.setAttribute('aria-valuetext', `${opacity}%`);
    }
    if (valueEl) valueEl.textContent = `${opacity}%`;
    return opacity;
  }

  function applyAppearanceUi(raw) {
    const cfg = raw && typeof raw === 'object' ? raw : {};
    if (fontFamilyInput && document.activeElement !== fontFamilyInput) {
      fontFamilyInput.value = typeof cfg.fontFamily === 'string' ? cfg.fontFamily : '';
    }
    setOpacityUi(widgetOpacity, widgetOpacityValue, cfg.widgetOpacity);
    setOpacityUi(quickOpacity, quickOpacityValue, cfg.quickOpacity);
    if (window.ppAppearance) window.ppAppearance.applyFont(cfg.fontFamily);
  }

  async function loadAppearance() {
    if (!api.getAppearance) return;
    try {
      applyAppearanceUi(await api.getAppearance());
    } catch (err) {
      applyAppearanceUi(null);
    }
  }

  function readAppearanceUi() {
    return {
      fontFamily: fontFamilyInput ? fontFamilyInput.value : '',
      widgetOpacity: widgetOpacity ? Number(widgetOpacity.value) : 100,
      quickOpacity: quickOpacity ? Number(quickOpacity.value) : 100
    };
  }

  function scheduleAppearanceSave() {
    const payload = readAppearanceUi();
    if (window.ppAppearance) window.ppAppearance.applyFont(payload.fontFamily);
    clearTimeout(appearanceTimer);
    appearanceTimer = setTimeout(async () => {
      if (!api.setAppearance) return;
      try {
        applyAppearanceUi(await api.setAppearance(payload));
      } catch (err) {
        applyAppearanceUi(payload);
      }
    }, 180);
  }

  if (typeof ResizeObserver !== 'undefined') {
    const rangeObserver = new ResizeObserver((entries) => {
      entries.forEach((entry) => syncRangeFill(entry.target));
    });
    [widgetOpacity, quickOpacity, soundVolume].forEach((slider) => {
      if (slider) rangeObserver.observe(slider);
    });
  }

  if (fontFamilyInput) fontFamilyInput.addEventListener('input', scheduleAppearanceSave);
  [widgetOpacity, quickOpacity].forEach((slider) => {
    if (!slider) return;
    slider.addEventListener('input', () => {
      if (slider === widgetOpacity) setOpacityUi(widgetOpacity, widgetOpacityValue, slider.value);
      if (slider === quickOpacity) setOpacityUi(quickOpacity, quickOpacityValue, slider.value);
      scheduleAppearanceSave();
    });
  });

  async function loadInfo() {
    const info = await api.getInfo();
    autostartToggle.checked = !!info.autostart;
    openPlannerToggle.checked = info.openPlannerOnStart !== false;
    appVersion.textContent = `Go, Now! v${info.version}`;
    canPinWidget = info.canPin !== false;
    pinBtn.hidden = !canPinWidget;
    widgetOnTopLine.hidden = canPinWidget;
    widgetOnTopToggle.checked = !!info.widgetAlwaysOnTop;
    if (!canPinWidget) {
      pinHint.textContent = t('pin.floating');
      return;
    }
    applyWidgetState({ visible: info.widgetVisible, pinned: info.pinned });
    if (info.widgetVisible && info.autostart && !info.packaged) {
      pinHint.textContent = t('autostart.devHint');
    }
  }

  function applyUpdateState(state) {
    lastUpdateState = state || null;
    if (!updateHint || !updateBtn) return;
    const status = state && state.status ? state.status : 'idle';
    const supported = !state || state.supported !== false;
    updateBtn.disabled = !supported || status === 'checking' || status === 'downloading';
    if (!supported) {
      updateHint.textContent = t('update.unsupported');
      return;
    }
    if (status === 'checking') updateHint.textContent = t('update.checking');
    else if (status === 'available')
      updateHint.textContent = t('update.available', { version: (state && state.version) || '' });
    else if (status === 'downloading')
      updateHint.textContent = t('update.downloading', { percent: (state && state.percent) || 0 });
    else if (status === 'ready')
      updateHint.textContent = t('update.ready', { version: (state && state.version) || '' });
    else if (status === 'not-available') updateHint.textContent = t('update.upToDate');
    else if (status === 'error') updateHint.textContent = t('update.error');
    else updateHint.textContent = t('update.hint');
  }

  async function loadUpdateStatus() {
    if (!api.getUpdateStatus) return;
    try {
      applyUpdateState(await api.getUpdateStatus());
    } catch (err) {
      applyUpdateState({ status: 'idle', supported: true });
    }
  }

  if (updateBtn) {
    updateBtn.addEventListener('click', async () => {
      if (!api.checkUpdates) return;
      applyUpdateState({ status: 'checking', supported: true });
      try {
        const result = await api.checkUpdates();
        if (result && result.supported === false) applyUpdateState({ status: 'unsupported', supported: false });
      } catch (err) {
        applyUpdateState({ status: 'error', supported: true });
      }
    });
  }

  ppPicker.set(dateInput, todayString());
  setRepeat('none');
  api.onTasksChanged(refresh);
  document.addEventListener('visibilitychange', () => {
    if (!document.hidden && refreshPendingHidden) {
      refreshPendingHidden = false;
      refresh();
    }
  });
  if (api.onWidgetState) api.onWidgetState((state) => applyWidgetState(state));
  if (api.onUpdateStatus) api.onUpdateStatus(applyUpdateState);
  syncSearchUi();
  loadInfo();
  loadUpdateStatus();
  loadCleanup();
  loadOverdue();
  loadSnoozePresets();
  loadAppearance();
  if (motionModeSelect) {
    motionModeSelect.value = motionMode;
    motionModeSelect.addEventListener('change', () => setMotionMode(motionModeSelect.value));
  }
  loadSound();
  scheduleOverdueTick();
  refresh();

  const THEME_VALUES = ['warm', 'peach', 'garden', 'mint', 'sky', 'lavender', 'night', 'ocean', 'mono'];

  function closeThemeMenu() {
    if (!themeMenu) return;
    themeMenu.hidden = true;
    if (themeSelectBtn) themeSelectBtn.setAttribute('aria-expanded', 'false');
  }

  function renderThemeMenu() {
    if (!themeMenu) return;
    const current = document.documentElement.dataset.theme || 'peach';
    themeMenu.replaceChildren();
    for (const value of THEME_VALUES) {
      const option = document.createElement('button');
      option.type = 'button';
      option.className = `theme-option${value === current ? ' active' : ''}`;
      option.dataset.theme = value;
      option.setAttribute('role', 'option');
      option.setAttribute('aria-selected', value === current ? 'true' : 'false');
      const dot = document.createElement('span');
      dot.className = 'theme-dot';
      dot.dataset.theme = value;
      const label = document.createElement('span');
      label.textContent = t(`theme.${value}`);
      option.appendChild(dot);
      option.appendChild(label);
      option.addEventListener('click', async () => {
        const theme = await api.setTheme(value);
        applyTheme(theme);
        closeThemeMenu();
        if (themeSelectBtn) themeSelectBtn.focus();
      });
      themeMenu.appendChild(option);
    }
  }

  function openThemeMenu() {
    if (!themeMenu || !themeSelectBtn) return;
    renderThemeMenu();
    themeMenu.hidden = false;
    themeSelectBtn.setAttribute('aria-expanded', 'true');
    const active = themeMenu.querySelector('.theme-option.active') || themeMenu.querySelector('.theme-option');
    if (active) active.focus();
  }

  function applyTheme(theme) {
    const value = theme || 'peach';
    const apply = () => {
      document.documentElement.dataset.theme = value;
      if (themeSelectDot) themeSelectDot.dataset.theme = value;
      if (themeSelectLabel) themeSelectLabel.textContent = t(`theme.${value}`);
      renderThemeMenu();
    };
    const previous = document.documentElement.dataset.theme;
    if (previous && previous !== value && motionAllowed() && typeof document.startViewTransition === 'function') {
      try {
        const transition = document.startViewTransition(apply);
        if (transition.ready && typeof transition.ready.catch === 'function') transition.ready.catch(() => {});
        if (transition.updateCallbackDone && typeof transition.updateCallbackDone.catch === 'function') {
          transition.updateCallbackDone.catch(() => {});
        }
        if (transition.finished && typeof transition.finished.catch === 'function') transition.finished.catch(() => {});
      } catch (err) {
        apply();
      }
    } else {
      apply();
    }
  }

  function applyLogo(dataUrl) {
    const source = dataUrl || 'assets/logo.png';
    brandLogo.src = source;
    logoPreview.src = source;
  }

  let soundInfo = null;
  let pendingSound = null;
  let previewTimer = 0;
  let tagSoundTagKey = 'important';
  let tagSoundSoundId = null;

  const BUILTIN_SOUNDS = [
    { id: 'soft', key: 'sound.soft' },
    { id: 'pixel', key: 'sound.pixel' },
    { id: 'bell', key: 'sound.bell' },
    { id: 'pulse', key: 'sound.pulse' },
    { id: 'chime', key: 'sound.chime' },
    { id: 'click', key: 'sound.click' }
  ];

  function soundErrorText(code) {
    if (code === 'size') return t('sound.sizeError');
    if (code === 'type') return t('sound.typeError');
    if (code === 'save') return t('sound.saveError');
    if (code === 'limit') return t('sound.limit');
    if (code === 'name') return t('sound.nameRequired');
    if (code === 'custom-missing' || code === 'missing') return t('sound.missing');
    return t('sound.readError');
  }

  function soundLabel(id) {
    const builtin = BUILTIN_SOUNDS.find((item) => item.id === id);
    if (builtin) return t(builtin.key);
    const custom =
      soundInfo && Array.isArray(soundInfo.custom) ? soundInfo.custom.find((item) => item.id === id) : null;
    return custom ? custom.name : null;
  }

  function setSoundVolumeUi(value) {
    const number = Number(value);
    const volume = Number.isFinite(number) ? Math.min(100, Math.max(0, Math.round(number))) : 80;
    soundVolume.value = String(volume);
    soundVolumeValue.textContent = `${volume}%`;
    syncRangeFill(soundVolume);
    soundVolume.setAttribute('aria-valuetext', `${volume}%`);
    return volume;
  }

  function applySoundUi(payload) {
    soundInfo = payload || {
      value: 'soft',
      selected: 'soft',
      volume: 80,
      custom: [],
      selectedCustom: null,
      missing: false
    };
    const selectedLabel = soundLabel(soundInfo.selected) || soundLabel(soundInfo.value) || t('sound.soft');
    soundSelectLabel.textContent = selectedLabel;
    soundSelectBtn.title = selectedLabel;
    setSoundVolumeUi(soundInfo.volume);
    if (soundInfo.missing) {
      soundHint.textContent = t('sound.missing');
    } else {
      soundHint.textContent = t('sound.hint');
    }
    renderTagSoundList();
    syncTagSoundEditor();
  }

  async function loadSound() {
    try {
      applySoundUi(await api.getSound());
    } catch (err) {
      applySoundUi(null);
    }
  }

  function tagSoundBindings() {
    const bindings = soundInfo && soundInfo.tagSounds;
    return bindings && typeof bindings === 'object' && !Array.isArray(bindings) ? bindings : {};
  }

  function tagSoundKey(tag) {
    const value = String(tag || '')
      .trim()
      .replace(/\s+/g, ' ');
    return value ? `tag:${value.toLowerCase()}` : null;
  }

  function tagSoundLabel(key) {
    if (key === 'important') return t('tagSound.important');
    if (typeof key === 'string' && key.startsWith('tag:')) return `#${key.slice(4)}`;
    return String(key || '');
  }

  function tagSoundTagItems() {
    const items = [{ key: 'important', label: t('tagSound.important') }];
    const seen = new Set(['important']);
    const tags = [];
    const push = (key, label) => {
      if (!key || seen.has(key)) return;
      seen.add(key);
      tags.push({ key, label });
    };
    for (const tag of knownTags) {
      const key = tagSoundKey(tag);
      push(key, `#${String(tag).trim()}`);
    }
    for (const key of Object.keys(tagSoundBindings())) {
      if (key.startsWith('tag:')) push(key, `#${key.slice(4)}`);
    }
    tags.sort((a, b) => a.label.localeCompare(b.label));
    return items.concat(tags);
  }

  function tagSoundSoundItems() {
    const items = [{ value: '', label: t('tagSound.general') }];
    for (const item of BUILTIN_SOUNDS) items.push({ value: item.id, label: t(item.key) });
    for (const item of (soundInfo && soundInfo.custom) || []) {
      if (item.available !== false) items.push({ value: item.id, label: item.name });
    }
    return items;
  }

  function tagSoundSoundName(id) {
    if (!id) return t('tagSound.general');
    return soundLabel(id) || id;
  }

  function tagSoundBindingFor(key) {
    const value = tagSoundBindings()[key];
    return typeof value === 'string' ? value : null;
  }

  function syncTagSoundEditor() {
    const tags = tagSoundTagItems();
    if (!tags.some((item) => item.key === tagSoundTagKey)) {
      tagSoundTagKey = tags[0] ? tags[0].key : 'important';
      tagSoundSoundId = tagSoundBindingFor(tagSoundTagKey) || '';
    }
    const tag = tags.find((item) => item.key === tagSoundTagKey) || tags[0];
    const sounds = tagSoundSoundItems();
    if (tagSoundSoundId === null) {
      tagSoundSoundId = tagSoundBindingFor(tagSoundTagKey) || '';
    }
    if (tagSoundSoundId && !sounds.some((item) => item.value === tagSoundSoundId)) {
      tagSoundSoundId = '';
    }
    tagSoundTagLabel.textContent = tag ? tag.label : t('tagSound.important');
    tagSoundTagBtn.title = tagSoundTagLabel.textContent;
    tagSoundSoundLabel.textContent = tagSoundSoundName(tagSoundSoundId);
    tagSoundSoundBtn.title = tagSoundSoundLabel.textContent;
  }

  function selectTagSoundTag(key) {
    tagSoundTagKey = key;
    tagSoundSoundId = tagSoundBindingFor(key) || '';
    syncTagSoundEditor();
  }

  function selectTagSoundSound(id) {
    tagSoundSoundId = id;
    syncTagSoundEditor();
  }

  function openTagSoundTagMenu() {
    if (!window.ppPicker || !ppPicker.openChoices) return;
    const items = tagSoundTagItems().map((item) => ({ value: item.key, label: item.label }));
    ppPicker.openChoices(tagSoundTagBtn, items, tagSoundTagKey, selectTagSoundTag, { className: 'sound-picker' });
  }

  function openTagSoundSoundMenu() {
    if (!window.ppPicker || !ppPicker.openChoices) return;
    const items = tagSoundSoundItems();
    ppPicker.openChoices(
      tagSoundSoundBtn,
      items,
      tagSoundSoundId === null ? '' : tagSoundSoundId,
      selectTagSoundSound,
      { className: 'sound-picker' }
    );
  }

  function renderTagSoundList() {
    tagSoundList.replaceChildren();
    const bindings = tagSoundBindings();
    const entries = Object.entries(bindings)
      .filter(([key, value]) => (key === 'important' || key.startsWith('tag:')) && typeof value === 'string')
      .sort(([keyA], [keyB]) => {
        if (keyA === 'important') return -1;
        if (keyB === 'important') return 1;
        return tagSoundLabel(keyA).localeCompare(tagSoundLabel(keyB));
      });
    if (!entries.length) {
      const empty = document.createElement('div');
      empty.className = 'tag-sound-empty';
      empty.textContent = t('tagSound.empty');
      tagSoundList.appendChild(empty);
      return;
    }
    for (const [key, sound] of entries) {
      const row = document.createElement('div');
      row.className = 'tag-sound-item';
      row.tabIndex = 0;
      row.setAttribute('role', 'button');
      row.dataset.key = key;
      const name = document.createElement('span');
      name.className = 'tag-sound-item-name';
      name.textContent = tagSoundLabel(key);
      const soundName = document.createElement('span');
      soundName.className = 'tag-sound-item-sound';
      soundName.textContent = tagSoundSoundName(sound);
      const remove = document.createElement('button');
      remove.type = 'button';
      remove.className = 'tag-sound-remove';
      remove.textContent = '\u00d7';
      remove.title = t('tagSound.remove');
      remove.setAttribute('aria-label', t('tagSound.remove'));
      remove.addEventListener('click', (event) => {
        event.stopPropagation();
        removeTagSoundBinding(key);
      });
      row.append(name, soundName, remove);
      row.addEventListener('click', () => {
        selectTagSoundTag(key);
      });
      row.addEventListener('keydown', (event) => {
        if (event.key === 'Enter' || event.key === ' ') {
          event.preventDefault();
          selectTagSoundTag(key);
        }
      });
      tagSoundList.appendChild(row);
    }
  }

  async function saveTagSound() {
    const hadSound = !!tagSoundSoundId;
    tagSoundSave.disabled = true;
    try {
      const result = await api.setTagSound({ key: tagSoundTagKey, sound: tagSoundSoundId });
      if (!result || !result.ok) {
        if (result && result.reason === 'invalid-key') {
          tagSoundHint.textContent = t('tagSound.error');
        } else if (result && result.reason === 'custom-missing') {
          tagSoundHint.textContent = t('sound.missing');
        } else {
          tagSoundHint.textContent = t('sound.saveError');
        }
        return;
      }
      applySoundUi(result);
      tagSoundHint.textContent = hadSound ? t('tagSound.saved') : t('tagSound.removed');
    } catch (err) {
      tagSoundHint.textContent = t('sound.saveError');
    } finally {
      tagSoundSave.disabled = false;
    }
  }

  async function removeTagSoundBinding(key) {
    try {
      const result = await api.setTagSound({ key, sound: '' });
      if (!result || !result.ok) {
        tagSoundHint.textContent = t('sound.saveError');
        return;
      }
      if (tagSoundTagKey === key) tagSoundSoundId = '';
      applySoundUi(result);
      tagSoundHint.textContent = t('tagSound.removed');
    } catch (err) {
      tagSoundHint.textContent = t('sound.saveError');
    }
  }

  function flashPreview() {
    clearTimeout(previewTimer);
    soundPreviewBtn.classList.add('playing');
    previewTimer = setTimeout(() => soundPreviewBtn.classList.remove('playing'), 700);
  }

  async function previewSound(id) {
    if (!window.ppSound) {
      soundHint.textContent = t('sound.readError');
      return false;
    }
    if (window.ppSound) window.ppSound.stop();
    let dataUrl = null;
    const custom =
      soundInfo && Array.isArray(soundInfo.custom) ? soundInfo.custom.find((item) => item.id === id) : null;
    if (custom) {
      const data = await api.getSoundData(id);
      if (!data || data.error) {
        soundHint.textContent = soundErrorText(data && data.error);
        return false;
      }
      dataUrl = data.dataUrl;
    }
    if (soundInfo && soundInfo.value !== id) return false;
    try {
      flashPreview();
      const played = await window.ppSound.play(id, dataUrl, Number(soundVolume.value) / 100);
      if (custom && played === false) {
        soundHint.textContent = t('sound.readError');
        return false;
      }
      return true;
    } catch (err) {
      soundHint.textContent = t('sound.readError');
      return false;
    }
  }

  async function selectSound(id) {
    const custom =
      soundInfo && Array.isArray(soundInfo.custom) ? soundInfo.custom.find((item) => item.id === id) : null;
    if (custom && !custom.available) {
      soundHint.textContent = t('sound.missing');
      return;
    }
    try {
      const result = await api.setSound(id);
      if (!result || !result.ok) {
        soundHint.textContent = soundErrorText(result && result.reason);
        await loadSound();
        return;
      }
      applySoundUi(result);
      soundHint.textContent = t('sound.saved');
      await previewSound(result.value);
    } catch (err) {
      soundHint.textContent = t('sound.readError');
      await loadSound();
    }
  }

  function openSoundMenu() {
    if (!window.ppPicker || !ppPicker.openChoices || soundSelectBtn.disabled) return;
    if (window.ppSound) window.ppSound.stop();
    const items = BUILTIN_SOUNDS.map((item) => ({ value: item.id, label: t(item.key) }));
    for (const item of (soundInfo && soundInfo.custom) || []) {
      items.push({ value: item.id, label: item.name, remove: true });
    }
    const maxCustom = soundInfo && Number.isFinite(Number(soundInfo.maxCustom)) ? Number(soundInfo.maxCustom) : 5;
    if (!soundInfo || (soundInfo.custom || []).length < maxCustom) {
      items.push({ value: '__add', label: `+ ${t('sound.add')}` });
    }
    ppPicker.openChoices(
      soundSelectBtn,
      items,
      soundInfo ? soundInfo.selected : 'soft',
      (value) => {
        if (value === '__add') {
          chooseSoundFile();
          return;
        }
        selectSound(value);
      },
      {
        className: 'sound-picker',
        onRemove: removeSound,
        removeTitle: t('sound.remove')
      }
    );
  }

  async function chooseSoundFile() {
    if (window.ppSound) window.ppSound.stop();
    soundSelectBtn.disabled = true;
    soundPreviewBtn.disabled = true;
    try {
      const result = await api.chooseSound();
      if (!result) return;
      if (result.error) {
        soundHint.textContent = soundErrorText(result.error);
        return;
      }
      openSoundName(result);
    } catch (err) {
      soundHint.textContent = t('sound.saveError');
    } finally {
      soundSelectBtn.disabled = false;
      soundPreviewBtn.disabled = false;
    }
  }

  let lastFocusedBeforeSoundName = null;

  function openSoundName(result) {
    lastFocusedBeforeSoundName = document.activeElement;
    pendingSound = result;
    soundNameInput.value = result.suggestedName || '';
    soundNameHint.textContent = t('sound.nameHint');
    showOverlay(soundNameOverlay);
    setTimeout(() => {
      soundNameInput.focus();
      soundNameInput.select();
    }, 0);
  }

  function closeSoundName() {
    hideWithMotion(soundNameOverlay);
    pendingSound = null;
    soundNameInput.value = '';
    const previous = lastFocusedBeforeSoundName;
    lastFocusedBeforeSoundName = null;
    if (previous && previous.isConnected && typeof previous.focus === 'function') previous.focus();
  }

  async function saveSoundName() {
    if (!pendingSound) return;
    const name = soundNameInput.value.trim();
    if (!name) {
      soundNameHint.textContent = t('sound.nameRequired');
      soundNameInput.focus();
      return;
    }
    soundNameSave.disabled = true;
    try {
      const result = await api.addSound({ source: pendingSound.source, name });
      if (!result || result.error) {
        soundNameHint.textContent = soundErrorText(result && result.error);
        return;
      }
      closeSoundName();
      applySoundUi(result);
      soundHint.textContent = t('sound.added');
      await previewSound(result.value);
    } catch (err) {
      soundNameHint.textContent = t('sound.saveError');
    } finally {
      soundNameSave.disabled = false;
    }
  }

  async function removeSound(id) {
    if (window.ppSound) window.ppSound.stop();
    try {
      const result = await api.removeSound(id);
      if (!result || result.canceled) return;
      if (!result.ok) {
        soundHint.textContent = soundErrorText(result.reason);
        return;
      }
      applySoundUi(result);
      soundHint.textContent = t('sound.removed');
    } catch (err) {
      soundHint.textContent = t('sound.saveError');
    }
  }

  soundSelectBtn.addEventListener('click', openSoundMenu);
  soundPreviewBtn.addEventListener('click', () => {
    if (soundInfo) previewSound(soundInfo.selected);
  });
  soundVolume.addEventListener('input', () => {
    setSoundVolumeUi(soundVolume.value);
  });
  soundVolume.addEventListener('change', async () => {
    try {
      const result = await api.setSoundVolume(Number(soundVolume.value));
      if (result && result.ok) {
        applySoundUi(result);
      } else {
        await loadSound();
        soundHint.textContent = t('sound.saveError');
      }
    } catch (err) {
      await loadSound();
      soundHint.textContent = t('sound.saveError');
    }
  });
  tagSoundTagBtn.addEventListener('click', openTagSoundTagMenu);
  tagSoundSoundBtn.addEventListener('click', openTagSoundSoundMenu);
  tagSoundSave.addEventListener('click', saveTagSound);
  soundNameSave.addEventListener('click', saveSoundName);
  soundNameCancel.addEventListener('click', closeSoundName);
  soundNameInput.addEventListener('keydown', (event) => {
    if (event.key === 'Enter') {
      event.preventDefault();
      saveSoundName();
    } else if (event.key === 'Escape') {
      event.preventDefault();
      closeSoundName();
    }
  });
  soundNameOverlay.addEventListener('click', (event) => {
    if (event.target === soundNameOverlay) closeSoundName();
  });
  soundNameOverlay.addEventListener('keydown', (event) => {
    if (event.key !== 'Tab') return;
    const focusables = [...soundNameOverlay.querySelectorAll('button, input, [tabindex]:not([tabindex="-1"])')].filter(
      (element) => !element.hidden && element.offsetParent !== null
    );
    if (!focusables.length) return;
    const first = focusables[0];
    const last = focusables[focusables.length - 1];
    if (event.shiftKey && document.activeElement === first) {
      event.preventDefault();
      last.focus();
    } else if (!event.shiftKey && document.activeElement === last) {
      event.preventDefault();
      first.focus();
    }
  });
  document.addEventListener('keydown', (event) => {
    if (event.key === 'Escape' && !soundNameOverlay.hidden) closeSoundName();
  });
  if (window.i18n) {
    window.i18n.onLanguageChange(() => {
      if (soundInfo) applySoundUi(soundInfo);
      applyWidgetState(widgetState);
    });
  }

  function applyLanguageUi(language) {
    languageRow.querySelectorAll('.lang-card').forEach((button) => {
      button.classList.toggle('active', button.dataset.language === language);
    });
  }

  if (themeSelectBtn) {
    themeSelectBtn.addEventListener('click', () => {
      if (themeMenu && !themeMenu.hidden) closeThemeMenu();
      else openThemeMenu();
    });
    themeSelectBtn.addEventListener('keydown', (event) => {
      if (event.key === 'ArrowDown' || event.key === 'ArrowUp') {
        event.preventDefault();
        openThemeMenu();
      }
    });
  }

  if (themeMenu) {
    themeMenu.addEventListener('keydown', (event) => {
      const options = [...themeMenu.querySelectorAll('.theme-option')];
      if (!options.length) return;
      const index = options.indexOf(document.activeElement);
      if (event.key === 'ArrowDown' || event.key === 'ArrowUp') {
        event.preventDefault();
        const delta = event.key === 'ArrowDown' ? 1 : -1;
        const next = options[(index + delta + options.length) % options.length];
        if (next) next.focus();
      } else if (event.key === 'Escape') {
        event.preventDefault();
        closeThemeMenu();
        if (themeSelectBtn) themeSelectBtn.focus();
      }
    });
  }

  if (themePicker) {
    document.addEventListener('mousedown', (event) => {
      if (!themeMenu || themeMenu.hidden) return;
      if (themePicker.contains(event.target)) return;
      closeThemeMenu();
    });
  }

  languageRow.addEventListener('click', async (event) => {
    const button = event.target.closest('.lang-card');
    if (!button) return;
    const language = await api.setLanguage(button.dataset.language);
    if (window.i18n.getLanguage() !== language) window.i18n.setLanguage(language);
    applyLanguageUi(language);
  });

  function setSettingsOpen(open) {
    toggleCollapsible(settingsBody, open);
    settingsToggle.setAttribute('aria-expanded', String(open));
    settingsCard.classList.toggle('open', open);
    if (!open) closeThemeMenu();
    if (!open && window.ppSound) window.ppSound.stop();
    if (!open) closeSoundName();
  }

  settingsToggle.addEventListener('click', () => {
    setSettingsOpen(settingsBody.hidden);
  });

  setSettingsOpen(false);

  function setStatsOpen(open) {
    toggleCollapsible(statsBody, open);
    statsToggle.setAttribute('aria-expanded', String(open));
    statsCard.classList.toggle('open', open);
  }

  statsToggle.addEventListener('click', () => {
    setStatsOpen(statsBody.hidden);
  });

  setStatsOpen(false);

  let mcpInfo = null;
  let mcpOpen = false;
  let lastFocusedBeforeMcp = null;

  const MCP_CLIENTS = [
    { id: 'opencode', name: 'opencode' },
    { id: 'claude', name: 'Claude Desktop' },
    { id: 'cursor', name: 'Cursor' },
    { id: 'cline', name: 'Cline' },
    { id: 'generic', name: '' }
  ];

  function clientConfigPath(client, platformName) {
    if (client.id === 'opencode') return '~/.config/opencode/opencode.json';
    if (client.id === 'cursor') return '~/.cursor/mcp.json';
    if (client.id === 'claude') {
      if (platformName === 'darwin') return '~/Library/Application Support/Claude/claude_desktop_config.json';
      if (platformName === 'linux') return '~/.config/Claude/claude_desktop_config.json';
      return '%APPDATA%\\Claude\\claude_desktop_config.json';
    }
    if (client.id === 'cline') {
      if (platformName === 'darwin') {
        return '~/Library/Application Support/Code/User/globalStorage/saoudrizwan.claude-dev/settings/cline_mcp_settings.json';
      }
      if (platformName === 'linux') {
        return '~/.config/Code/User/globalStorage/saoudrizwan.claude-dev/settings/cline_mcp_settings.json';
      }
      return '%APPDATA%\\Code\\User\\globalStorage\\saoudrizwan.claude-dev\\settings\\cline_mcp_settings.json';
    }
    return '';
  }

  function buildMcpSnippet(clientId, info) {
    const packaged = !!(info && info.packaged);
    const exe = info ? info.exePath : '';
    const script = info ? info.mcpPath : '';
    if (clientId === 'opencode') {
      const server = packaged
        ? { type: 'local', command: [exe, script], environment: { ELECTRON_RUN_AS_NODE: '1' }, enabled: true }
        : { type: 'local', command: ['node', script], enabled: true };
      return JSON.stringify({ mcp: { gonow: server } }, null, 2);
    }
    const server = packaged
      ? { command: exe, args: [script], env: { ELECTRON_RUN_AS_NODE: '1' } }
      : { command: 'node', args: [script] };
    return JSON.stringify({ mcpServers: { gonow: server } }, null, 2);
  }

  function renderMcpClients() {
    mcpClients.replaceChildren();
    for (const client of MCP_CLIENTS) {
      const row = document.createElement('div');
      row.className = 'mcp-client';
      row.dataset.client = client.id;

      const head = document.createElement('button');
      head.type = 'button';
      head.className = 'mcp-client-head';

      const name = document.createElement('span');
      name.className = 'mcp-client-name';
      name.textContent = client.id === 'generic' ? t('mcp.generic') : client.name;

      const path = document.createElement('span');
      path.className = 'mcp-client-path';
      path.textContent =
        client.id === 'generic'
          ? t('mcp.genericPath')
          : t('mcp.configFile', { path: clientConfigPath(client, (mcpInfo && mcpInfo.platform) || 'win32') });

      const plus = document.createElement('span');
      plus.className = 'mcp-plus';
      plus.setAttribute('aria-hidden', 'true');

      head.append(name, path, plus);

      const body = document.createElement('div');
      body.className = 'mcp-client-body';
      body.hidden = true;

      const code = document.createElement('pre');
      code.className = 'mcp-code';
      code.textContent = buildMcpSnippet(client.id, mcpInfo);

      const actions = document.createElement('div');
      actions.className = 'mcp-actions';

      const copy = document.createElement('button');
      copy.type = 'button';
      copy.className = 'pixel-btn small mcp-copy';
      copy.textContent = t('mcp.copy');

      const copied = document.createElement('span');
      copied.className = 'hint mcp-copied';
      copied.hidden = true;
      copied.textContent = t('mcp.copied');

      copy.addEventListener('click', async () => {
        try {
          await api.copyText(code.textContent);
          copied.textContent = t('mcp.copied');
          copied.hidden = false;
          clearTimeout(row.copyTimer);
          row.copyTimer = setTimeout(() => {
            copied.hidden = true;
          }, 1600);
        } catch (err) {
          copied.textContent = t('mcp.copyFailed');
          copied.hidden = false;
        }
      });

      head.addEventListener('click', () => {
        const willOpen = body.hidden;
        mcpClients.querySelectorAll('.mcp-client').forEach((item) => {
          item.classList.remove('open');
          const itemBody = item.querySelector('.mcp-client-body');
          if (itemBody && !itemBody.hidden) toggleCollapsible(itemBody, false);
        });
        if (willOpen) {
          row.classList.add('open');
          toggleCollapsible(body, true);
        }
      });

      actions.append(copy, copied);
      body.append(code, actions);
      row.append(head, body);
      mcpClients.appendChild(row);
    }
    mcpMissing.hidden = !(mcpInfo && mcpInfo.mcpExists === false);
  }

  async function openMcpPanel() {
    lastFocusedBeforeMcp = document.activeElement;
    showOverlay(mcpOverlay);
    mcpOpen = true;
    try {
      mcpInfo = await api.getMcpInfo();
    } catch (err) {
      mcpInfo = null;
    }
    renderMcpClients();
    mcpClose.focus();
  }

  function closeMcpPanel() {
    hideWithMotion(mcpOverlay);
    mcpOpen = false;
    if (lastFocusedBeforeMcp && typeof lastFocusedBeforeMcp.focus === 'function') {
      lastFocusedBeforeMcp.focus();
    }
    lastFocusedBeforeMcp = null;
  }

  mcpBtn.addEventListener('click', openMcpPanel);
  mcpClose.addEventListener('click', closeMcpPanel);
  mcpOverlay.addEventListener('mousedown', (event) => {
    if (event.target === mcpOverlay) closeMcpPanel();
  });
  document.addEventListener(
    'keydown',
    (event) => {
      if (!mcpOpen || event.key !== 'Escape') return;
      event.preventDefault();
      event.stopPropagation();
      closeMcpPanel();
    },
    true
  );

  document.addEventListener(
    'keydown',
    (event) => {
      if (!mcpOpen || event.key !== 'Tab') return;
      const focusables = [
        ...mcpOverlay.querySelectorAll('button, input, select, textarea, [tabindex]:not([tabindex="-1"])')
      ].filter((element) => !element.hidden && element.offsetParent !== null);
      if (!focusables.length) return;
      const first = focusables[0];
      const last = focusables[focusables.length - 1];
      if (event.shiftKey && document.activeElement === first) {
        event.preventDefault();
        last.focus();
      } else if (!event.shiftKey && document.activeElement === last) {
        event.preventDefault();
        first.focus();
      }
    },
    true
  );

  let paletteOpen = false;
  let lastFocusedBeforePalette = null;
  let paletteResults = [];
  let paletteIndex = -1;

  function activateFilter(filter) {
    searchFilter = filter;
    searchQuery = '';
    searchInput.value = '';
    activeTag = null;
    searchTagMode = 'all';
    if (searchTagModeSelect) searchTagModeSelect.value = 'all';
    hideSearchTagMenu();
    hideSavedSearchMenu();
    syncSearchUi();
    render();
  }

  function paletteCommands() {
    const commands = [
      {
        id: 'new-task',
        label: t('palette.newTask'),
        keywords: 'new task add создать новая дело добавить',
        run: () => {
          resetAddMode(true);
          render();
          titleInput.focus();
          titleInput.scrollIntoView({ block: 'nearest', behavior: 'smooth' });
        }
      },
      {
        id: 'search',
        label: t('palette.search'),
        keywords: 'search find найти поиск задача',
        run: () => {
          clearSearch();
          render();
          searchInput.focus();
          searchInput.select();
          searchInput.scrollIntoView({ block: 'nearest', behavior: 'smooth' });
        }
      },
      {
        id: 'today',
        label: t('palette.today'),
        keywords: 'today сегодня день',
        run: () => {
          clearSearch();
          selectedDate = todayString();
          view = 'day';
          render();
        }
      },
      {
        id: 'week',
        label: t('palette.week'),
        keywords: 'week неделя',
        run: () => {
          clearSearch();
          selectedDate = todayString();
          view = 'week';
          render();
        }
      },
      {
        id: 'month',
        label: t('palette.month'),
        keywords: 'month месяц календарь',
        run: () => {
          clearSearch();
          selectedDate = todayString();
          view = 'month';
          render();
        }
      },
      {
        id: 'filter-active',
        label: t('palette.active'),
        keywords: 'active активные фильтр',
        run: () => activateFilter('active')
      },
      {
        id: 'filter-done',
        label: t('palette.done'),
        keywords: 'done completed выполненные готовые',
        run: () => activateFilter('done')
      },
      {
        id: 'filter-archived',
        label: t('palette.archive'),
        keywords: 'archive архив',
        run: () => activateFilter('archived')
      },
      {
        id: 'stats',
        label: t('palette.stats'),
        keywords: 'stats statistics статистика',
        run: () => {
          setStatsOpen(true);
          statsCard.scrollIntoView({ block: 'start', behavior: 'smooth' });
        }
      },
      {
        id: 'settings',
        label: t('palette.settings'),
        keywords: 'settings настройки',
        run: () => {
          setSettingsOpen(true);
          settingsCard.scrollIntoView({ block: 'start', behavior: 'smooth' });
        }
      },
      {
        id: 'mcp',
        label: t('palette.mcp'),
        keywords: 'mcp ai connect подключить агент',
        run: () => openMcpPanel()
      },
      {
        id: 'export',
        label: t('palette.export'),
        keywords: 'export экспорт json',
        run: () => exportBtn.click()
      },
      {
        id: 'import',
        label: t('palette.import'),
        keywords: 'import импорт json',
        run: () => importBtn.click()
      },
      {
        id: 'folder',
        label: t('palette.folder'),
        keywords: 'folder data папка данные',
        run: () => api.openDataFolder()
      }
    ];

    for (const value of THEME_VALUES) {
      const name = t(`theme.${value}`);
      commands.push({
        id: `theme-${value}`,
        label: t('palette.theme', { name }),
        keywords: `theme тема ${value} ${name}`,
        run: async () => {
          const theme = await api.setTheme(value);
          applyTheme(theme);
        }
      });
    }

    for (const button of languageRow.querySelectorAll('.lang-card')) {
      const value = button.dataset.language;
      const name = t(`language.${value}`);
      commands.push({
        id: `language-${value}`,
        label: t('palette.language', { name }),
        keywords: `language язык locale ${value} ${name}`,
        run: async () => {
          const language = await api.setLanguage(value);
          if (window.i18n.getLanguage() !== language) window.i18n.setLanguage(language);
          applyLanguageUi(language);
        }
      });
    }

    return commands;
  }

  function fuzzyScore(text, query) {
    if (!query) return 0;
    const hay = String(text || '').toLowerCase();
    const needle = String(query || '').toLowerCase();
    const direct = hay.indexOf(needle);
    if (direct !== -1) return 1000 - direct;
    let from = 0;
    let streak = 0;
    let score = 0;
    for (const char of needle) {
      const index = hay.indexOf(char, from);
      if (index === -1) return -1;
      score += 1;
      if (index === from) {
        streak += 1;
        score += streak;
      } else {
        streak = 0;
      }
      from = index + 1;
    }
    return score;
  }

  function setPaletteActive(index) {
    if (!paletteResults.length) {
      paletteIndex = -1;
      paletteInput.setAttribute('aria-activedescendant', '');
      return;
    }
    paletteIndex = ((index % paletteResults.length) + paletteResults.length) % paletteResults.length;
    const items = [...paletteList.children];
    items.forEach((item, itemIndex) => {
      const active = itemIndex === paletteIndex;
      item.classList.toggle('active', active);
      item.setAttribute('aria-selected', active ? 'true' : 'false');
    });
    const activeItem = items[paletteIndex];
    if (activeItem) {
      activeItem.scrollIntoView({ block: 'nearest' });
      paletteInput.setAttribute('aria-activedescendant', activeItem.id);
    }
  }

  function renderPalette() {
    const query = paletteInput.value.trim();
    const commands = paletteCommands();
    const scored = commands
      .map((command, order) => ({
        command,
        order,
        score: fuzzyScore(`${command.label} ${command.keywords || ''} ${command.id}`, query)
      }))
      .filter((item) => item.score >= 0)
      .sort((a, b) => b.score - a.score || a.order - b.order);
    paletteResults = scored.map((item) => item.command);
    paletteList.replaceChildren();

    if (!paletteResults.length) {
      const empty = document.createElement('li');
      empty.className = 'palette-empty';
      empty.setAttribute('role', 'presentation');
      empty.textContent = t('palette.empty');
      paletteList.appendChild(empty);
      paletteIndex = -1;
      paletteInput.setAttribute('aria-activedescendant', '');
      return;
    }

    paletteResults.forEach((command, index) => {
      const item = document.createElement('li');
      item.className = 'palette-item';
      item.style.setProperty('--i', String(Math.min(index, 12)));
      item.id = `palette-option-${index}`;
      item.setAttribute('role', 'option');
      item.setAttribute('aria-selected', 'false');
      const label = document.createElement('span');
      label.className = 'palette-label';
      label.textContent = command.label;
      item.appendChild(label);
      item.addEventListener('mousedown', (event) => event.preventDefault());
      item.addEventListener('mousemove', () => setPaletteActive(index));
      item.addEventListener('click', () => runPaletteCommand(command));
      paletteList.appendChild(item);
    });
    setPaletteActive(0);
  }

  function openPalette() {
    if (activeHotkeyCapture) return;
    if (paletteOpen) {
      paletteInput.focus();
      return;
    }
    if (mcpOpen) closeMcpPanel();
    lastFocusedBeforePalette = document.activeElement;
    paletteOpen = true;
    showOverlay(paletteOverlay);
    paletteInput.value = '';
    paletteInput.setAttribute('aria-expanded', 'true');
    renderPalette();
    paletteInput.focus();
  }

  function closePalette() {
    if (!paletteOpen) return;
    paletteOpen = false;
    hideWithMotion(paletteOverlay);
    paletteInput.setAttribute('aria-expanded', 'false');
    paletteInput.setAttribute('aria-activedescendant', '');
    paletteInput.value = '';
    const previous = lastFocusedBeforePalette;
    lastFocusedBeforePalette = null;
    if (previous && previous.isConnected && typeof previous.focus === 'function') previous.focus();
  }

  async function runPaletteCommand(command) {
    if (!command) return;
    closePalette();
    try {
      await command.run();
    } catch (err) {
      console.error('[palette] command failed:', err);
    }
  }

  paletteInput.addEventListener('input', renderPalette);
  paletteOverlay.addEventListener('mousedown', (event) => {
    if (event.target === paletteOverlay) closePalette();
  });

  document.addEventListener(
    'keydown',
    (event) => {
      if ((event.ctrlKey || event.metaKey) && !event.altKey && String(event.key).toLowerCase() === 'k') {
        if (activeHotkeyCapture) return;
        event.preventDefault();
        event.stopPropagation();
        if (paletteOpen) closePalette();
        else openPalette();
        return;
      }
      if (!paletteOpen || event.isComposing) return;
      if (event.key === 'Escape') {
        event.preventDefault();
        event.stopPropagation();
        closePalette();
        return;
      }
      if (event.key === 'ArrowDown' || event.key === 'ArrowUp') {
        event.preventDefault();
        event.stopPropagation();
        setPaletteActive(paletteIndex + (event.key === 'ArrowDown' ? 1 : -1));
        return;
      }
      if (event.key === 'Enter') {
        event.preventDefault();
        event.stopPropagation();
        runPaletteCommand(paletteResults[paletteIndex]);
        return;
      }
      if (event.key === 'Tab') {
        event.preventDefault();
        event.stopPropagation();
        paletteInput.focus();
      }
    },
    true
  );

  logoChooseBtn.addEventListener('click', async () => {
    logoChooseBtn.disabled = true;
    try {
      const result = await api.chooseLogo();
      if (result && typeof result === 'object' && result.error) {
        logoHint.textContent = result.error === 'read' ? t('logo.readError') : t('logo.saveError');
      } else if (typeof result === 'string' && result.length) {
        applyLogo(result);
        logoHint.textContent = t('logo.updated');
      }
    } finally {
      logoChooseBtn.disabled = false;
    }
  });

  logoResetBtn.addEventListener('click', async () => {
    const result = await api.resetLogo();
    applyLogo(result);
    logoHint.textContent = t('logo.default');
  });

  let activeHotkeyCapture = null;
  let savingHotkey = false;

  function acceleratorFromEvent(event) {
    const parts = [];
    if (event.ctrlKey) parts.push('Ctrl');
    if (event.altKey) parts.push('Alt');
    if (event.shiftKey) parts.push('Shift');
    if (event.metaKey) parts.push('Super');
    if (event.key === 'Control' || event.key === 'Alt' || event.key === 'Shift' || event.key === 'Meta') return '';
    let name = '';
    const code = event.code || '';
    if (/^Key[A-Z]$/.test(code)) name = code.slice(3);
    else if (/^Digit[0-9]$/.test(code)) name = code.slice(5);
    else if (/^Numpad[0-9]$/.test(code)) name = code.slice(6);
    else if (/^F([1-9]|1[0-9]|2[0-4])$/.test(event.key)) name = event.key;
    else if (code === 'Space') name = 'Space';
    else if (code === 'Tab') name = 'Tab';
    else if (code === 'Enter' || code === 'NumpadEnter') name = 'Enter';
    else if (code === 'Backspace') name = 'Backspace';
    else if (code === 'Delete') name = 'Delete';
    else if (code === 'Home') name = 'Home';
    else if (code === 'End') name = 'End';
    else if (code === 'PageUp') name = 'PageUp';
    else if (code === 'PageDown') name = 'PageDown';
    else if (code === 'Insert') name = 'Insert';
    else if (code === 'ArrowUp') name = 'Up';
    else if (code === 'ArrowDown') name = 'Down';
    else if (code === 'ArrowLeft') name = 'Left';
    else if (code === 'ArrowRight') name = 'Right';
    else if (/^[A-Za-z0-9]$/.test(event.key)) name = event.key.toUpperCase();
    if (!name || !parts.length) return '';
    return `${parts.join('+')}+${name}`;
  }

  function hotkeyField(kind) {
    if (kind === 'planner') {
      return { kind, input: hotkeyInput, hint: hotkeyHint, hintKey: 'hotkey.hint', reset: hotkeyResetBtn };
    }
    return {
      kind,
      input: quickHotkeyInput,
      hint: quickHotkeyHint,
      hintKey: 'hotkey.quickHint',
      reset: quickHotkeyResetBtn
    };
  }

  function setHotkeyField(field, entry) {
    const value = entry && entry.value ? entry.value : '';
    field.input.value = entry && entry.display ? entry.display : '';
    field.input.placeholder = t('hotkey.none');
    field.input.title = t('hotkey.changeTitle');
    field.hint.textContent = value && entry && entry.registered === false ? t('hotkey.failed') : t(field.hintKey);
  }

  async function loadHotkeys() {
    const info = await api.getHotkeys();
    setHotkeyField(hotkeyField('planner'), info.planner);
    setHotkeyField(hotkeyField('quick'), info.quick);
  }

  function setCapturing(field, on) {
    field.input.classList.toggle('capturing', on);
    if (on) activeHotkeyCapture = field;
    else if (activeHotkeyCapture === field) activeHotkeyCapture = null;
  }

  async function cancelHotkeyCapture() {
    const field = activeHotkeyCapture;
    if (!field) return;
    setCapturing(field, false);
    try {
      await api.resumeHotkeys();
    } catch (err) {
      // ignore
    }
    if (!activeHotkeyCapture) {
      try {
        await loadHotkeys();
      } catch (err) {
        // ignore
      }
    }
  }

  async function startHotkeyCapture(kind) {
    if (savingHotkey) return;
    if (activeHotkeyCapture) {
      if (activeHotkeyCapture.kind === kind) return;
      await cancelHotkeyCapture();
    }
    const field = hotkeyField(kind);
    setCapturing(field, true);
    field.hint.textContent = t('hotkey.press');
    try {
      await api.pauseHotkeys();
    } catch (err) {
      setCapturing(field, false);
      field.hint.textContent = t('hotkey.failed');
    }
  }

  function hotkeyFailureText(result) {
    if (result && result.reason === 'duplicate') return t('hotkey.duplicate');
    if (result && result.reason === 'invalid') return t('hotkey.invalid');
    return t('hotkey.failed');
  }

  async function applyHotkeyResult(result, kind) {
    const field = hotkeyField(kind);
    await loadHotkeys();
    if (result && result.ok) {
      field.hint.textContent = t('hotkey.saved');
      return true;
    }
    field.hint.textContent = hotkeyFailureText(result);
    return false;
  }

  function setupHotkeyField(kind) {
    const field = hotkeyField(kind);
    field.input.addEventListener('click', () => {
      startHotkeyCapture(kind);
    });
    field.input.addEventListener('blur', () => {
      cancelHotkeyCapture();
    });
    field.reset.addEventListener('click', async () => {
      if (savingHotkey) return;
      if (activeHotkeyCapture) await cancelHotkeyCapture();
      savingHotkey = true;
      field.reset.disabled = true;
      try {
        const result = await api.resetHotkey(kind);
        const ok = await applyHotkeyResult(result, kind);
        if (ok) field.hint.textContent = t('hotkey.resetDone');
      } catch (err) {
        await loadHotkeys();
        field.hint.textContent = t('hotkey.failed');
      } finally {
        field.reset.disabled = false;
        savingHotkey = false;
      }
    });
  }

  setupHotkeyField('planner');
  setupHotkeyField('quick');

  window.addEventListener('keydown', async (event) => {
    if (!activeHotkeyCapture) return;
    event.preventDefault();
    event.stopPropagation();
    if (event.key === 'Escape') {
      await cancelHotkeyCapture();
      return;
    }
    const accel = acceleratorFromEvent(event);
    if (!accel) {
      activeHotkeyCapture.hint.textContent = t('hotkey.press');
      return;
    }
    const field = activeHotkeyCapture;
    setCapturing(field, false);
    savingHotkey = true;
    try {
      const result = await api.setHotkey(field.kind, accel);
      await applyHotkeyResult(result, field.kind);
    } catch (err) {
      try {
        await api.resumeHotkeys();
      } catch (inner) {
        // ignore
      }
      await loadHotkeys();
      field.hint.textContent = t('hotkey.failed');
    } finally {
      savingHotkey = false;
    }
  });

  window.addEventListener('blur', () => {
    cancelHotkeyCapture();
  });

  function isTypingTarget(target) {
    if (!target) return false;
    const tag = target.tagName;
    return tag === 'INPUT' || tag === 'TEXTAREA' || tag === 'SELECT' || target.isContentEditable;
  }

  function visibleTaskRows() {
    return [...document.querySelectorAll('.day-item')].filter((row) => row.offsetParent !== null);
  }

  function focusTaskRow(delta) {
    const rows = visibleTaskRows();
    if (!rows.length) return;
    const current =
      document.activeElement && document.activeElement.closest ? document.activeElement.closest('.day-item') : null;
    let index = current ? rows.indexOf(current) : -1;
    if (index < 0) index = delta > 0 ? -1 : 0;
    const next = rows[Math.min(rows.length - 1, Math.max(0, index + delta))];
    if (next) next.focus();
  }

  document.addEventListener('keydown', (event) => {
    if (paletteOpen || mcpOpen) return;
    if (isTypingTarget(event.target)) return;

    if (!event.ctrlKey && !event.metaKey && !event.altKey) {
      if (event.code === 'Digit1') {
        event.preventDefault();
        setView('day');
        return;
      }
      if (event.code === 'Digit2') {
        event.preventDefault();
        setView('week');
        return;
      }
      if (event.code === 'Digit3') {
        event.preventDefault();
        setView('month');
        return;
      }
      if (event.code === 'KeyT') {
        event.preventDefault();
        clearSearch();
        selectedDate = todayString();
        render();
        return;
      }
    }

    if ((event.ctrlKey || event.metaKey) && (event.key === 'f' || event.key === 'F')) {
      event.preventDefault();
      searchInput.focus();
      searchInput.select();
      return;
    }
    if ((event.ctrlKey || event.metaKey) && (event.key === 'n' || event.key === 'N')) {
      event.preventDefault();
      titleInput.focus();
      titleInput.scrollIntoView({ block: 'nearest' });
      return;
    }
    if (event.key === '/') {
      event.preventDefault();
      searchInput.focus();
      searchInput.select();
      return;
    }
    if (event.key === 'n' || event.key === 'N') {
      event.preventDefault();
      titleInput.focus();
      titleInput.scrollIntoView({ block: 'nearest' });
      return;
    }
    if (event.key === 'Escape') {
      if (isSearchActive()) {
        event.preventDefault();
        clearSearch();
        render();
      }
      return;
    }

    const row =
      document.activeElement && document.activeElement.closest ? document.activeElement.closest('.day-item') : null;
    if (!row) return;

    if (event.key === 'ArrowDown' || event.key === 'ArrowUp') {
      event.preventDefault();
      focusTaskRow(event.key === 'ArrowDown' ? 1 : -1);
    } else if (event.key === ' ' || event.key === 'Spacebar') {
      event.preventDefault();
      const check = row.querySelector('.checkbox');
      if (check) check.click();
    } else if (event.key === 'Enter') {
      event.preventDefault();
      const edit = row.querySelector('.edit-btn');
      if (edit) edit.click();
    } else if (event.key === 'Delete' || event.key === 'Backspace') {
      event.preventDefault();
      const del = row.querySelector('.del-btn');
      if (del) del.click();
    }
  });

  window.i18n.onLanguageChange((language) => {
    applyLanguageUi(language);
    applyTheme(document.documentElement.dataset.theme);
    logoHint.textContent = t('logo.hint');
    if (mcpClients.childElementCount) renderMcpClients();
    setRepeat(repeatInput.value);
    if (editingId) {
      addCardTitle.textContent = t('edit.title');
      addSubmit.textContent = t('button.save');
    }
    if (!activeHotkeyCapture) loadHotkeys();
    updateMaxButton(btnMax.classList.contains('restore'));
    cleanupHint.textContent = t('cleanup.hint');
    if (overdueHint) overdueHint.textContent = t('overdue.hint');
    if (templateSaveBtn) templateSaveBtn.textContent = t('template.save');
    if (saveSearchBtn) saveSearchBtn.textContent = t('savedSearch.save');
    renderTemplateOptions();
    renderSavedSearches();
    syncSearchUi();
    if (lastUpdateState) applyUpdateState(lastUpdateState);
    refresh();
    loadInfo();
    loadCleanup();
    loadOverdue();
    renderSnoozePresets();
    loadSound();
  });

  api.onThemeChanged((theme) => applyTheme(theme));
  if (api.onEditTask) api.onEditTask((taskId) => requestTaskEdit(taskId));

  api.getTheme().then((theme) => applyTheme(theme));
  api.getLogo().then((logo) => applyLogo(logo));
  applyLanguageUi(window.i18n.getLanguage());
  loadHotkeys();
  loadTemplates();
  loadSavedSearches();
  growNote();
})();
