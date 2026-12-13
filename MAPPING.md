# MAPPING — Komponen & Docs Kumo → Status Port Svelte (dxd-kumo)

Sumber: `original/` (cloudflare/kumo @40eaa25), `dxd-kumo/`, https://kumo-ui.com, BLUEPRINT.md §7.
Status: **✅ port** = ada di `dxd-kumo/src/lib/custom/` + `*Doc.svelte` + registry · **⬜ belum** · **🟨 stub** = halaman docs render StubDoc.

## 1. Library components (original/packages/kumo/src/components — 49 folder)

| # | Komponen | Status | Milestone (BLUEPRINT §7) | Catatan |
|---|----------|--------|--------------------------|---------|
| 1 | autocomplete | ✅ selesai | M2 | free-form input + filtered suggestion popup; 7 demos (size/disabled/error/object); absolute-positioned popup via use: action; keyboard nav + click select; aria-combobox; 5 test; svelte-check 0 err; commit 9ffdedd |
| 2 | badge | ✅ port | M1 | Badge.svelte + BadgeDoc + registry; filled/dot variants |
| 3 | banner | ✅ port | M3 | Banner + Banner.Action (compound); variant default/alert/error/secondary, size base/sm (sm→inline Link / xs CTA); context via Svelte setContext; href→LinkButton (versi GitHub terbaru); banner-variants + barrel granular; BannerDoc 13 demo; 9 test; audit 320-1440 0 overflow |
| 4 | breadcrumbs | ⬜ belum | M3 | dep button+loader (✓) |
| 5 | button | ✅ port | M1 | Button + LinkButton + RefreshButton + button-variants; registry ada |
| 6 | button-group | ✅ port | M1* | zero-dep — layout wrapper split button, dipakai layer-dialog M3 |
| 7 | chart | ⬜ belum | M5 | TERBERAT (echarts, 17 file) |
| 8 | checkbox | ✅ selesai | M2 | dep label |
| 9 | clipboard-text | ⬜ belum | M4 | dep button+input |
| 10 | cloudflare-logo | ✅ port | M1c | CloudflareLogo + PoweredByCloudflare + generateCloudflareLogoSvg |
| 11 | code | ✅ port | M1c | Code + CodeBlock + CodeHighlighted (tokeniser lokal); commit f587db3 |
| 12 | collapsible | ✅ port | M1c | Root/Trigger/Panel + DefaultTrigger/DefaultPanel |
| 13 | combobox | ✅ selesai | M2 | compound di atas bits-ui Combobox; object-value bridge; contains filter (parity live); TriggerInput/TriggerValue/TriggerMultipleWithInput/Chip/Empty/List/Group/GroupLabel; granular components/combobox; positioning workaround wrapper floating + anchor marker DOM (parity single & multiple terverifikasi browser); 31 test; svelte-check 0 err |
| 14 | command-palette | ✅ selesai | M2 | ~865 baris, kompleks |
| 15 | date-picker | ✅ selesai | M2 | butuh pengganti react-day-picker |
| 16 | date-range-picker | ✅ alias | M2 | deprecated → alias DatePicker range (compatibility wrapper) |
| 17 | dialog | ✅ port | M3 | compound Root/Trigger/Title/Description/Close di bits-ui Dialog+AlertDialog; role context, disablePointerDismissal, 9 demo + docs page; drift upstream (max-h dvh + scroll internal) diikuti |
| 18 | dropdown | ✅ port | M1* | DropdownMenu compound berbasis Bits UI; 8 demos, docs, root+granular exports |
| 19 | empty | ⬜ belum | M4 | dep button+text |
| 20 | field | ✅ port | M1 | Field.svelte + FieldDoc + registry |
| 21 | flow | ⬜ belum | M5 | TERBERAT, 8 file |
| 22 | grid | ✅ port | M1 | Grid + GridItem, context inheritance, docs + exports |
| 23 | inline-copy-text | ⬜ belum | M4 | dep copy-feedback+tooltip |
| 24 | input | ✅ port | M1 | Input + InputArea + Field integration + docs |
| 25 | input-group | ✅ port | M1 | compound InputGroup + docs + registry |
| 26 | label | ✅ port | M1 | Label.svelte + docs + registry |
| 27 | layer-card | ✅ port | M1 | LayerCard primary/secondary + docs + variants |
| 28 | layer-dialog | ✅ port | M3 | LayerDialog compound (Root/Alert/Trigger/Content/Title/Description/Body/Separator/Action/Actions); responsive bottom-sheet → dialog; sticky title frame dengan description condense + scroll mask emulasi; dismissDisabled memblokir X/Close/Escape/backdrop; 19 test; audit 320-430 ALL PASS |
| 29 | link | ✅ selesai | M1 | Link + LinkButton + LinkProvider + LinkExternalIcon + LinkDoc + registry; 3 varian terverifikasi live |
| 30 | loader | ✅ port | M1 | Loader + loader-variants + skeleton-line menyusul |
| 31 | menubar | ⛔ tidak di-port | M2 | deprecated upstream (→ Tabs variant="segmented"); API beda total, tidak layak alias — cukup pakai Tabs |
| 32 | meter | ✅ port | M1 | Meter.svelte + required accessible label + docs |
| 33 | pagination | ⬜ belum | M3 | butuh select+input-group (M2) |
| 34 | popover | ✅ port | M1 | Root/Trigger/Portal/Content + side/align/anchor; docs + tests |
| 35 | radio | ✅ selesai | M1 | compound Group/Item/Legend + variant/appearance; 28 test; commit f173e08 |
| 36 | select | ✅ selesai | M2 | compound Option/Group/GroupLabel/Separator di atas bits-ui Select; object-value bridge (bits-ui string-only); SkeletonLine loading; 20 test; commits 4e6cd1c, 51dff7b, a56e963, fd2f995 |
| 37 | sensitive-input | ✅ selesai | M2 | mask/reveal/copy di atas input lokal; use-copy-feedback.svelte.js hook; aria masked-state + live region; 22 test; granular components/sensitive-input; commit c6b26c8 |
| 38 | sidebar | ⬜ belum | M4 | dep button+loader+tooltip; **HILANG dari dxd nav-data** |
| 39 | slider | ✅ selesai | M2 | SATU-SATUNYA dibangun manual (Bits Slider) |
| 40 | surface | ✅ port | M1c | wrapper di atas LayerCard; deprecated alias |
| 41 | switch | ✅ selesai | M1 | compound Switch/Item/Group/Legend di atas bits-ui Switch.Root; Field built-in; 12 test |
| 42 | table | ⬜ belum | M4 | dep checkbox; separate files, bukan Object.assign |
| 43 | table-of-contents | ✅ selesai | M1 | compound + scrollspy hook; commit 13862b8 |
| 44 | tabs | ✅ selesai | M1 | compound + custom indicator; commit c8e60a9 |
| 45 | tag-input | ✅ selesai | M2 | creatable multi-value input; comma/newline paste; validation + maxValues; native forms; controlled/uncontrolled; readOnly/localization; 23 test; granular components/tag-input; commits 32ccb05, 9e692e9, cb1f55b |
| 46 | text | ✅ port | M1 | Text.svelte + docs + variants |
| 47 | toast | ✅ port | M3 | Toasty provider + runes store ($state class) manager: add/update/remove/promise, dedupe id + bump; viewport fixed bottom-right, fly transition, keyframe toast-bump; 13 demo + docs page; 14 test |
| 48 | toolbar | ✅ selesai | M3 | compound Toolbar.Button/Link/Input/InputGroup; roving focus DOM-driven (aria-disabled untuk disabled focusable); granular components/toolbar; ToolbarDoc 9 demo; 11 test; audit 320-430 0 overflow |
| 49 | tooltip | ✅ port | M1 | Tooltip.svelte + tooltip-variants (+ .bits.bak) |

**Total: 49 → 48 port · 1 tidak di-port (menubar, deprecated upstream).** Diverifikasi 13 Des 2026 dari filesystem: 48 dari 49 nama punya barrel di `src/lib/components/`. Kolom Status di tabel di atas adalah snapshot per ronde dan belum diperbarui untuk komponen M3/M4 yang sudah selesai (breadcrumbs, pagination, sidebar, table, empty, clipboard-text, inline-copy-text, chart, flow) — anggap kolom itu riwayat, bukan status sekarang.

## 2. Docs pages (original/packages/kumo-docs-astro/src/pages/components — 46 file)

| Halaman docs | Status | Doc.svelte |
|---|---|---|
| badge, button, button-group, cloudflare-logo, code-highlighted, collapsible, dropdown, field, grid, input, input-area, input-group, label, layer-card, loader, meter, surface, text, tooltip | ✅ port | Masing-masing memiliki `*Doc.svelte` |
| icon (utility docs) | ✅ port | IconDoc.svelte |
| halaman lainnya | 🟨 stub | StubDoc.svelte (fallback via App.svelte) |

**Route docs aktif: 21** (19 baris di atas — `code` & `code-highlighted` berbagi satu Doc — + Icon + Surface) · slug lainnya tetap memakai `StubDoc.svelte` sampai di-port.

## 3. Charts (pages/charts — 6 file: index, colors, custom, maps, sankey, timeseries)

| Halaman | Status |
|---|---|
| charts/index, colors, custom, maps, sankey, timeseries | 🟨 stub (StubDoc) |

**Total: 6 → 6 port** (ChartsDoc 387 baris, TimeseriesDoc 1227, CustomChartDoc 173, MapsDoc 574, SankeyDoc 967, ColorsDoc 605). Semua ter-routing di `PAGES`. Baris 🟨 stub di atas adalah snapshot lama.

## 4. Blocks (pages/blocks — 3)

| Halaman | Status |
|---|---|
| page-header, resource-list, delete-resource | ✅ port (PageHeaderDoc 475 baris, ResourceListDoc 410, DeleteResourceDoc 265) |

**Total: 3 → 3 port.** Semua ter-routing di `PAGES`.

## 5. Static pages (10)

installation, contributing, colors, accessibility, figma, cli, skill, registry, changelog, components-vs-blocks — NAV_STATIC ada 10 ✓ (status konten tidak diaudit di sini; kumo-ui.com cocok 10).

## 6. Rekonsiliasi dengan kumo-ui.com

- Nav live: 10 static + 46 components + 5 charts (+index) + 3 blocks → cocok dengan nav-data.js KECUALI `Sidebar` (ada di live, hilang di NAV_COMPONENTS dxd).
- `date-range-picker` & `code` tidak punya halaman docs (deprecated, alias) — konsisten.

## 7. Total count

| Kategori | Total | Port | Stub | Belum |
|---|---|---|---|---|
| Library components | 49 | 19 | — | 30 |
| Docs components | 46 | 21 | 25 | — |
| Charts | 6 | 0 | 6 | — |
| Blocks | 3 | 0 | 3 | — |
| Static | 10 | — | — | (n/a audit ini) |

## 8. Urutan prioritas port berikutnya (M1a dst, per BLUEPRINT §7 — respect dependency graph)

- **M1a (sekarang):** `text` → `label` → `layer-card` — zero-dep, prasyarat field/input/button demo docs.
- **M1b:** `field` (dep label) → `input` + `input-area` (8 konsumen) → `input-group`.
- **M1c (selesai):** `badge`, `grid`, `meter` (M1b), lalu `collapsible`, `code`, `cloudflare-logo`, `surface` — zero-dep kecil.
- **M1d (berikutnya):** `link`, `popover`, `tabs`, `table-of-contents`, `radio`, `switch` (dep field).
- **M2:** checkbox → select → combobox → autocomplete → tag-input → sensitive-input → date-picker (+alias date-range-picker) → slider (manual) → menubar → command-palette.
- **M3:** dialog → layer-dialog → banner → toast → pagination → toolbar → breadcrumbs.
- **M4:** clipboard-text, inline-copy-text, empty, table, sidebar (+ tambahkan `sidebar` ke NAV_COMPONENTS).
- **M5:** chart, flow, blocks (page-header, resource-list, delete-resource).

Aturan eksekusi: 1 komponen per ronde (port → build → verifikasi browser → commit `[nama]` + 1 baris CHANGELOG).
