const assert = require('node:assert');
const fs = require('node:fs');
const os = require('node:os');
const path = require('node:path');
const Store = require('../src/store');

function pad(value) {
  return String(value).padStart(2, '0');
}

function today() {
  const dt = new Date();
  return `${dt.getFullYear()}-${pad(dt.getMonth() + 1)}-${pad(dt.getDate())}`;
}

function addDays(dateStr, days) {
  const [y, m, d] = dateStr.split('-').map(Number);
  const dt = new Date(y, m - 1, d, 12, 0, 0, 0);
  dt.setDate(dt.getDate() + days);
  return `${dt.getFullYear()}-${pad(dt.getMonth() + 1)}-${pad(dt.getDate())}`;
}

const T = today();
const dir = fs.mkdtempSync(path.join(os.tmpdir(), 'gonow-store-'));
const store = new Store(dir);
assert.equal(store.data.schemaVersion, Store.SCHEMA_VERSION, 'schema version set on load');

const plain = store.addTask({ title: 'A' });
assert.equal(plain.date, T, 'default date is today');
assert.equal(plain.notify, true, 'notify defaults to true');
assert.equal(plain.recurrence, 'none', 'recurrence defaults to none');

const undated = store.addTask({ title: 'B', date: null, time: '10:00', recurrence: 'daily' });
assert.equal(undated.date, null, 'no-due task has no date');
assert.equal(undated.time, null, 'no-due task has no time');
assert.equal(undated.recurrence, 'none', 'no-due task has no recurrence');

const muted = store.addTask({ title: 'B2', notify: false, date: T, time: '10:00', recurrence: 'daily' });
assert.equal(muted.date, T, 'no-notify keeps date');
assert.equal(muted.time, '10:00', 'no-notify keeps time');
assert.equal(muted.notify, false, 'notify flag stored');
assert.equal(muted.recurrence, 'daily', 'no-notify keeps recurrence');

const timed = store.addTask({ title: 'C', date: T, time: '23:59', recurrence: 'weekly' });
assert.equal(timed.date, T);
assert.equal(timed.time, '23:59');
assert.equal(timed.recurrence, 'weekly');

store.updateTask(timed.id, { title: 'C2' });
assert.equal(store.getTask(timed.id).title, 'C2', 'title updated');
assert.equal(store.getTask(timed.id).time, '23:59', 'time kept on title-only update');
assert.equal(store.getTask(timed.id).recurrence, 'weekly', 'recurrence kept on title-only update');

const invalid = store.addTask({ title: 'invalid date', date: '2026-02-31', time: '99:99' });
assert.equal(invalid.date, T, 'invalid calendar date falls back to today instead of rolling over');
assert.equal(invalid.time, null, 'invalid time is cleared');

const invalidUpdate = store.addTask({ title: 'valid date', date: '2030-01-01', time: '10:00' });
store.updateTask(invalidUpdate.id, { date: '2026-02-31', time: '25:61' });
assert.equal(store.getTask(invalidUpdate.id).date, T, 'invalid date update falls back to today');
assert.equal(store.getTask(invalidUpdate.id).time, null, 'invalid time update is cleared');

const template = store.saveTemplate({
  title: 'Template task',
  note: 'Шаблонная заметка',
  time: '09:30',
  recurrence: 'everyN',
  recurrenceInterval: 4,
  notify: false,
  important: true,
  tags: ['дом']
});
assert(/^tpl-/.test(template.id), 'template gets an id');
assert.equal(template.time, '09:30', 'template keeps valid time');
assert.equal(template.recurrence, 'everyN', 'template keeps recurrence');
assert.equal(template.recurrenceInterval, 4, 'template keeps recurrence interval');
assert.equal(store.listTemplates().length, 1, 'template is listed');
const updatedTemplate = store.saveTemplate({
  id: template.id,
  title: 'Updated template',
  recurrence: 'daily',
  time: '10:00'
});
assert.equal(updatedTemplate.id, template.id, 'template update keeps id');
assert.equal(store.listTemplates()[0].title, 'Updated template', 'template update is saved');
assert.equal(store.listTemplates()[0].name, 'Updated template', 'template name follows title when not set');
const badTimeTemplate = store.saveTemplate({ title: 'Bad time template', time: '99:99' });
assert.equal(badTimeTemplate.time, null, 'invalid template time is cleared');
assert.equal(store.deleteTemplate(badTimeTemplate.id), true, 'template can be deleted');
assert.equal(store.listTemplates().length, 1, 'deleted template is removed');
store.deleteTemplate(template.id);

const savedSearch = store.saveSavedSearch({
  name: 'Важные дома',
  query: '#дом',
  filter: 'important',
  tagMode: 'any',
  activeTag: 'дом'
});
assert(/^srch-/.test(savedSearch.id), 'saved search gets an id');
assert.equal(store.listSavedSearches().length, 1, 'saved search is listed');
assert.equal(savedSearch.tagMode, 'any', 'saved search keeps tag mode');
const updatedSearch = store.saveSavedSearch({
  id: savedSearch.id,
  name: 'Обновлённый поиск',
  query: 'отчёт',
  filter: 'overdue',
  tagMode: 'all'
});
assert.equal(updatedSearch.id, savedSearch.id, 'saved search update keeps id');
assert.equal(store.listSavedSearches()[0].name, 'Обновлённый поиск', 'saved search update is saved');
assert.throws(
  () => store.saveSavedSearch({ query: '', filter: 'all' }),
  /search criteria required/,
  'empty saved search is rejected'
);
assert.equal(store.listSavedSearches().length, 1, 'empty saved search did not change list');
assert.equal(store.deleteSavedSearch(savedSearch.id), true, 'saved search can be deleted');
assert.equal(store.listSavedSearches().length, 0, 'deleted saved search is removed');

const settingsSnapshot = store.exportSettings();
const exported = settingsSnapshot;
assert.equal(exported.theme, store.getSettings().theme, 'export keeps theme');
assert.equal(Array.isArray(exported.taskTemplates), true, 'export includes templates');
const imported = store.importSettings({
  settings: {
    theme: 'night',
    language: 'en',
    fontFamily: 'Segoe UI',
    widgetOpacity: 70,
    quickOpacity: 80,
    overdueHighlight: false,
    overdueColors: { blue: '#112233' },
    hiddenTags: ['дом', 'дом', ''],
    snoozePresets: [5, 25, 5],
    taskTemplates: [{ id: 'tpl-import', title: 'Imported template', name: 'Imported', tags: ['дом'] }],
    savedSearches: [{ id: 'srch-import', name: 'Imported search', query: '#дом', filter: 'important', tagMode: 'any' }],
    hotkey: 'Alt+Shift+Z',
    quickHotkey: 'Alt+Z',
    openPlannerOnStart: false,
    autostart: false,
    widgetAlwaysOnTop: true,
    autoCleanupDone: '30',
    notificationSound: 'bell',
    notificationVolume: 42,
    notificationTagSounds: { important: 'bell', 'tag:дом': 'soft' },
    unknownKey: 'ignored'
  }
});
assert.equal(imported.theme, 'night', 'imported theme is applied');
assert.equal(store.getSettings().language, 'en', 'imported language is applied');
assert.equal(store.getSettings().fontFamily, 'Segoe UI', 'imported font is applied');
assert.equal(store.getSettings().widgetOpacity, 70, 'imported widget opacity is applied');
assert.equal(store.getSettings().quickOpacity, 80, 'imported quick opacity is applied');
assert.equal(store.getSettings().overdueHighlight, false, 'imported overdue highlight is applied');
assert.deepEqual(store.getSettings().hiddenTags, ['дом'], 'imported hidden tags are deduplicated');
assert.deepEqual(store.getSettings().snoozePresets, [5, 25], 'imported snooze presets are normalized');
assert.equal(store.listTemplates().length, 1, 'imported templates are applied');
assert.equal(store.listSavedSearches().length, 1, 'imported saved searches are applied');
assert.equal(store.getSettings().hotkey, 'Alt+Shift+Z', 'imported hotkey is applied');
assert.equal(store.getSettings().quickHotkey, 'Alt+Z', 'imported quick hotkey is applied');
assert.equal(store.getSettings().openPlannerOnStart, false, 'imported startup flag is applied');
assert.equal(store.getSettings().autostart, false, 'imported autostart flag is applied');
assert.equal(store.getSettings().widgetAlwaysOnTop, true, 'imported widget top flag is applied');
assert.equal(store.getSettings().autoCleanupDone, '30', 'imported cleanup setting is applied');
assert.equal(store.getSettings().notificationSound, 'bell', 'imported sound is applied');
assert.equal(store.getSettings().notificationVolume, 42, 'imported volume is applied');
assert.equal(store.getSettings().unknownKey, undefined, 'unknown imported setting is ignored');
assert.throws(() => store.importSettings(null), /invalid settings/, 'invalid import payload is rejected');
store.importSettings({ settings: settingsSnapshot });
assert.equal(store.getSettings().autoCleanupDone, 'never', 'import test settings restored');

const raw = store.getTask(timed.id);
raw.notifiedFor = 'stamp';
raw.snoozeUntil = 123;
store.updateTask(timed.id, { date: addDays(T, 1) });
assert.equal(store.getTask(timed.id).notifiedFor, null, 'schedule change resets notifiedFor');
assert.equal(store.getTask(timed.id).snoozeUntil, null, 'schedule change resets snooze');

const intervalTask = store.addTask({ title: 'interval', date: T, recurrence: 'everyN', recurrenceInterval: 3 });
store.getTask(intervalTask.id).notifiedFor = 'stamp';
store.updateTask(intervalTask.id, { recurrenceInterval: 5 });
assert.equal(store.getTask(intervalTask.id).recurrenceInterval, 5, 'interval updated');
assert.equal(store.getTask(intervalTask.id).notifiedFor, null, 'interval change resets notifiedFor');

const due = store.dueTasks(Date.now());
const past = store.addTask({ title: 'past', date: '2020-01-01' });
assert(!store.dueTasks(Date.now()).some((task) => task.id === past.id), 'old task not due');
assert(!due.some((task) => task.id === undated.id), 'no-due task never due');
assert(!due.some((task) => task.id === muted.id), 'no-notify task never due');

const todayDue = store.addTask({ title: 'due', date: T, time: '00:01' });
assert(
  store.dueTasks(Date.now()).some((task) => task.id === todayDue.id),
  'task due today is reported'
);

const missedOld = store.addTask({ title: 'missed old', date: addDays(T, -2) });
const missedFar = store.addTask({ title: 'missed far', date: addDays(T, -8) });
const missedRecent = store.addTask({ title: 'missed recent', date: T, time: '00:01' });
const missed = store.missedTasks(Date.now(), 7);
assert(
  missed.some((task) => task.id === missedOld.id),
  'missed task within 7 days reported'
);
assert(!missed.some((task) => task.id === missedFar.id), 'task older than 7 days not reported');
assert(!missed.some((task) => task.id === missedRecent.id), 'recent task not in missed digest');
store.markNotified(missedOld.id);
assert(
  !store.missedTasks(Date.now(), 7).some((task) => task.id === missedOld.id),
  'notified task excluded from missed'
);

const daily = store.addTask({ title: 'D', date: T, recurrence: 'daily' });
store.setDone(daily.id, true);
assert.equal(store.getTask(daily.id).done, true);
const spawned = store.getTask(store.getTask(daily.id).spawnedId);
assert(spawned, 'recurring task spawns next');
assert.equal(spawned.date, addDays(T, 1), 'next occurrence is tomorrow');
store.setDone(daily.id, false);
assert.equal(store.getTask(spawned.id), null, 'unchecking removes spawned copy');

const monthly = store.addTask({ title: 'M', date: '2030-01-31', recurrence: 'monthly' });
store.setDone(monthly.id, true);
const monthlyNext = store.getTask(store.getTask(monthly.id).spawnedId);
assert.equal(monthlyNext.date, '2030-02-28', 'monthly clamps to month end');
store.setDone(monthlyNext.id, true);
const monthlyThird = store.getTask(monthlyNext.spawnedId);
assert.equal(monthlyThird.date, '2030-03-31', 'monthly keeps the anchor day');
store.setDone(monthlyNext.id, false);
store.setDone(monthly.id, false);

let friday = T;
for (let i = 0; i < 7; i += 1) {
  const [fy, fm, fd] = friday.split('-').map(Number);
  if (new Date(fy, fm - 1, fd, 12).getDay() === 5) break;
  friday = addDays(friday, 1);
}
const weekday = store.addTask({ title: 'W', date: friday, recurrence: 'weekdays' });
store.setDone(weekday.id, true);
const weekdayNext = store.getTask(store.getTask(weekday.id).spawnedId);
assert.equal(weekdayNext.date, addDays(friday, 3), 'weekdays skip the weekend');
store.setDone(weekday.id, false);

const every = store.addTask({ title: 'E', date: T, recurrence: 'everyN', recurrenceInterval: 3 });
store.setDone(every.id, true);
const everyNext = store.getTask(store.getTask(every.id).spawnedId);
assert.equal(everyNext.date, addDays(T, 3), 'everyN uses the interval');
assert.equal(everyNext.recurrenceInterval, 3, 'everyN keeps the interval');
store.setDone(every.id, false);

const archivedParent = store.addTask({ title: 'archived parent', date: T, recurrence: 'daily' });
store.setDone(archivedParent.id, true);
const archivedChild = store.getTask(store.getTask(archivedParent.id).spawnedId);
store.archiveTask(archivedParent.id);
assert.equal(archivedChild.archived, false, 'next recurrence is not archived');
assert.equal(
  store.listTasks().some((task) => task.id === archivedChild.id),
  true,
  'next recurrence stays active'
);
store.unarchiveTask(archivedParent.id);
store.setDone(archivedParent.id, false);

const lowInterval = store.addTask({ title: 'CL', date: T, recurrence: 'everyN', recurrenceInterval: 1 });
assert.equal(lowInterval.recurrenceInterval, 2, 'interval clamps to 2');
const highInterval = store.addTask({ title: 'CH', date: T, recurrence: 'everyN', recurrenceInterval: 1000 });
assert.equal(highInterval.recurrenceInterval, 365, 'interval clamps to 365');

const catchup = store.addTask({ title: 'catchup', date: addDays(T, -10), recurrence: 'daily' });
store.setDone(catchup.id, true);
const catchupNext = store.getTask(store.getTask(catchup.id).spawnedId);
assert(catchupNext.date >= T, 'catch-up advances to today or later');
store.setDone(catchup.id, false);

const count = store.replaceTasks([
  { title: 'X', date: '2030-01-02', time: '08:15' },
  { title: '' },
  { title: 'Y', date: null }
]);
assert.equal(count, 2, 'replaceTasks skips empty titles');
assert.equal(store.listTasks().length, 2, 'replaceTasks replaces the list');
assert.equal(store.listTasks()[0].date, '2030-01-02', 'replaceTasks keeps date');

const existingId = store.listTasks()[0].id;
const merged = store.mergeTasks([
  { id: existingId, title: 'duplicate' },
  { id: 'merge-new', title: 'merged', date: '2030-02-03' }
]);
assert.equal(merged, 1, 'mergeTasks adds only new ids');
assert.equal(store.getTask(existingId).title, 'X', 'mergeTasks keeps existing task');
assert.equal(store.getTask('merge-new').date, '2030-02-03', 'mergeTasks keeps new task');

store.replaceTasks([{ title: 'RI', date: '2030-01-01', recurrence: 'everyN', recurrenceInterval: 4 }]);
assert.equal(store.listTasks()[0].recurrence, 'everyN', 'replaceTasks keeps recurrence');
assert.equal(store.listTasks()[0].recurrenceInterval, 4, 'replaceTasks keeps interval');

const fields = store.addTask({
  title: 'fields',
  tags: [' work ', 'Work', 'a'.repeat(40), 'x', 'y', 'z', 'extra']
});
assert.equal(fields.important, false, 'important defaults to false');
assert.deepEqual(fields.tags, ['work', 'a'.repeat(24), 'x', 'y', 'z'], 'tags sanitized, deduped and capped');
assert.equal(fields.order, null, 'order defaults to null');
store.updateTask(fields.id, { important: true, tags: 'дом, работа' });
assert.equal(store.getTask(fields.id).important, true, 'important updated');
assert.deepEqual(store.getTask(fields.id).tags, ['дом', 'работа'], 'tags accepted from comma string');
assert.equal(store.getSettings().autoCleanupDone, 'never', 'cleanup defaults to never');
assert.equal(store.getSettings().notificationSound, 'soft', 'notification sound default');
assert.equal(store.getSettings().notificationVolume, 80, 'notification volume default');
assert.deepEqual(store.getSettings().customSounds, [], 'custom sounds default');
assert.deepEqual(store.getSettings().notificationTagSounds, {}, 'tag sounds default');
assert.equal(store.getSettings().customSound, null, 'legacy custom sound cleared');
assert.equal(store.getSettings().quickHotkey, 'CommandOrControl+Alt+Space', 'quick hotkey default');
assert.deepEqual(store.getSettings().hiddenTags, [], 'hidden tags default');
assert.deepEqual(store.getSettings().snoozePresets, [10], 'snooze presets default to +10 only');
assert.equal(store.getSettings().fontFamily, '', 'font family default empty');
assert.equal(store.getSettings().widgetOpacity, 100, 'widget opacity default');
assert.equal(store.getSettings().quickOpacity, 100, 'quick opacity default');

store.setSettings({
  snoozePresets: [0, -5, 10, '10', 30, 1e9, 'abc', 60, 120, 180, 240, 300, 360],
  fontFamily: '  Segoe UI  ',
  widgetOpacity: 10,
  quickOpacity: 150.6
});
assert.deepEqual(
  store.getSettings().snoozePresets,
  [1, 10, 30, 527040, 60, 120, 180, 240],
  'snooze presets clamped, deduped, ordered and capped'
);
assert.equal(store.getSettings().fontFamily, 'Segoe UI', 'font family trimmed on save');
assert.equal(store.getSettings().widgetOpacity, 30, 'widget opacity clamped to minimum');
assert.equal(store.getSettings().quickOpacity, 100, 'quick opacity clamped to maximum');
store.setSettings({ snoozePresets: [] });
assert.deepEqual(store.getSettings().snoozePresets, [10], 'empty snooze presets fallback to +10');

store.hideTag('дом');
store.hideTag('Дом');
assert.deepEqual(store.getSettings().hiddenTags, ['дом'], 'tag hidden once, case-insensitive');
const revealTask = store.addTask({ title: 'reveal', tags: ['дом'] });
assert.deepEqual(store.getSettings().hiddenTags, [], 're-entered tag is revealed');
store.removeTask(revealTask.id);

const snapshot = { ...store.getTask(fields.id) };
store.removeTask(fields.id);
assert.equal(store.getTask(fields.id), null, 'task removed');
const restored = store.restoreTask(snapshot);
assert.equal(restored.id, snapshot.id, 'restore keeps id');
assert.equal(restored.title, 'fields', 'restore keeps title');
assert.deepEqual(restored.tags, ['дом', 'работа'], 'restore keeps tags');
assert.equal(store.restoreTask(snapshot).id, snapshot.id, 'restore is idempotent');
assert.equal(store.listTasks().filter((task) => task.id === snapshot.id).length, 1, 'restore does not duplicate');

const oldDone = store.addTask({ title: 'old done' });
store.setDone(oldDone.id, true);
store.getTask(oldDone.id).doneAt = new Date(Date.now() - 40 * 24 * 60 * 60 * 1000).toISOString();
const recentDone = store.addTask({ title: 'recent done' });
store.setDone(recentDone.id, true);
const active = store.addTask({ title: 'still active' });
assert.equal(store.archiveDone(30), 1, 'archiveDone moves only old done tasks');
assert.equal(store.getTask(oldDone.id).archived, true, 'old done archived');
assert(!store.listTasks().some((task) => task.id === oldDone.id), 'archived task hidden from listTasks');
assert(
  store.listArchived().some((task) => task.id === oldDone.id),
  'archived task listed separately'
);
assert(!store.dueTasks(Date.now()).some((task) => task.id === oldDone.id), 'archived task never due');
assert.equal(store.getTask(recentDone.id).archived, false, 'recent done kept active');
assert(store.getTask(active.id), 'active kept');
assert.equal(store.unarchiveTask(oldDone.id).archived, false, 'archived task restored');
assert(
  store.listTasks().some((task) => task.id === oldDone.id),
  'restored task visible again'
);

store.archiveTask(recentDone.id);
assert.equal(store.getTask(recentDone.id).archived, true, 'manual archive works');
assert.equal(store.purgeArchived(0), 1, 'purge removes archived tasks');
assert.equal(store.getTask(recentDone.id), null, 'purged task removed');
assert(store.getTask(active.id), 'purge keeps active tasks');

const saveDir = fs.mkdtempSync(path.join(os.tmpdir(), 'gonow-save-'));
const saveStore = new Store(saveDir);
saveStore.addTask({ title: 'atomic' });
saveStore.saveNow();
const saveFile = path.join(saveDir, 'pixel-planner.json');
assert.equal(JSON.parse(fs.readFileSync(saveFile, 'utf8')).tasks.length, 1, 'atomic save writes valid json');
assert.equal(JSON.parse(fs.readFileSync(saveFile, 'utf8')).schemaVersion, Store.SCHEMA_VERSION, 'schema version saved');
assert(!fs.existsSync(`${saveFile}.tmp`), 'atomic save leaves no tmp file');

const recoverDir = fs.mkdtempSync(path.join(os.tmpdir(), 'gonow-recover-'));
const recoverStore = new Store(recoverDir);
recoverStore.addTask({ title: 'from backup' });
recoverStore.saveNow();
const recoverFile = path.join(recoverDir, 'pixel-planner.json');
fs.copyFileSync(recoverFile, `${recoverFile}.bak`);
fs.writeFileSync(recoverFile, '{ broken', 'utf8');
const recovered = new Store(recoverDir);
assert.equal(recovered.listTasks().length, 1, 'recovers from .bak');
assert.equal(recovered.listTasks()[0].title, 'from backup', 'recovered task matches');
assert(
  fs.readdirSync(recoverDir).some((name) => name.includes('.corrupt-')),
  'corrupt file quarantined'
);

const dailyDir = fs.mkdtempSync(path.join(os.tmpdir(), 'gonow-daily-'));
const dailyStore = new Store(dailyDir);
dailyStore.addTask({ title: 'from daily' });
dailyStore.saveNow();
const dailyFile = path.join(dailyDir, 'pixel-planner.json');
fs.mkdirSync(path.join(dailyDir, 'backups'), { recursive: true });
fs.copyFileSync(dailyFile, path.join(dailyDir, 'backups', 'pixel-planner-2020-01-01.json'));
fs.writeFileSync(dailyFile, 'not json', 'utf8');
const dailyRecovered = new Store(dailyDir);
assert.equal(dailyRecovered.listTasks().length, 1, 'recovers from newest daily backup');
assert.equal(dailyRecovered.listTasks()[0].title, 'from daily', 'daily recovered task matches');

const soundDir = fs.mkdtempSync(path.join(os.tmpdir(), 'gonow-sound-'));
fs.writeFileSync(
  path.join(soundDir, 'pixel-planner.json'),
  JSON.stringify({
    tasks: [],
    settings: {
      notificationSound: 'custom',
      customSound: 'custom-sound.wav',
      notificationVolume: 150,
      notificationTagSounds: {
        important: 'click',
        'tag:Звонок': 'custom-a',
        'tag:bad': 'missing-sound',
        'repeat:daily': 'soft',
        'tag:': 'soft'
      },
      customSounds: [
        { id: 'custom-a', name: '  A  ', file: 'custom-a.wav' },
        { id: 'bad', name: 'x', file: 'nope.wav' }
      ]
    }
  }),
  'utf8'
);
const migrated = new Store(soundDir);
const migratedSettings = migrated.getSettings();
assert.equal(migratedSettings.notificationVolume, 100, 'volume normalized on load');
assert.deepEqual(
  migratedSettings.customSounds,
  [
    { id: 'custom-a', name: 'A', file: 'custom-a.wav' },
    { id: 'custom-legacy', name: 'Свой звук', file: 'custom-sound.wav' }
  ],
  'custom sounds sanitized and legacy migrated'
);
assert.equal(migratedSettings.notificationSound, 'custom-legacy', 'legacy selection migrated');
assert.deepEqual(
  migratedSettings.notificationTagSounds,
  { important: 'click', 'tag:звонок': 'custom-a' },
  'tag sounds sanitized and tag keys normalized'
);
migrated.setSettings({ customSounds: [] });
assert.deepEqual(
  migrated.getSettings().notificationTagSounds,
  { important: 'click' },
  'tag sounds pruned with custom sounds'
);

const legacyDir = fs.mkdtempSync(path.join(os.tmpdir(), 'gonow-legacy-'));
fs.writeFileSync(
  path.join(legacyDir, 'pixel-planner.json'),
  JSON.stringify({
    schemaVersion: 2,
    tasks: [{ id: 'legacy', title: 'legacy', date: '2030-01-01', done: true }],
    settings: {}
  }),
  'utf8'
);
const legacyStore = new Store(legacyDir);
assert.equal(legacyStore.data.schemaVersion, 3, 'legacy store migrates to schema 3');
assert.equal(legacyStore.getTask('legacy').archived, false, 'legacy task gets archived=false');
assert.equal(legacyStore.getTask('legacy').archivedAt, null, 'legacy task gets archivedAt=null');
legacyStore.archiveTask('legacy');
legacyStore.saveNow();
const reloadedLegacy = new Store(legacyDir);
assert.equal(reloadedLegacy.getTask('legacy').archived, true, 'archived state persists');
assert(reloadedLegacy.getTask('legacy').archivedAt, 'archived timestamp persists');
assert.equal(reloadedLegacy.data.schemaVersion, 3, 'saved store keeps schema 3');

fs.rmSync(legacyDir, { recursive: true, force: true });
fs.rmSync(dir, { recursive: true, force: true });
fs.rmSync(saveDir, { recursive: true, force: true });
fs.rmSync(recoverDir, { recursive: true, force: true });
fs.rmSync(dailyDir, { recursive: true, force: true });
fs.rmSync(soundDir, { recursive: true, force: true });
console.log('store tests OK');
