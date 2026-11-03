# BLUEPRINT — Port Kumo UI (React) → Svelte 5 (`@dxd/kumo`)

Referensi murni: `kumo2/original/` (clone https://github.com/cloudflare/kumo, HEAD `40eaa25`). Jangan diutak-atik.
Target port: `kumo2/dxd-kumo/` (belum di-scaffold — M0).

Sumber: audit 3 jalur (library, docs-site, design-rules) 2026-11-02.

---

## 1. Peta repo asli

```
kumo2/original/
├── packages/
│   ├── kumo/                  # @cloudflare/kumo — library React + Base UI + Tailwind v4 (ESM-only, Node 24+, pnpm)
│   ├── kumo-docs-astro/       # Astro + MDX + React islands → kumo-ui.com (Cloudflare Workers static)
│   ├── kumo-figma/            # Figma plugin (35 generator, tsdown → code.js IIFE)
│   └── kumo-screenshot-worker/# Visual regression Worker (Hono + @cloudflare/puppeteer, POST /batch)
├── skills/kumo-design/        # SKILL.md 15 aturan desain (315 baris) — SOURCE OF TRUTH port
├── lint/                      # kumo-plugin.js: 5 oxlint rules + lint-astro-colors.js
├── ci/                        # reporters, scripts, visual-regression, versioning; 8 workflows
└── AGENTS.md                  # knowledge base (styling, portal, registry, changeset, PR checklist)
```

Scope port: `packages/kumo` (komponen) + `packages/kumo-docs-astro` (pola docs) + `skills/kumo-design` (aturan).
TIDAK di-port: figma plugin, screenshot worker, ci, changeset/release.

## 1b. Standar Doc 1:1 (ditetapkan dari port Button, berlaku untuk semua komponen berikutnya)

- **Topbar**: hanya crumb + theme toggle. TANPA CopyPageButton / ViewSource / ToC di nav atas.
- **Struktur halaman**: H1 + deskripsi 1 baris → demo utama (ComponentExample) → H2 Installation (H3 Barrel + H3 Granular) → H2 Usage → H2 Examples (H3 per-demo, H4 bila sub-varian) → H2 API Reference (H3 per sub-komponen).
- **ComponentExample**: tiap demo = preview box (`min-h-120px bg-kumo-canvas border-hairline rounded-t p-6 flex center gap`) + Snippet bawah (rounded-b, border-top-0). Kode di Snippet HARUS sama persis dengan demo yang dirender.
- **PropsTable**: tabel Prop/Type/Default/Description dari `component-registry.js` (manual dari TSDoc source, sementara sampai ada generator otomatis).
- **Snippet**: Shiki (`github-light`/`vesper`), copy button, fallback pre bila Shiki gagal.
- **Changelog**: tiap ronde tulis 1 baris `[nama]` di CHANGELOG.md. 1 komponen = 1 commit `[nama]`.
- **Eksekusi**: selalu via lucif-coder (sub-agent), saya supervisi: verifikasi build + tampilan + commit. Langsung coding sendiri hanya bila lucif-coder buntu.
- **Eskalasi**: lucif-coder wajib report & berhenti bila: gagal 2x dengan cara sama, guard tool menolak berulang, atau >5 menit tanpa progres. Saya eskalasi: ambil alih eksekusi atau pecah tugas lebih kecil.
- **Flow kerja**: BLUEPRINT (rencana/standar) + MAPPING.md (prioritas) → eksekusi lucif-coder → verifikasi struktur & tampilan ke kumo-ui.com; detail kode/style ke `original/` (pristine). 1 komponen = 1 ronde: port → build → verifikasi browser → commit `[nama]` + 1 baris CHANGELOG.

## 2. Library `packages/kumo` — 49 komponen

Pola file standar: `{nama}/{nama}.tsx` + `{nama}.test.tsx` + `index.ts`. Tanpa `.css` (styling 100% Tailwind inline). Tanpa `.stories.*` (demo di paket docs). Compound pakai `Object.assign` (13 komponen). Wajib: `KUMO_{NAMA}_VARIANTS` + `KUMO_{NAMA}_DEFAULT_VARIANTS` + `displayName` (lint `enforce-variant-standard`).

| # | Komponen | Jenis | Catatan port |
|---|----------|-------|--------------|
| 1 | autocomplete | Base UI Autocomplete | butuh combobox-like popup |
| 2 | badge | flat | 8 warna: blue/green/red/orange/purple/teal/neutral/inverted |
| 3 | banner | compound (+banner-action) | props lama text/children deprecated |
| 4 | breadcrumbs | flat, tanpa test | — |
| 5 | button | flat, varian+size+shape | primary/secondary, xs–lg, base/square/circle; ada LinkButton, RefreshButton |
| 6 | button-group | flat layout wrapper | — |
| 7 | chart | 17 file (EChart, Timeseries, Sankey, Maps, GlobeMap, Legend, Color, tooltip-utils) | TERBERAT — echarts, port paling akhir |
| 8 | checkbox | flat | onCheckedChange; onChange/onIndeterminateChange deprecated |
| 9 | clipboard-text | flat + type-spec | copy + feedback |
| 10 | cloudflare-logo | flat, tanpa test | SVG statis |
| 11 | code | flat, tanpa test | Shiki 16 bahasa lazy-load; upstream deprecated → CodeHighlighted |
| 12 | collapsible | flat, tanpa test | — |
| 13 | combobox | compound (Root/Content/TriggerValue/Input/Item/Chip) | select + filter + chip |
| 14 | command-palette | compound 14 sub + 2 context (~865 baris) | kompleks, port akhir |
| 15 | date-picker | flat (react-day-picker, Phosphor chevron) | butuh pengganti day-picker |
| 16 | date-range-picker | **DEPRECATED** → DatePicker mode="range" | compatibility alias, tetap port |
| 17 | dialog | compound (Root/Trigger/Title/Description/Close) | controlled via `open`, JANGAN conditional-render |
| 18 | dropdown | compound (Item default/danger; href deprecated → LinkItem) | — |
| 19 | empty | flat | ilustrasi + teks + aksi |
| 20 | field | compound | wrapper label/error/helper — DIPAKAI semua input |
| 21 | flow | 8 file (diagram/node/connector/layout/parallel/descendants) | TERBERAT, port akhir |
| 22 | grid | flat, tanpa test | varian 2up/side-by-side/2-1/1-2/1-3up/3up/4up/6up/1-2-4up; gap none/sm/base/lg |
| 23 | inline-copy-text | flat + type-spec | copy kecil inline |
| 24 | input | input.tsx + input-area.tsx + 2 test | size/variant + textarea; wrap Field |
| 25 | input-group | compound (context + addon/button/input/suffix) | — |
| 26 | label | flat (varian kosong) | — |
| 27 | layer-card | flat (varian kosong) | JANGAN nest LayerCard di atas LayerCard |
| 28 | layer-dialog | compound slot-based | — |
| 29 | link | flat + link-provider | 3 varian inline/current/plain + external icon; LinkProvider = React-router machinery → port render native `<a>` |
| 30 | loader | flat + skeleton-line.tsx | size → px |
| 31 | menubar | compound, tanpa test | — |
| 32 | meter | flat, tanpa test | progress bar |
| 33 | pagination | flat + browser test + i18n | — |
| 34 | popover | flat (side/posisi) | floating, portal |
| 35 | radio | compound + type-spec | onValueChange + event details |
| 36 | select | compound (hideLabel deprecated → aria-label) | — |
| 37 | sensitive-input | flat | password/token + toggle |
| 38 | sidebar | flat (KUMO variants wajib) | — |
| 39 | slider | flat (size → tinggi track) | SATU-SATUNYA yang dibangun manual (Bits Slider + aria) — kumo-svelte tidak cover |
| 40 | surface | flat, tanpa test | kontainer permukaan |
| 41 | switch | flat, tanpa test | on/off + size/variant |
| 42 | table | compound (Table+Header/Head/Body/Row/Cell/Footer/ResizeHandle) | export SEPARATE files, jangan Object.assign (breaks Svelte HMR) |
| 43 | table-of-contents | flat + use-active-id hook | scroll spy |
| 44 | tabs | compound | — |
| 45 | tag-input | flat + browser test | multi-nilai chip |
| 46 | text | flat + type-spec | variant+size; resolver khusus: heading+lg→text-xl, mono default sm |
| 47 | toast | flat + Figma styling config | notifikasi + provider |
| 48 | toolbar | flat + browser test | kartu grup |
| 49 | tooltip | flat | side variants; custom build (provider context delay grouping) |

Blocks (`src/blocks/`, instal via CLI — BUKAN export library): `delete-resource`, `page-header`, `resource-list`. Port sebagai docs/blocks belakangan.

Shared `src/utils/`: `cn.ts` (clsx + tailwind-merge — port WAJIB conflict-aware, pakai tailwind-merge atau setara; plain join DILARANG karena conflicting utilities dua-duanya kepasang dan menang tergantung CSS order), `resolve-variant.ts`, `link-provider.tsx`, `locale-provider.tsx`, `portal-provider.tsx`, `use-copy-feedback.ts`. `src/primitives/` = 40 file auto-generated re-export Base UI (jangan edit). `src/index.ts` barrel (marker PLOP_INJECT_EXPORT).

Registry: `ai/` hanya berisi USAGE.md — `component-registry.json` AUTO-GENERATED saat build (demos → codegen:demos → demo-metadata.json → registry codegen). Jumlah entry ≈ 49.

Deps utama: `@base-ui/react ^1.9.0`, shiki, react-day-picker, d3-geo, motion, echarts (peer opsional), zod (peer opsional); peer react ^18||^19, @phosphor-icons/react.

## 3. Theme tokens — `src/styles/theme-kumo.css` (AUTO-GENERATED dari `scripts/theme-generator/config.ts`)

49 token `--color-kumo-*` (pola `light-dark()`):
- Surfaces: base, canvas, elevated, recessed, fill, fill-hover, tint, overlay, contrast
- Brand/aksi: brand, brand-hover, control, interact, focus
- Border: hairline, line
- Status: info/info-tint, warning/warning-tint, danger/danger-tint, success/success-tint
- Banner: banner-info, banner-warning
- Badge (8): blue, green, red, orange, purple, teal, neutral, inverted
- Netral (11): 25, 50, 75, 125, 150, 750, 800, 925, 950, 975, 1000
- Lain: shadow-drop, shadow-edge, arrow-edge, arrow-stroke

Aturan styling (lint-enforced): HANYA semantic tokens, TIDAK ADA `dark:` variant, TIDAK ADA warna Tailwind mentah. Mode via `data-mode="light|dark"` + `data-theme="fedramp"`. Portal: popup portal ke `document.body`; app-root `isolation: isolate`; jangan fix dengan z-index.

## 4. 15 aturan desain (`skills/kumo-design/SKILL.md`)

1. content-text-size: content 14px, 16px+ hanya heading
2. heading-case: sentence case (product name title-cased)
3. font-tracking: jangan ubah tracking
4. font-weight: jangan `font-bold` (heading 600, inline 500)
5. related-text-spacing: grup terkait `gap-1.5` vs antar-blok `gap-6`
6. text-spacing: vertical < horizontal (`px-5 py-4`)
7. hover-color-transitions: hover instan, tanpa transition-colors
8. shadow-borders: `ring ring-kumo-line`, bukan border+shadow
9. concentric-border-radius: outer = inner + padding (diff ≤8px)
10. icon-alignment: ikon center ke baris pertama teks (`h-lh flex items-center`)
11. inline-monospace-size: monospace inline `0.9em`
12. sticky-borders: sticky wajib border pemisah
13. collapse-content-size: pertahankan size saat collapse
14. layer-card-nesting: jangan nest LayerCard
15. dialog-rendering: dialog controlled via `open`, jangan conditional-render

## 5. Docs site — pola per halaman (44 MDX komponen + charts + blocks + 10 static)

Route: `pages/components/*.mdx` (44: autocomplete→tooltip; Text ADA file-nya), `pages/charts/` (6), `pages/blocks/` (3: page-header, resource-list, delete-resource), static (Home, Installation, Contributing, Colors, Accessibility, Figma, CLI, Design skill, Registry, Changelog).

Struktur halaman: Demo hero (`ComponentExample` + island `client:visible`) → Installation (Barrel + Granular) → Usage (tsx minimal) → Examples (per varian + `vrSection`/`vrTitle`) → API Reference (`PropsTable` registry-backed) → `{/* trigger-vr */}`.

Demos: `src/components/demos/*Demo.tsx`, `export function {Comp}{Variant}Demo()` — presentasional, dataset inline (hanya `data/languages.ts` shared). Snippet diekstrak via TS Compiler API (target fn + helper transitif + import terpakai).

SidebarNav: manual route lists, 4 grup (static 10, components 46, charts 6, blocks 3); collapsible groups; search Cmd/Ctrl+K; scroll persist sessionStorage; mobile drawer + desktop rail+panel.

Port docs: SATU file per halaman `src/lib/docs/<Name>Doc.svelte` → routing App.svelte + DocsShell nav. Snippet ditulis tangan, HARUS 1:1 dengan live demo. Installation/Usage render INLINE via CodeHighlighted (jangan ExampleBlock — selalu render preview box). Import port DUA jalur (selaras v0.2): root barrel `@dxd/kumo` (mudah, tree-shake) + granular `@dxd/kumo/components/<nama>` (bundle boundary deterministik). Keduanya wajib jalan.

## 6. Dependency graph (hasil sisir source 2026-11-02)

Edge A → B = A tergantung B (import langsung di `*.tsx`):

- autocomplete → field, input
- banner → link
- breadcrumbs → button, loader
- button → loader, tooltip
- chart → loader, text
- checkbox → label
- clipboard-text → button, input
- combobox → field
- command-palette → layer-card, loader, button
- date-picker → button
- dialog → layer-card, button
- empty → button, text
- field → label
- input-group → button, field, input, tooltip
- label → button, tooltip
- layer-dialog → button, button-group, dropdown, layer-card, text
- menubar → tooltip
- pagination → input-group, select
- select → button, field, input, label, loader
- sensitive-input → field, input, button, loader, label
- sidebar → button, loader, tooltip
- surface → layer-card
- switch → field
- table → checkbox
- tag-input → button, input (+combobox/select di satu varian)
- toast → button
- toolbar → input, input-group

Zero-dependency: badge, button-group, code, collapsible, date-range-picker, dropdown, flow, grid, inline-copy-text, input (basis), layer-card, link, loader, meter, popover, radio, slider, table-of-contents, tabs, text, tooltip, cloudflare-logo.

In-degree tertinggi (paling dipakai): button (~12) > input (~8) > loader (~7) = field (~7) > tooltip (~5) > layer-card (~4).

Implikasi urutan:
- loader + tooltip + layer-card NAIK ke awal M1 (button butuh loader+tooltip; dialog butuh layer-card).
- button NAIK ke M1 (12 konsumen menunggunya — breadcrumbs, empty, toast, sidebar, date-picker, dsb).
- input TETAP basis M1 (8 konsumen).
- pagination BUTUH select + input-group → pagination di M3, bukan M2.
- toolbar BUTUH input-group → toolbar di M3.
- table BUTUH checkbox (M2) → table tetap M4 ✓.
- layer-dialog BUTUH dropdown (M2) + button-group + text → layer-dialog di M3 ✓ (dropdown selesai M2).
- blocks: delete-resource → Input+Button+Banner; page-header → Tabs; resource-list → nol (komposisi konsumen).
- Layout docs sendiri pakai: Button, CommandPalette+Badge (SearchDialog), Button+Dropdown (ThemeToggle, CopyPageButton), TableOfContents, Pagination → docs shell butuh M1–M3 selesai.
- Demo pattern: hampir semua demo pakai Button (trigger) + Text (konten) → Button+Text wajib ada sebelum docs demo pertama.

## 7. Mapping M1–M5 terkoreksi (berdasar graph)

- M0: scaffold fresh (`@dxd/kumo`, bits-ui + kumo-svelte, vite alias, index.html, main.js) + per-project SKILL.md + `vite build` verify. JANGAN copy template lama (stale bugs). `--strictPort`, port tetap 5173.
- M1 primitives (urutan dalam M1 respect graph): loader → tooltip → layer-card → label → field → text → input → input-group → button → link → popover (+ badge, code, collapsible, grid, meter, surface, logo, tabs, table-of-contents, radio, slider, switch-grup-kecil? TIDAK — switch butuh field, tetap M1 akhir)
  Rinci M1: loader, tooltip, layer-card, label, field, text, input, switch, input-group, button, link, popover, badge, collapsible, grid, meter, surface, logo, tabs, table-of-contents, radio, dropdown*, button-group*
  (*dropdown + button-group zero-dep → bisa M1, dipakai layer-dialog M3)
- M2 form: checkbox → select → combobox → autocomplete → tag-input → sensitive-input → date-picker → slider(manual) → menubar → command-palette
- M3 feedback/overlay: dialog → layer-dialog → banner → toast → meter/loader(✓M1) → collapsible(✓M1) → pagination (butuh select+input-group M2 ✓) → toolbar (butuh input-group ✓) → breadcrumbs → table-of-contents(✓M1)
- M4 display: clipboard-text, inline-copy-text (butuh copy-feedback + tooltip ✓M1), empty (butuh button+text ✓M1), layer-card(✓M1), table (butuh checkbox M2 ✓), sidebar (butuh button+loader+tooltip ✓M1)
- M5 berat: chart (butuh loader+text ✓M1), flow (zero-dep tapi kompleks), blocks (delete-resource butuh Input+Button+Banner ✓; page-header butuh Tabs ✓; resource-list nol-dep)
- Per komponen: port/fix → build → user cek browser → next. SATU komponen per ronde, tidak batch.
- Slider SATU-SATUNYA yang dibangun manual (Bits Slider + aria). `code`/`CodeBlock` deprecated → compatibility alias ke CodeHighlighted. `date-range-picker` deprecated → compatibility alias ke DatePicker mode="range". `Surface`, `MenuBar` deprecated → tetap port sebagai alias. Table compound → separate files. Grid `Object.assign` → re-export langsung dari barrel.
- kumo-svelte (~51 komponen) sudah cover semua KECUALI slider — wrap, jangan rewrite native.
- Icons: Phosphor regular, bundle LOKAL di repo (download sekali dari `@phosphor-icons/core`, JANGAN fetch runtime dari unpkg CDN — offline mati + risiko lisensi + lambat), satu `.svelte` per ikon di `custom/icons/` + barrel.

## 8. Token visual konkret (hasil audit source 2026-11-02)

### 8a. Typography (4 token, tanpa token family/weight)

| token | size | line-height |
|---|---|---|
| `--text-xs` | 12px | ~16px |
| `--text-sm` | 13px | ~15.3px |
| `--text-base` | 14px (default content) | 21px (1.5) |
| `--text-lg` | 16px | 24px (1.5) |

Family: default sans (inherit); `font-mono` hanya code/mono. Weight: `font-medium` (500) = button/badge/label; `font-semibold` (600) = heading saja; TIDAK ADA `font-bold`. Heading = `text-lg font-semibold` (20px saat size lg). Mono di-downsize 1 tingkat.

### 8b. Padding/margin per size (button & input identik)

| size | class | konkret |
|---|---|---|
| xs | `h-5 gap-1 rounded-sm px-1.5 text-xs` | h20, px6, gap4 |
| sm | `h-6.5 gap-1 rounded-md px-2 text-xs` | h26, px8, gap4 |
| base | `h-9 gap-1.5 rounded-lg px-3 text-base` | h36, px12, gap6 |
| lg | `h-10 gap-2 rounded-lg px-4 text-base` | h40, px16, gap8 |

Badge: `gap-1 rounded-full px-2 py-0.5 text-xs font-medium` (dot: gap-1.5). Field root `grid gap-2`; label `m-0 text-base font-medium`; error/desc `text-sm`. Dialog panel `rounded-xl`, sizes 288/384/512/768px; padding sm 16 / base+ 24. Radius: xs 2px, sm 6px, base/lg 8px, badge/circle full, dialog 12px. Ring/border: input `ring-kumo-line` + focus `ring-[1.5px]`; button `shadow-xs`; dialog `shadow-m ring-kumo-line`. Vertical padding < horizontal.

### 8c. Warna — 38 token `--color-kumo-*` (koreksi: bukan 49)

Surfaces: canvas, elevated, recessed, base, tint, contrast, overlay, control, interact, fill, fill-hover. Brand/border/focus: brand (biru `oklch(0.5772 0.2324 260)`), brand-hover (blue-700), line, hairline, focus. Status: info/info-tint, warning/warning-tint, danger/danger-tint, success/success-tint. Banner: banner-info, banner-warning. Badge (8): red/green/orange/purple/teal/blue/neutral/inverted. Lain: shadow-edge, shadow-drop, arrow-edge, arrow-stroke. Plus 16 token teks `text-kumo-*`.

Pemakaian per state: Button primary/destructive pakai CSS var runtime (`--kumo-button-emphasis-bg` via `color-mix(brand/danger, white)`) + gradient hover overlay; disabled = `opacity-50`. Secondary: `bg-kumo-base`, hover `bg-kumo-tint`, ring `ring-kumo-line`. Input: `bg-kumo-control`, focus `ring-kumo-focus/50`, error `!ring-kumo-danger`. Field error `text-kumo-danger`, desc `text-kumo-subtle`. Badge subtle = `bg-*-tint + text-*`; solid = `bg-badge-* + text-white` (orange → `text-black`).

Dark mode: murni atribut `data-mode="dark"` di `<html>` (JS setAttribute, bukan media query). Token pakai `light-dark()` + fallback statis `:root` (light) vs `:root[data-mode=dark]` (dark). `data-theme="kumo"` default; fedramp hanya override 3 warna.

Anomali: (a) `text-kumo-brand` oranye `#f6821f` vs `color-kumo-brand` biru — dua "brand" berbeda; (b) `fill-hover` dark inkonsisten skala; (c) metadata input tulis fs16 tapi class 14px.

## 9. Ikon — Phosphor `@phosphor-icons/react ^2.1.10` (peer dep)

Library pakai 18 ikon: ArrowRight, ArrowsClockwise, CaretDown/Right/UpDown, Check, Copy, CopySimple, Eye, EyeSlash, Gear, GearSix, Info, Minus, Plus, X (+ IconContext provider, size 18 default di empty).
Docs tambah ~22: ArrowSquareOut, Bell, CalendarDots, CheckCircle, Database, Desktop, DotsThree, GithubLogo, House, Moon, OpenAiLogo, PencilRuler, Sun, Translate, Warning(+Circle), XCircle, dsb. ToastDemo pakai varian SSR (`react/dist/ssr`).

Total unik ~35. Pola: `size={12/14/18}` eksplisit, `weight="bold"` untuk check/minus kecil, `weight="regular"` untuk copy. `IconContext.Provider value={{size:18}}` di empty.
Port: download SVG regular sekali dari `@phosphor-icons/core` (npm, bukan CDN runtime), simpan lokal, satu `.svelte` per ikon + `icons/index.js` barrel. Snippet docs tetap tulis `icon={PlusIcon}` 1:1.

## 10. Masukan (rekomendasi porting)

1. **M1 kebesaran — pecah jadi M1a/M1b.** M1 sekarang ~22 komponen. Usul: M1a = loader, tooltip, layer-card, label, field, text, input, button, link (rantai kritis, 9 komponen — semua yang in-degree tinggi). M1b = sisa zero-dep (badge, grid, meter, popover, collapsible, tabs, table-of-contents, dropdown, button-group, input-group, surface, logo, code). M1a selesai = fondasi kuat, M1b bisa jalan cepat karena nol dependensi.
2. **Docs shell JANGAN nunggu M3.** Layout docs (SidebarNav, SearchDialog, ThemeToggle) butuh CommandPalette (M2 akhir) + Pagination (M3). Solusi: scaffold DocsShell dari awal M1 pakai placeholder native (details/summary + input search biasa), upgrade ke komponen asli pas M2/M3 kelar. Jangan block docs di M3.
3. **Slider + radio + switch pindah ke M2.** Ketiganya zero-dep secara import tapi secara pola adalah form control (Field wrapping + demo form). Satu pola + satu review bareng checkbox di awal M2. Slider butuh riset Bits Slider + aria — satu konteks riset dengan form lain.
4. **Blocks jangan semua M5.** `resource-list` nol-dep — bisa M3. `page-header` cuma butuh Tabs (M1) — bisa M2. Hanya `delete-resource` (butuh Banner M3) yang beneran M5. Jangan tunggu chart/flow buat kerjain blocks ringan.
5. **Registry JSON minimal WAJIB (bukan skip).** Pipeline codegen asli (demo-metadata → ts-json-schema → enrichment) memang tidak di-port — tapi registry kecil ditulis tangan per komponen (nama, importPath, exports, variants, props, examples, deprecated) sebagai single source buat docs/search/CLI. Tanpa ini docs dan search bakal drift.
6. **Catalog (JSON UI) masuk radar.** Modul `catalog` asli (JSON-driven rendering, binding, visibility, safe actions) adalah scope rilis — bukan M1, tapi dicatat dari awal biar tidak kaget. Port sebagai entry terisolasi `@dxd/kumo/catalog`, tanpa eval JS string / ekspresi tidak tepercaya.
7. **Struktur monorepo.** Target akhir: `packages/ui` (@dxd/kumo) + `packages/charts` + `packages/cli` + `apps/docs` (SvelteKit file routing) + `packages/registry` + `packages/tokens`. Scaffold M0 boleh mulai single-folder Vite buat kecepatan, tapi migrasi ke monorepo sebelum M1 selesai (sebelum publish path terkunci).
8. **M1a order selaras v0.2:** Loader → Tooltip → Button → Label → Field → Input → InputGroup → Text → LayerCard.
9. **Changelog wajib tiap perubahan.** Setiap ronde port/fix yang mengubah perilaku, props, atau visual komponen WAJIB catat entry changelog (format: tanggal, komponen, jenis [added/fixed/changed/deprecated], deskripsi 1 baris, referensi source upstream bila ada). Changelog hidup di `dxd-kumo/CHANGELOG.md`, ditulis BARENG kode di ronde yang sama — bukan di akhir milestone. Aturan: tidak ada merge ronde tanpa entry changelog bila ada perubahan user-facing.

## 11. Kebutuhan per halaman (hasil scrap kumo-ui.com 2026-11-02)

### 11a. Navigasi + struktur site (DONE)

Homepage = grid demo interaktif semua komponen (HomeGrid ~809 baris, tiap kartu: nama + live demo + link). Tanpa hero marketing.
Static: installation, contributing, colors, accessibility, figma, cli, skill, registry (klaim 54 components, 9 categories), changelog, streaming (modul catalog JSON-UI), components-vs-blocks. Streaming & components-vs-blocks TIDAK di sidebar tapi ada di search.
SidebarNav: Search button → 10 static flat → divider → 3 grup collapsible (Components 47, Charts 6, Blocks 3). Active `bg-kumo-tint + font-medium`. Scroll persist sessionStorage. Mobile drawer + desktop collapse.
Search: custom-built (BUKAN Algolia) — SearchDialog pakai CommandPalette + match-sorter + Badge, data dari /api/component-registry + STATIC_PAGES + COMPONENT_DESCRIPTIONS. Cmd+K/Ctrl+K.
Theme: dropdown Light/Dark/System (Sun/Moon/Desktop), localStorage, set `data-mode` di `<html>`, anti-FOUC inline script. Mekanisme: atribut data-mode + `light-dark()` — JANGAN `dark:` variant.

### 11b. Detail per komponen (DONE — semua batch balik)

**Batch 1 (autocomplete → combobox):**

- **Autocomplete** — free-text + suggestion opsional (value boleh di luar items, beda vs Combobox). Sub: List/Group/GroupLabel/Collection/Separator. Root: `items*`, `value`, `open`, Field props (label/required/tooltip/description/error). Examples (~6): Basic, Controlled, With Field, Grouped, Sizes. Ada `When to use` + `useFilter()/contains`.
- **Badge** — label status kecil. `variant` default primary (primary/secondary/error/warning/success/destructive/info/beta/outline/red/green/neutral/orange/purple/teal/blue + inverted/neutral-subtle). Examples (3): Primary, Other variants, In a sentence.
- **Banner** — inline message info/alert/error. `variant` default|alert|error|secondary, `size` base|sm, `icon`, `title`, `description`, `action` (Banner.Action accent-aware). Examples (~8): Variants, Icon, Action, Multiple actions, Compact sm, Custom content. Compact sm pakai inline Link vs Banner.Action.
- **Breadcrumbs** — Link/Separator/Current + Clipboard unik. Root `size` sm|base. Link: `href*` req. Current: `loading`, `icon`. Clipboard: `text*` req. Examples (4+hero): Basic, Loading, Root, Clipboard.
- **Button** — `variant` def secondary, `size` def base, `shape` base|square|circle, `icon`, `loading`, `title` (tooltip). Examples (~9): Variants, Sizes, Icon, Icon Only (wajib aria-label), Loading, Disabled, Title, LinkButton. LinkButton = navigasi, Button = aksi.
- **ButtonGroup** — layout wrapper, hanya `children*` + className. Variant/size milik tiap Button (harus match). Examples (3): Split button, Secondary, Sizes. Grouping independent → pakai Toolbar.
- **Checkbox** — single + Group. Checkbox: variant default|error, label/tooltip/controlFirst, checked/indeterminate/disabled. Group: `children*` req, legend, error (hanya Group level), description, value/allValues, orientation v|h, appearance default|card. Examples (~12): Default, Checked, Indeterminate, Label First, Disabled, Error, Group ×2, Card ×2, Legend ×2. A11y kuat: fieldset+legend, Space/Tab.
- **ClipboardText** — teks + copy. `text*` req, `textToCopy`, `masked`, `size` sm|base|lg, `tooltip`, `labels` i18n. Examples (6): Short, API Key, Masked, Alternate Text, Long, Tooltip.
- **CloudflareLogo** — `variant` full|glyph, `color` color|black|white, className sizing. Util `generateCloudflareLogoSvg()`. Examples (~8): Glyph, Colors, Sizing, Brand Menu, PoweredBy, SVG Generation.
- **CodeHighlighted** — Shiki, NEW v1.10, entry terpisah `@cloudflare/kumo/code` (+/server). ShikiProvider: `engine`+`languages`+`children` req. CodeHighlighted: `code*`+`lang*` req, variant default|plain, showLineNumbers, highlightLines, showCopyButton. **Deprecated: Code/CodeBlock, dihapus v2.0.** Examples (~7): Languages, Highlight Lines, Copy, Full, Server-Side, i18n, Astro, Migration.
- **Collapsible** — Base UI. Root: open/defaultOpen/onOpenChange/disabled. Panel: `keepMounted` (def false). DefaultTrigger/DefaultPanel = styling klasik (caret animasi, border-left accent). Examples (6): Basic, Multiple, Custom Trigger, Keep Mounted, Form, Accordion.
- **Combobox** — searchable select, value HARUS dari list. Root: `items*` req, value/onValueChange, multiple, isItemEqualToValue, size, inputSide right|top, Field props. `createItems()` wajib memoize. Examples (~11): Sizes, Searchable Inside, Placeholder, Object Collections, Custom Trigger, Grouped, Multiple, Field, Disabled ×2, Error + Filtering + Dropdown Height.

**Batch 2 DONE (command-palette → label):**

1. **CommandPalette** — composable command palette, Base UI Autocomplete. Compound 15 sub (Root/Dialog/Panel/Input/List/Results/Group/GroupLabel/Items/Item/ResultItem/HighlightedText/Empty/Loading/Footer). Root: `open`+`onOpenChange`+`items` required, `value/onValueChange`, `filter`, `onSelect(item,{newTab})`. ResultItem: `value`+`title`+`onClick` required. Examples (5): Grouped, Flat List, Loading, Disable Autocomplete, ResultItem Breadcrumbs. Keyboard: ↑↓/Enter/⌘Enter/Esc.
2. **DatePicker** — wrapper react-day-picker, `onChange` (bukan onSelect). `mode` required (single/multiple/range), `selected`, `numberOfMonths`, `min/max`, `disabled`, `footer`, `locale`. Examples (8): Single, Multiple+max, Range, Range Min/Max, Popover, Range Popover, Range Presets, Disabled+footer. Install juga export `type DateRange`.
3. **Dialog** — Base UI Dialog. Compound: Root/Trigger/Dialog/Title/Description/Close. Root: open state, `role` dialog|alertdialog, `disablePointerDismissal`. Dialog: `size` sm(288)/base(384)/lg(512)/xl(768), `container`. Examples (8-9): Basic, Sizes, Alert, Confirmation, Actions, Custom Max Width, With Select/Combobox/Dropdown.
4. **DropdownMenu** — Base UI Menu. Compound besar: Trigger/Content/Item(`icon/inset/variant` default|danger)/LinkItem(`href` req)/CheckboxItem/Sub/SubTrigger/SubContent/Separator/Group/Label/RadioGroup/RadioItem. Examples (8): Basic, Inset, Clicks, Checkbox, Nested+Radio, Custom Trigger Avatar, Links, Long List (30 item scroll).
5. **Empty** — icon+title+description+command+actions. `title` required, `size` sm|base|lg (def base), `icon?`, `description?`, `commandLine?`, `contents?`. Examples (5): Basic, Sizes, Command Line, Actions, Minimal.
6. **Flow** — diagram nodes+connectors. Compound: Flow/Node/Parallel/List/Anchor. Flow: `orientation` h|v, `align` start|center. Node: `render?`, `disabled?`. Anchor: `type` start|end. Parallel: `align` start|end. Examples (10+1): Sequential, Parallel, Vertical, Custom Styling, Centered, Complex, Anchors, Panning, Disabled, Alignment + Nested Lists.
7. **Grid** — layout responsif. Grid+GridItem. `variant`: 2up/side-by-side/2-1/1-2/3up/4up/6up/1-2-4up/1-3up (def?), `gap` none|sm|base|lg (def base responsif 8→24→32px), `mobileDivider?` (hanya 4up). Install SATU bentuk (tanpa barrel/granular split).
8. **InlineCopyText** — copy kompak borderless (lawan ClipboardText). `labels` (l10n), `children`, `value?` (wajib bila children non-string), plus props Text. Examples (3): Basic, Resource row (group hover reveal), Rich content.
9. **Input** — Base UI Input + Field. `label?`, `labelTooltip?`, `description?`, `error?` string|{message,match}, `size` xs|sm|base|lg, `variant` default|error, `passwordManagerIgnore?`, `onValueChange?`. Label vs aria-label wajib salah satu. Examples (14): Label+Desc, Error String/Object, Sizes, Disabled, Optional, Tooltip, ReactNode Label, Controlled ×2, Bare, Error No Label, Types, Password Manager.
10. **InputArea** — textarea, file sama dengan Input. Tambahan: `autoResize?` (def false), `minRows?` (def 1), `maxRows?`. Examples (11): Label, Row Count, Error ×2, Sizes, Disabled, Auto Resize, Bare, Optional, Tooltip, ReactNode.
11. **InputGroup** — root+addons, `role="group"`, context wariskan size/disabled/error. Sub: Input/Addon(`align` start|end)/Button(`tooltip?`, `tooltipSide` def bottom, `variant` def ghost, `size` def sm)/Suffix. Examples (9): Icon, Text, Button, Button+Tooltip, Kbd, Loading, Inline Suffix, Sizes, States.
12. **Label** — standalone + props dipakai semua form. Standalone: `children` req, `showOptional?`, `tooltip?`. Form props: `label?`, `required?` (false → "(optional)"), `labelTooltip?`. Examples (5): Optional, Tooltip, ReactNode, Mixed Form, Standalone.

**Batch sisa DONE (switch → tooltip + charts + blocks + static):**

- **Switch** — two-state on/off. `variant` default|neutral, `size` sm|base|lg, `checked/disabled/transitioning`, `onClick`. Group: `legend`, `error`, `description`, `controlFirst`. Examples (5): Variants, Neutral, Sizes, Group, Custom Legend.
- **Table** — `Table > Header/Body > Row > Head/Cell`, bungkus LayerCard p-0. `Table.CheckHead/CheckCell` untuk selection. `onCheckedChange` (onValueChange deprecated). Examples: Basic + With Checkboxes.
- **TableOfContents** — Title/List/Item + hook `useTableOfContentsActiveId({ids, offset, root, trackHash})` → `{activeId, selectSection}`. Presentational, `active` manual. 1 pola + scroll tracking.
- **Tabs** — segmented pill / underline. `tabs: TabsItem[] {value,label}`, `value` vs `selectedValue`, `activateOnFocus` (def false), `variant`, `size` base|sm (sm h-26px buat toolbar). Examples (6): Variants, Small, Controlled, Many, Overflow, Dynamic Count.
- **TagInput** — `value: string[]` + `onValueChange`, `defaultValue`, `validateValue`, `maxValues`, Field props, `labels`. Examples (5+): default, Unrestricted, Max, Forms, Read-only, Localization.
- **Text** — `variant`, `size` xs|sm|base|lg, `bold`, `truncate`, `as`. 1 galeri besar (heading, body, mono, success, error). Ukuran: xs 12, sm 13, base 14, lg 16, heading-lg 20.
- **Toast** — provider `Toasty` + `useKumoToastManager().add({title, description})`. Bungkus app dengan `<Toasty>`. Examples (9+): Title+Desc, Title Only, Desc Only, Success, Multiple stack, Error, Warning, Info, Custom, Actions, Promise.
- **Toolbar** — `Toolbar.Button/Link/Input/InputGroup`. Semua default size base (`size` deprecated). Button quiet-style, adjacent share border. Examples: 1 (search + Filter + Settings). API Reference minim (Behavior only).
- **Tooltip** — Base UI. `Tooltip {content*, render, side, delay def 600ms, closeDelay 0ms, timeout}` + `TooltipProvider` (delay grouping). Pakai `render={<Button/>}` bukan children. Examples: Basic, Multiple, Long Content, Delay Control.

**Batch 3 (layer-card → slider):**

- **LayerCard** — layered effect buat nav/highlight. Sub: Primary + Secondary; mode surface-style (konten langsung). Props generik: `render`, children, className. Examples (5): Basic, Surface-style, Multiple, Filter Toolbar (Input+Tabs+Badge+tabel), Test IDs.
- **LayerDialog** — dialog/bottom-sheet komposit di atas Base UI Drawer. Sub: Root/Trigger/Content/Title/Description/Body/Actions/Action/Alert/Separator. Root: `dismissDisabled` (def false) + open state + modal. Content: `children*` req, size, verticalAlign, closeLabel. Aturan ketat: 1 Title + 1 Body + opsional Desc/Actions; tanpa Actions → tombol X otomatis; dengan Actions → X hilang. Form native via `<form id>` + submit di Actions. Alert: forces modal + role=alertdialog + wajib Actions.
- **Link** — extends native `<a>`. `variant` inline|current|plain (def inline), `render`, `href`, `to` deprecated. External wajib target+rel+ExternalIcon. Router via LinkProvider di root. Examples (4): Inline Paragraph, External+Icon, Current, render prop.
- **Loader** — spinner. `size` sm 16|base 24|lg 32 atau custom number. Examples (2): Default, Custom.
- **Meter** — bar kuota. `label*` req, value, min/max (0/100), customValue, showValue, track/indicatorClassName. Examples (4): Basic, Custom Display, Full, Low.
- **Pagination** — `setPage*` req, page, perPage, totalCount, hasNextPage, controls full|simple (def full), labels i18n, children compound (Info/PageSize/Controls/Separator). Examples (5): Full, Simple, Mid-Page, Large, Custom Text.
- **Popover** — komposit Base UI (Root/Trigger/Portal/Positioner/Popup/Arrow/Viewport/Title/Description/Close). Hanya Root.side (top|bottom|left|right, def bottom) yang prop khusus. `Popover.Content` deprecated (fade-only). Examples (9): Basic, Deprecated compat, Scrollable, CSS vars, Close Button, Positioning, Custom, Hover open, Virtual Anchor. Ada tabel Popover vs Tooltip.
- **Radio** — Group/Item/Legend, appearance default|card|segmented, generik `value: T`. Group: `children*`+`legend*` req (a11y), orientation, appearance, error, description, value/defaultValue/onValueChange. Examples (18!): Vertical, Horizontal, Segmented ×3, Long labels, Description, Control Position, Card ×3, Rich Label, Error, Disabled, Hidden Legend, Custom Legend, Typed Values.
- **Select** — dropdown button-trigger, Base UI. `items` object map atau array {label,value}. Positioning penuh (side/align/offset/collision/sticky), `size` def base, label/hideLabel, placeholder, loading skeleton, `renderValue`+`isItemEqualToValue` wajib utk object values, Field props. Sub: Option/Group/GroupLabel/Separator. Examples: Basic (Field otomatis), Sizes, Placement + lanjutan terpotong.
- **SensitiveInput** — masked API key/password, klik/Enter reveal + copy. `label` (aktifkan Field), value/defaultValue, size, variant default|error, description/error/tooltip, disabled/readOnly. Examples (3): Sizes, Controlled, States.
- **SkeletonLine** — shimmer loading. `minWidth` def 30, `maxWidth` 100, `minDuration` 1.3, `maxDuration` 1.7, min/maxDelay, `blockHeight`. Examples (4): Widths, Height, Block Height, Card Loading.
- **Slider** — Base UI Slider, single atau range [min,max]. `size` sm|base (def base), label, `getAriaLabel`, value/defaultValue, onValueChange, min/max (0/100), step (1), `format` Intl.NumberFormatOptions, disabled. Examples (7): Basic, Range, Custom Range+Step, Formatted, Sizes, Controlled, Disabled + seksi Accessibility.
- **Charts** — ECharts, wajib `npm install echarts` + import parsial (tree-shake). Sub: Timeseries, Colors (ChartPalette), Maps (Bubble/Choropleth/Globe), Sankey, Custom (pie). Legend LargeItem + states Active/Inactive/Loading.
- **Blocks** — page-header (`spacing`, `breadcrumbs`, `title`, `description`, `tabs`, 6-7 examples) / resource-list (`title`, `description`, `icon`, `usage`, grid 2-kolom, 2 examples) / delete-resource (`open`, `resourceType/Name`, `onDelete`, `isDeleting`, 2 examples). Semua via CLI `init → add`, copy-paste own-the-code.
- **Static kunci** — installation (v2.15.0, barrel vs granular, 37 Base UI primitives re-export, `isolation: isolate` wajib, utils cn/safeRandomId/LinkProvider) / colors (54 token + light/dark, surface/brand/status/text/border) / accessibility (Base UI ARIA, keyboard, focus, kontras, Field label) / cli (`init/blocks/add`, `ls/doc/docs`, terminal interaktif).
