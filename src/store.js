const fs = require('node:fs');
const path = require('node:path');
const crypto = require('node:crypto');
const {
  DEFAULT_REMINDER_TIME,
  RECURRENCES,
  MAX_TAG_LENGTH,
  MAX_SNOOZE_MINUTES,
  todayString,
  isDateString,
  isTimeString,
  normalizeInterval,
  normalizeRecurrenceDay,
  sanitizeTags,
  normalizeNewTask,
  applyTaskUpdate,
  applyTaskCompletion
} = require('./task-core');

const MAX_CUSTOM_SOUNDS = 5;
const MAX_TAG_SOUNDS = 100;
const MAX_TASK_TEMPLATES = 30;
const MAX_SAVED_SEARCHES = 20;
const SEARCH_FILTERS = new Set(['all', 'active', 'done', 'archived', 'important', 'undated', 'overdue', 'today']);
const VALID_THEMES = new Set(['peach', 'mint', 'sky', 'lavender', 'night', 'mono', 'warm', 'ocean', 'garden']);
const VALID_LANGUAGES = new Set(['ru', 'en']);
const BUILTIN_SOUND_IDS = new Set(['soft', 'pixel', 'bell', 'pulse', 'chime', 'click']);
const SCHEMA_VERSION = 3;

function sanitizeCustomSounds(value) {
  if (!Array.isArray(value)) return [];
  const result = [];
  const seen = new Set();
  for (const item of value) {
    if (!item || typeof item !== 'object') continue;
    const id = typeof item.id === 'string' ? item.id.trim() : '';
    const file = typeof item.file === 'string' ? item.file.trim() : '';
    if (!/^custom-[a-z0-9-]+$/i.test(id) || !/^custom-[a-z0-9-]+\.(mp3|wav|ogg|m4a)$/i.test(file)) continue;
    if (seen.has(id)) continue;
    seen.add(id);
    const name =
      String(item.name || '')
        .trim()
        .replace(/\s+/g, ' ')
        .slice(0, 40) || 'Свой звук';
    result.push({ id, name, file });
    if (result.length >= MAX_CUSTOM_SOUNDS) break;
  }
  return result;
}

function sanitizeTagSounds(value, customSounds) {
  if (!value || typeof value !== 'object' || Array.isArray(value)) return {};
  const customIds = new Set((customSounds || []).map((item) => item.id));
  const result = {};
  let count = 0;
  for (const rawKey of Object.keys(value)) {
    const sound = typeof value[rawKey] === 'string' ? value[rawKey].trim() : '';
    if (!sound || (!BUILTIN_SOUND_IDS.has(sound) && !customIds.has(sound))) continue;
    let key;
    if (rawKey === 'important') {
      key = rawKey;
    } else if (rawKey.startsWith('tag:')) {
      const tag = rawKey.slice(4).trim().toLowerCase().replace(/\s+/g, ' ');
      if (!tag || tag.length > MAX_TAG_LENGTH) continue;
      key = `tag:${tag}`;
    } else {
      continue;
    }
    if (Object.prototype.hasOwnProperty.call(result, key)) continue;
    result[key] = sound;
    count += 1;
    if (count >= MAX_TAG_SOUNDS) break;
  }
  return result;
}

function normalizeVolume(value) {
  const number = Number(value);
  if (!Number.isFinite(number)) return 80;
  return Math.min(100, Math.max(0, Math.round(number)));
}

const DEFAULT_OVERDUE_COLORS = Object.freeze({
  blue: '#3b82f6',
  orange: '#f59e0b',
  red: '#dc2626'
});

const DEFAULT_SNOOZE_PRESETS = Object.freeze([10]);
const MAX_SNOOZE_PRESETS = 8;

function normalizeSnoozePresets(value) {
  if (!Array.isArray(value)) return DEFAULT_SNOOZE_PRESETS.slice();
  const result = [];
  for (const item of value) {
    const number = Number(item);
    if (!Number.isFinite(number)) continue;
    const minutes = Math.min(MAX_SNOOZE_MINUTES, Math.max(1, Math.round(number)));
    if (result.includes(minutes)) continue;
    result.push(minutes);
    if (result.length >= MAX_SNOOZE_PRESETS) break;
  }
  return result.length ? result : [10];
}

function normalizeOverdueColor(value, fallback) {
  const text = typeof value === 'string' ? value.trim() : '';
  return /^#[0-9a-f]{6}$/i.test(text) ? text.toLowerCase() : fallback;
}

function normalizeOpacity(value) {
  const number = Number(value);
  if (!Number.isFinite(number)) return 100;
  return Math.min(100, Math.max(30, Math.round(number)));
}

function normalizeAppearanceSettings(raw) {
  const source = raw && typeof raw === 'object' ? raw : {};
  return {
    fontFamily: typeof source.fontFamily === 'string' ? source.fontFamily.trim().slice(0, 80) : '',
    widgetOpacity: normalizeOpacity(source.widgetOpacity),
    quickOpacity: normalizeOpacity(source.quickOpacity)
  };
}

function normalizeOverdueSettings(raw) {
  const source = raw && typeof raw === 'object' ? raw : {};
  const colors = source.overdueColors && typeof source.overdueColors === 'object' ? source.overdueColors : {};
  return {
    overdueHighlight: source.overdueHighlight !== false,
    overdueColors: {
      blue: normalizeOverdueColor(colors.blue, DEFAULT_OVERDUE_COLORS.blue),
      orange: normalizeOverdueColor(colors.orange, DEFAULT_OVERDUE_COLORS.orange),
      red: normalizeOverdueColor(colors.red, DEFAULT_OVERDUE_COLORS.red)
    }
  };
}

function normalizeTaskTemplate(raw) {
  if (!raw || typeof raw !== 'object') return null;
  const title = String(raw.title || '')
    .trim()
    .slice(0, 140);
  if (!title) return null;
  const name =
    String(raw.name || title)
      .trim()
      .replace(/\s+/g, ' ')
      .slice(0, 60) || title.slice(0, 60);
  const id = typeof raw.id === 'string' && /^tpl-[a-z0-9-]+$/i.test(raw.id) ? raw.id : `tpl-${crypto.randomUUID()}`;
  const recurrence = RECURRENCES.has(raw.recurrence) ? raw.recurrence : 'none';
  const recurrenceInterval = recurrence === 'everyN' ? normalizeInterval(raw.recurrenceInterval) : null;
  const recurrenceDay = recurrence === 'monthly' ? normalizeRecurrenceDay(raw.recurrenceDay, raw.date || null) : null;
  return {
    id,
    name,
    title,
    note: String(raw.note || '')
      .trim()
      .slice(0, 1000),
    time: isTimeString(raw.time) ? raw.time : null,
    recurrence,
    recurrenceInterval,
    recurrenceDay,
    notify: raw.notify !== false,
    important: !!raw.important,
    tags: sanitizeTags(raw.tags),
    createdAt: typeof raw.createdAt === 'string' && raw.createdAt ? raw.createdAt : new Date().toISOString()
  };
}

function sanitizeTaskTemplates(value) {
  if (!Array.isArray(value)) return [];
  const result = [];
  const seen = new Set();
  for (const raw of value) {
    const item = normalizeTaskTemplate(raw);
    if (!item || seen.has(item.id)) continue;
    seen.add(item.id);
    result.push(item);
    if (result.length >= MAX_TASK_TEMPLATES) break;
  }
  return result;
}

function normalizeSavedSearch(raw) {
  if (!raw || typeof raw !== 'object') return null;
  const query = String(raw.query || '')
    .trim()
    .slice(0, 200);
  const filter = SEARCH_FILTERS.has(raw.filter) ? raw.filter : 'all';
  const tagMode = raw.tagMode === 'any' ? 'any' : 'all';
  const activeTag =
    typeof raw.activeTag === 'string' && raw.activeTag.trim() ? raw.activeTag.trim().slice(0, 24) : null;
  if (!query && filter === 'all' && !activeTag) return null;
  let name =
    String(raw.name || '')
      .trim()
      .replace(/\s+/g, ' ')
      .slice(0, 60) ||
    query ||
    filter;
  if (!name) name = 'Search';
  const id = /^srch-[a-z0-9-]+$/i.test(raw.id) ? raw.id : `srch-${crypto.randomUUID()}`;
  return {
    id,
    name,
    query,
    filter,
    tagMode,
    activeTag,
    createdAt: typeof raw.createdAt === 'string' && raw.createdAt ? raw.createdAt : new Date().toISOString()
  };
}

function sanitizeSavedSearches(value) {
  if (!Array.isArray(value)) return [];
  const result = [];
  const seen = new Set();
  for (const raw of value) {
    const item = normalizeSavedSearch(raw);
    if (!item || seen.has(item.id)) continue;
    seen.add(item.id);
    result.push(item);
    if (result.length >= MAX_SAVED_SEARCHES) break;
  }
  return result;
}

class Store {
  constructor(dir) {
    this.dir = dir;
    this.file = path.join(dir, 'pixel-planner.json');
    this.backupDir = path.join(dir, 'backups');
    this.data = this.load();
    this.saveTimer = null;
    this.retryTimer = null;
    this.saveRetryCount = 0;
    this.saveError = null;
    this.savePromise = null;
    this.saveQueued = false;
    this.saveVersion = 0;
  }

  load() {
    const base = {
      tasks: [],
      settings: {
        autostart: true,
        widgetPos: null,
        widgetSize: null,
        theme: 'peach',
        customLogo: null,
        notificationSound: 'soft',
        notificationVolume: 80,
        notificationTagSounds: {},
        customSounds: [],
        customSound: null,
        language: 'ru',
        hotkey: 'Alt+Shift+Q',
        quickHotkey: 'CommandOrControl+Alt+Space',
        openPlannerOnStart: true,
        autoCleanupDone: 'never',
        widgetAlwaysOnTop: false,
        hiddenTags: [],
        overdueHighlight: true,
        overdueColors: { blue: '#3b82f6', orange: '#f59e0b', red: '#dc2626' },
        fontFamily: '',
        widgetOpacity: 100,
        quickOpacity: 100,
        snoozePresets: DEFAULT_SNOOZE_PRESETS.slice(),
        taskTemplates: [],
        savedSearches: []
      }
    };
    const parsed = this.readStoreFile();
    if (parsed && typeof parsed === 'object') {
      base.tasks = Array.isArray(parsed.tasks) ? parsed.tasks.map(normalizeTask) : [];
      base.settings = { ...base.settings, ...(parsed.settings || {}) };
    }
    if (!Array.isArray(base.settings.hiddenTags)) base.settings.hiddenTags = [];
    base.settings.customSounds = sanitizeCustomSounds(base.settings.customSounds);
    base.settings.notificationVolume = normalizeVolume(base.settings.notificationVolume);
    const legacyFile = typeof base.settings.customSound === 'string' ? base.settings.customSound.trim() : '';
    if (/^custom-sound\.(mp3|wav|ogg|m4a)$/i.test(legacyFile)) {
      const existing = base.settings.customSounds.find((item) => item.file === legacyFile);
      if (!existing && base.settings.customSounds.length < MAX_CUSTOM_SOUNDS) {
        base.settings.customSounds.push({ id: 'custom-legacy', name: 'Свой звук', file: legacyFile });
      }
    }
    if (base.settings.notificationSound === 'custom') {
      const existing = legacyFile ? base.settings.customSounds.find((item) => item.file === legacyFile) : null;
      base.settings.notificationSound = existing ? existing.id : 'soft';
    }
    base.settings.notificationTagSounds = sanitizeTagSounds(
      base.settings.notificationTagSounds,
      base.settings.customSounds
    );
    base.settings.customSound = null;
    Object.assign(base.settings, normalizeOverdueSettings(base.settings));
    Object.assign(base.settings, normalizeAppearanceSettings(base.settings));
    base.settings.snoozePresets = normalizeSnoozePresets(base.settings.snoozePresets);
    base.settings.taskTemplates = sanitizeTaskTemplates(base.settings.taskTemplates);
    base.settings.savedSearches = sanitizeSavedSearches(base.settings.savedSearches);
    base.schemaVersion = SCHEMA_VERSION;
    return base;
  }

  readStoreFile() {
    try {
      return JSON.parse(fs.readFileSync(this.file, 'utf8'));
    } catch (err) {
      if (err.code === 'ENOENT') return null;
      console.error('[store] load failed:', err.message);
      this.quarantineCorrupt();
      const fromBak = tryReadJson(`${this.file}.bak`);
      if (fromBak) {
        console.error('[store] recovered from backup');
        return fromBak;
      }
      const newest = this.newestBackup();
      if (newest) {
        const fromDaily = tryReadJson(newest);
        if (fromDaily) {
          console.error(`[store] recovered from ${newest}`);
          return fromDaily;
        }
      }
      return null;
    }
  }

  quarantineCorrupt() {
    try {
      if (!fs.existsSync(this.file)) return;
      const stamp = new Date().toISOString().replace(/[:.]/g, '-');
      fs.copyFileSync(this.file, `${this.file}.corrupt-${stamp}.json`);
    } catch (err) {
      // ignore
    }
  }

  newestBackup() {
    try {
      const files = fs
        .readdirSync(this.backupDir)
        .filter((name) => /^pixel-planner-\d{4}-\d{2}-\d{2}\.json$/.test(name))
        .sort();
      if (!files.length) return null;
      return path.join(this.backupDir, files[files.length - 1]);
    } catch (err) {
      return null;
    }
  }

  scheduleSave() {
    this.saveVersion += 1;
    clearTimeout(this.saveTimer);
    this.saveTimer = setTimeout(() => {
      this.saveTimer = null;
      this.saveAsync();
    }, 300);
  }

  async saveAsync() {
    if (this.savePromise) {
      this.saveQueued = true;
      return this.savePromise;
    }
    const version = this.saveVersion;
    const payload = JSON.stringify(this.data);
    const tmp = `${this.file}.tmp-async`;
    this.savePromise = (async () => {
      try {
        await fs.promises.mkdir(path.dirname(this.file), { recursive: true });
        await fs.promises.writeFile(tmp, payload, 'utf8');
        if (version !== this.saveVersion) {
          try {
            fs.unlinkSync(tmp);
          } catch (inner) {
            // ignore
          }
          return true;
        }
        fs.renameSync(tmp, this.file);
        this.saveError = null;
        this.saveRetryCount = 0;
        return true;
      } catch (err) {
        console.error('[store] atomic save failed:', err.message);
        try {
          fs.unlinkSync(tmp);
        } catch (inner) {
          // ignore
        }
        this.saveError = err;
        this.scheduleRetrySave();
        return false;
      } finally {
        this.savePromise = null;
        if (this.saveQueued) {
          this.saveQueued = false;
          this.scheduleSave();
        }
      }
    })();
    return this.savePromise;
  }

  saveNow() {
    clearTimeout(this.saveTimer);
    this.saveTimer = null;
    this.saveVersion += 1;
    const payload = JSON.stringify(this.data, null, 2);
    const tmp = `${this.file}.tmp`;
    try {
      fs.mkdirSync(path.dirname(this.file), { recursive: true });
      const fd = fs.openSync(tmp, 'w');
      try {
        fs.writeFileSync(fd, payload, 'utf8');
        fs.fsyncSync(fd);
      } finally {
        fs.closeSync(fd);
      }
      fs.renameSync(tmp, this.file);
      this.saveError = null;
      this.saveRetryCount = 0;
      return true;
    } catch (err) {
      console.error('[store] atomic save failed:', err.message);
      try {
        fs.unlinkSync(tmp);
      } catch (inner) {
        // ignore
      }
    }
    try {
      fs.writeFileSync(this.file, payload, 'utf8');
      this.saveError = null;
      this.saveRetryCount = 0;
      return true;
    } catch (err) {
      console.error('[store] fallback save failed:', err.message);
      this.saveError = err;
      this.scheduleRetrySave();
      return false;
    }
  }

  scheduleRetrySave() {
    if (this.retryTimer) return;
    const attempt = (this.saveRetryCount || 0) + 1;
    this.saveRetryCount = attempt;
    if (attempt > 5) return;
    this.retryTimer = setTimeout(
      () => {
        this.retryTimer = null;
        this.saveAsync();
      },
      Math.min(5000, 200 * attempt * attempt)
    );
  }

  getSettings() {
    return this.data.settings;
  }

  setSettings(patch) {
    const next = { ...(patch || {}) };
    if (next.customSounds !== undefined) {
      next.customSounds = sanitizeCustomSounds(next.customSounds);
    }
    if (next.notificationTagSounds !== undefined || next.customSounds !== undefined) {
      const custom =
        next.customSounds !== undefined
          ? next.customSounds
          : Array.isArray(this.data.settings.customSounds)
            ? this.data.settings.customSounds
            : [];
      const tagSounds =
        next.notificationTagSounds !== undefined
          ? next.notificationTagSounds
          : this.data.settings.notificationTagSounds;
      next.notificationTagSounds = sanitizeTagSounds(tagSounds, custom);
    }
    this.data.settings = { ...this.data.settings, ...next };
    Object.assign(this.data.settings, normalizeOverdueSettings(this.data.settings));
    Object.assign(this.data.settings, normalizeAppearanceSettings(this.data.settings));
    this.data.settings.snoozePresets = normalizeSnoozePresets(this.data.settings.snoozePresets);
    this.data.settings.taskTemplates = sanitizeTaskTemplates(this.data.settings.taskTemplates);
    this.data.settings.savedSearches = sanitizeSavedSearches(this.data.settings.savedSearches);
    this.scheduleSave();
  }

  listTemplates() {
    return sanitizeTaskTemplates(this.data.settings.taskTemplates).map((item) => ({
      ...item,
      tags: [...item.tags]
    }));
  }

  saveTemplate(input) {
    const existing = sanitizeTaskTemplates(this.data.settings.taskTemplates);
    const source = input && typeof input === 'object' ? input : {};
    const requestedId = typeof source.id === 'string' && /^tpl-[a-z0-9-]+$/i.test(source.id) ? source.id : '';
    const previous = requestedId ? existing.find((item) => item.id === requestedId) : null;
    const item = normalizeTaskTemplate({
      ...source,
      id: previous ? previous.id : undefined,
      createdAt: previous ? previous.createdAt : source.createdAt
    });
    if (!item) throw new Error('template title required');
    const index = existing.findIndex((entry) => entry.id === item.id);
    if (index >= 0) {
      existing[index] = item;
    } else {
      if (existing.length >= MAX_TASK_TEMPLATES) throw new Error('too many templates');
      existing.push(item);
    }
    this.data.settings.taskTemplates = existing;
    this.scheduleSave();
    return { ...item, tags: [...item.tags] };
  }

  deleteTemplate(id) {
    const current = sanitizeTaskTemplates(this.data.settings.taskTemplates);
    const next = current.filter((item) => item.id !== id);
    if (next.length === current.length) return false;
    this.data.settings.taskTemplates = next;
    this.scheduleSave();
    return true;
  }

  listSavedSearches() {
    return sanitizeSavedSearches(this.data.settings.savedSearches);
  }

  saveSavedSearch(input) {
    const existing = sanitizeSavedSearches(this.data.settings.savedSearches);
    const source = input && typeof input === 'object' ? input : {};
    const requestedId = typeof source.id === 'string' && /^srch-[a-z0-9-]+$/i.test(source.id) ? source.id : '';
    const previous = requestedId ? existing.find((item) => item.id === requestedId) : null;
    const item = normalizeSavedSearch({
      ...source,
      id: previous ? previous.id : undefined,
      createdAt: previous ? previous.createdAt : source.createdAt
    });
    if (!item) throw new Error('search criteria required');
    const index = existing.findIndex((entry) => entry.id === item.id);
    if (index >= 0) {
      existing[index] = item;
    } else {
      if (existing.length >= MAX_SAVED_SEARCHES) throw new Error('too many saved searches');
      existing.push(item);
    }
    this.data.settings.savedSearches = existing;
    this.scheduleSave();
    return item;
  }

  deleteSavedSearch(id) {
    const current = sanitizeSavedSearches(this.data.settings.savedSearches);
    const next = current.filter((item) => item.id !== id);
    if (next.length === current.length) return false;
    this.data.settings.savedSearches = next;
    this.scheduleSave();
    return true;
  }

  exportSettings() {
    const settings = this.data.settings;
    const clone = (value) => (value === undefined ? undefined : JSON.parse(JSON.stringify(value)));
    const exported = {
      theme: VALID_THEMES.has(settings.theme) ? settings.theme : 'peach',
      language: VALID_LANGUAGES.has(settings.language) ? settings.language : 'ru',
      fontFamily: typeof settings.fontFamily === 'string' ? settings.fontFamily : '',
      widgetOpacity: settings.widgetOpacity ?? 100,
      quickOpacity: settings.quickOpacity ?? 100,
      overdueHighlight: settings.overdueHighlight !== false,
      overdueColors: clone(settings.overdueColors || DEFAULT_OVERDUE_COLORS),
      hiddenTags: clone(Array.isArray(settings.hiddenTags) ? settings.hiddenTags : []),
      snoozePresets: clone(settings.snoozePresets || []),
      taskTemplates: clone(settings.taskTemplates || []),
      savedSearches: clone(settings.savedSearches || []),
      hotkey: typeof settings.hotkey === 'string' ? settings.hotkey : '',
      quickHotkey: typeof settings.quickHotkey === 'string' ? settings.quickHotkey : '',
      openPlannerOnStart: settings.openPlannerOnStart !== false,
      autostart: settings.autostart !== false,
      widgetAlwaysOnTop: settings.widgetAlwaysOnTop === true,
      autoCleanupDone: ['never', '30', '90'].includes(settings.autoCleanupDone) ? settings.autoCleanupDone : 'never',
      notificationSound: BUILTIN_SOUND_IDS.has(settings.notificationSound) ? settings.notificationSound : 'soft',
      notificationVolume: normalizeVolume(settings.notificationVolume),
      notificationTagSounds: sanitizeTagSounds(settings.notificationTagSounds, [])
    };
    return JSON.parse(JSON.stringify(exported));
  }

  importSettings(raw) {
    const source =
      raw && typeof raw === 'object' && raw.settings && typeof raw.settings === 'object' && !Array.isArray(raw.settings)
        ? raw.settings
        : raw;
    if (!source || typeof source !== 'object' || Array.isArray(source)) throw new Error('invalid settings');
    const patch = {};
    if (VALID_THEMES.has(source.theme)) patch.theme = source.theme;
    if (VALID_LANGUAGES.has(source.language)) patch.language = source.language;
    if (typeof source.fontFamily === 'string') patch.fontFamily = source.fontFamily;
    if (source.widgetOpacity !== undefined) patch.widgetOpacity = source.widgetOpacity;
    if (source.quickOpacity !== undefined) patch.quickOpacity = source.quickOpacity;
    if (typeof source.overdueHighlight === 'boolean') patch.overdueHighlight = source.overdueHighlight;
    if (source.overdueColors && typeof source.overdueColors === 'object' && !Array.isArray(source.overdueColors)) {
      patch.overdueColors = source.overdueColors;
    }
    if (Array.isArray(source.hiddenTags)) {
      const seen = new Set();
      const hiddenTags = [];
      for (const item of source.hiddenTags) {
        const tag = String(item || '')
          .trim()
          .slice(0, 24);
        if (!tag) continue;
        const key = tag.toLowerCase();
        if (seen.has(key)) continue;
        seen.add(key);
        hiddenTags.push(tag);
        if (hiddenTags.length >= 100) break;
      }
      patch.hiddenTags = hiddenTags;
    }
    if (source.snoozePresets !== undefined) patch.snoozePresets = source.snoozePresets;
    if (source.taskTemplates !== undefined) patch.taskTemplates = source.taskTemplates;
    if (source.savedSearches !== undefined) patch.savedSearches = source.savedSearches;
    if (typeof source.hotkey === 'string') patch.hotkey = source.hotkey.trim().slice(0, 80);
    if (typeof source.quickHotkey === 'string') patch.quickHotkey = source.quickHotkey.trim().slice(0, 80);
    if (typeof source.openPlannerOnStart === 'boolean') patch.openPlannerOnStart = source.openPlannerOnStart;
    if (typeof source.autostart === 'boolean') patch.autostart = source.autostart;
    if (typeof source.widgetAlwaysOnTop === 'boolean') patch.widgetAlwaysOnTop = source.widgetAlwaysOnTop;
    if (['never', '30', '90'].includes(String(source.autoCleanupDone))) {
      patch.autoCleanupDone = String(source.autoCleanupDone);
    }
    if (BUILTIN_SOUND_IDS.has(source.notificationSound)) patch.notificationSound = source.notificationSound;
    if (source.notificationVolume !== undefined) patch.notificationVolume = normalizeVolume(source.notificationVolume);
    if (
      source.notificationTagSounds &&
      typeof source.notificationTagSounds === 'object' &&
      !Array.isArray(source.notificationTagSounds)
    ) {
      patch.notificationTagSounds = sanitizeTagSounds(source.notificationTagSounds, []);
    }
    this.setSettings(patch);
    return this.exportSettings();
  }

  hideTag(tag) {
    const clean = String(tag || '')
      .trim()
      .slice(0, 24);
    const current = Array.isArray(this.data.settings.hiddenTags) ? this.data.settings.hiddenTags : [];
    if (!clean) return current;
    if (!current.some((item) => item.toLowerCase() === clean.toLowerCase())) {
      this.data.settings.hiddenTags = [...current, clean];
      this.scheduleSave();
    }
    return this.data.settings.hiddenTags;
  }

  revealTags(tags) {
    const list = Array.isArray(tags) ? tags : [];
    const current = Array.isArray(this.data.settings.hiddenTags) ? this.data.settings.hiddenTags : [];
    if (!list.length || !current.length) return;
    const lower = new Set(list.map((tag) => String(tag).toLowerCase()));
    const next = current.filter((tag) => !lower.has(String(tag).toLowerCase()));
    if (next.length !== current.length) {
      this.data.settings.hiddenTags = next;
      this.scheduleSave();
    }
  }

  listTasks(options = {}) {
    const includeArchived = options && options.includeArchived === true;
    return this.data.tasks
      .filter((task) => includeArchived || !task.archived)
      .map((task) => ({ ...task }))
      .sort((a, b) => {
        if (a.date !== b.date) return a.date < b.date ? -1 : 1;
        const at = a.time || '99:99';
        const bt = b.time || '99:99';
        if (at !== bt) return at < bt ? -1 : 1;
        return (a.createdAt || '') < (b.createdAt || '') ? -1 : 1;
      });
  }

  listArchived() {
    return this.data.tasks
      .filter((task) => task.archived)
      .map((task) => ({ ...task }))
      .sort((a, b) => {
        const at = archivedStamp(a);
        const bt = archivedStamp(b);
        if (at !== bt) return bt - at;
        if ((a.date || '') !== (b.date || '')) return (b.date || '') < (a.date || '') ? -1 : 1;
        return (b.createdAt || '') < (a.createdAt || '') ? -1 : 1;
      });
  }

  getTask(id) {
    return this.data.tasks.find((task) => task.id === id) || null;
  }

  addTask(input) {
    const task = normalizeNewTask(input || {});
    this.data.tasks.push(task);
    this.revealTags(task.tags);
    this.scheduleSave();
    return task;
  }

  updateTask(id, input) {
    const task = this.getTask(id);
    if (!task) return null;
    let result;
    try {
      result = applyTaskUpdate(task, input || {});
    } catch (err) {
      return null;
    }
    if (result.tagsChanged) this.revealTags(task.tags);
    this.scheduleSave();
    return task;
  }

  setDone(id, done) {
    const task = this.getTask(id);
    if (!task) return null;
    const result = applyTaskCompletion(this.data.tasks, task, done);
    if (!result.changed) return task;
    this.scheduleSave();
    return task;
  }

  removeTask(id) {
    const task = this.getTask(id);
    if (!task) return;
    if (task.spawnedBy) {
      const parent = this.getTask(task.spawnedBy);
      if (parent && parent.spawnedId === id) parent.spawnedId = null;
    }
    for (const item of this.data.tasks) {
      if (item.spawnedBy === id) item.spawnedBy = null;
    }
    this.data.tasks = this.data.tasks.filter((item) => item.id !== id);
    this.scheduleSave();
  }

  replaceTasks(list) {
    const next = [];
    for (const raw of Array.isArray(list) ? list : []) {
      const task = normalizeImportedTask(raw);
      if (task) next.push(task);
    }
    this.data.tasks = next;
    this.revealTags(next.flatMap((task) => task.tags));
    this.scheduleSave();
    return next.length;
  }

  mergeTasks(list) {
    const existing = new Set(this.data.tasks.map((task) => task.id));
    const added = [];
    for (const raw of Array.isArray(list) ? list : []) {
      const task = normalizeImportedTask(raw);
      if (!task || existing.has(task.id)) continue;
      existing.add(task.id);
      added.push(task);
    }
    if (!added.length) return 0;
    this.data.tasks.push(...added);
    this.revealTags(added.flatMap((task) => task.tags));
    this.scheduleSave();
    return added.length;
  }

  snooze(id, ms) {
    const task = this.getTask(id);
    if (!task) return;
    task.snoozeUntil = Date.now() + ms;
    task.notifiedFor = null;
    this.scheduleSave();
  }

  restoreTask(snapshot) {
    if (!snapshot || typeof snapshot !== 'object') return null;
    const id = typeof snapshot.id === 'string' && snapshot.id ? snapshot.id : crypto.randomUUID();
    const existing = this.getTask(id);
    if (existing) return existing;
    const title = String(snapshot.title || '')
      .trim()
      .slice(0, 140);
    if (!title) return null;
    const notify = snapshot.notify !== false;
    const date = isDateString(snapshot.date) ? snapshot.date : snapshot.date === null ? null : todayString();
    const recurrence = date && RECURRENCES.has(snapshot.recurrence) ? snapshot.recurrence : 'none';
    const recurrenceInterval = recurrence === 'everyN' ? normalizeInterval(snapshot.recurrenceInterval) : null;
    const recurrenceDay = recurrence === 'monthly' ? normalizeRecurrenceDay(snapshot.recurrenceDay, date) : null;
    const task = {
      ...snapshot,
      id,
      title,
      date,
      time: date && isTimeString(snapshot.time) ? snapshot.time : null,
      note: String(snapshot.note || '')
        .trim()
        .slice(0, 1000),
      recurrence,
      recurrenceInterval,
      recurrenceDay,
      notify,
      important: !!snapshot.important,
      tags: sanitizeTags(snapshot.tags),
      order: Number.isFinite(snapshot.order) ? snapshot.order : null,
      done: !!snapshot.done,
      doneAt: snapshot.done ? snapshot.doneAt || new Date().toISOString() : null,
      archived: snapshot.archived === true,
      archivedAt: normalizeArchivedAt(snapshot.archivedAt, snapshot.archived === true),
      notifiedFor: snapshot.notifiedFor || null,
      snoozeUntil: snapshot.snoozeUntil || null,
      spawnedId: snapshot.spawnedId || null,
      spawnedBy: snapshot.spawnedBy || null,
      createdAt: snapshot.createdAt || new Date().toISOString()
    };
    this.data.tasks.push(task);
    this.revealTags(task.tags);
    this.scheduleSave();
    return task;
  }

  archiveTask(id) {
    const task = this.getTask(id);
    if (!task) return null;
    if (task.archived) return task;
    task.archived = true;
    task.archivedAt = new Date().toISOString();
    this.scheduleSave();
    return task;
  }

  unarchiveTask(id) {
    const task = this.getTask(id);
    if (!task) return null;
    if (!task.archived) return task;
    task.archived = false;
    task.archivedAt = null;
    this.scheduleSave();
    return task;
  }

  archiveDone(days) {
    const limit = Number(days);
    const useCutoff = Number.isFinite(limit) && limit > 0;
    const cutoff = useCutoff ? Date.now() - limit * 24 * 60 * 60 * 1000 : null;
    const stamp = new Date().toISOString();
    let archived = 0;
    for (const task of this.data.tasks) {
      if (!task.done || task.archived) continue;
      if (cutoff != null) {
        const done = task.doneAt ? Date.parse(task.doneAt) : NaN;
        if (Number.isNaN(done) || done >= cutoff) continue;
      }
      task.archived = true;
      task.archivedAt = stamp;
      archived += 1;
    }
    if (archived) this.scheduleSave();
    return archived;
  }

  purgeArchived(days) {
    const limit = Number(days);
    const useCutoff = Number.isFinite(limit) && limit > 0;
    const cutoff = useCutoff ? Date.now() - limit * 24 * 60 * 60 * 1000 : null;
    const doomed = new Set();
    for (const task of this.data.tasks) {
      if (!task.archived) continue;
      if (cutoff != null) {
        const stamp = archivedStamp(task);
        if (!stamp || stamp >= cutoff) continue;
      }
      doomed.add(task.id);
    }
    if (!doomed.size) return 0;
    for (const task of this.data.tasks) {
      if (task.spawnedBy && doomed.has(task.spawnedBy)) task.spawnedBy = null;
      if (task.spawnedId && doomed.has(task.spawnedId)) task.spawnedId = null;
    }
    this.data.tasks = this.data.tasks.filter((task) => !doomed.has(task.id));
    this.scheduleSave();
    return doomed.size;
  }

  markNotified(id) {
    const task = this.getTask(id);
    if (!task) return;
    task.notifiedFor = dueKey(task);
    task.snoozeUntil = null;
    this.scheduleSave();
  }

  dueTasks(now = Date.now()) {
    const windowMs = 24 * 60 * 60 * 1000;
    return this.data.tasks.filter((task) => {
      if (task.archived) return false;
      if (task.done) return false;
      if (task.notify === false) return false;
      if (!task.date) return false;
      if (task.snoozeUntil) return now >= task.snoozeUntil;
      const due = dueMs(task);
      if (due == null) return false;
      if (task.notifiedFor === dueKey(task)) return false;
      return now >= due && now - due <= windowMs;
    });
  }

  nextReminderAt(now = Date.now()) {
    const windowMs = 24 * 60 * 60 * 1000;
    let next = null;
    for (const task of this.data.tasks) {
      if (task.archived || task.done || task.notify === false || !task.date) continue;
      let at;
      if (task.snoozeUntil) {
        at = task.snoozeUntil;
      } else {
        if (task.notifiedFor === dueKey(task)) continue;
        const due = dueMs(task);
        if (due == null || now - due > windowMs) continue;
        at = due;
      }
      if (at <= now) return now;
      if (next == null || at < next) next = at;
    }
    return next;
  }

  missedTasks(now = Date.now(), days = 7) {
    const windowMs = Math.max(1, Number(days) || 7) * 24 * 60 * 60 * 1000;
    return this.data.tasks.filter((task) => {
      if (task.archived) return false;
      if (task.done) return false;
      if (task.notify === false) return false;
      if (!task.date) return false;
      if (task.snoozeUntil && now < task.snoozeUntil) return false;
      const due = dueMs(task);
      if (due == null) return false;
      if (task.notifiedFor === dueKey(task)) return false;
      const age = now - due;
      return age > 24 * 60 * 60 * 1000 && age <= windowMs;
    });
  }
}

function dueMs(task) {
  if (!isDateString(task.date)) return null;
  const time = isTimeString(task.time) ? task.time : DEFAULT_REMINDER_TIME;
  const [y, m, d] = task.date.split('-').map(Number);
  const [hh, mm] = time.split(':').map(Number);
  const dt = new Date(y, m - 1, d, hh, mm, 0, 0);
  const ms = dt.getTime();
  return Number.isNaN(ms) ? null : ms;
}

function dueKey(task) {
  return `${task.date}T${task.time || DEFAULT_REMINDER_TIME}`;
}

function normalizeArchivedAt(value, archived) {
  if (!archived) return null;
  if (typeof value !== 'string') return null;
  return Number.isNaN(Date.parse(value)) ? null : value;
}

function archivedStamp(task) {
  for (const value of [task.archivedAt, task.doneAt, task.createdAt]) {
    const stamp = value ? Date.parse(value) : NaN;
    if (!Number.isNaN(stamp)) return stamp;
  }
  return 0;
}

function normalizeTask(raw) {
  const task = raw && typeof raw === 'object' ? raw : {};
  const recurrence = RECURRENCES.has(task.recurrence) ? task.recurrence : 'none';
  const recurrenceInterval = recurrence === 'everyN' ? normalizeInterval(task.recurrenceInterval) : null;
  const recurrenceDay = recurrence === 'monthly' ? normalizeRecurrenceDay(task.recurrenceDay, task.date) : null;
  const archived = task.archived === true;
  return {
    ...task,
    recurrence,
    recurrenceInterval,
    recurrenceDay,
    archived,
    archivedAt: normalizeArchivedAt(task.archivedAt, archived),
    important: !!task.important,
    tags: sanitizeTags(task.tags),
    order: Number.isFinite(task.order) ? task.order : null
  };
}

function normalizeImportedTask(raw) {
  if (!raw || typeof raw !== 'object') return null;
  const title = String(raw.title || '')
    .trim()
    .slice(0, 140);
  if (!title) return null;
  const notify = raw.notify !== false;
  const date = isDateString(raw.date) ? raw.date : raw.date === null ? null : todayString();
  const recurrence = date && RECURRENCES.has(raw.recurrence) ? raw.recurrence : 'none';
  const recurrenceInterval = recurrence === 'everyN' ? normalizeInterval(raw.recurrenceInterval) : null;
  const recurrenceDay = recurrence === 'monthly' ? normalizeRecurrenceDay(raw.recurrenceDay, date) : null;
  return {
    id: typeof raw.id === 'string' && raw.id ? raw.id : crypto.randomUUID(),
    title,
    date,
    time: date && isTimeString(raw.time) ? raw.time : null,
    note: String(raw.note || '')
      .trim()
      .slice(0, 1000),
    recurrence,
    recurrenceInterval,
    recurrenceDay,
    notify,
    important: !!raw.important,
    tags: sanitizeTags(raw.tags),
    order: Number.isFinite(raw.order) ? raw.order : null,
    done: !!raw.done,
    doneAt: raw.done ? raw.doneAt || new Date().toISOString() : null,
    archived: raw.archived === true,
    archivedAt: normalizeArchivedAt(raw.archivedAt, raw.archived === true),
    notifiedFor: raw.notifiedFor || null,
    snoozeUntil: raw.snoozeUntil || null,
    spawnedId: raw.spawnedId || null,
    spawnedBy: raw.spawnedBy || null,
    createdAt: raw.createdAt || new Date().toISOString()
  };
}

function tryReadJson(file) {
  try {
    return JSON.parse(fs.readFileSync(file, 'utf8'));
  } catch (err) {
    return null;
  }
}

module.exports = Store;
module.exports.SCHEMA_VERSION = SCHEMA_VERSION;
