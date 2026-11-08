# Audit Paritas M1 — Temuan Gap 1:1 (9 Nov 2026)

Perbandingan upstream (React/base-ui) vs port (Svelte 5/bits-ui). Target 1:1 tampilan & fungsi, tetap idiomatik Svelte.

**Bersih (0 temuan):** button-group, grid, meter, layer-card, surface, dropdown, radio, switch, tabs, table-of-contents

## MAJOR (perlu diperbaiki)

### 1. Label — locale provider hilang
Upstream pakai `useKumoLocale()` (keys `label.optional`/`label.tooltip`) + `KumoLocaleProvider` dengan API `translations={{label:{optional,tooltip}}}`. Port tidak punya provider sama sekali dan bentuk context beda. → Tambah `KumoLocaleProvider.svelte`, samakan bentuk context.
- Ref: `packages/kumo/src/components/label/label.tsx#L102-L105` vs `dxd-kumo/src/lib/custom/Label.svelte#L25-L27`

### 2. InputGroup — mode hybrid tidak dipartisi
Upstream membungkus Addon+Input+Suffix dalam `div[data-slot="input-group-container-zone"]` dengan border sendiri; button direct-child dirender sebagai sibling di luar border. Port memberi border di root → double border + urutan DOM beda.
- Ref: `input-group.tsx#L169-L248` vs `InputGroup.svelte#L83-L105`

### 3. Button — `title` menghasilkan nested `<button>`
Port merender `<Tooltip>` dengan children button → `<button><button>` (HTML invalid). Upstream pakai render prop. Fix: pakai pola `child` seperti di Label.svelte.
- Ref: `button.tsx#L443-L456` vs `Button.svelte#L118-L124`

### 4. Tooltip — `open`/`onOpenChange` tidak bisa dikontrol
Port pakai state internal dan me-render `open={open}` SETELAH `{...rest}` → controlled props consumer selalu tertimpa.
- Fix: `$bindable` + pola controlled/uncontrolled seperti Collapsible.

### 5. Popover — sub-komponen Positioner/Popup/Viewport tidak diekspor
Konsumen pola komposisi Base UI tidak terlayani. Tambah 3 file + daftarkan di compound.
- Ref: `popover-compound.js:36-45`

### 6. Popover.Trigger — class default mengubah layout
Port menambah `group/trigger inline-flex items-center`; upstream trigger = button polos.

### 7. Popover.Content — `avoidCollisions` hardcoded `false`
Base UI default true (auto flip/shift); port mematikannya → popover bisa terpotong di tepi layar.

## MINOR

### Fungsi
- **SkeletonLine** — metrics dihitung sekali saat init; upstream re-random saat min/max props berubah. → `$derived`.
- **Button** — fallback `aria-label` dari `title`: port salah bila hanya ada `aria-labelledby`, dan dibatasi ke shape square/circle (upstream: semua shape, asal tanpa children). `Button.svelte#L31`
- **Input/InputArea** — `aria-describedby` dihitung dari keberadaan prop, bukan dari `showError` Field context → bisa menunjuk id yang tidak dirender.
- **Code** — prop `values` (interpolasi `{{key}}`) belum ada di API port.
- **Tooltip** — `cursor-default` tidak diterapkan saat trigger custom (`child`/`render`).

### Class/DOM
- **Text** — port menambah `data-kumo-component="Text"` (tidak ada di upstream).
- **Field** — label class hilang `select-none`; error `<p>` punya `select-none` ekstra; wrapper div Field tidak selalu dirender (upstream selalu).
- **Tooltip** — popup `outline-1` vs upstream `outline` (medium).
- **Popover.Content** — animasi `transition-[transform,scale,opacity]` + scale vs upstream opacity-only `duration-150`.
- **Collapsible** — caret `duration-200 ease-[ease]` vs upstream `duration-100 ease-out`; panel inner div punya `min-h-0 overflow-hidden` ekstra; teknik animasi (grid-rows 250ms vs height 100ms).
- **InputGroup.Button** — icon direct-child tidak dikenakan `--ig-icon` size.
- **InputGroup** — root punya `role="group"` (tidak ada di upstream).

### Docs
- **Label** — demo locale-provider + integrasi Select/Checkbox belum ada.
- **Loader** — demo custom color (`text-kumo-subtle`) belum ada.
- **Badge** — demo linked-badge belum pakai komponen `Link` port.
- **Popover** — 6 demo upstream belum tercakup (openOnHover, virtual anchor, overflow, CSS variables, custom content, close button).
- **Code** — `KUMO_CODE_STYLING`/`KUMO_CODEBLOCK_STYLING` belum diekspor.

## Rekomendasi urutan perbaikan
1. Button nested-button (major, HTML invalid)
2. Tooltip controlled open (major)
3. Popover trigger class + avoidCollisions + Positioner/Popup/Viewport (major)
4. InputGroup hybrid partition (major)
5. KumoLocaleProvider + Label locale (major)
6. Batch minor: class diff + aria + SkeletonLine derived
7. Docs gaps

## Status perbaikan (9 Nov 2026)
SEMUA temuan diperbaiki. Batch 1 b162f1f, ikon 4b4d977, batch 2 31b1151, batch 3 be73c34, batch 4 b219e93, batch 5 3e668ad, sweep komentar EN 350817a. Suite 570/570 (50 file), build hijau.
