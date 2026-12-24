# Go, Now! 2.3.0

Пиксельный планер задач с виджетом на рабочем столе для Windows, Linux и macOS.

## Что нового

- **Производительность:** асинхронное сохранение данных с debounce, таймер напоминаний по ближайшему сроку вместо постоянного опроса, коалерированные обновления планера с сохранением прокрутки и фокуса, пакетные операции очистки и восстановления, рендер списков через `DocumentFragment`.
- **Виджет:** тонкая рамка в цвет темы и пиксельная полоска прогресса.
- **Настройки:** исправлен ползунок громкости; добавлены статус и ручная проверка обновлений.
- **Напоминания:** кнопка «Открыть» в карточке и подсказка о двойном клике.
- **Исправления:** фоновые окна ограничены в троттлинге; виджет обновляет дату по таймеру полуночи; резервные копии, экспорт и импорт работают асинхронно.

## Установка

### Windows 10/11 (x64)

- `gonow-2.3.0-setup.exe` — установщик для текущего пользователя, без прав администратора.
- `gonow-2.3.0-portable.exe` — портативная версия.

### Linux (x64)

- `gonow-*-linux-*.AppImage` — `chmod +x` и запуск.
- `gonow-*-linux-*.deb` — `sudo apt install ./gonow-*-linux-*.deb`.

### macOS (x64, без подписи)

- `gonow-*-mac-x64.dmg` или `.zip`.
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

# Go, Now! 2.3.0 (English)

A pixel-art task planner with a desktop widget for Windows, Linux and macOS.

**Highlights:** faster data saving and reminder scheduling, coalesced planner
updates that keep scroll position and focus, batched clear/restore actions, a
thinner themed widget frame with a pixel progress bar, a fixed volume slider,
an updates status section in settings, and an Open button in reminder cards.

**Install:** download the asset for your platform above. Builds are unsigned; on
first launch use SmartScreen “More info → Run anyway” or Gatekeeper right-click →
Open. Checksums are provided in `SHA256SUMS-*.txt`.

MIT © 2026 Alexander Ancibor.
