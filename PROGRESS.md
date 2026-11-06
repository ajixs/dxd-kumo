# PROGRESS — Milestone 1 (M1 / M1D)

Dokumen acuan progres port Kumo (React) → Svelte 5 di `dxd-kumo`.
Terakhir diperbarui: **6 November 2026** · build **0.1.26.212**

## Ringkasan

| Metrik | Nilai |
|---|---|
| Komponen M1 selesai | **24 / 24** (100%) |
| Test suite | **346 test / 35 file** lulus |
| `svelte-check` | **0 error**, 6 warning (pre-existing, file Tabs) |
| Build produksi | hijau (`npm run build`) |
| Halaman docs aktif | **27** route (`PAGES` di `App.svelte`) |
| Console error saat audit seluruh route | **0** |

Status M1D: **selesai**. Komponen M1 terakhir (switch) ditutup di commit `5edb98e`.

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

## Gap / catatan terbuka

- **Test belum ada** untuk: `button`, `label`, `layer-card`, `loader`, `text`, `tooltip`. Tercover sebagian oleh audit dogfood (runtime) dan test docs, tapi belum ada regresi otomatis per komponen.
- **Slug `code` tidak ada di `AVAILABLE_SLUGS`** meski route `code` terdaftar. Upstream men-deprecate `code` → halaman yang tampil di sidebar adalah `code-highlighted`. Perlu keputusan: tambahkan slug (biar halaman lama bisa diakses) atau biarkan deprecated.
- **`skeleton-line`** disebut "menyusul" di catatan loader, belum ada file/komponen/halaman. Bukan baris tersendiri di MAPPING.
- **6 warning `svelte-check`** semuanya berasal dari file Tabs (pola `state_referenced_locally` lama), bukan dari komponen baru.

## Verifikasi terakhir (6 Nov 2026)

- `npx vitest run` → 35 file, **346 test lulus**.
- `npx svelte-check` → **0 error, 6 warning**.
- `npm run build` → hijau, versi `0.1.26.212`.
- Audit browser 28 route: 0 console error.
- Uji klik mouse asli: `/radio` 18/18 grup interaktif bolak-balik normal (2 grup `disabled` dikecualikan), `/tabs` 10/10 tablist, `/switch` 23/23 switch interaktif (2 `disabled` dikecualikan).

## Berikutnya (di luar M1)

**M2** (11 komponen): autocomplete, checkbox, combobox, command-palette, date-picker, date-range-picker, menubar, select, sensitive-input, slider, tag-input.
**M3** (7 komponen): banner, breadcrumbs, dialog, layer-dialog, pagination, toast, toolbar.

Urutan yang disarankan (mengikuti dependency di MAPPING): **checkbox** (dep label ✓) → **slider** (bits-ui Slider, tanpa dependency lain) → **select** (dep button+field+input+label+loader, semua ✓) → **sensitive-input** → **tag-input** → sisanya.

## Cara pakai dokumen ini

- `MAPPING.md` = sumber status per baris (kolom Milestone + Status). Update di sana setiap komponen selesai.
- `PROGRESS.md` (file ini) = ringkasan eksekutif M1: apa yang selesai, bukti verifikasi, dan apa yang tersisa.
- Setiap komponen selesai wajib: docs page + route + slug + registry + test + update `MAPPING.md` + commit terpisah.
