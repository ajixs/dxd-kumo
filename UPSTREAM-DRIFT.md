# Audit Drift Upstream — Cloudflare Kumo (Svelte Port)

**Tanggal audit:** 2026-11-08
**Baseline lokal:** `original/packages/kumo/src/components/` (relatif ke root repo; folder `original/` di-gitignore dan tidak ikut clone)
**Upstream:** `cloudflare/kumo` branch `main` (commit `d8a668e`, 2026-11-06) — diambil via shallow clone
**Metode:** diff direktori per komponen (`diff --strip-trailing-cr`; snapshot lokal memakai CRLF, upstream LF — perbedaan line-ending diabaikan).

## Ringkasan

| Status | Jumlah |
| --- | --- |
| UNCHANGED | 19 |
| DRIFTED | 15 |
| N/A (tidak ada di upstream) | 1 (icon) |

Drift terbesar: **skeleton-line** (prop `variant` baru — sesuai temuan awal), **combobox** (perubahan forwarding props), dan **badge/button/dropdown/input-group** (util baru `unwrapLazyElement`). Sisanya adalah perubahan class styling kecil namun konsisten (pola `focus:outline-none` → `focus:outline-hidden`).

## Detail per komponen

### UNCHANGED (20)

| Komponen | Folder upstream | Keterangan |
| --- | --- | --- |
| autocomplete | `autocomplete/` | Identik |
| button-group | `button-group/` | Identik |
| cloudflare-logo | `cloudflare-logo/` | Identik |
| code | `code/` | Identik |
| collapsible | `collapsible/` | Identik |
| command-palette | `command-palette/` | Identik (termasuk `types.ts`) |
| field | `field/` | Identik |
| grid | `grid/` | Identik |
| input-area | `input/input-area.tsx` | Identik |
| label | `label/` | Identik |
| layer-card | `layer-card/` | Identik |
| link | `link/` | Identik |
| meter | `meter/` | Identik |
| popover | `popover/` | Identik |
| surface | `surface/` | Identik |
| table-of-contents | `table-of-contents/` | Identik (termasuk `use-table-of-contents-active-id.ts`) |
| tag-input | `tag-input/` | Identik |
| text | `text/` | Identik |
| tooltip | `tooltip/` | Identik |
| toast | `toast/` | Identik (`toast.tsx` + `index.ts` — dicek terhadap GitHub `main` 2026-11-08) |

### DRIFTED (15)

#### skeleton-line (`loader/skeleton-line.tsx`) — **drift signifikan**
- **Prop baru `variant`** (`"default" | "sketch"`, default `"default"`) — mengonfirmasi temuan awal.
- Ekspor baru: `KUMO_SKELETON_LINE_VARIANTS`, `KUMO_SKELETON_LINE_DEFAULT_VARIANTS`, tipe `KumoSkeletonLineVariant`.
- Varian `sketch`: bar wireframe dengan shimmer, outline rounded, dan "construction strokes" yang menonjol 4px di tiap sudut (class `relative h-2 w-(--skeleton-width)`, `data-variant="sketch"`).
- Menggunakan util `resolveVariant` (util ini sudah ada di snapshot, tidak berubah).

#### combobox (`combobox/combobox.tsx`) — drift sedang
- Fungsi util baru `omitUndefined()` — mencegah `undefined` eksplisit (mis. `aria-labelledby`) menghapus props internal via `mergeProps` Base UI.
- `ComboboxTriggerValue`: sekarang menerima semua props `Trigger` (spread `omitUndefined(triggerProps)`), plus forwarding `placeholder` dan `children` ke `ComboboxBase.Value`.
- `ComboboxInput`: forwarding `aria-label` / `aria-labelledby` / `aria-describedby` ke `ComboboxBase.Input` (sebelumnya diabaikan).

#### badge (`badge/badge.tsx`) — drift kecil
- `renderIconNode` kini memanggil util baru `unwrapLazyElement()` sebelum merender icon (mendukung element lazy/`React.lazy`).

#### button (`button/button.tsx`) — drift kecil
- `renderIconNode` memakai `unwrapLazyElement()` (sama dengan badge).
- Class default: `focus:outline-none` → `focus:outline-hidden`.
- File baru di upstream: `focus.visual.browser.test.tsx` (test saja, tidak relevan untuk port).

#### checkbox (`checkbox/checkbox.tsx`) — drift kecil (styling)
- `focus:outline-none` → `focus:outline-hidden` (2 lokasi).
- Description text: menambah `leading-snug text-pretty` (2 lokasi).

#### radio (`radio/radio.tsx`) — drift kecil (styling)
- `focus:outline-none` → `focus:outline-hidden` (2 lokasi).
- Description text: menambah `leading-snug text-pretty` (2 lokasi).

#### switch (`switch/switch.tsx`) — drift kecil (styling)
- `focus:outline-none` → `focus:outline-hidden` (2 lokasi).
- Description text: menambah `leading-snug text-pretty`.

#### input (`input/input.tsx`) — drift kecil (styling)
- `focus:outline-none` → `focus:outline-hidden`.
- Menambah `parentFocusIndicator && "has-focus-visible:outline-hidden"` (fallback outline untuk forced-colors).

#### input-group (`input-group.tsx` + `input-group-button.tsx`) — drift kecil
- `input-group.tsx`: menambah `has-focus-visible:outline-hidden` pada 2 lokasi (wrapper dan varian with-border).
- `input-group-button.tsx`: icon kini lewat `unwrapLazyElement()`; perubahan komentar terkait forced-colors outline.

#### dropdown (`dropdown/dropdown.tsx`) — drift kecil
- `renderIconNode` memakai `unwrapLazyElement()`.

#### date-picker (`date-picker/date-picker.tsx`) — drift kecil (styling)
- Menambah `focus-visible:outline-hidden` pada class sel tanggal.

#### date-range-picker (`date-range-picker/date-range-picker.tsx`) — drift kecil (styling)
- `focus:outline-none` → `focus:outline-hidden` pada tombol header.

#### select (`select/select.tsx`) — drift kecil (styling)
- Menambah `focus-visible:outline-hidden`.

#### sensitive-input (`sensitive-input.tsx`) — drift kecil (styling)
- `focus:outline-none` → `focus:outline-hidden` pada tombol reveal.

#### slider (`slider.tsx`) — drift kecil (styling)
- Menambah `has-focus-visible:outline-hidden` pada handle.

#### tabs (`tabs.tsx`) — drift kecil (styling)
- `focus:outline-none` → `focus:outline-hidden` (2 lokasi).
- Menambah `forced-colors:focus-visible:-outline-offset-2` pada trigger (fallback forced-colors).

### N/A (1)

| Komponen | Keterangan |
| --- | --- |
| icon | Bukan komponen upstream Kumo — port Svelte adalah wrapper icon Phosphor (`icon-paths.js`), tidak ada padanan di `packages/kumo/src/components/`. Tidak ada drift yang bisa diaudit. |

## Temuan lintas-komponen

1. **Util baru upstream: `utils/unwrap-lazy-element.ts`** — dipakai oleh badge, button, dropdown, dan input-group-button untuk merender icon; memungkinkan icon diberikan sebagai lazy element. Port Svelte perlu padanan perilaku ini jika ingin feature-parity.
2. **Pola konsisten `focus:outline-none` → `focus:outline-hidden`** — terjadi di 12+ komponen (button, checkbox, radio, switch, input, input-group, date-picker, date-range-picker, select, sensitive-input, slider, tabs). Ini perubahan accessibility/forced-colors dari upstream.
3. **Pola description text** — `text-kumo-subtle` description pada checkbox, radio, dan switch kini memakai `leading-snug text-pretty`.
4. **File test baru upstream** (`button/focus.visual.browser.test.tsx`, `loader/skeleton-line.test.tsx`) — tidak relevan untuk port, hanya dicatat sebagai konfirmasi drift.
