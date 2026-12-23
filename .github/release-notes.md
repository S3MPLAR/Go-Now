# Go, Now! 2.2.0

Пиксельный планер задач с виджетом на рабочем столе для Windows, Linux и macOS.

## Что нового

- **Флаги задачи:** кнопки «zzz» (без уведомления — дата сохраняется, звук напоминания отключён), «!» (важное) и улитка (без даты и времени).
- **Быстрое добавление:** кнопка «Без уведомления».
- **Двойной клик:** по задаче в виджете и по карточке напоминания открывает полный планер.
- **Автообновление:** проверка новых версий в GitHub Releases при запуске и раз в 6 часов, загрузка в фоне и предложение перезапустить приложение; ручная проверка — в меню трея.
- **Исправления:** календарь закрывается повторным кликом; иконка «без срока» заменена на улитку; `notify` и `date` развязаны в store и MCP.

## Установка

### Windows 10/11 (x64)

- `gonow-2.2.0-setup.exe` — установщик для текущего пользователя, без прав администратора.
- `gonow-2.2.0-portable.exe` — портативная версия.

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

# Go, Now! 2.2.0 (English)

A pixel-art task planner with a desktop widget for Windows, Linux and macOS.

**Highlights:** task flags (mute reminder, important, no due date with a snail
icon), no-reminder option in quick add, double-click on a widget task or reminder
opens the planner, GitHub auto-update via electron-updater, and a clearer
calendar and icons.

**Install:** download the asset for your platform above. Builds are unsigned; on
first launch use SmartScreen “More info → Run anyway” or Gatekeeper right-click →
Open. Checksums are provided in `SHA256SUMS-*.txt`.

MIT © 2026 Alexander Ancibor.
