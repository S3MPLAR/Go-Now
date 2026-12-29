const crypto = require('node:crypto');

const DEFAULT_REMINDER_TIME = '09:00';
const RECURRENCES = new Set(['none', 'daily', 'weekly', 'monthly', 'weekdays', 'everyN']);
const MAX_TAGS = 5;
const MAX_TAG_LENGTH = 24;
const MAX_SNOOZE_MINUTES = 366 * 24 * 60;

function pad(value) {
  return String(value).padStart(2, '0');
}

function toDateString(dt) {
  const y = dt.getFullYear();
  const m = pad(dt.getMonth() + 1);
  const d = pad(dt.getDate());
  return `${y}-${m}-${d}`;
}

function todayString(now = new Date()) {
  return toDateString(now);
}

function isDateString(value) {
  if (typeof value !== 'string' || !/^\d{4}-\d{2}-\d{2}$/.test(value)) return false;
  const [y, m, d] = value.split('-').map(Number);
  if (y < 1000 || y > 9999 || m < 1 || m > 12 || d < 1 || d > 31) return false;
  const dt = new Date(Date.UTC(y, m - 1, d));
  return dt.getUTCFullYear() === y && dt.getUTCMonth() === m - 1 && dt.getUTCDate() === d;
}

function isTimeString(value) {
  if (typeof value !== 'string' || !/^\d{2}:\d{2}$/.test(value)) return false;
  const [hh, mm] = value.split(':').map(Number);
  return hh >= 0 && hh <= 23 && mm >= 0 && mm <= 59;
}

function normalizeInterval(value) {
  const number = Number(value);
  if (!Number.isFinite(number)) return 2;
  return Math.min(365, Math.max(2, Math.round(number)));
}

function normalizeRecurrenceDay(value, date) {
  const day = Number(value);
  if (Number.isFinite(day) && day >= 1 && day <= 31) return Math.round(day);
  const parts = String(date || '')
    .split('-')
    .map(Number);
  return parts[2] >= 1 && parts[2] <= 31 ? parts[2] : null;
}

function addDays(dateStr, days) {
  const [y, m, d] = dateStr.split('-').map(Number);
  const dt = new Date(y, m - 1, d, 12, 0, 0, 0);
  dt.setDate(dt.getDate() + days);
  return toDateString(dt);
}

function addMonths(dateStr, months, anchorDay) {
  const [y, m, d] = dateStr.split('-').map(Number);
  const day = anchorDay || d;
  const base = new Date(y, m - 1 + months, 1, 12, 0, 0, 0);
  const lastDay = new Date(base.getFullYear(), base.getMonth() + 1, 0).getDate();
  base.setDate(Math.min(day, lastDay));
  return toDateString(base);
}

function nextWeekday(dateStr) {
  let next = addDays(dateStr, 1);
  for (let i = 0; i < 7; i += 1) {
    const [y, m, d] = next.split('-').map(Number);
    const day = new Date(y, m - 1, d, 12, 0, 0, 0).getDay();
    if (day !== 0 && day !== 6) return next;
    next = addDays(next, 1);
  }
  return next;
}

function nextRecurrenceDate(dateStr, recurrence, interval, anchorDay) {
  if (recurrence === 'weekly') return addDays(dateStr, 7);
  if (recurrence === 'monthly') return addMonths(dateStr, 1, anchorDay);
  if (recurrence === 'weekdays') return nextWeekday(dateStr);
  if (recurrence === 'everyN') return addDays(dateStr, normalizeInterval(interval));
  return addDays(dateStr, 1);
}

function sanitizeTags(value) {
  const list = Array.isArray(value) ? value : typeof value === 'string' ? value.split(',') : [];
  const seen = new Set();
  const tags = [];
  for (const item of list) {
    const tag = String(item || '')
      .trim()
      .slice(0, MAX_TAG_LENGTH);
    if (!tag) continue;
    const key = tag.toLowerCase();
    if (seen.has(key)) continue;
    seen.add(key);
    tags.push(tag);
    if (tags.length >= MAX_TAGS) break;
  }
  return tags;
}

function normalizeNewTask(input, options = {}) {
  const source = input && typeof input === 'object' ? input : {};
  const now = options.now || new Date();
  const idFactory = options.idFactory || (() => crypto.randomUUID());
  const title = String(source.title || '')
    .trim()
    .slice(0, 140);
  if (!title) throw new Error('title required');
  const notify = source.notify !== false;
  const date = isDateString(source.date) ? source.date : source.date === null ? null : todayString(now);
  const recurrence = date && RECURRENCES.has(source.recurrence) ? source.recurrence : 'none';
  const recurrenceInterval = recurrence === 'everyN' ? normalizeInterval(source.recurrenceInterval) : null;
  const recurrenceDay = recurrence === 'monthly' ? normalizeRecurrenceDay(source.recurrenceDay, date) : null;
  return {
    id: idFactory(),
    title,
    date,
    time: date && isTimeString(source.time) ? source.time : null,
    note: String(source.note || '')
      .trim()
      .slice(0, 1000),
    recurrence,
    recurrenceInterval,
    recurrenceDay,
    notify,
    important: !!source.important,
    tags: sanitizeTags(source.tags),
    order: Number.isFinite(source.order) ? source.order : null,
    done: false,
    doneAt: null,
    archived: false,
    archivedAt: null,
    notifiedFor: null,
    snoozeUntil: null,
    spawnedId: null,
    spawnedBy: null,
    createdAt: now.toISOString()
  };
}

function applyTaskUpdate(task, input, options = {}) {
  const source = input && typeof input === 'object' ? input : {};
  const now = options.now || new Date();
  const title = String(source.title != null ? source.title : task.title)
    .trim()
    .slice(0, 140);
  if (!title) throw new Error('title required');
  const notify = source.notify !== undefined ? source.notify !== false : task.notify !== false;
  const dateRaw = source.date !== undefined ? source.date : task.date;
  const date = dateRaw === null ? null : isDateString(dateRaw) ? dateRaw : todayString(now);
  const timeRaw = source.time !== undefined ? source.time : task.time;
  const time = date && isTimeString(timeRaw) ? timeRaw : null;
  const recurrence = date
    ? RECURRENCES.has(source.recurrence)
      ? source.recurrence
      : RECURRENCES.has(task.recurrence)
        ? task.recurrence
        : 'none'
    : 'none';
  const intervalSource = source.recurrenceInterval !== undefined ? source.recurrenceInterval : task.recurrenceInterval;
  const recurrenceInterval = recurrence === 'everyN' ? normalizeInterval(intervalSource) : null;
  const recurrenceDay =
    recurrence === 'monthly'
      ? normalizeRecurrenceDay(
          source.recurrenceDay !== undefined ? source.recurrenceDay : date !== task.date ? date : task.recurrenceDay,
          date
        )
      : null;
  const scheduleChanged =
    date !== task.date ||
    time !== task.time ||
    recurrence !== task.recurrence ||
    recurrenceInterval !== (task.recurrenceInterval || null) ||
    recurrenceDay !== (task.recurrenceDay || null) ||
    notify !== (task.notify !== false);
  task.title = title;
  task.date = date;
  task.time = time;
  task.recurrence = recurrence;
  task.recurrenceInterval = recurrenceInterval;
  task.recurrenceDay = recurrenceDay;
  task.notify = notify;
  if (source.important !== undefined) task.important = !!source.important;
  if (source.tags !== undefined) task.tags = sanitizeTags(source.tags);
  if (source.order !== undefined) task.order = Number.isFinite(source.order) ? source.order : null;
  if (source.note !== undefined) {
    task.note = String(source.note || '')
      .trim()
      .slice(0, 1000);
  }
  if (scheduleChanged) {
    task.notifiedFor = null;
    task.snoozeUntil = null;
  }
  return { scheduleChanged, tagsChanged: source.tags !== undefined };
}

function buildNextOccurrence(task, options = {}) {
  if (!task || !isDateString(task.date)) return null;
  const recurrence = RECURRENCES.has(task.recurrence) ? task.recurrence : 'none';
  if (recurrence === 'none') return null;
  const now = options.now || new Date();
  const today = options.today || todayString(now);
  const idFactory = options.idFactory || (() => crypto.randomUUID());
  let nextDate = nextRecurrenceDate(task.date, recurrence, task.recurrenceInterval, task.recurrenceDay);
  let guard = 0;
  while (nextDate < today && guard < 500) {
    nextDate = nextRecurrenceDate(nextDate, recurrence, task.recurrenceInterval, task.recurrenceDay);
    guard += 1;
  }
  return {
    ...task,
    id: idFactory(),
    date: nextDate,
    recurrence,
    recurrenceInterval: recurrence === 'everyN' ? normalizeInterval(task.recurrenceInterval) : null,
    recurrenceDay: recurrence === 'monthly' ? normalizeRecurrenceDay(task.recurrenceDay, nextDate) : null,
    done: false,
    doneAt: null,
    archived: false,
    archivedAt: null,
    notifiedFor: null,
    snoozeUntil: null,
    spawnedId: null,
    spawnedBy: task.id,
    createdAt: now.toISOString()
  };
}

function applyTaskCompletion(tasks, task, done, options = {}) {
  const list = Array.isArray(tasks) ? tasks : [];
  const want = !!done;
  if (!task) return { changed: false, task: null, spawned: null, discarded: null };
  if (task.done === want) return { changed: false, task, spawned: null, discarded: null };
  task.done = want;
  task.doneAt = want ? (options.now || new Date()).toISOString() : null;
  let spawned = null;
  let discarded = null;
  if (want && task.recurrence !== 'none' && !task.spawnedId) {
    const next = buildNextOccurrence(task, options);
    if (next) {
      list.push(next);
      task.spawnedId = next.id;
      next.spawnedBy = task.id;
      spawned = next;
    }
  }
  if (!want && task.spawnedId) {
    const index = list.findIndex((item) => item.id === task.spawnedId);
    if (index !== -1) {
      const child = list[index];
      if (child && !child.done) {
        list.splice(index, 1);
        discarded = child;
      }
    }
    task.spawnedId = null;
  }
  return { changed: true, task, spawned, discarded };
}

module.exports = {
  DEFAULT_REMINDER_TIME,
  RECURRENCES,
  MAX_TAGS,
  MAX_TAG_LENGTH,
  MAX_SNOOZE_MINUTES,
  pad,
  toDateString,
  todayString,
  isDateString,
  isTimeString,
  normalizeInterval,
  normalizeRecurrenceDay,
  nextRecurrenceDate,
  buildNextOccurrence,
  sanitizeTags,
  normalizeNewTask,
  applyTaskUpdate,
  applyTaskCompletion
};
