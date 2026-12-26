# Go, Now! 2.4.0

Пиксельный планер задач с виджетом на рабочем столе для Windows, Linux и macOS.

## Что нового

- **Просроченные задачи:** незакрытые дела меняют цвет — в день срока после времени «час», на следующий день «день», через 3 дня и больше «3+ дня». Подсветка работает в планере и виджете, отключается в настройках, цвета настраиваются.
- **Недельный вид:** двойной клик по задаче открывает её редактирование.
- **Исправление:** список задач в планере снова прокручивается при большом количестве дел.

## Установка

### Windows 10/11 (x64)

- `gonow-2.4.0-setup.exe` — установщик для текущего пользователя, без прав администратора.
- `gonow-2.4.0-portable.exe` — портативная версия.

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

# Go, Now! 2.4.0 (English)

A pixel-art task planner with a desktop widget for Windows, Linux and macOS.

**Highlights:** unfinished overdue tasks change color (same day — “hour”, next
day — “day”, 3+ days — “3+ days”) in planner and widget with configurable colors;
double-click a task in the week view to edit it; fixed planner scrolling with many
tasks.

**Install:** download the asset for your platform above. Builds are unsigned; on
first launch use SmartScreen “More info → Run anyway” or Gatekeeper right-click →
Open. Checksums are provided in `SHA256SUMS-*.txt`.

MIT © 2026 Alexander Ancibor.
