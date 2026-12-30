# Go, Now!

A pixel-art task planner with a desktop widget for Windows, macOS and Linux.
Retro pixel graphics, nine color themes, Russian and English UI, local-only data,
and optional AI-assistant integration via MCP.

Version 2.7.0 · Windows 10/11 (x64), macOS (x64 / arm64), Linux (x64) · MIT

**Download:** [Windows installer 2.7.0](https://github.com/S3MPLAR/Go-Now/releases/download/v2.7.0/gonow-2.7.0-setup.exe) · [Windows portable](https://github.com/S3MPLAR/Go-Now/releases/download/v2.7.0/gonow-2.7.0-portable.exe) · [all builds and releases](https://github.com/S3MPLAR/Go-Now/releases/latest)

Support the project: [Boosty](https://boosty.to/anc/donate)

## Features

- **Desktop widget** — on Windows it sits behind the desktop icons (pinned to the
  wallpaper WorkerW layer); on macOS and Linux it is a floating desktop window,
  managed from the tray, with an optional "Always on top". Today's tasks, pixel
  checkboxes with strikethrough, quick add, drag by the header, resize from the
  bottom-right corner (position and size are saved), double-click the header or a
  task to open the planner.
- **Planner window** — day, week and month views, date navigation, tasks with date,
  time, repeat and note, deletion. Full-screen / restore-window button. Double-click
  a task in the week or month view to edit it; the list scrolls when there are many
  tasks. In the month view tasks can be dragged between days, double-clicking an empty
  day opens the form with that date filled in, and clicking the day number opens the day.
- **Growing note field** — the note input expands as you type so the whole text
  is visible (up to 1000 characters).
- **Task editing** — the pencil button on a task (planner and widget) opens the
  "Current task" form with the same fields; Save updates the task, Cancel returns
  to "New task".
- **Task templates** — save up to 30 templates from the task form (title, note,
  time, repeat, important flag and tags), apply them in one selection and remove
  the ones you no longer need; any task can be duplicated from the list.
- **Date and time from the widget** — the "Date" button expands date and time
  pickers; without a date the task is created for today.
- **Pixel date picker** — a custom calendar with month navigation, today
  highlight and Today/Clear buttons; time is picked with hour and minute columns
  and a Now button. Dates and times can also be typed manually — dots in dates are
  inserted automatically (`25122026` → `25.12.2026`).
- **Global hotkeys** — `Alt+Shift+Q` opens the planner by default, `Ctrl+Alt+Space`
  opens quick add. Both are configurable in settings: click a field to start
  recording (it blinks), the new combination is saved immediately, Esc cancels.
  Each field has a Reset button. The global shortcuts are paused while recording;
  a taken combination shows an error.
- **Quick add** — `Ctrl+Alt+Space` from anywhere: a mini window near the cursor
  understands "tomorrow", "on Monday", "in 3 days", `15:00`, "9 pm", `15.11`,
  `#tags`, `!` (important) and "no date". The "No reminder" button mutes the
  reminder sound. Chips preview the parse before saving, Enter adds, Esc closes.
- **Search and filters** — search across titles, notes and tags on all dates,
  results grouped by day; typing `#` shows a dropdown of known tags with keyboard
  navigation. A saved search (query, filter and tag) appears in a dropdown while
  typing, and the current search can be saved with the button next to the search
  field. Filters All / Active / Done / Archive and a tag filter. Completed tasks
  can be archived with one button, restored, or deleted forever; auto-archiving is
  configurable for 30 or 90 days.
- **Command palette** — `Ctrl+K` (or `Cmd+K`): fuzzy command search, arrow keys
  and Enter; new task, search, day/week/month, archive, statistics, settings, MCP,
  export/import, data folder, themes and languages.
- **Important, tags and order** — the "!" flag lifts a task in the list; up to five
  tags per task, clicking a tag applies a filter; drag to reorder within a day,
  drop onto another day in the week view.
- **Bulk mode** — the "Bulk" button lets you select tasks with checkboxes or by
  sweeping with the left mouse button and apply Complete, Reopen, Move to today or
  Delete. Selected tasks can be dragged with the left mouse button onto any weekday
  in the week view.
- **Animations** — a unified motion system with a System / Minimal / Off setting:
  smooth panels, lists, drag-and-drop and view transitions, task enter/complete
  animations, toast progress bar and pixel effects.
- **Undo** — deleting, completing, archiving, restoring and clearing the archive
  show a 3-second toast with an Undo button.
- **Statistics** — done today, last 7 days and a day streak; a mini bar chart in
  the side panel.
- **Data safety** — atomic file writes, daily backups in `backups/` (7 kept),
  recovery from `.bak` on corrupt JSON, and optional auto-archiving of completed
  tasks (off by default).
- **Task flags** — in the planner form: "zzz" (no reminder: the date is kept,
  the reminder sound is muted), "!" (important tag and priority), and the snail
  icon (no due date: no date, time or repeat — the task goes to "No due date").
  Quick add also has a "No reminder" button.
- **Incomplete tasks** — unfinished tasks with a past date are kept in an
  "Incomplete" section (widget and planner) with the due date and a "Move to
  today" button.
- **Overdue tasks** — unfinished tasks change color: same day after the due
  time — "hour", next day — "day", after 3 days — "3+ days". Highlighting can be
  disabled and colors customized in settings.
- **Widget safety** — position and size are clamped to the work area; on
  monitor/DPI changes the widget is brought back on screen. If Explorer restarts
  or the pin is lost, the widget is recreated/re-pinned automatically.
- **Startup option** — disable opening the planner on launch (widget only).
- **Export / import** — export tasks to JSON, ICS, CSV and Markdown; import JSON
  and ICS in settings (import replaces the list after confirmation). Settings can
  also be exported and imported as a separate JSON file without touching tasks.
  The Data section is split into Task data, Settings data and Calendar data
  groups.
- **Repeats** — daily, weekly, monthly, weekdays, or every N days: completing a
  task creates the next one. Unchecking removes the auto-created copy.
- **Reminders** — a compact popup with a configurable notification sound: task
  title, note, clickable links. "Open", "Done" and "Snooze" buttons: "Open" opens
  the task in the planner directly in edit mode; one preset snoozes immediately,
  several presets open a choice popup; up to 8 presets are configurable in
  settings. Auto-snooze after a minute; double-click the card also opens the task
  in the editor.
- **Auto-update** — checks GitHub Releases on launch and every 6 hours, downloads
  in the background and offers a restart; "Check for updates" is available in the
  tray menu and settings.
- **Tray and autostart** — the app minimizes to the tray; autostart with Windows
  (enabled after installation).
- **Themes** — nine palettes: Warm minimalism, Peach (default), Fresh garden, Mint,
  Sky, Lavender, Night, Night ocean and Monochrome, selected from a dropdown.
  Applied to the planner, widget and reminders. You can also pick a system font
  for task titles, notes and tags and adjust the opacity of the widget and
  quick-add window.
- **Custom logo** — PNG/JPG/WebP: the image is copied to the data folder and
  replaces the logo in the planner header; Reset restores the default.
- **Notification sound** — 6 built-in options and up to 5 custom
  MP3/WAV/OGG/M4A files up to 5 MB: pick from a list, preview, adjust volume and
  remove custom sounds; separate sounds for Important and custom tags.
- **Languages** — Russian and English, switchable in settings.

## Keyboard shortcuts

| Keys             | Action                                          |
| ---------------- | ----------------------------------------------- |
| `Ctrl+Alt+Space` | Quick add from anywhere (default, configurable) |
| `Alt+Shift+Q`    | Open/hide the planner (default, configurable)   |
| `N` or `Ctrl+N`  | New task                                        |
| `/` or `Ctrl+F`  | Search                                          |
| `1` / `2` / `3`  | Day / week / month                              |
| `T`              | Go to today                                     |
| `↑` / `↓`        | Move between tasks                              |
| `Space`          | Complete / restore                              |
| `Enter`          | Edit task                                       |
| `Delete`         | Delete task (with undo)                         |
| `Esc`            | Reset search / close window                     |

## Installation

**Windows 10/11 (x64)**

1. Download `gonow-2.7.0-setup.exe` (installer) or `gonow-2.7.0-portable.exe`
   (portable, no installation).
2. Run it. The installer installs per-user (no administrator rights) and creates
   desktop and Start menu shortcuts.
3. The planner opens on first launch and the widget appears on the desktop.

**Linux (x64)**

- AppImage: `chmod +x gonow-2.7.0-linux-x86_64.AppImage`, then run it.
- Debian/Ubuntu: `sudo apt install ./gonow-2.7.0-linux-amd64.deb`.

**macOS (x64 / arm64, unsigned)**

- `gonow-2.7.0-mac-x64.dmg` or `.zip` (Intel); `gonow-2.7.0-mac-arm64.dmg` or
  `.zip` (Apple Silicon).
- Gatekeeper may block the first launch: right-click `Go, Now!.app` → Open, or
  run `xattr -cr "/Applications/Go, Now!.app"`.

Data lives in the app data folder:

- Windows: `%APPDATA%\Go, Now!\pixel-planner.json`
- macOS: `~/Library/Application Support/Go, Now!/pixel-planner.json`
- Linux: `~/.config/Go, Now!/pixel-planner.json`

## Data and privacy

- All tasks, settings and the logo are stored locally in the app data folder
  (Windows: `%APPDATA%\Go, Now!`, macOS: `~/Library/Application Support/Go, Now!`,
  Linux: `~/.config/Go, Now!`).
- The file is written atomically (temp file + rename); on launch a
  `pixel-planner.json.bak` and a daily copy in `backups/` are created (last 7
  kept). If the JSON is corrupt, the app recovers from a backup.
- No telemetry, no network requests. Nothing leaves the machine.
- The optional MCP integration uses only a local bridge (a named pipe on Windows,
  a Unix socket on macOS/Linux) with a random token stored in `bridge.json`.

## MCP server

`mcp/gonow-mcp.js` is a stdio MCP server for AI assistants (opencode and other
MCP clients). The TypeScript sources (`mcp/src/`) use the official
`@modelcontextprotocol/server` v2 and Zod; `npm run build:mcp` bundles them into
one CJS file. Requires Node.js >= 20. Tools:

- `list_tasks` — filters `date`, `from`/`to`, `search`, `include_done`,
  `include_archived`;
- `add_task` — one task (including `important` and `tags`);
- `add_tasks` — several tasks in one call;
- `update_task` — edit by `id` (including `done`, `important`, `tags`);
- `delete_task` — delete by `id`;
- `complete_task` — complete or reopen a task;
- `snooze_task` — snooze a reminder by N minutes (default: first preset in settings, up to 366 days);
- `get_stats` — active, done, archived, overdue, today and 7-day counts;
- `list_tags` — tags with task counts;
- `archive_task` / `restore_task` — archive and restore by `id`.

While the app is running, MCP uses the local bridge (named pipe on Windows, Unix
socket on macOS/Linux), so changes appear in the UI immediately. When the app is
closed, the server writes to the data file directly (atomic, with a lock);
changes are picked up on the next launch.

The bridge logs requests to the app data folder (`bridge.log`,
`method path status ms`) and exposes `GET /health`. Quick check:
`npm run mcp:smoke`.

opencode configuration (`~/.config/opencode/opencode.json`):

```json
{
  "mcp": {
    "gonow": {
      "type": "local",
      "command": ["node", "<path-to-project>/mcp/gonow-mcp.js"],
      "enabled": true
    }
  }
}
```

Restart opencode after changing the config.

The app ships a ready-made panel: **Settings → Connect MCP**. It shows the correct
server path for the installed version and ready configs for opencode, Claude
Desktop, Cursor, Cline and other clients, with a “Copy” button — no manual
editing required.

## Building from source

```powershell
npm install
npm start          # run (builds MCP when needed)
npm test           # store and parser tests
npm run smoke      # app boot check
npm run build:mcp  # build mcp/gonow-mcp.js from mcp/src
npm run mcp:smoke  # MCP check (bridge or file mode)
npm run dist:win   # Windows: installer + portable
npm run dist:linux # Linux: AppImage + deb (Linux or CI)
npm run dist:mac   # macOS: dmg + zip (macOS only)
```

The icons `build/icon.png`, `build/icon.icns` and tray icons are committed;
`npm run icons` regenerates them on Windows (PowerShell).

Asset scripts: `npm run brand` (icons and logo from `assets/source/`),
`npm run ico` (multi-size `build/icon.ico`), `npm run winicons` (window icons),
`npm run icons` (PNG/ICNS and tray icons for macOS/Linux).

Cross-platform builds run in GitHub Actions (`.github/workflows/build.yml`):
Windows, Linux and macOS. macOS builds only on a macOS runner.

See [DEVELOPMENT.md](DEVELOPMENT.md) for details.

## Structure

```
main.js              — main process: windows, tray, reminders, IPC, bridge
preload.js           — safe renderer ↔ main bridge
src/store.js         — tasks, repeats, snooze, due-task checks
src/pin.js           — desktop pinning (PowerShell + WorkerW)
src/sound-routing.js — sound selection for important tasks and tags
src/platform.js      — autostart, tray and paths for Windows/macOS/Linux
.github/workflows/   — CI builds for Windows/Linux/macOS
renderer/widget.*    — desktop widget
renderer/planner.*   — planner window
renderer/quick.*     — quick-add mini window
renderer/reminder.*  — reminder popup
renderer/shared/     — theme, i18n, date/time pickers, sounds, quick-add parser
mcp/src/             — MCP server in TypeScript (v2 SDK + Zod)
mcp/gonow-mcp.js     — bundled CJS MCP server for clients
scripts/             — asset generation, tests, smoke tests
assets/source/       — icon and logo sources
build/icon.ico       — installer icon
```

## Limitations

- The build is not code-signed: Windows SmartScreen may warn on first launch.
- The macOS build is also unsigned: Gatekeeper may require right-click → Open or
  `xattr -cr`.
- Auto-update works in the installed Windows build and the Linux AppImage; the
  Windows portable build, `.deb` package and unsigned macOS build must be updated
  manually.
- Desktop pinning behind icons is Windows-only (`WorkerW`). On macOS and Linux
  the widget is a floating desktop window, managed from the tray, with an
  optional "Always on top".
- On Linux, global hotkeys and the tray depend on the desktop environment: X11 is
  the most reliable; some features may be unavailable on Wayland.
- The AppImage requires `libfuse2`; without it run with `--appimage-extract-and-run`.
- The Windows portable build keeps data in `%APPDATA%` (not next to the `.exe`).
- The notification sound is one of 6 built-in Web Audio signals or up to 5
  custom files up to 5 MB each.

## License

Code and original assets are [MIT](LICENSE), © 2026 Alexander Ancibor.

Pixel Ultima and Tiny5 fonts are distributed under the SIL Open Font License 1.1;
full texts are in `renderer/assets/fonts/licenses/`. See
[THIRD_PARTY_NOTICES.md](THIRD_PARTY_NOTICES.md).

If you find the project useful, you can support development on
[Boosty](https://boosty.to/anc/donate).
