# PROGRESS — Milestone 1 (M1 / M1D)

Dokumen acuan progres port Kumo (React) → Svelte 5 di `dxd-kumo`.
Terakhir diperbarui: **13 Desember 2026** · build **0.1.70.742**

## Ringkasan

| Metrik | Nilai |
|---|---|
| Komponen M1 selesai | **24 / 24** (100%) |
| Komponen M2 selesai | **9 / 11** — checkbox, select, combobox, autocomplete, tag-input, sensitive-input, date-picker, slider, command-palette, plus alias deprecated date-range-picker. Tidak di-port: menubar (deprecated upstream → `Tabs variant="segmented"`) |
| Komponen dengan barrel + doc page | **53 barrel** di `src/lib/components/`, **71** halaman docs ter-routing |
| Test suite | **2673 test lulus, 20 skipped / 163 file** (162 lulus, 1 skipped) |
| `svelte-check` | **0 error**, 88 warning (pola snapshot yang disengaja) |
| Build produksi | hijau (`npm run build`) |
| Halaman docs aktif | **71** route (`PAGES` di `App.svelte`) |
| Console error saat audit seluruh route | **0** |
| Layout overflow (69 route × 320/390/1280 px) | **0** temuan |

Angka di atas diukur 13 Des 2026 di Node 24.12.0. Baris riwayat di bawah tetap memakai angka saat ronde itu ditulis, bukan angka sekarang.

Status M1D: **selesai**. Komponen M1 terakhir (switch) ditutup di commit `5edb98e`. M2 dibuka dengan **checkbox**.

## Komponen M1 — status detail

Legenda kolom: Doc = halaman docs · Route = terdaftar di `PAGES` (`App.svelte`) · Slug = ada di `AVAILABLE_SLUGS` · Reg = entry `component-registry.js` · Test = jumlah kasus di file test khusus.

| # | Komponen | Status | Bentuk | Doc | Route | Slug | Reg | Test | Commit |
|---|---|---|---|---|---|---|---|---|---|
| 2 | badge | ✅ port | atom | ✓ | ✓ | ✓ | ✓ | 4 | `b547f31` |
| 5 | button | ✅ port | atom | ✓ | ✓ | ✓ | ✓ | — | `f17c7f3` |
| 6 | button-group | ✅ port | layout | ✓ | ✓ | ✓ | ✓ | 29 | `0afd7e4` |
| 10 | cloudflare-logo | ✅ port | atom | ✓ | ✓ | ✓ | ✓ | 8 | `6628ed6` |
| 11 | code | ✅ port | compound | ✓ | ✓ | ✗ | ✓ | 9 | `9a3c1f3` |
| 12 | collapsible | ✅ port | compound | ✓ | ✓ | ✓ | ✓ | 17 | `d0cfb0a` |
| 18 | dropdown | ✅ port | compound | ✓ | ✓ | ✓ | ✓ | 18 | `3719a3a` |
| 20 | field | ✅ port | layout | ✓ | ✓ | ✓ | ✓ | 8 | `56a4c1b` |
| 22 | grid | ✅ port | layout | ✓ | ✓ | ✓ | ✓ | 1 | `b547f31` |
| 24 | input | ✅ port | atom | ✓ | ✓ | ✓ | ✓ | 12 | `56a4c1b` |
| 25 | input-group | ✅ port | compound | ✓ | ✓ | ✓ | ✓ | 10 | `f907202` |
| 26 | label | ✅ port | atom | ✓ | ✓ | ✓ | ✓ | — | `13c7dd6` |
| 27 | layer-card | ✅ port | layout | ✓ | ✓ | ✓ | ✓ | — | `cb5597b` |
| 29 | link | ✅ selesai | atom | ✓ | ✓ | ✓ | ✓ | 20 | `68efebe` |
| 30 | loader | ✅ port | atom | ✓ | ✓ | ✓ | ✓ | — | `7b83715` |
| 32 | meter | ✅ port | atom | ✓ | ✓ | ✓ | ✓ | 11 | `b547f31` |
| 34 | popover | ✅ port | compound | ✓ | ✓ | ✓ | ✓ | 16 | `5ab521d` |
| 35 | radio | ✅ selesai | compound | ✓ | ✓ | ✓ | ✓ | 30 | `f173e08` |
| 40 | surface | ✅ port | wrapper | ✓ | ✓ | ✓ | ✓ | 5 | `b64d918` |
| 41 | switch | ✅ selesai | compound | ✓ | ✓ | ✓ | ✓ | 12 | `5edb98e` |
| 43 | table-of-contents | ✅ selesai | compound | ✓ | ✓ | ✓ | ✓ | 23 | `13862b8` |
| 44 | tabs | ✅ selesai | compound | ✓ | ✓ | ✓ | ✓ | 15 | `c8e60a9` |
| 46 | text | ✅ port | atom | ✓ | ✓ | ✓ | ✓ | — | `6637963` |
| 49 | tooltip | ✅ port | atom | ✓ | ✓ | ✓ | ✓ | — | `d8ccd2b` |

**Total 24 komponen.** 18 punya file test khusus; 6 sisanya (button, label, layer-card, loader, text, tooltip) belum punya test file sendiri — lihat *Gap*.

## Yang dikerjakan di M1D (sesi terakhir)

1. **Radio** (`f173e08`) — compound Group/Item/Legend, variant `default|error`, appearance `default|card|segmented`, typed values, 30 test.
2. **Perbaikan bug Radio** (`f1c6e4f`) — grup uncontrolled tidak bisa kembali ke item sebelumnya. Akar masalah: `isControlled` di-derive dari `value`, padahal handler uncontrolled menulis bindable → status flip jadi "controlled" setelah klik pertama. Fix: snapshot sekali saat init.
3. **Perbaikan bug Tabs** (`1037f10`) — pola sama dinormalisasi di `TabsRoot`; verifikasi 10/10 tablist.
4. **CodeHighlighted** (`f587db3`) — tokeniser lokal tanpa dependency shiki saat runtime.
5. **Audit docs** (`387a352`) — tabel props Radio kosong (`name=` vs `component=`), preview box kosong (`preview={false}` tidak dihormati), anchor mati ToC, `<button>` di dalam `<button>` (Tooltip/Label/InputGroupButton).
6. **Switch** (`5edb98e`) — komponen M1 terakhir: compound Switch/Item/Group/Legend di atas bits-ui `Switch.Root`, 12 test.
7. **Link** ditandai selesai (kode sudah lengkap sejak `68efebe`; MAPPING baru di-update).

## Yang dikerjakan di M2 — Checkbox (sesi 6 Nov 2026)

1. **Audit dulu (sesuai instruksi user)** — baca upstream `checkbox.tsx` (632 baris) + `CheckboxDemo.tsx` (192 baris) + probe live `kumo-ui.com/components/checkbox/` (26 checkbox, 6 group, 12 section demo) sebelum menulis kode.
2. **Checkbox compound** — `Checkbox` / `Checkbox.Item` / `Checkbox.Group` / `Checkbox.Legend` di atas bits-ui `Checkbox.Root` + `Checkbox.Group`. Variant `default|error`, appearance `default|card`, `controlFirst`, indeterminate (icon `minus` baru di icon-paths), group `value/defaultValue/onValueChange/allValues/orientation`, joined-card grid horizontal.
3. **16 test baru** (`tests/checkbox.test.js` + 8 fixture) — TDD RED→GREEN.
4. **3 bug ditemukan saat verifikasi & diperbaiki:**
   - Controlled group tidak bisa toggle: `handleValueChange` tidak menulis bindable `value` → tiap klik revert. Fix: `value = resolved` sebelum callback.
   - `effect_update_depth_exceeded` di `Checkbox.Legend`: `$effect.pre` baca+tulis `legends` → loop. Fix: register sekali via `untrack` + cleanup `onMount`.
   - Label aksesibel jadi "…(optional)": `showOptional` harus selalu `false` untuk checkbox (upstream tanpa suffix).
5. **Responsif app shell** — di mobile: sidebar jadi off-canvas drawer (wrapper `position: fixed` width 0, konten full-bleed), hamburger fixed z-60 di bawah drawer, CSS shell dipindah ke `app.css` (akar masalah "kepotong": scoping Svelte). Topbar mobile: logo kiri, build badge + toggle tema kanan tanpa tumpang tindih.
6. **Verifikasi browser** (#checkbox @375px): 26 checkbox/6 fieldset, toggle bolak-balik OK (single, group, card), dark↔light berfungsi, drawer buka-tutup OK, scrollWidth 375 (full-width).

## Yang dikerjakan di M2 — Slider (sesi 6 Nov 2026)

1. **Audit upstream/live dulu** — audit source (191 baris component + 67 baris demo dari `/tmp/m2-audit-sources.txt`), bits-ui Slider exports/types, dan live `kumo-ui.com/components/slider/`. Live memiliki 7 demo: Basic Slider, Range, Custom Range and Step, Formatted Values, Sizes, Controlled, Disabled.
2. **Slider manual di atas bits-ui** — single/range (`type=single|multiple`), controlled/uncontrolled, `min/max/step`, disabled, orientation/dir, `size=sm|base`, Intl/custom formatter, thumb labels, range fill.
3. **10 test baru** (`tests/slider.test.js`) — default, range, size, controlled update, format, callback, disabled.
4. **Bug Bits UI ditangani:** Bits Slider tidak punya `defaultValue` dan wajib `type`; wrapper mengelola uncontrolled state sendiri dan memberi `type` eksplisit. Snippet root harus memakai `children({ thumbItems })`, bukan nama snippet `root`.
5. **Docs/wiring:** `SliderDoc.svelte` 7 demo + API, registry, root barrel, granular `@dxd/kumo/components/slider`, nav slug, route App, package export test.
6. **Verifikasi browser:** `#slider` menampilkan 7 demo, 10 thumb, 9 slider roots, nilai `50,50,20,80,2,75,50,50`, API table tampil tanpa `Unknown component`.
7. **Parity round 2 (laporan user: fungsi OK tapi visual beda dengan upstream)** — DOM live di-pull langsung (`astro-island` SSR): struktur ternyata root wrapper `flex-col gap-2` + label `font-medium text-sm` + shell `bg-kumo-recessed p-[3px] ring h-8` + thumb `w-4 rounded-md` dengan grip + value badge DI BAWAH thumb (`mt-[11px]`, `bg-kumo-contrast`, `output` tabular-nums) + min/max labels `justify-between`. Diport 1:1, termasuk indikator `box-content!` (`pr-2` single, `-ml-2 pl-2` multiple). Dua bug render ikut ditemukan: bits-ui root `<span>` inline height 0 (thumb h-full spike 437px → fix `block relative h-full w-full`) dan wrapper `.slider-demo` tanpa width (→ `min(100%,18rem)`). Badge overlap min/max terverifikasi sama persis dengan live (gap -15px kedua sisi). Test slider naik ke 14.

## Yang dikerjakan di M2 — Slider parity round 3 (sesi 6 Nov 2026)

Laporan user: "secara fungsi benar, tapi secara tampilan belum 1:1". Akar masalah ternyata **bukan di komponen Slider**, melainkan di lapisan token.

1. **Root cause #1 — `tokens.css` kehilangan blok primitif.** `theme-kumo.css` upstream memakai pola `var(--color-kumo-neutral-975, oklch(8.5% 0 0))`; nilai `var(--color-kumo-neutral-*)` itu didefinisikan di **`kumo-binding.css`** yang belum pernah diport. Akibatnya seluruh fallback terpakai: contrast light 8.5% (upstream 12%), overlay 97.5% (upstream 98.75%), recessed 96% (upstream 96.5%). Efeknya bukan cuma di Slider — semua permukaan Kumo (badge, input, popover) tampil lebih gelap.
   - Fix: tambah `@theme` primitif dari `kumo-binding.css` (red-650/750, blue-400/800, orange-650, teal-650, `--color-kumo-neutral-*` 50…1000, `--ease-bounce`, `--default-transition-duration`).
2. **Root cause #2 — `@layer base` hardcode nilai, bukan `var()`.** Upstream menulis `var(--color-neutral-900, oklch(21% …))` sehingga override palette Tailwind ikut berlaku; port lokal menulis nilai hasil resolve-nya. Efek: `--text-color-kumo-default` light jadi `oklch(0.21 0.006 285.885)` (zinc) padahal upstream `oklch(0.205 0 0)`.
   - Fix: blok `:root` dan `[data-mode='dark']` diubah ke bentuk `var(..., fallback)` persis upstream. Ikut terkoreksi `--color-kumo-fill-hover` dark (lokal 37.1%, upstream 26.9% via `--color-neutral-800`).
3. **Root cause #3 — geometri indicator.** bits-ui `Slider.Range` berhenti di **center** thumb; Base UI (upstream) memanjang sampai **tepi** thumb (+8px). Terukur: single upstream `indRight − thumbCenter = +8`, lokal `0`; range upstream `indRight − lastThumbRight = 0`, lokal `−8`.
   - Fix: `-mr-2 pr-2` pada `BitsSlider.Range` (semua tipe) + `-ml-2 pl-2` tetap untuk multiple. Sesudah fix: single `+8` dan range `0` — sama dengan upstream.
4. **Root cause #4 — indicator TIDAK PUNYA TINGGI (kotak slider kosong).** Ini yang paling kelihatan: `BitsSlider.Range` dirender `position:absolute; left:0%; right:59%` tanpa tinggi → `height: 0px`. Fill putihnya sama sekali tak terlihat, yang tampak hanya track recessed. Upstream: `position:relative; height:inherit` → 26px.
   - Fix: tambah `h-full` pada `BitsSlider.Range`. Sesudah: `indH = 26`, `indTopRel = 3` (sama dengan thumb dan sama dengan live).
5. **Varian `sm` ternyata salah 3 kelas.** Upstream sm: shell `h-6 rounded-md`, thumb `w-4 rounded`, indicator `rounded`. Port lokal: shell `h-6 rounded` (4px, harusnya 6px), thumb `w-3.5` (14px, harusnya 16px), indicator selalu `rounded-md`.
   - Fix: `slider-variants.js` sekarang mengembalikan `{ shell, thumb, indicator }`; radius indicator mengikuti size (`rounded` sm / `rounded-md` base). Verifikasi: sm shell 24px/6px, thumb 16×18/4px, indH 18/4px — identik live.
6. **Demo parity:** `defaultValue` Basic 50 → **40**, Range `[20,80]` → **`[25,75]`**, mengikuti demo upstream.

**Tabel parity final (lokal = live, diukur dari `getBoundingClientRect` + `getComputedStyle`):**

| Ukuran | base (live) | base (lokal) | sm (live) | sm (lokal) |
|---|---|---|---|---|
| shell height | 32 | 32 | 24 | 24 |
| shell radius | 8px | 8px | 6px | 6px |
| thumb | 16×26 | 16×26 | 16×18 | 16×18 |
| thumb radius | 6px | 6px | 4px | 4px |
| indicator height | 26 | 26 | 18 | 18 |
| indicator radius | 6px | 6px | 4px | 4px |
| indicator top offset | 3 | 3 | 3 | 3 |


**Bukti parity (computed style, light mode, lokal = live):** shell `oklch(0.965 0 0)`, indicator `oklch(0.9875 0 0)`, badge `oklch(0.12 0 0)` / teks `oklch(0.97 0 none)`, grip `oklab(0.12 0 0 / 0.25)`, label `oklch(0.205 0 none)`, min/max `oklch(0.556 0 none)`. Dark mode sudah sama sejak awal (15% / 32% / 0.985).

**Gates:** 380 test lulus (37 file) · svelte-check 0 error/13 warning · `npm run build` hijau · build **0.1.29.229**.

## Yang dikerjakan di M2 — Slider parity round 4 (sesi 6 Nov 2026)

Laporan user: "kurang sentuhan kecil, di upstream di dalam kotaknya kayak ada garis".

**Root cause #5 — z-order indicator vs thumb.** Di upstream, `BaseSlider.Indicator` adalah anak **pertama** `Track`, jadi thumb + garis grip-nya menggambar DI ATAS fill. Port Svelte menaruh `<BitsSlider.Range>` **setelah** `{#each thumbItems}`, sehingga fill putih menutupi thumb → garis grip (`h-1/2 w-0.5 bg-kumo-contrast/25`, 2px) hilang dan thumb tampak blok putih polos.

Bukti piksel (satu baris scan `y` tengah kotak, skala 8-bit):

| posisi | upstream | lokal sebelum | lokal sesudah |
|---|---|---|---|
| fill | 251 | 251 | 251 |
| garis grip di tengah thumb | **190** | *tidak ada* (251) | **190** |
| ring tepi kanan fill | 210 | 211 | 211 |
| track | 243 | 243 | 243 |

Profil vertikal (dalam area fill) juga identik: `199:226 (ring) 200:243 201:242 202:216 (ring atas fill) 203–228:251 (fill) 229:200 230:233 231:240 232:225 (ring bawah fill)` — sama persis di kedua sisi.

**Root cause #6 — `textSize` tidak ikut size.** Upstream: `textSize = size === "sm" ? "text-xs" : "text-sm"` dipakai untuk label, badge, dan min/max. Port selalu `text-sm`. Fix: `textSize` derived dari `size` dan dipakai di ketiga tempat.

**Fix:** pindahkan `<BitsSlider.Range>` ke atas `{#each thumbItems}` + tambah test regresi urutan DOM (total test slider 16, suite 380).


## Yang dikerjakan di M2 — Select (sesi 7 Nov 2026)

Port Select React → Svelte 5 (upstream `select.tsx` 759 baris + demo 637 + test 808). Commit `4e6cd1c`.

**Arsitektur:**
- Fondasi `bits-ui` Select (Root/Trigger/Content/Viewport/Item/Group/GroupHeading) + Portal.
- Compound parts: `Select.Option`, `.Group`, `.GroupLabel` (→ GroupHeading), `.Separator`.
- `Separator` render `role="presentation"` + `my-1 h-px bg-kumo-hairline` — parity live (bukan `role=separator`).
- `SkeletonLine` komponen baru (snapshot random width/duration/delay via CSS vars) + CSS `.skeleton-line`/`@keyframes shimmer` di `app.css`.

**Object-value bridge (temuan kunci):** bits-ui v2 Select hanya menerima string values (`value?: string`), upstream menerima object + `isItemEqualToValue`. Solusi: registry di root — option mendaftarkan value-nya via `registerValue`, dapat key bridge (`s:<v>` primitive deterministik, `o:<n>` object unik per mount) yang dikirim ke bits-ui; `onValueChange` di-invert balik ke value asli sebelum callback user. Bug awal: `registerValue` tidak menyimpan entry primitive → `valueForKey('s:banana')` undefined → trigger tampil raw key. Fix: simpan juga entry primitive.

**Parity aria:** bits-ui v2 hanya render `data-disabled`, upstream test assert `aria-disabled` — SelectOption set `aria-disabled` manual saat disabled.

**Label:** upstream render label DI DALAM control via `SelectBase.Label` + `Label asContent` (div `m-0 text-base font-medium text-kumo-default select-none` di dalam snippet control). Implementasi awal salah arah (pass `hideLabel` ke Field tanpa render pengganti) → Field terasa "tidak jalan". Fix: Field `hideLabel` + render label node manual di dalam `SelectInner`.

**Klik bits-ui v2 di jsdom:** trigger buka via `click` handler; option select via `pointerdown`+`pointerup` (bukan click). Test harus match.

**Divergensi tercatat:** `alignItemWithTrigger` tidak dapat dipetakan penuh ke bits-ui (fallback anchored placement + collision flip); `placement="top"` dapat ter-flip ke bawah oleh collision avoidance (parity live, bukan bug).

**Gate:** 18 test Select (suite 400/38 file), svelte-check 0 error / 26 warning (semua pre-existing), build hijau `0.1.30.230`, browser lokal: nav Select enabled + active, 13 section docs, 14 combobox, 0 console error, interaksi klik option → trigger "Feature request", trigger 36px/8px/12px/14px parity live, shimmer 1.66s/width 42% (random snapshot sesuai desain).

## Yang dikerjakan di M2 — Autocomplete (sesi 8 Nov 2026)

Port Autocomplete React → Svelte 5. Berbeda dari Select/Combobox: Autocomplete menerima **free-form text** (bukan hanya pilih dari daftar) dan menyaring suggestion berdasarkan input.

**Arsitektur:**
- `Autocomplete` root: free-form input, filtered suggestion via `$derived`, open/close state, item selection.
- `AutocompleteInputGroup`: `<input type="text" role="combobox" aria-expanded aria-autocomplete="list">` yang membaca/menulis state via Svelte context.
- `AutocompleteContent`: popup dengan `use:positionPopup` action (absolute positioning via `position:fixed + transform:translate(...)` dari sibling input), parity live (overlay, bukan push flow).
- `AutocompleteList` + `AutocompleteItem`: scrollable listbox dan option item dengan click → `selectItem`.
- 7 demos: 4 size (xs/sm/base/lg), error state, Indonesian labels, disabled.

**Root cause fix #1 — popup position via `use:` action.**
`bind:this` + `$effect` tidak berjalan karena effect tidak sinkron. Ganti dengan Svelte `use:action` yang dijalankan segera saat elemen mount → `findAnchor()` menemukan sibling input langsung (bukan 1-2 frame kemudian).

**Root cause fix #2 — context reactivity.**
`AutocompleteInputGroup` menggunakan `ctx.inputValue` dari getter Svelte context. Context dibuat dengan `setContext('kumo-autocomplete', { get inputValue() { return inputValue; }, ... })`. Input render `{ctx.inputValue}` — reaktif setiap `inputValue` berubah.

**Root cause fix #3 — item keying.**
`{#each filteredItems as item (item)}` gagal karena item bertipe string primitive → semua item yang sama dianggap duplikat. Fix: `{#each filteredItems as item, idx (idx)}`.

**Root cause fix #4 — focus handler.**
Browser native `.focus()` tidak memicu `onfocus` handler Svelte (kemungkinan ordering event). Gunakan `inp.dispatchEvent(new FocusEvent('focus', ...))` untuk simulasi real user focus. Atau cukup ketik di input → `oninput` → `handleInputChange` → `isOpen = true`. Popup terbuka saat input berubah, tidak perlu focus terpisah.

**Popup positioning:** `position:fixed + transform:translate(x,y)` → popup overlay content di bawah, tidak mendorong layout. `y = input.bottom + 4`. Auto-flip ke atas kalau tidak muat viewport.

**Gate:** 5 test Autocomplete (suite 488/42 file), svelte-check 0 error / 41 warning, build hijau `0.1.31.231`, browser audit final: initial popup 0, focus→popup open, filter "ba"→Banana, filter "ch"→Cherry, click→input set + popup close + aria-expanded=false, 7 demo beroperasi independen tanpa interference, disabled input tidak membuka popup.

**Commit:** `9ffdedd`.

## Gap / catatan terbuka

- **Test belum ada** untuk: `button`, `label`, `layer-card`, `loader`, `text`, `tooltip`. Tercover sebagian oleh audit dogfood (runtime) dan test docs, tapi belum ada regresi otomatis per komponen.
- **Slug `code` tidak ada di `AVAILABLE_SLUGS`** meski route `code` terdaftar. Upstream men-deprecate `code` → halaman yang tampil di sidebar adalah `code-highlighted`. Perlu keputusan: tambahkan slug (biar halaman lama bisa diakses) atau biarkan deprecated.
- **`skeleton-line`** disebut "menyusul" di catatan loader, belum ada file/komponen/halaman. Bukan baris tersendiri di MAPPING.
- **6 warning `svelte-check`** semuanya berasal dari file Tabs (pola `state_referenced_locally` lama), bukan dari komponen baru.
- `AutocompleteItem` aria-selected belum toggle saat item selected (akan ditangani saat keyboard navigation selesai).

## Verifikasi terakhir (8 Nov 2026 → Autocomplete)

**Autocomplete selesai (8 Nov 2026):**
- Popup hanya terbuka saat input berubah (default closed, parity live kumo-ui.com).
- 7 demos autonomous: xs/sm/base/lg size, error state, Indonesian labels, disabled.
- Filter working: "ba"→Banana, "ch"→Cherry, "av"→Avocado, "no match"→No results.
- Click select: value set, popup closes, aria-expanded=false.
- Popup positioned via `use:action` → `position:fixed + translate(x,y)` → overlay (bukan push flow).
- 488 test suite, svelte-check 0 error, build hijau.

**M2 sekarang:** ✅ checkbox ✅ select ✅ combobox ✅ sensitive-input ✅ tag-input ✅ autocomplete | ⬜ date-picker | ⬜ command-palette | ⬜ menubar | ⬜ slider (di MAPPING sebagai ⬜ tapi sudah selesai sejak sesi sebelumnya)

## Verifikasi terakhir (6 Nov 2026 → Combobox 7 Nov 2026)

**Combobox selesai (7 Nov 2026):**
- 31 test Combobox (suite 483/41 file), svelte-check 0 error / 37 warning
- Browser audit final (7 Nov): single popup tepat di bawah trigger (anchorBottom 1184 → popTop 1194), 8 opsi; multiple popup flip ke atas anchor dengan 8 opsi penuh (popH 276), klik opsi nyata via CDP memilih (Selected ["Bingbot","Baiduspider"], 2 chip), remove chip X hanya menghapus chip terkait (fix handleValueChange object-raw bridge), popup tetap open; svelte-check 0 error
- Root cause positioning: bits-ui 2.20.3 combobox-trigger tidak mendaftarkan triggerNode ke FloatingRoot → isPositioned false, wrapper translate(0,-200%)/stale. Solusi project-local: ComboboxContent menghitung posisi sendiri dari anchor marker DOM (prioritas: trigger-input → trigger-multiple → trigger), menulis style important ke wrapper floating, dipertahankan via MutationObserver + interval registry module-level
- Fix anchor stale: `findAnchor()` marker DOM current-root menang atas `ctxRoot.anchorEl` tersimpan; tiap part trigger diberi `data-kumo-cb-root` id stabil
- Fix available-height: popup flip ke atas memakai ruang `y - 8` (sebelumnya `vh - y - 8` salah sisi → popup terpotong 120px)
- Fix remove chip: `handleValueChange` multiple menjembatani object/raw value ke key dulu (sebelumnya semua chip terhapus saat klik X satu chip)
- Root cause filter sync: bits-ui inputValue binding not propagated to consumer → solved with layer-port oninput handler calling `ctx.setInputValue`
- Filter architecture: ComboboxList iterates `ctx.filterItems(source)` (reactive $derived), parity upstream Combobox.List render-prop pattern; default filter contains, NFD diacritic-insensitive
- object-value bridge: same registry pattern as Select — `s:<string>` / `o:<unique>` keys
- compound namespace: TriggerInput, TriggerValue, TriggerMultipleWithInput, Content, Item, Empty, Chip, List, Group, GroupLabel

**Sebelum Combobox:**
- `npx vitest run` → 37 file, **380 test lulus**.
- `npx svelte-check` → **0 error, 13 warning** (pola snapshot yang disengaja).
- `npm run build` → hijau, versi `0.1.29.229`.
- Audit browser 28 route: 0 console error.
- Uji klik mouse asli: `/radio` 18/18 grup interaktif bolak-balik normal (2 grup `disabled` dikecualikan), `/tabs` 10/10 tablist, `/switch` 23/23 switch interaktif (2 `disabled` dikecualikan).

## Berikutnya (di luar M1)

**M2** (11 komponen): autocomplete ✅ checkbox ✅ select ✅ combobox ✅ sensitive-input ✅ tag-input ✅ slider ✅ → date-picker → menubar → command-palette.
**M3** (7 komponen): banner, breadcrumbs, dialog, layer-dialog, pagination, toast, toolbar.

Urutan yang disarankan (mengikuti dependency di MAPPING): **checkbox** (dep label ✓) → **slider** (bits-ui Slider, tanpa dependency lain) → **select** (dep button+field+input+label+loader, semua ✓) → **sensitive-input** → **tag-input** → sisanya.

## Cara pakai dokumen ini

- `MAPPING.md` = sumber status per baris (kolom Milestone + Status). Update di sana setiap komponen selesai.
- `PROGRESS.md` (file ini) = ringkasan eksekutif M1: apa yang selesai, bukti verifikasi, dan apa yang tersisa.
- Setiap komponen selesai wajib: docs page + route + slug + registry + test + update `MAPPING.md` + commit terpisah.

## Yang dikerjakan di M2 — Autocomplete completion + DatePicker + CommandPalette (sesi 8–9 Nov 2026)

### Autocomplete (completion)
- `AutocompleteEmpty` part baru (flag `hasEmpty` via context), Group/GroupLabel/Separator, default Empty di Root.
- Fix bug: `labelFor` typo di `isSelected`, nested group items via fallback `labelOf(v)`, `data-selected` `undefined` saat false (presence-variant Tailwind).
- `PORTING-PLAYBOOK.md` dibuat — playbook retrospective untuk semua port berikutnya.

### DatePicker
- Engine kalender mandiri (pengganti react-day-picker + date-fns): `DatePicker.svelte` + `date-utils.js`.
- Mode single/multiple/range, min/max constraints, hover range preview, caption dropdown (bulan/tahun), controlled month, footer snippet, fixedWeeks, disabled matchers (Date/before/after/dayOfWeek/fn).
- DOM structure + classnames identik upstream sehingga styling band range & variant `[td[data-day]...]` bekerja as-is.
- 19 test jsdom; verifikasi browser 8 skenario, `pageErrors: []`.

### CommandPalette (pipeline 3 sub-agent: analyst → implementer → reviewer)
- 15-part compound namespace: Dialog (bits-ui Dialog + LayerCard) + Autocomplete inline, reuse part Autocomplete port.
- HighlightedText (merge ranges), ResultItem breadcrumbs, Loading/Empty/Footer.
- Auto-highlight item pertama via synthetic ArrowDown (bits-ui 2.20.3 tanpa public highlight API) — re-highlight saat results berubah.
- Enter via panel registry bridge; Cmd/Ctrl+Enter → `onSelect(item, {newTab:true})`.
- Spec: `COMMAND-PALETTE-SPEC.md`. 22 test jsdom; verifikasi browser 9 skenario, `pageErrors: []`.

### Bukti verifikasi (sesi 9 Nov 2026)
- `npx vitest run` → 45 file, **546/546 test lulus**.
- `npm run build` → hijau, versi `0.1.35.301`.
- Commit: `5fa7bfd` (autocomplete), `f86b79f` (date-picker), `df98b72` (command-palette).

**M2 tersisa:** date-range-picker (alias deprecated), menubar (alias deprecated). Kedua komponen deprecated upstream — diputuskan untuk dijadikan compatibility alias saja.

## Penutupan M2 (sesi 9 Nov 2026, bagian akhir)

### CommandPalette polish
- Fix "dempet": `Items`/`Results` kini kontainer polos (bukan BitsCombobox.Viewport nested), item dirender sebagai sibling — gap 2px antar-item (`space-y-0.5`), 12px antar-grup (`space-y-3`), paritas upstream (`a9b87b0`).
- Fix "semua item ke-highlight": `keyFor()` di Panel kini fallback ke key WeakMap unik bila `itemToStringValue(item)` undefined — sebelumnya semua item berbagi key `"undefined"` sehingga semuanya dapat `data-highlighted`.
- Docs: 5 placeholder komentar HTML di blok kode `ComponentExample` diganti kode Svelte asli (`3edd3d5`).
- Ikon: +35 ikon phosphor umum (`a841d18`), +4 ikon tema sun/moon/circle-half/monitor (`d10da3a`).
- ThemeToggle GUI: ikon moon/sun, style flat-borderless → dikembalikan bordered dengan bg transparan (`7e6a8e1`); badge build bottom-aligned dengan tombol (`ecf1a89`).

### date-range-picker (alias deprecated)
- `DateRangePicker.svelte`: compatibility wrapper → `<DatePicker mode="range">` + deprecation warning DEV. Granular barrel + export utama. 2 test jsdom.

### menubar (deprecated, TIDAK di-port)
- Keputusan final: upstream menandai deprecated (→ `Tabs variant="segmented"`), dan API-nya (`options[]` + tooltip + arrow-nav) tidak dipetakan 1:1 ke Tabs — alias hanya akan menyesatkan. Diberi keterangan di `MAPPING.md` saja.

### Bukti verifikasi penutup M2
- `npx vitest run` → 46 file, **548/548 test lulus**.
- `npm run build` → hijau.

**M2 SELESAI: 10/11 komponen port penuh + 1 (menubar) deprecated-tidak di-port. Lanjut M3.**
