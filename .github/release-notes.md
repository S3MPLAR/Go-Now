# Go, Now! 2.5.0

Пиксельный планер задач с виджетом на рабочем столе для Windows, Linux и macOS.

## Что нового

- **Массовый режим:** выделяйте несколько дел чекбоксами или ЛКМ-протяжкой и применяйте действия «Выполнить», «Вернуть», «На сегодня», «Удалить». Выбранные задачи можно перетащить левой кнопкой мыши на любой день недели в недельном виде.
- **Гибкое отложение:** в настройках можно добавить, изменить и удалить до 8 пресетов «Отложить». Если пресет один, кнопка откладывает сразу; если несколько — открывается окно выбора кнопок.
- **Свой шрифт:** системный шрифт применяется к названию дела, заметке и тегам. При очистке поля возвращается стандартный шрифт Go, Now!; при отсутствии кириллицы используется системный fallback.
- **Ручной ввод даты и времени:** дату и время можно вводить цифрами, точки подставляются автоматически (`25122026` → `25.12.2026`).
- **Теги в поиске:** при вводе `#` в строке поиска появляется список известных тегов с навигацией с клавиатуры.
- **Экспорт и импорт:** экспорт задач в JSON, ICS, CSV и Markdown; импорт JSON и ICS.
- **Оформление:** ползунки прозрачности виджета и окна быстрого добавления.
- **MCP:** `snooze_task` учитывает первый пресет из настроек и допускает до 366 дней; `add_task` и `update_task` принимают `date/time = null`; исправлены тексты MCP-блока.

## Установка

### Windows 10/11 (x64)

- `gonow-2.5.0-setup.exe` — установщик для текущего пользователя, без прав администратора.
- `gonow-2.5.0-portable.exe` — портативная версия.

### Linux (x64)

- `gonow-*-linux-*.AppImage` — `chmod +x` и запуск.
- `gonow-*-linux-*.deb` — `sudo apt install ./gonow-*-linux-*.deb`.

### macOS (x64 / arm64, без подписи)

- `gonow-*-mac-x64.dmg` или `.zip` (Intel) и `gonow-*-mac-arm64.dmg` или `.zip` (Apple Silicon).
- При первом запуске Gatekeeper может заблокировать приложение: правый клик по
  `Go, Now!.app` → «Открыть» или `xattr -cr "/Applications/Go, Now!.app"`.

## Контрольные суммы

В ассетах релиза: `SHA256SUMS-win.txt`, `SHA256SUMS-linux.txt`,
`SHA256SUMS-mac.txt`.

## Ссылки

- [README](https://github.com/S3MPLAR/Go-Now#readme)
- [CHANGELOG](https://github.com/S3MPLAR/Go-Now/blob/main/CHANGELOG.md)
- [Поддержать проект](https://boosty.to/anc/donate)

---

# Go, Now! 2.5.0 (English)

A pixel-art task planner with a desktop widget for Windows, Linux and macOS.

**Highlights:** bulk mode for completing, restoring, moving to today, deleting or
dragging several selected tasks onto a weekday in Week view; configurable snooze
presets (one-click default or a choice popup); custom system font for task titles,
notes and tags; manual date/time entry with automatic dots; `#` tag suggestions in
search; JSON/ICS/CSV/Markdown export and JSON/ICS import; widget and quick-add
opacity sliders; MCP snooze defaults follow the first preset and support up to 366
days, and `date/time = null` is accepted.

**Install:** download the asset for your platform above. Builds are unsigned; on
first launch use SmartScreen “More info → Run anyway” or Gatekeeper right-click →
Open. Checksums are provided in `SHA256SUMS-*.txt`.

MIT © 2026 Alexander Ancibor.
