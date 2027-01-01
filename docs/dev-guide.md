# Руководство разработчика

Проект намеренно живёт в одном файле `index.html` (HTML + CSS + JS, без сборки и npm). Это позволяет публиковать его на GitHub Pages из корня репозитория и открывать офлайн. Не добавляйте шаг сборки, если в этом нет необходимости.

## Структура `index.html`

| Часть | Где искать | Назначение |
|---|---|---|
| Стили | `<style>` в начале файла | тёмная/светлая тема, адаптив 1120/900/640 px, печать |
| Разметка секций | `<body>` → `<header>`, `<main>` | конфигуратор (`#studio`), правило (`#rule`), скачать (`#download`), раскрой (`#pattern`), спецификация (`#spec`), кожа (`#leather`), каталог (`#catalog`), референсы (`#refs`), сборка (`#assembly`), штамп (`#stamp`), шаблоны 3D (`#templates`) |
| Константы | `STOCKS`, `FINISHES`, `THREADS`, `LININGS`, `PRESETS`, `RING_PRESETS`, `RING_FORMATS`, `BOOK_FORMATS`, `PRINTERS`, `BANK_CARD`, `PASSPORT_BY`, `DEVICES` | справочники |
| Состояние | `DEF`, `sanitize()`, `S`, `save()` | всё состояние в `S`, валидация при загрузке из `localStorage`, JSON, слота или ссылки |
| Геометрия | `deriveRaw()` → `deriveCase/deriveCard/deriveBook/deriveRing/deriveJournal`, `journalInfo()`, `finalize()` | строит `M`: детали (`rawPieces`), раскладку (`pieces`, `bins`, `joins`), площади, время, лекала подкладки (`liningPieces`) |
| Раскладка | `invUsables`, `binFit`, `binPlace`, `splitForInventory`, `allocate` | MaxRects по кускам, дефекты, долевая, деление со стыками |
| Печать | `buildPrintPlan`, `buildPages`, `*SVG`, `exportPDF`, `exportDXF` | A4 1:1, калибровка, экономная раскладка, кондуктор колец, PDF/SVG/DXF |
| 3D | `ensureThree`, `leatherMaps`, `init3D`, `buildProduct`, `buildFlat`, `buildLayers`, `startLoop` | студия изделия (Three.js r160, dynamic import с jsDelivr) |
| 3D-сборка | `asmInit`, `ASTAGES`, `asmLoop` | 11 этапов сборки, слои, разрез шва |
| Штамп | `stampInit`, `buildTextGeometry`, `stampLoop` | превью и STL штампа |
| 3D-шаблоны | `tplPlan`, `tplBuildMesh`, `geoToSTLBinary`, `tplSTLto3MF`, `tplGenerate`, `tpl3DShow` | плитки 1:1, соединители, оценка печати, STL/3MF, 3D- и 2D-превью на столе |
| Самопроверка | `runTests()` | 53 ассерта, запуск через 1,6 с и по кнопке |

## Ключевые инварианты

- `derive()` вызывается часто и должен быть детерминированным (никаких обращений к DOM); `derive()` = `deriveRaw()` + `allocate()`.
- `sanitize(x)` — единственная точка входа для внешних данных (localStorage, JSON, слоты, `#s=`). Новые поля состояния добавляйте в `DEF` и `sanitize()`.
- Все размеры в геометрии — мм; в Three.js переводятся в метры (`/1000`).
- `rawPieces` — цельные детали (для «Заготовка (купить)» и 3D), `pieces` — размещённые/разделённые части (для печати и карт раскроя).
- `S.print.*` — булевы флаги состава печати; `S.skipPieces` — список `uid` деталей, снятых с печати.
- Самопроверка мутирует `S`; в конце каждого теста/блока состояние восстанавливается из `backup`. Если добавляете тест, который меняет `S`, восстанавливайте состояние.

## Как запустить и проверить

Локально:

```powershell
python -m http.server 8000
# http://localhost:8000/
```

Headless-проверка (PowerShell + Chrome, без Node):

```powershell
$chrome = "C:\Program Files\Google\Chrome\Application\chrome.exe"
$out = "$env:TEMP\cc_dom.html"
$url = "file:///" + ((Resolve-Path "index.html").Path -replace '\\','/')
$p = Start-Process -FilePath $chrome -ArgumentList @(
  "--headless=new","--disable-gpu","--no-sandbox","--disable-dev-shm-usage",
  "--user-data-dir=$env:TEMP\cc-prof","--virtual-time-budget=22000","--dump-dom",$url
) -RedirectStandardOutput $out -PassThru -WindowStyle Hidden
$p.WaitForExit(100000) | Out-Null
$dom = [System.IO.File]::ReadAllText($out, [System.Text.Encoding]::UTF8)
if ($dom.IndexOf('<div id="bootError"') -ge 0) { "BOOT ERROR" }
[regex]::Match($dom, 'Самопроверка:\s*\d+\s*/\s*\d+').Value
```

Ожидаемый результат: нет `bootError`, `Самопроверка: 53/53`.

В CI (`.github/workflows/ci.yml`) то же самое делает `tests/smoke.mjs`: проверяет отсутствие `bootError`, что самопроверка пройдена полностью и что на месте файлы PWA.

## Как добавить конструкцию

1. Добавьте запись в `CASE_DESIGNS`, `CARD_DESIGNS` или `BOOK_DESIGNS` (название, `kind`, описание, теги).
2. В соответствующей `derive*()` добавьте ветку по `kind` (детали, отверстия, сгибы).
3. При необходимости обновите `hardwareList()`, `techSteps()`, `techWarn()`, `techTips()`, `renderRule()`, 3D (`buildProduct()`), иконки (`refreshDesignIcons()`).
4. Добавьте конфигурацию в массив `cfgs` в `runTests()` — она автоматически проверяет геометрию, раскладку, A4-печать, заготовку и шов.

## Как добавить поле состояния

1. Значение по умолчанию — в `DEF`.
2. Валидация/нормализация — в `sanitize()` (числа через `nv()`, `clamp()`).
3. Привязка UI — в `syncUI()` (`val()`, `txt()`, `atr()`), обработчик — в `bind()` (обычно `set({...})` или `setPrint()`).
4. Если поле влияет на 3D-шаблоны — добавьте его в `tplSig()` (иначе плитки не будут помечены устаревшими).
5. Если поле влияет на цену/техкарту — проверьте `costCalc()`, `renderTech()`, `techText()`.
6. Если поле должно попадать в ссылку `#s=` — оно уже в `S`, дополнительных действий не нужно.

## Тесты

`runTests()` в конце файла проверяет:

- общие инварианты: геометрия, площадь, шов, кромка, калибровка;
- 20+ конфигураций (`cfgs`): чехлы, картхолдеры, книги, кольцевая обложка, журнал на резинках (A5, A6, TN Regular), отсек для ручки, мультикуски, маленький кусок;
- функциональные: журнал на резинках (корешок, отверстия, вставки, карман, петля, тексты техкарты), кольца (корешок, отверстия, размах), кондуктор пробивки (STL + PDF), лекала подкладки, параметрическая фурнитура, дефекты кожи, долевая, выбор деталей печати, ссылка на проект, себестоимость в техкарте, вес/время и стол принтера для 3D-шаблонов, нахлёст стыка, заготовка по цельным деталям, площадь по полигону.

Особенность: у обложки журнала `stitch: []` (нет шва по периметру), и `allocate()` сохраняет пустой `stitch` исходной детали (раньше он всегда пересчитывался как `inset(poly, seam)`). Если добавляете деталь без шва, передайте `stitch: []` в `piece()` — это корректно переживёт раскладку и деление.

## 3D и производительность

- Three.js и аддоны подключаются динамически (`ensureThree()`), поэтому при отсутствии сети/CDN приложение продолжает работать: включается 2D-эскиз, расчёты и печать доступны.
- Качество (`S.quality`): `low` — DPR 1, тени 1024, постобработка выкл.; `med` — DPR 1,5, тени 2048, постобработка выкл.; `high` — DPR 2, тени 4096, Bloom + SMAA + OutputPass.
- Если на `high` FPS стабильно ниже 20, качество автоматически снижается до `med`.
- Текстуры кожи процедурные (`leatherMaps()`), кэшируются по ключу `цвет|отделка|патина|размер|сетка`.
- Сцена шаблонов 3D (`tpl3DShow()`) инициализируется лениво при расчёте шаблона и рендерится только при изменении камеры (`tplDirty`).

## Полезные мелочи

- Кириллица в консоли PowerShell может отображаться некорректно — читайте отчёты через файлы в UTF-8 или инструментом чтения файлов.
- `git push` из PowerShell: при обрыве TLS помогает `git -c http.version=HTTP/1.1 push origin main`.
- Service Worker (`sw.js`) кэширует оболочку; при релизе меняйте `CACHE = "craftcases-vN"`.
