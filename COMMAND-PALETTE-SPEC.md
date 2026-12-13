# Spec Implementasi: CommandPalette (React → Svelte 5)

> Spesifikasi self-contained untuk implementer yang BELUM melihat source upstream.
> Sumber upstream (JANGAN diubah): `original/packages/kumo/src/components/command-palette/` (relatif ke root repo; folder `original/` di-gitignore dan tidak ikut clone)
> Repo port: `dxd-kumo/` (relatif ke root repo)
> Wajib baca dulu: `dxd-kumo/PORTING-PLAYBOOK.md` (konvensi, gotchas, DoD).

---

## 0. Ringkasan arsitektur

Upstream CommandPalette = **Dialog modal + Autocomplete inline** (bukan popup floating). Tidak ada positioning popup — List dirender FLAT di dalam dialog. Komponen dibangun di atas `@base-ui/react/autocomplete`; port kita sudah punya `Autocomplete` (bits-ui Combobox) yang reusable.

```
CommandPalette.Root  = Dialog (modal wrapper) + Panel (Autocomplete)
CommandPalette.Dialog = modal wrapper saja (untuk drill-down/swappable content)
CommandPalette.Panel  = Autocomplete saja (dipakai di dalam Dialog)
```

Keyboard (via primitive Autocomplete):
- ↑/↓ memindah highlight antar item (flattened across groups)
- Enter memilih item yang di-highlight → memanggil `onClick` item (bridge, lihat §4.3)
- Cmd/Ctrl+Enter → `onSelect(item, { newTab: true })`
- Escape menutup dialog
- Item pertama auto-highlight saat results berubah (parity `autoHighlight="always"` + `keepHighlight`)

---

## 1. Daftar sub-component & sumber port

| Part | Tanggung jawab | Sumber port |
| --- | --- | --- |
| `Root` | Dialog + Panel digabung; semua props dialog + autocomplete | Baru (komposisi `Dialog` + `Panel`) |
| `Dialog` | Modal wrapper (backdrop, Esc, portal) | Baru, di atas bits-ui `Dialog.*` |
| `Panel` | Container + Autocomplete.Root; state keyboard/select | Baru, di atas `Autocomplete.svelte` port |
| `Input` (internal: PanelInput) | Search input di InputHeader + keyboard handling | Baru, di atas bits-ui `Combobox.Input` |
| `List` | Div scrollable results container | Baru (styled div) — bukan AutocompleteList |
| `Results` | Iterator groups dengan spacing `space-y-3` | Wrap `AutocompleteList` + class |
| `Items` | Alias — sama dengan `AutocompleteList` (render snippet per item) | Reuse `AutocompleteList.svelte` |
| `Group` | Pembungkus grup dengan `space-y-0.5` | Wrap `AutocompleteGroup` + class |
| `GroupLabel` | Header grup | Wrap `AutocompleteGroupLabel` + class |
| `Item` | Item sederhana, styling SearchResultItem | Wrap `AutocompleteItem` + class override |
| `ResultItem` | Item kaya: breadcrumbs, icon, highlight, external, arrow | Baru, di atas `AutocompleteItem` |
| `HighlightedText` | Teks + `<mark>` berdasarkan `HighlightRange[]` | Baru (pure rendering) |
| `Empty` | Empty state, default "No results found" | Wrap `AutocompleteEmpty` + div padding |
| `Loading` | Spinner `Loader` di tengah | Baru (trivial, pakai `Loader.svelte` port) |
| `Footer` | Container keyboard hints | Baru (styled div) |

Catatan penting:
- `Input`, `Group`, `GroupLabel`, `Item`, `Empty`, `Results` adalah wrapper TIPIS di atas part Autocomplete port — jangan tulis ulang logika bits-ui. Cek dulu props part Autocomplete (mis. `AutocompleteItem` menerima `value`, `disabled`, `label`, `onSelect`, `class`).
- Ikon semua tersedia di `icon-paths.js`: `magnifying-glass`, `arrow-right`, `arrow-square-out`, `caret-right`, `gear`, `file`, `folder`, `house`, `chart-line`, `users`. Gunakan komponen `Icon.svelte` (`<Icon name="..." size={16} />`).

## 2. Context map

### DialogContext — `setContext('kumo-command-palette-dialog', ...)`
- Provider: `Dialog`. Value: `{ onClose: () => void }` — `onClose` memanggil `onOpenChange(false)`.
- Konsumer: `Input` (Escape → `onClose()`).
- Jangan re-use key `'kumo-autocomplete'`.

### PanelContext — `setContext('kumo-command-palette-panel', ...)`
- Provider: `Panel`. Value:
  ```js
  {
    onInputKeyDown: (e) => void,      // dari Panel: handler Cmd/Ctrl+Enter + Enter
    registerItem(item, onSelect)      // registry highlighted-item selection (lihat §4.3)
    unregisterItem(item)
  }
  ```
- Konsumer: `Input` (panggil setelah consumer `onKeyDown` sendiri dan cek `e.defaultPrevented`), `Item` & `ResultItem` (register/unregister handler klik).

### Autocomplete context
- `Panel` merender `Autocomplete.svelte` port → child dapat `getContext('kumo-autocomplete')` otomatis. `AutocompleteEmpty`/`AutocompleteList`/`AutocompleteItem` bekerja tanpa perubahan.

## 3. Logika inti yang harus presisi

### 3.1 Root
Props (parity `CommandPaletteRootProps`): `open` (wajib), `onOpenChange` (wajib), `onBackdropClick?`, `items` (wajib), `value?`, `onValueChange?`, `onItemHighlighted?`, `itemToStringValue?`, `filter?`, `onSelect?`, `getSelectableItems?`, `container?`, `children`.
Render: `<Dialog open onOpenChange onBackdropClick container>` → `<Panel ...semua props autocomplete...>` → children.

### 3.2 Dialog
- bits-ui: `Dialog.Root { open, onOpenChange }` → `Dialog.Portal` → `Dialog.Overlay` (backdrop) + LayerCard sebagai `Dialog.Content`.
- Nama bits-ui: `Overlay` (upstream `Backdrop`), `Content` (upstream `Popup`). Bits-ui Overlay menerima `onclick`.
- Backdrop click: jika `onBackdropClick` ada panggil itu; else `onOpenChange(false)`.
- Class backdrop (verbatim): `fixed inset-0 bg-kumo-overlay opacity-80 transition-all duration-150` (abaikan data-ending/starting-style animation classes — transitions CSS murni).
- Content (via `LayerCard` port, `render` snippet + `className`): `fixed top-[10vh] left-1/2 w-full max-w-2xl -translate-x-1/2 overflow-hidden rounded-lg` + `style="transition-property: scale, opacity; transition-timing-function: var(--default-transition-timing-function);"`.
- bits-ui Content wajib `role="dialog"` (default-nya sudah) — test upstream assert `[role="dialog"]` ada.
- Provider DialogContext di dalam content.

### 3.3 Panel + keyboard nav
- `highlightedIndexRef` upstream = `let highlightedIndex = $state(-1)`. Di port, LACAK OBJEK ITEM, bukan index (bits-ui tidak expose index highlight di Root; hanya per-item callback `onHighlight`/`onUnhighlight` pada `Combobox.Item`).
- `onItemHighlighted(item, details)` upstream: diteruskan dari per-item highlight → Panel menyimpan item yang di-highlight → `$state highlightedItem`. Forward ke consumer.
- Container class: `flex max-h-[60vh] flex-col overflow-hidden rounded-lg bg-kumo-elevated` + `className` prop.
- Render: `<Autocomplete {items} {value} onValueChange itemToStringValue filter open={open} class>` → children. **Masalah:** Autocomplete port belum menerima `onItemHighlighted`. Opsi implementasi (pilih salah):
  1. **(Disarankan)** Tambahkan dukungan `onItemHighlighted` ke PanelContext: `Item`/`ResultItem` port menerima per-item highlight via bits-ui `onHighlight`/`onUnhighlight` props (diteruskan `BitsCombobox.Item`) → lapor ke PanelContext. Tidak perlu ubah `Autocomplete.svelte` publik.
  2. Alternatif: extend `AutocompleteItem.svelte` dengan optional `onHighlight`/`onUnhighlight` forwarding.
- Upstream juga mengirim `details.index` — di port kirim `index` berupa index item yang dilacak via registry count, atau fallback `-1`; simpan API shape-nya untuk parity tapi nilai index best-effort.

### 3.4 Cmd/Ctrl+Enter (onSelect dengan newTab)
Di `Panel`, handler keydown pada Input:
```
isEnter = e.key === 'Enter'; withModifier = e.metaKey || e.ctrlKey;
if (isEnter && withModifier && onSelect && getSelectableItems) {
  const selectable = getSelectableItems(items);
  const item = selectable[highlightedIndex];  // atau: highlightedItem dari tracking per-item
  if (item !== undefined) { e.preventDefault(); onSelect(item, { newTab: true }); }
}
```
Di port: gunakan `highlightedItem` yang dilacak (per-item highlight). `getSelectableItems` tetap dipertahankan di API untuk parity; bila tracking index tersedia gunakan index, kalau tidak, `onSelect(highlightedItem, { newTab: true })`.

### 3.5 Enter tanpa modifier
Upstream: Enter memilih item highlighted → memanggil `onClick` milik Item (consumer biasanya menutup palette). bits-ui TIDAK memanggil click item saat Enter — ia memanggil `onValueChange` Root.
**Bridge wajib:** PanelContext menyediakan registry `Map<item, onSelect>`. Saat Enter tanpa modifier pada input: `e.preventDefault()`; ambil `onSelect` untuk `highlightedItem` dari registry; panggil `onSelect({ metaKey: false, ctrlKey: false })` (signature upstream: `(e: MouseEvent) => void`; consumer deteksi `e.metaKey || e.ctrlKey`). Sinkronkan juga nilai input jika perlu via `ctx.setInputValue`. Tanpa bridge ini, Enter tidak menjalankan handler consumer (test upstream & UX utama).

### 3.6 Escape
Di `Input`: consumer `onKeyDown` dipanggil dulu; jika `e.defaultPrevented` → stop. Escape → `e.preventDefault()` + `onClose()` dari DialogContext. Escape saat dialog ditutup oleh bits-ui (modal default) tetap memanggil `onOpenChange(false)`.

### 3.7 HighlightedText (pure, test dulu)
Input: `text: string`, `highlights?: [number, number][]` (endIndex INCLUSIVE), `className?`.
Algoritma merge (verbatim): sort by start; merge bila `range[0] <= last[1] + 1` (overlap ATAU adjacent); render `<mark class="rounded-sm bg-kumo-warning/50 text-kumo-default">` per range; slice end+1. Tanpa highlights → `<span class={className}>{text}</span>`.

### 3.8 Filter & Empty/Loading
- `filter` default upstream CommandPalette = `() => true` (consumer memfilter sendiri) — INI BERBEDA dari default Autocomplete port (contains). Panel harus pass filter apa adanya; jangan biarkan fallback `contains` Autocomplete aktif. Kalau `Autocomplete.svelte` port default-nya contains saat `filter === undefined`, Panel wajib mengirim `() => true` secara eksplisit bila consumer tidak memberi filter.
- `Empty`: wrapper div `p-8 text-center` + `<p class="text-kumo-subtle">{children ?? 'No results found'}</p>` di dalam `AutocompleteEmpty`.
- `Loading`: div `flex items-center justify-center p-8` + `<Loader size={24} />` atau children. Ditampilkan consumer secara kondisional (lihat demo Loading) — Loading TIDAK punya logika deteksi loading.

### 3.9 autoHighlight & keepHighlight
- `autoHighlight="always"` + `keepHighlight` di Autocomplete base-ui → item pertama auto-highlight saat results berubah, dan highlight dipertahankan.
- bits-ui (Select-based): typing auto-aktifkan item yang match prefix. Verifikasi perilaku di browser; bila item pertama tidak auto-highlight, tambahkan di Panel: saat `value`/`items` berubah, set `data-highlighted` item pertama via state highlight custom jika perlu.

## 4. Styling verbatim (copy-paste dari upstream)

- **InputHeader** (internal): `flex items-center gap-3 bg-kumo-base px-4 py-3 focus-within:ring-2 focus-within:ring-kumo-brand`; leading default = `<Icon name="magnifying-glass" size={16} class="h-4 w-4 text-kumo-subtle" />`; lalu children; lalu trailing (optional).
- **Input (bare input)**: `kumo-input-placeholder flex-1 border-none bg-transparent text-base outline-none` + className. `autoFocus` default `true`. Forward rest props (`autoComplete`, `spellCheck`, `data-*`, dll.).
- **List**: `relative min-h-0 flex-1 scroll-py-2 overflow-y-auto rounded-b-lg bg-kumo-base px-2 py-2 ring-1 ring-kumo-hairline` + className.
- **Results**: class `space-y-3` + className (di atas `AutocompleteList`).
- **Group**: `space-y-0.5` + className (di atas `AutocompleteGroup`).
- **GroupLabel**: `mb-2 px-2 pt-1 text-xs font-semibold text-kumo-subtle` + className.
- **Item**: `group flex w-full items-center gap-3 px-2 py-1.5 text-left text-base transition-colors cursor-pointer data-[highlighted]:bg-kumo-overlay rounded-lg` + `disabled && 'cursor-default opacity-50'` + className. Perhatikan: ini OVERRIDE class default `AutocompleteItem` (yang grid dua kolom + check icon). Item command palette TIDAK menampilkan check icon. Implementasi: tambah prop `bare`/`itemClass` di `AutocompleteItem`, ATAU render `BitsCombobox.Item` langsung di `CommandPaletteItem.svelte` (disarankan yang kedua — lebih sedikit coupling; ikuti pola props `value/disabled/label` + ctx `labelFor` seperti di `AutocompleteItem.svelte`).
- **ResultItem**: class `group flex w-full items-center gap-3 rounded-lg px-2 py-1.5 text-left transition-colors` + (`nonInteractive ? 'cursor-default' : 'cursor-pointer data-[highlighted]:bg-kumo-overlay'`). Struktur: icon div `flex flex-shrink-0 items-center text-kumo-subtle`; body `min-w-0 flex-1` berisi baris `flex items-center gap-2 truncate`: per breadcrumb `<HighlightedText class="text-base text-kumo-default">` + `<Icon name="caret-right" size={12} class="h-3 w-3 flex-shrink-0 text-kumo-subtle" />`; lalu title; jika `external` → `<Icon name="arrow-square-out" size={14} class="h-3.5 w-3.5 flex-shrink-0 text-kumo-subtle" />`; jika `description` → `<span class="text-kumo-subtle">—</span>` + `<span class="truncate text-sm text-kumo-subtle">`; jika `showArrow && !external && !nonInteractive` → `<Icon name="arrow-right" size={16} class="h-4 w-4 flex-shrink-0 text-kumo-subtle opacity-0 transition-opacity group-data-[highlighted]:opacity-100" />`.
- **Empty**: lihat §3.8. **Loading**: lihat §3.8. **Footer**: `flex items-center justify-between rounded-b-lg bg-kumo-elevated px-4 py-3 text-xs text-kumo-subtle` (children wajib).

## 5. File yang harus dibuat

```
src/lib/custom/CommandPalette.svelte          # Root (Dialog+Panel komposisi)
src/lib/custom/CommandPaletteDialog.svelte    # Dialog part
src/lib/custom/CommandPalettePanel.svelte     # Panel part
src/lib/custom/CommandPaletteInput.svelte     # Input/PanelInput part (InputHeader internal di sini)
src/lib/custom/CommandPaletteList.svelte      # List part
src/lib/custom/CommandPaletteResults.svelte   # Results part
src/lib/custom/CommandPaletteItems.svelte     # = re-export AutocompleteList (Items = Autocomplete.Collection upstream)
src/lib/custom/CommandPaletteGroup.svelte
src/lib/custom/CommandPaletteGroupLabel.svelte
src/lib/custom/CommandPaletteItem.svelte
src/lib/custom/CommandPaletteResultItem.svelte
src/lib/custom/CommandPaletteHighlightedText.svelte
src/lib/custom/CommandPaletteEmpty.svelte
src/lib/custom/CommandPaletteLoading.svelte
src/lib/custom/CommandPaletteFooter.svelte
src/lib/custom/command-palette-compound.js    # namespace Object.assign
src/lib/components/command-palette.js         # granular barrel
```

**Pola compound (WAJIB keduanya, playbook §2):**
- `command-palette-compound.js`:
  ```js
  const CommandPalette = Object.assign(CommandPaletteRoot, {
    Dialog, Root: CommandPaletteRoot, Panel, Input, List, Results, Items,
    Group, GroupLabel, Item, ResultItem, HighlightedText, Empty, Loading, Footer,
  });
  export default CommandPalette;
  ```
- `src/lib/custom/index.js`: export namespace `CommandPalette` + named `HighlightedText` (upstream export individual hanya `CommandPalette`; ikuti upstream: namespace saja + `KUMO_COMMAND_PALETTE_VARIANTS = {}` dan `KUMO_COMMAND_PALETTE_DEFAULT_VARIANTS = {}` untuk parity naming).
- Nama part di namespace persis: `Dialog, Root, Panel, Input, List, Results, Items, Group, GroupLabel, Item, ResultItem, HighlightedText, Empty, Loading, Footer`.

## 6. Docs (CommandPaletteDoc.svelte)

Section parity dengan `command-palette.mdx`:
1. Hero + Installation (Barrel/Granular)
2. Usage (contoh flat list)
3. Keyboard Navigation (tabel shortcut: ↑↓ / Enter / ⌘Enter / Escape)
4. Examples — 5 demo, semua state terpisah per demo (rule playbook):
   - **Basic (grouped)**: tombol "Open Command Palette" + readout "Last selected"; groups `{id,label,items}` dengan icon; footer kbd ↑↓ Navigate, ↵ Select
   - **Simple Flat List**: flat items tanpa grouping
   - **Loading State**: `setTimeout` 1500ms → `<CommandPalette.Loading />` selama loading
   - **No Autocomplete**: Input dengan `autoComplete="off" autoCorrect="off" autoCapitalize="none" spellCheck={false} data-1p-ignore="true" data-lpignore="true"`
   - **ResultItem with Breadcrumbs**: ResultItem dengan breadcrumbs + footer ⌘↵ "Open in new tab"
5. Component Parts (deskripsi tiap part)
6. API Reference (`PropsTable`)

Data demo: salin verbatim dari `CommandPaletteDemo.tsx` (sampleGroups: Commands/Pages × 3 item, simpleItems 5 action, searchResults 3 item). Ikon via `<Icon name="gear|folder|magnifying-glass|house|chart-line|users|file" size={16} />`.

Wiring: tambah `'command-palette'` ke daftar ported di `src/lib/docs/nav-data.js`, entry di `src/App.svelte` PAGES + import, entry `CommandPalette` di `component-registry.js`.

## 7. Test plan

File: `tests/command-palette.test.js` + fixture host di `tests/fixtures/`.

Wajib per playbook §3 + kontrak `command-palette.test.tsx` upstream:
1. **Open/close**: `open=true` → input ter-render; `open=false` → tidak; klik backdrop → `onOpenChange(false)`.
2. **Input**: placeholder; ketik → `onValueChange` terpanggil; controlled `value` sinkron.
3. **Items**: item dari semua group ter-render; group label ter-render; item punya class `cursor-pointer`.
4. **Empty**: `items=[]` → pesan "No results found" muncul.
5. **Loading**: container `.p-8.flex.items-center` dirender saat consumer menampilkannya.
6. **Footer**: content footer ter-render.
7. **HighlightedText**: `highlights=[[0,3]]` pada "Autocomplete" → `<mark>` berisi "Auto" dengan class `bg-kumo-warning/50`; merge range overlap/adjacent; tanpa highlights → plain span.
8. **Keyboard**: ArrowDown → `[data-highlighted]` muncul; Cmd/Ctrl+Enter → `onSelect(item, { newTab: true })`.
9. **A11y**: `[role="dialog"]` ada; input `role="combobox"`; input auto-focus saat open.
10. **Bridge Enter** (port-spesific): Enter tanpa modifier → `onClick` item highlighted terpanggil.
11. **Escape** → `onOpenChange(false)`.
12. Regresi tiap bug yang ditemukan saat verifikasi browser.

Test jsdom: popup/dialog portal ke `document.body` → query via `document`, gunakan `cleanup()` dari `@testing-library/svelte` di `afterEach` (lihat `tests/datepicker.test.js`).

## 8. Verifikasi browser (WAJIB sebelum done, playbook §4)

- Buka `http://192.168.229.4:5144/#command-palette` (dev server background job), FULL RELOAD setelah edit structural.
- Per demo: buka palette, ketik query, ArrowDown, Enter, Cmd/Ctrl+Enter; cek backdrop click, Esc.
- Gunakan expression SYNCHRONOUS di browser_eval; baca DOM di eval TERPISAH dari click (timing artefak, lihat catatan date-picker).
- `pageErrors: []` wajib di setiap check.

## 9. Risiko & edge case

1. **bits-ui tidak punya root-level highlight API** — tracking via per-item `onHighlight`/`onUnhighlight` (sudah ada di `Combobox.Item` props, lihat `node_modules/bits-ui/dist/bits/select/types.d.ts` `SelectItemPropsWithoutHTML`). Jangan asumsikan ada `onHighlightChange` di Root.
2. **List inline vs popup**: bits-ui keyboard nav butuh konteks listbox. Jika Viewport tanpa Content tidak bekerja, bungkus children `List` dengan `BitsCombobox.ContentStatic` (export bits-ui, non-positioned) — verifikasi saat implementasi.
3. **Autocomplete port tidak punya part `Input`** — CommandPaletteInput harus render `BitsCombobox.Input` langsung di dalam `Autocomplete.Root` (children mode), bukan `AutocompleteInputGroup` (itu trigger bordered untuk form).
4. **Default filter mismatch**: upstream CommandPalette default `() => true`; Autocomplete port default `contains`. Jangan bocorkan default contains ke CommandPalette.
5. **`data-highlighted` bukan `data-selected`**: variant Tailwind `data-[highlighted]:` — bits-ui set `data-highlighted` otomatis. Jangan ulang bug presence-vs-value (playbook §2) — tidak berlaku di sini tapi waspada saat menulis kondisional.
6. **Enter bridge** — risiko terbesar perilaku: tanpa §3.5, consumer handler tidak jalan. Test pertama kali di browser.
7. **`keepHighlight`** — verifikasi highlight tidak reset aneh saat typing (kb nav).
8. **Portal container** — prop `container` di Root/Dialog diteruskan ke `Dialog.Portal to=...` (default `document.body`).
9. **Auto-focus**: `autoFocus` default true; verifikasi tidak steal focus saat dialog closed.

## 10. Definition of Done

1. `npx vitest run` hijau (semua file, bukan hanya file baru).
2. `npm run build` sukses.
3. Verifikasi browser semua skenario + `pageErrors: []`.
4. Registry docs + nav-data + App.svelte ter-wire.
5. Docs page section-by-section parity.
6. Regresi test untuk tiap bug yang ditemukan.
