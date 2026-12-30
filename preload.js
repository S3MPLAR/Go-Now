const { contextBridge, ipcRenderer } = require('electron');

contextBridge.exposeInMainWorld('api', {
  listTasks: () => ipcRenderer.invoke('tasks:list'),
  listArchived: () => ipcRenderer.invoke('tasks:list-archived'),
  getState: () => ipcRenderer.invoke('state:snapshot'),
  archiveTask: (id) => ipcRenderer.invoke('tasks:archive', id),
  unarchiveTask: (id) => ipcRenderer.invoke('tasks:unarchive', id),
  unarchiveMany: (ids) => ipcRenderer.invoke('tasks:unarchive-many', ids),
  archiveDone: (days) => ipcRenderer.invoke('tasks:archive-done', days),
  purgeArchived: (days) => ipcRenderer.invoke('tasks:purge-archived', days),
  addTask: (payload) => ipcRenderer.invoke('tasks:add', payload),
  restoreTask: (snapshot) => ipcRenderer.invoke('tasks:restore', snapshot),
  restoreMany: (snapshots) => ipcRenderer.invoke('tasks:restore-many', snapshots),
  updateTask: (id, patch) => ipcRenderer.invoke('tasks:update', { id, patch }),
  toggleTask: (id, done) => ipcRenderer.invoke('tasks:toggle', { id, done }),
  removeTask: (id) => ipcRenderer.invoke('tasks:delete', id),
  openPlanner: (taskId) => ipcRenderer.invoke('planner:open', taskId || null),
  hideQuick: () => ipcRenderer.invoke('quick:hide'),
  onQuickShow: (callback) => {
    ipcRenderer.on('quick:show', () => callback());
  },
  minimizePlanner: () => ipcRenderer.invoke('planner:minimize'),
  hidePlanner: () => ipcRenderer.invoke('planner:hide'),
  toggleMaximize: () => ipcRenderer.invoke('planner:maximize-toggle'),
  onPlannerMaximized: (callback) => ipcRenderer.on('planner:maximized', (_event, value) => callback(value)),
  getInfo: () => ipcRenderer.invoke('app:info'),
  getUpdateStatus: () => ipcRenderer.invoke('app:update-status'),
  checkUpdates: () => ipcRenderer.invoke('app:update-check'),
  onUpdateStatus: (callback) => {
    const handler = (_event, state) => callback(state);
    ipcRenderer.on('app:update-status', handler);
    return () => ipcRenderer.removeListener('app:update-status', handler);
  },
  getMcpInfo: () => ipcRenderer.invoke('mcp:info'),
  copyText: (text) => ipcRenderer.invoke('clipboard:write', text),
  setAutostart: (enabled) => ipcRenderer.invoke('autostart:set', enabled),
  getTheme: () => ipcRenderer.invoke('theme:get'),
  setTheme: (theme) => ipcRenderer.invoke('theme:set', theme),
  getAppearance: () => ipcRenderer.invoke('appearance:get'),
  setAppearance: (payload) => ipcRenderer.invoke('appearance:set', payload),
  onAppearanceChanged: (callback) => {
    const handler = (_event, payload) => callback(payload);
    ipcRenderer.on('appearance:changed', handler);
    return () => ipcRenderer.removeListener('appearance:changed', handler);
  },
  onThemeChanged: (callback) => {
    ipcRenderer.on('theme:changed', (_event, theme) => callback(theme));
  },
  getLanguage: () => ipcRenderer.invoke('language:get'),
  setLanguage: (language) => ipcRenderer.invoke('language:set', language),
  onLanguageChanged: (callback) => {
    ipcRenderer.on('language:changed', (_event, language) => callback(language));
  },
  getLogo: () => ipcRenderer.invoke('logo:get'),
  chooseLogo: () => ipcRenderer.invoke('logo:choose'),
  resetLogo: () => ipcRenderer.invoke('logo:reset'),
  getSound: () => ipcRenderer.invoke('sound:get'),
  getSoundData: (id) => ipcRenderer.invoke('sound:data', id),
  setSound: (id) => ipcRenderer.invoke('sound:set', id),
  setSoundVolume: (value) => ipcRenderer.invoke('sound:set-volume', value),
  setTagSound: (payload) => ipcRenderer.invoke('sound:set-tag', payload),
  chooseSound: () => ipcRenderer.invoke('sound:choose'),
  addSound: (payload) => ipcRenderer.invoke('sound:add', payload),
  removeSound: (id) => ipcRenderer.invoke('sound:remove', id),
  pinWidget: () => ipcRenderer.invoke('widget:pin'),
  onWidgetState: (callback) => {
    ipcRenderer.on('widget:state', (_event, state) => callback(state));
  },
  setWidgetOnTop: (enabled) => ipcRenderer.invoke('widget:on-top-set', enabled),
  getHotkeys: () => ipcRenderer.invoke('hotkeys:get'),
  setHotkey: (kind, accelerator) => ipcRenderer.invoke('hotkeys:set', { kind, accelerator }),
  resetHotkey: (kind) => ipcRenderer.invoke('hotkeys:reset', kind),
  pauseHotkeys: () => ipcRenderer.invoke('hotkeys:pause'),
  resumeHotkeys: () => ipcRenderer.invoke('hotkeys:resume'),
  setOpenPlanner: (enabled) => ipcRenderer.invoke('startup:set', enabled),
  exportData: () => ipcRenderer.invoke('data:export'),
  importData: () => ipcRenderer.invoke('data:import'),
  exportSettings: () => ipcRenderer.invoke('settings:export'),
  importSettings: () => ipcRenderer.invoke('settings:import'),
  exportFormat: (format) => ipcRenderer.invoke('data:export-format', format),
  importIcs: () => ipcRenderer.invoke('data:import-ics'),
  openDataFolder: () => ipcRenderer.invoke('data:open-folder'),
  getCleanup: () => ipcRenderer.invoke('cleanup:get'),
  setCleanup: (value) => ipcRenderer.invoke('cleanup:set', value),
  getOverdue: () => ipcRenderer.invoke('overdue:get'),
  setOverdue: (payload) => ipcRenderer.invoke('overdue:set', payload),
  getSnoozePresets: () => ipcRenderer.invoke('snooze:get'),
  setSnoozePresets: (presets) => ipcRenderer.invoke('snooze:set', presets),
  getTemplates: () => ipcRenderer.invoke('templates:get'),
  saveTemplate: (payload) => ipcRenderer.invoke('templates:save', payload),
  deleteTemplate: (id) => ipcRenderer.invoke('templates:delete', id),
  getSavedSearches: () => ipcRenderer.invoke('saved-searches:get'),
  saveSavedSearch: (payload) => ipcRenderer.invoke('saved-searches:save', payload),
  deleteSavedSearch: (id) => ipcRenderer.invoke('saved-searches:delete', id),
  getHiddenTags: () => ipcRenderer.invoke('tags:hidden'),
  hideTag: (tag) => ipcRenderer.invoke('tags:hide', tag),
  dragStart: () => ipcRenderer.invoke('widget:drag-start'),
  dragMove: (dx, dy) => ipcRenderer.invoke('widget:drag-move', { dx, dy }),
  dragEnd: () => ipcRenderer.invoke('widget:drag-end'),
  resizeStart: () => ipcRenderer.invoke('widget:resize-start'),
  resizeMove: (dx, dy) => ipcRenderer.invoke('widget:resize-move', { dx, dy }),
  resizeEnd: () => ipcRenderer.invoke('widget:resize-end'),
  reminderCurrent: () => ipcRenderer.invoke('reminder:current'),
  reminderAction: (action, options) => ipcRenderer.invoke('reminder:action', action, options),
  openLink: (url) => ipcRenderer.invoke('link:open', url),
  onTasksChanged: (callback) => {
    const handler = () => callback();
    ipcRenderer.on('tasks:changed', handler);
    return () => ipcRenderer.removeListener('tasks:changed', handler);
  },
  onReminderShow: (callback) => {
    ipcRenderer.on('reminder:show', (_event, task) => callback(task));
  },
  onEditTask: (callback) => {
    const handler = (_event, taskId) => callback(taskId);
    ipcRenderer.on('planner:edit-task', handler);
    return () => ipcRenderer.removeListener('planner:edit-task', handler);
  }
});
