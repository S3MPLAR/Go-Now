# Go, Now! 2.6.0

Пиксельный планер задач с виджетом на рабочем столе для Windows, Linux и macOS.

## Что нового

- **Месячный вид:** календарная сетка месяца, перетаскивание задач между днями, двойной клик по пустому дню открывает форму с этой датой, клик по числу открывает день. Виды переключаются клавишами `1`/`2`/`3`, переход к сегодня — `T`.
- **Шаблоны задач:** сохраняйте до 30 шаблонов из формы дела (название, заметка, время, повтор, важность и теги), применяйте их одним выбором и удаляйте; любую задачу можно дублировать.
- **Сохранённые поиски:** сохраняйте запрос, фильтр и тег и выбирайте их в выпадающем списке при вводе в строку поиска; записи можно удалять, кнопка сохранения находится рядом со строкой поиска.
- **Экспорт и импорт настроек:** сохраняйте настройки приложения в JSON и переносите их на другое устройство; задачи при этом не меняются.
- **Темы:** единый выпадающий список тем с цветовыми точками; добавлены «Тёплый минимализм», «Ночной океан» и «Свежий сад» — всего девять тем.
- **Надёжность и доступность:** блокировка файла данных, защита MCP от записи при работающем приложении, клавиатурная навигация и ARIA-атрибуты для видов и задач.

## Установка

### Windows 10/11 (x64)

- `gonow-2.6.0-setup.exe` — установщик для текущего пользователя, без прав администратора.
- `gonow-2.6.0-portable.exe` — портативная версия.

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

# Go, Now! 2.6.0 (English)

A pixel-art task planner with a desktop widget for Windows, Linux and macOS.

**Highlights:** month view with drag-and-drop between days and keyboard shortcuts
`1`/`2`/`3` and `T`; task templates (up to 30) and task duplication; saved searches
in a search dropdown; settings export/import in JSON; a unified theme picker with
nine palettes including Warm minimalism, Night ocean and Fresh garden; data-lock
and MCP write-guard reliability improvements plus keyboard/ARIA accessibility
updates.

**Install:** download the asset for your platform above. Builds are unsigned; on
first launch use SmartScreen “More info → Run anyway” or Gatekeeper right-click →
Open. Checksums are provided in `SHA256SUMS-*.txt`.

MIT © 2026 Alexander Ancibor.
