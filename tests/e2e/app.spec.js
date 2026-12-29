/* global document, getComputedStyle */
const { test, expect } = require('@playwright/test');
const { _electron: electron } = require('playwright');
const fs = require('node:fs');
const os = require('node:os');
const path = require('node:path');

const root = path.join(__dirname, '..', '..');
const paletteKey = process.platform === 'darwin' ? 'Meta+K' : 'Control+K';

async function waitForPlanner(app) {
  const deadline = Date.now() + 30000;
  while (Date.now() < deadline) {
    const page = app.windows().find((candidate) => candidate.url().includes('planner.html'));
    if (page) return page;
    await new Promise((resolve) => setTimeout(resolve, 100));
  }
  throw new Error('planner window not found');
}

test('planner can add, search, toggle, archive and use the command palette', async () => {
  const userData = fs.mkdtempSync(path.join(os.tmpdir(), 'gonow-e2e-'));
  const args = ['.'];
  if (process.platform === 'linux') args.push('--no-sandbox');
  const app = await electron.launch({
    args,
    cwd: root,
    env: { ...process.env, GONOW_USER_DATA: userData, PP_NOLOCK: '1', PP_DEBUG: '1' }
  });

  try {
    const planner = await waitForPlanner(app);
    const errors = [];
    planner.on('console', (message) => {
      if (message.type() === 'error') errors.push(message.text());
    });
    planner.on('pageerror', (error) => errors.push(String(error)));

    await expect(planner.locator('#titleInput')).toBeVisible();
    const title = `E2E task ${Date.now()}`;
    await planner.locator('#titleInput').fill(title);
    await planner.locator('#addSubmit').click();
    await expect(planner.locator('#dayList')).toContainText(title);

    const repeatTitle = `E2E repeat ${Date.now()}`;
    await planner.locator('#titleInput').fill(repeatTitle);
    await planner.locator('#repeatBtn').click();
    await planner.locator('.pp-choice[data-value="everyN"]').click();
    await planner.locator('#repeatInterval').fill('3');
    await planner.locator('#addSubmit').click();
    const repeatRow = planner.locator('#dayList .day-item', { hasText: repeatTitle }).first();
    await expect(repeatRow.locator('.badge')).toContainText('каждые 3');

    await planner.locator('#searchInput').fill(title);
    await expect(planner.locator('#searchResults')).toContainText(title);
    await planner.locator('#searchInput').fill('');
    await expect(planner.locator('#searchView')).toBeHidden();

    const row = planner.locator('#dayList .day-item', { hasText: title }).first();
    await row.locator('.checkbox').click();
    await expect(row).toHaveClass(/done/);

    await planner.locator('.filter-chip[data-filter="done"]').click();
    planner.once('dialog', (dialog) => dialog.accept());
    await planner.locator('#clearDoneBtn').click();
    await planner.locator('.filter-chip[data-filter="archived"]').click();
    const archivedRow = planner.locator('#searchResults .day-item', { hasText: title }).first();
    await expect(archivedRow).toBeVisible();
    await archivedRow.locator('.restore-btn').click();
    await expect(planner.locator('#searchResults .day-item', { hasText: title })).toHaveCount(0);
    await planner.locator('.filter-chip[data-filter="all"]').click();
    await expect(planner.locator('#dayList')).toContainText(title);

    await planner.keyboard.press(paletteKey);
    await expect(planner.locator('#paletteOverlay')).toBeVisible();
    await planner.locator('#paletteInput').fill('архив');
    await expect(planner.locator('#paletteList')).toContainText('Открыть архив');
    await planner.keyboard.press('Enter');
    await expect(planner.locator('.filter-chip[data-filter="archived"]')).toHaveClass(/active/);
    await expect(planner.locator('#paletteOverlay')).toBeHidden();

    await planner.keyboard.press(paletteKey);
    await expect(planner.locator('#paletteOverlay')).toBeVisible();
    await planner.keyboard.press('Escape');
    await expect(planner.locator('#paletteOverlay')).toBeHidden();

    await planner.keyboard.press(paletteKey);
    await planner.locator('#paletteInput').fill('новое');
    await planner.keyboard.press('Enter');
    await expect(planner.locator('#titleInput')).toBeFocused();

    expect(errors).toEqual([]);
  } finally {
    await app.close();
    fs.rmSync(userData, { recursive: true, force: true });
  }
});

test('font applies only to task fields and resets; snooze presets can be added, edited and removed', async () => {
  const userData = fs.mkdtempSync(path.join(os.tmpdir(), 'gonow-e2e-'));
  const args = ['.'];
  if (process.platform === 'linux') args.push('--no-sandbox');
  const app = await electron.launch({
    args,
    cwd: root,
    env: { ...process.env, GONOW_USER_DATA: userData, PP_NOLOCK: '1', PP_DEBUG: '1' }
  });

  try {
    const planner = await waitForPlanner(app);
    const errors = [];
    planner.on('console', (message) => {
      if (message.type() === 'error') errors.push(message.text());
    });
    planner.on('pageerror', (error) => errors.push(String(error)));

    await expect(planner.locator('#titleInput')).toBeVisible();
    await planner.locator('#settingsToggle').click();
    await expect(planner.locator('#fontFamilyInput')).toBeVisible();

    const customFont = () => planner.evaluate(() => document.documentElement.style.getPropertyValue('--font-custom'));

    await planner.locator('#fontFamilyInput').fill('Segoe UI');
    await expect.poll(customFont).toContain('Segoe UI');
    const applied = await planner.evaluate(() => ({
      title: getComputedStyle(document.querySelector('#titleInput')).fontFamily,
      note: getComputedStyle(document.querySelector('#noteInput')).fontFamily,
      tags: getComputedStyle(document.querySelector('#tagsInput')).fontFamily,
      titlePlaceholder: getComputedStyle(document.querySelector('#titleInput'), '::placeholder').fontFamily,
      notePlaceholder: getComputedStyle(document.querySelector('#noteInput'), '::placeholder').fontFamily
    }));
    for (const value of Object.values(applied)) expect(value).toContain('Segoe UI');

    await planner.locator('#fontFamilyInput').fill('');
    await expect.poll(customFont).toBe('');
    const reset = await planner.evaluate(() => ({
      title: getComputedStyle(document.querySelector('#titleInput')).fontFamily,
      note: getComputedStyle(document.querySelector('#noteInput')).fontFamily,
      tags: getComputedStyle(document.querySelector('#tagsInput')).fontFamily,
      titlePlaceholder: getComputedStyle(document.querySelector('#titleInput'), '::placeholder').fontFamily,
      notePlaceholder: getComputedStyle(document.querySelector('#noteInput'), '::placeholder').fontFamily
    }));
    for (const value of Object.values(reset)) expect(value).toContain('Tiny5');

    const presetButtons = planner.locator('#snoozePresetList .snooze-preset-btn');
    await expect(presetButtons).toHaveCount(1);
    await planner.locator('#snoozePresetValue').fill('30');
    await planner.locator('#snoozePresetUnit').selectOption('1');
    await planner.locator('#snoozePresetAdd').click();
    await expect(presetButtons).toHaveCount(2);
    await expect(presetButtons.nth(1)).toContainText('+30');

    await presetButtons.nth(0).click();
    await planner.locator('#snoozePresetValue').fill('15');
    await planner.locator('#snoozePresetAdd').click();
    await expect(presetButtons.nth(0)).toContainText('+15');

    await planner.locator('#snoozePresetList .snooze-preset-remove').click();
    await expect(presetButtons).toHaveCount(1);

    expect(errors).toEqual([]);
  } finally {
    await app.close();
    fs.rmSync(userData, { recursive: true, force: true });
  }
});

test('month view shows calendar, supports shortcuts, creates a task and opens the day', async () => {
  const userData = fs.mkdtempSync(path.join(os.tmpdir(), 'gonow-e2e-'));
  const args = ['.'];
  if (process.platform === 'linux') args.push('--no-sandbox');
  const app = await electron.launch({
    args,
    cwd: root,
    env: { ...process.env, GONOW_USER_DATA: userData, PP_NOLOCK: '1', PP_DEBUG: '1' }
  });

  try {
    const planner = await waitForPlanner(app);
    const errors = [];
    planner.on('console', (message) => {
      if (message.type() === 'error') errors.push(message.text());
    });
    planner.on('pageerror', (error) => errors.push(String(error)));

    await expect(planner.locator('#tabMonth')).toBeVisible();
    await planner.locator('#tabMonth').click();
    await expect(planner.locator('#monthView')).toBeVisible();
    await expect(planner.locator('#monthGrid .month-cell')).toHaveCount(42);
    await expect(planner.locator('#monthWeekdays .month-weekday')).toHaveCount(7);
    await expect(planner.locator('#monthEmpty')).toBeVisible();
    await expect(planner.locator('#rangeLabel')).not.toHaveText('');

    await planner.keyboard.press('Digit1');
    await expect(planner.locator('#dayView')).toBeVisible();
    await planner.keyboard.press('Digit3');
    await expect(planner.locator('#monthView')).toBeVisible();

    const todayCell = planner.locator('#monthGrid .month-cell.today');
    await expect(todayCell).toBeVisible();
    await todayCell.dblclick({ position: { x: 24, y: 52 } });
    await expect(planner.locator('#titleInput')).toBeFocused();

    const title = `Month task ${Date.now()}`;
    await planner.locator('#titleInput').fill(title);
    await planner.locator('#noNotifyToggle').click();
    await planner.locator('#addSubmit').click();
    await expect(planner.locator('#monthGrid')).toContainText(title);
    await expect(planner.locator('#monthEmpty')).toBeHidden();

    await planner.locator('#monthGrid .month-cell.today .month-day-head').click();
    await expect(planner.locator('#dayView')).toBeVisible();
    await expect(planner.locator('#dayList')).toContainText(title);

    expect(errors).toEqual([]);
  } finally {
    await app.close();
    fs.rmSync(userData, { recursive: true, force: true });
  }
});

test('search quick filters and saved searches work', async () => {
  const userData = fs.mkdtempSync(path.join(os.tmpdir(), 'gonow-e2e-'));
  const args = ['.'];
  if (process.platform === 'linux') args.push('--no-sandbox');
  const app = await electron.launch({
    args,
    cwd: root,
    env: { ...process.env, GONOW_USER_DATA: userData, PP_NOLOCK: '1', PP_DEBUG: '1' }
  });

  try {
    const planner = await waitForPlanner(app);
    const errors = [];
    planner.on('console', (message) => {
      if (message.type() === 'error') errors.push(message.text());
    });
    planner.on('pageerror', (error) => errors.push(String(error)));

    const title = `Filter task ${Date.now()}`;
    await planner.locator('#titleInput').fill(title);
    await planner.locator('#importantToggle').click();
    await planner.locator('#noNotifyToggle').click();
    await planner.locator('#addSubmit').click();
    await expect(planner.locator('#dayList')).toContainText(title);

    await expect(planner.locator('#savedSearchRow')).toHaveCount(0);
    await expect(planner.locator('#savedSearchSelect')).toHaveCount(0);
    await expect(planner.locator('#searchClear')).toHaveCount(0);

    await planner.locator('#searchInput').fill(title);
    await planner.locator('.filter-chip[data-filter="important"]').click();
    await expect(planner.locator('#searchView')).toBeVisible();
    await expect(planner.locator('#searchResults')).toContainText(title);

    await expect(planner.locator('#saveSearchBtn')).toBeVisible();
    await planner.locator('#saveSearchBtn').click();

    await planner.locator('#searchInput').click();
    await expect(planner.locator('#savedSearchMenu')).toBeVisible();
    await expect(planner.locator('.saved-search-option')).toHaveCount(1);
    await expect(planner.locator('.saved-search-option')).toContainText(title);

    await planner.locator('#searchInput').fill('');
    await expect(planner.locator('#savedSearchMenu')).toBeHidden();
    await planner.locator('.filter-chip[data-filter="all"]').click();
    await expect(planner.locator('#dayView')).toBeVisible();
    await expect(planner.locator('#saveSearchBtn')).toBeHidden();

    await planner.locator('#searchInput').click();
    await expect(planner.locator('#savedSearchMenu')).toBeVisible();
    await expect(planner.locator('.saved-search-option')).toHaveCount(1);
    await planner.locator('.saved-search-option').click();
    await expect(planner.locator('#savedSearchMenu')).toBeHidden();
    await expect(planner.locator('#searchView')).toBeVisible();
    await expect(planner.locator('#searchResults')).toContainText(title);
    await expect(planner.locator('.filter-chip[data-filter="important"]')).toHaveClass(/active/);

    await planner.locator('#searchInput').click();
    await expect(planner.locator('#savedSearchMenu')).toBeVisible();
    await planner.locator('.saved-search-delete').click();
    await expect(planner.locator('.saved-search-option')).toHaveCount(0);
    await expect(planner.locator('#savedSearchMenu')).toBeHidden();

    await planner.locator('#searchInput').fill('');
    await planner.locator('.filter-chip[data-filter="undated"]').click();
    await expect(planner.locator('#searchView')).toBeVisible();
    await expect(planner.locator('#searchEmpty')).toBeVisible();

    expect(errors).toEqual([]);
  } finally {
    await app.close();
    fs.rmSync(userData, { recursive: true, force: true });
  }
});

test('task templates can be saved, applied and removed; task can be duplicated', async () => {
  const userData = fs.mkdtempSync(path.join(os.tmpdir(), 'gonow-e2e-'));
  const args = ['.'];
  if (process.platform === 'linux') args.push('--no-sandbox');
  const app = await electron.launch({
    args,
    cwd: root,
    env: { ...process.env, GONOW_USER_DATA: userData, PP_NOLOCK: '1', PP_DEBUG: '1' }
  });

  try {
    const planner = await waitForPlanner(app);
    const errors = [];
    planner.on('console', (message) => {
      if (message.type() === 'error') errors.push(message.text());
    });
    planner.on('pageerror', (error) => errors.push(String(error)));

    const title = `Template task ${Date.now()}`;
    await planner.locator('#titleInput').fill(title);
    await planner.locator('#noteInput').fill('Шаблонная заметка');
    await planner.locator('#tagsInput').fill('дом, дела');
    await expect(planner.locator('#templateSelect option')).toHaveCount(1);

    await planner.locator('#templateSaveBtn').click();
    await expect(planner.locator('#templateSelect option')).toHaveCount(2);
    await expect(planner.locator('#templateSelect')).toHaveValue(/^tpl-/);

    await planner.locator('#templateSelect').selectOption('');
    await planner.locator('#titleInput').fill('');
    await planner.locator('#noteInput').fill('');
    await planner.locator('#tagsInput').fill('');
    await planner.locator('#templateSelect').selectOption({ index: 1 });
    await expect(planner.locator('#titleInput')).toHaveValue(title);
    await expect(planner.locator('#noteInput')).toHaveValue('Шаблонная заметка');
    await expect(planner.locator('#tagsInput')).toHaveValue('дом, дела');
    await planner.locator('#noNotifyToggle').click();

    await planner.locator('#addSubmit').click();
    const row = planner.locator('#dayList .day-item', { hasText: title }).first();
    await expect(row).toBeVisible();
    await row.locator('.dup-btn').click();
    await expect(planner.locator('#dayList .day-item-title', { hasText: title })).toHaveCount(2);

    await planner.locator('#templateSelect').selectOption({ index: 1 });
    await expect(planner.locator('#templateDeleteBtn')).toBeVisible();
    await planner.locator('#templateDeleteBtn').click();
    await expect(planner.locator('#templateSelect option')).toHaveCount(1);

    expect(errors).toEqual([]);
  } finally {
    await app.close();
    fs.rmSync(userData, { recursive: true, force: true });
  }
});

test('theme dropdown changes theme without altering opacity', async () => {
  const userData = fs.mkdtempSync(path.join(os.tmpdir(), 'gonow-e2e-'));
  const args = ['.'];
  if (process.platform === 'linux') args.push('--no-sandbox');
  const app = await electron.launch({
    args,
    cwd: root,
    env: { ...process.env, GONOW_USER_DATA: userData, PP_NOLOCK: '1', PP_DEBUG: '1' }
  });

  try {
    const planner = await waitForPlanner(app);
    const errors = [];
    planner.on('console', (message) => {
      if (message.type() === 'error') errors.push(message.text());
    });
    planner.on('pageerror', (error) => errors.push(String(error)));

    await planner.locator('#settingsToggle').click();
    await expect(planner.locator('#themeGrid')).toHaveCount(0);
    await expect(planner.locator('#appearanceProfile')).toHaveCount(0);
    await expect(planner.locator('#widgetOpacity')).toHaveValue('100');
    await expect(planner.locator('#quickOpacity')).toHaveValue('100');

    await planner.locator('#themeSelectBtn').click();
    await expect(planner.locator('#themeMenu')).toBeVisible();
    await expect(planner.locator('#themeMenu .theme-option')).toHaveCount(9);
    await expect(planner.locator('#themeMenu .theme-dot')).toHaveCount(9);

    const themeColors = async () =>
      planner.evaluate(() => {
        const style = getComputedStyle(document.documentElement);
        return ['--bg', '--ink', '--rose'].map((name) => style.getPropertyValue(name).trim().toLowerCase());
      });

    await planner.locator('#themeMenu .theme-option[data-theme="warm"]').click();
    await expect(planner.locator('html')).toHaveAttribute('data-theme', 'warm');
    await expect(planner.locator('#themeSelectDot')).toHaveAttribute('data-theme', 'warm');
    await expect(planner.locator('#themeMenu')).toBeHidden();
    expect(await themeColors()).toEqual(['#f5f1ea', '#2e2a27', '#c86b4a']);
    await expect(planner.locator('#widgetOpacity')).toHaveValue('100');
    await expect(planner.locator('#quickOpacity')).toHaveValue('100');

    await planner.locator('#themeSelectBtn').click();
    await planner.locator('#themeMenu .theme-option[data-theme="ocean"]').click();
    await expect(planner.locator('html')).toHaveAttribute('data-theme', 'ocean');
    await expect(planner.locator('#themeSelectDot')).toHaveAttribute('data-theme', 'ocean');
    expect(await themeColors()).toEqual(['#0f1b2d', '#e8eef5', '#3fa9c9']);

    await planner.locator('#themeSelectBtn').click();
    await planner.locator('#themeMenu .theme-option[data-theme="garden"]').click();
    await expect(planner.locator('html')).toHaveAttribute('data-theme', 'garden');
    await expect(planner.locator('#themeSelectDot')).toHaveAttribute('data-theme', 'garden');
    expect(await themeColors()).toEqual(['#f2f5ef', '#1f3a2e', '#d9a441']);

    await planner.locator('#themeSelectBtn').click();
    await planner.locator('#themeMenu .theme-option[data-theme="night"]').click();
    await expect(planner.locator('html')).toHaveAttribute('data-theme', 'night');
    await expect(planner.locator('#themeSelectDot')).toHaveAttribute('data-theme', 'night');
    await expect(planner.locator('#themeMenu')).toBeHidden();
    const nightLabel = await planner.locator('#themeSelectLabel').textContent();
    expect(nightLabel).toBeTruthy();
    await expect(planner.locator('#widgetOpacity')).toHaveValue('100');
    await expect(planner.locator('#quickOpacity')).toHaveValue('100');

    await planner.locator('#themeSelectBtn').click();
    await planner.locator('#themeMenu .theme-option[data-theme="peach"]').click();
    await expect(planner.locator('html')).toHaveAttribute('data-theme', 'peach');
    await expect(planner.locator('#themeSelectDot')).toHaveAttribute('data-theme', 'peach');
    await expect(planner.locator('#themeMenu')).toBeHidden();
    const dayLabel = await planner.locator('#themeSelectLabel').textContent();
    expect(dayLabel).not.toBe(nightLabel);

    expect(errors).toEqual([]);
  } finally {
    await app.close();
    fs.rmSync(userData, { recursive: true, force: true });
  }
});
