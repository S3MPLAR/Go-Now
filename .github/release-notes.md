# Go, Now! 2.7.0

Пиксельный планер задач с виджетом на рабочем столе для Windows, Linux и macOS.

## Что нового

- **Анимации:** единая система плавного движения с настройкой «Анимации: как в системе / минимальные / выключены». Анимированы панели, аккордеоны, списки, drag&drop, переходы день/неделя/месяц, смена темы и командная палитра; добавлены анимации выполнения и добавления задач, прогресс-бар тоста и пиксельные эффекты.
- **Открытие задачи из напоминания:** кнопка «Открыть» и двойной клик по карточке открывают планер сразу в режиме редактирования нужной задачи — выбирается её дата и дневной вид. Лишние анимации при нажатии «Отложить» убраны.
- **Настройки «Данные»:** раздел разбит на группы «Данные из задач», «Данные из настроек» и «Данные из/для календарей»; ICS-экспорт подписан «ЭКСПОРТ ICS»; кнопка «Папка» убрана, подсказки сокращены.
- **Интерфейс:** порядок тем от тёплых к холодным, исправленный знак «−» у раскрытой статистики, тост отмены на 3 секунды.
- **Windows:** исправлен конфликт dev-ярлыка Electron с AppUserModelID приложения — иконка и имя Go, Now! стабильно отображаются в панели задач, ярлыки обновляются после обновления.

## Установка

### Windows 10/11 (x64)

- `gonow-2.7.0-setup.exe` — установщик для текущего пользователя, без прав администратора.
- `gonow-2.7.0-portable.exe` — портативная версия.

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

# Go, Now! 2.7.0 (English)

A pixel-art task planner with a desktop widget for Windows, Linux and macOS.

**Highlights:** a unified motion system with a System / Minimal / Off animation
setting; animated panels, accordions, lists, drag-and-drop, day/week/month
transitions, theme switching and command palette; task enter/complete animations,
toast progress bar and pixel effects. The reminder "Open" button and double-click
now open the planner directly in task edit mode. The Data section is split into
Task data, Settings data and Calendar data groups; the Folder button is removed
and hints are shorter. Toast undo timeout is now 3 seconds. Windows taskbar
icon/shortcut conflict with the dev Electron shortcut is fixed.

**Install:** download the asset for your platform above. Builds are unsigned; on
first launch use SmartScreen “More info → Run anyway” or Gatekeeper right-click →
Open. Checksums are provided in `SHA256SUMS-*.txt`.

MIT © 2026 Alexander Ancibor.
