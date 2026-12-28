# Leather Atelier — parametric pattern configurator (English overview)

> The application UI is currently in Russian. This file is a concise English overview of the project and its features.

Single-file `index.html` web app (HTML + CSS + JS, no build, no backend) for designing and cutting leather goods: laptop/tablet/e-reader sleeves, card holders & wallets, book covers and **ring-binder notebook covers**. Works on GitHub Pages, locally, and offline as a PWA (Service Worker caches the app shell and CDN assets).

## Features
- **17 designs**: 4 sleeves (`slip`, `strap`, `lock`, `diag`), 11 card holders (`ch_slip`, `ch_slots`, `ch_pull`, `ch_bifold`, `ch_snap`, `ch_mag`, `ch_clip`, `ch_zip`, `ch_acc`, `ch_long`, `ch_fan`), book cover (`book_cover`) and ring-binder notebook cover (`ring_cover`).
- **Device catalogue**: 406 devices (110 laptops, 117 tablets, 179 e-readers).
- **Ring binder cover**: A4/A5/A6/B5/B6/Personal/Pocket or custom size; ring presets (6 rings 19/51 mm, 6 rings 13/38 mm, 6 rings 12.7/38 mm, 4 rings 80/80 mm, 3 rings 108 mm, custom 2–6 rings); ring diameter 10–45 mm; **spine = ring Ø + 2×(leather + board) + 4 mm** with board thickness parameter (1–3.5 mm); spine stiffener, two cover stiffeners, ring mounting pad with two Ø3.5 screw holes aligned to the wrap; span validation and odd-ring warnings; optional pen loop and ribbon bookmark.
- **Pen storage**: horizontal pen pocket (150×34 mm) on sleeves; pen loop (pen Ø 8–22 mm) on book and ring-binder covers.
- **Materials**: 8 leather colours + custom colour, 3 finishes (Crazy Horse / Smooth / Saffiano), thickness 0.6–4.0 mm, patina, 4 threads, 3 linings.
- **Adaptive gusset**: flat two-panel construction vs gusset strip depending on device thickness and leather flexibility; zip and accordion always use a gusset; fan never does.
- **My leather stock**: add several pieces (A4, A3, A2, A1, Letter, Legal, offcuts, 1 ft², 1 m², 140×100 cm hide, custom size) with quantities and margin; **defects per piece** (hole / scratch / stamp with coordinates, up to 12 per piece) that allocation and leftover calculation avoid; MaxRects allocation, automatic splitting with **full join overlap** and paired `J1A/J1B` marks, cut lines that avoid hardware holes and fold lines, per-piece cutting maps, **splice scheme** (skived edges, overlap, stitch line), utilisation, **leftovers → stock in one click**; **grain direction**: strips (gusset, side, strap, ribbon, bookmark, pen loop) are placed unrotated first and only rotated with a warning when they cannot fit otherwise.
- **Book formats**: A5, A4, B5, A6, 60×90/16, 84×108/32, 84×108/16, 70×100/16 or custom for book covers.
- **Accurate skin accounting**: area, volume and weight by polygon area; **blank recommendation** is chosen from whole pieces (`rawPieces`) independently of stock splitting; "Buy blank" vs "Your stock" chips.
- **Printing / export**: A4 1:1 PDF (calibration sheet 100 mm + ID-1 card, tiling with 8 mm overlap, crop marks, V/H glue points), economical A4 layout (several parts per sheet), **separate lining pieces** (`Подкладка · …`, toggle), **per-piece print selection** (checkboxes / All / None), **ring paper punch jig page** for ring binders (block 1:1, Ø5.5 mm holes by ring pattern, 12 mm edge margin, step-by-step instructions), SVG (mm), DXF (cut contours & holes), TXT/PDF tech card, browser vector print, 3MF and STL.
- **Parametric hardware**: snap hole Ø, turn-lock oval width/height, rivet Ø, screw-post Ø — recalculate pattern, 3D-printable templates and shopping list.
- **Cost calculator**: leather ₽/dm², labour ₽/h, hardware/consumables, margin % → cost and price; cost and marked-up price rows are added to the tech card (HTML and TXT) when prices are set.
- **Projects**: save/load JSON project (validated via `sanitize`), **5 browser project slots** (save / load / delete), **share link** with the state in `#s=…`, product presets (MacBook Air 13, iPad Pro 11, bifold + money, slots + money, A5 ring notebook + pen loop, 150×220 book cover), persisted state with schema version.
- **3D (Three.js r160)**: product / flat pattern / exploded layers studio, 11-stage 3D assembly, PBR leather (albedo/normal/roughness up to 1024 px source, 512 px noise grid on High), stitching, hardware (turn-lock, snap, magnets, zipper, money clip, screw post, pull tab, accordion, strap, rings, pen loop), scene fillers (ID-1 cards, banknotes in money slot, passport, ring binder paper block, pen in loop), **4 light presets** (Studio / Day / Warm workshop / Contrast), 3-point lighting + fill, 1024/2048/4096 shadow maps, **4 camera presets**, ACES tone mapping, optional post-processing (bloom + SMAA + OutputPass) and soft vignette on High, **presentation PNG** with caption (design, size, finish, patina, thread), **automatic quality downgrade** if High runs below 20 fps.
- **Embossing stamp**: 8 Latin fonts, relief, base size, mirroring, 3D preview, STL export.
- **3D-printable templates (STL/3MF)**: any pattern piece as a 1:1 plate with stitch holes and hardware holes, auto-tiled to the printer bed with alignment pin holes and printable connectors; printer presets for Creality Ender 2 (150×150), Ender 3/V2/Pro/V3 (220×220), CR-10 (300×300), Bambu Lab A1 mini (180×180), A1/P1P/P1S/X1C (256×256), custom; plus a stitch pricking ruler and a **ring-binder paper punch jig**; each tile has a live SVG preview; **filament estimate** (PLA / PETG / ABS: cm³, grams, approximate print time) per tile and total; **interactive 3D printer bed preview** (grid, tiles with holes, orbit/zoom) and **2D bed layout SVG** (print batches); stale tiles are flagged after parameter changes.
- **UX**: first-run onboarding tour (5 steps, re-open with «?»), step navigator, next-step hint, quick-fix buttons for stock warnings, floating quick actions, collapsible control groups with live summaries (persisted), light/dark theme, JSON project export/import, 5 project slots, share link, confirmations for destructive actions, focus-trap in sheet preview, dropdown search, light/dark theme, responsive layout, ARIA labels.
- **Self-test**: 49 assertions (geometry, allocation, economical print, ring cover, 3D templates, 3MF, lining pieces, parametric hardware, polygon area, join overlap, punch jig + PDF page, leather defects, grain direction, print piece selection, share link, cost in tech card, filament estimate & bed layout) — run automatically and via the button.

## Run
- GitHub Pages: publish the repository root from the `main` branch.
- Local: `python -m http.server 8000` → `http://localhost:8000/`.

## Docs
- `docs/references.md` — analogues/references per design and popular ring mechanisms.
- `docs/pinterest-references.md` — Pinterest pin references per construction.
- `docs/formulas.md` — every formula and constant used by the configurator (Russian).
- `docs/dev-guide.md` — architecture, invariants, how to add a design and run the headless self-test (Russian).
- `README.md` — full Russian documentation.
