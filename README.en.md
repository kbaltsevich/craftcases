# Leather Atelier — parametric pattern configurator (English overview)

> The application UI is currently in Russian. This file is a concise English overview of the project and its features.

Single-file `index.html` web app (HTML + CSS + JS, no build, no backend) for designing and cutting leather goods: laptop/tablet/e-reader sleeves, card holders & wallets, book covers and **ring-binder notebook covers**. Works on GitHub Pages, locally, and offline as a PWA (Service Worker caches the app shell and CDN assets).

## Features
- **17 designs**: 4 sleeves (`slip`, `strap`, `lock`, `diag`), 11 card holders (`ch_slip`, `ch_slots`, `ch_pull`, `ch_bifold`, `ch_snap`, `ch_mag`, `ch_clip`, `ch_zip`, `ch_acc`, `ch_long`, `ch_fan`), book cover (`book_cover`) and ring-binder notebook cover (`ring_cover`).
- **Device catalogue**: 406 devices (110 laptops, 117 tablets, 179 e-readers).
- **Ring binder cover**: A4/A5/A6/B5/B6/Personal/Pocket or custom size; ring presets (6 rings 19/51 mm, 6 rings 13/38 mm, 6 rings 12.7/38 mm, 4 rings 80/80 mm, 3 rings 108 mm, custom 2–6 rings); ring diameter 10–45 mm; spine = ring Ø + 8 mm; spine stiffener, two cover stiffeners, ring mounting pad with two Ø3.5 screw holes; optional pen loop and ribbon bookmark.
- **Pen storage**: horizontal pen pocket (150×34 mm) on sleeves; pen loop (pen Ø 8–22 mm) on book and ring-binder covers.
- **Materials**: 8 leather colours + custom colour, 3 finishes (Crazy Horse / Smooth / Saffiano), thickness 0.6–4.0 mm, patina, 4 threads, 3 linings.
- **Adaptive gusset**: flat two-panel construction vs gusset strip depending on device thickness and leather flexibility; zip and accordion always use a gusset; fan never does.
- **My leather stock**: add several pieces (A4, A3, A2, A1, Letter, Legal, offcuts, 1 ft², 1 m², 140×100 cm hide, custom size) with quantities and margin; MaxRects allocation, automatic splitting with join allowance and paired `J1A/J1B` marks, per-piece cutting maps, utilisation and leftovers.
- **Printing / export**: A4 1:1 PDF (calibration sheet 100 mm + ID-1 card, tiling with 8 mm overlap, crop marks, V/H glue points), economical A4 layout (several parts per sheet), SVG (mm), DXF (cut contours & holes), TXT/PDF tech card, browser vector print, 3MF and STL.
- **3D (Three.js r160)**: product / flat pattern / exploded layers studio, 11-stage 3D assembly, PBR leather, stitching, hardware (turn-lock, snap, magnets, zipper, money clip, screw post, pull tab, accordion, strap, rings, pen loop).
- **Embossing stamp**: 8 Latin fonts, relief, base size, mirroring, 3D preview, STL export.
- **3D-printable templates (STL/3MF)**: any pattern piece as a 1:1 plate with stitch holes and hardware holes, auto-tiled to the printer bed with alignment pin holes and printable connectors; printer presets for Creality Ender 2 (150×150), Ender 3/V2/Pro/V3 (220×220), CR-10 (300×300), Bambu Lab A1 mini (180×180), A1/P1P/P1S/X1C (256×256), custom; plus a stitch pricking ruler template.
- **UX**: step navigator, next-step hint, quick-fix buttons for stock warnings, floating quick actions, light/dark theme, saved indicator, responsive layout, ARIA labels.
- **Self-test**: 37 assertions (geometry, allocation, economical print, ring cover, 3D templates, 3MF) — run automatically and via the button.

## Run
- GitHub Pages: publish the repository root from the `main` branch.
- Local: `python -m http.server 8000` → `http://localhost:8000/`.

## Docs
- `docs/references.md` — analogues/references per design and popular ring mechanisms.
- `README.md` — full Russian documentation.
