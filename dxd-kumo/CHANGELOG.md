# Changelog

Semua perubahan user-facing dicatat di sini, ditulis bareng kode di ronde yang sama.

## [Unreleased]

### Changed

- [snippet-controlled] Aktifkan controlled editing pada seluruh demo `ComponentExample`, dengan renderer allowlist untuk komponen datar dan fallback aman untuk markup bersarang.
- [snippet-ui] Samakan ukuran tombol pencil/check dengan tombol copy: 1.625rem persegi.
- [route-fix] Routing memakai satu map `PAGES`, `$derived(PAGES[current])`, dan `{#key current}` agar route terdaftar di satu tempat dan halaman di-remount saat hash berubah.
- [grid-doc-rebuild] Perbaiki halaman GridDoc: tambahkan section Usage (Surface→LayerCard), Grid Variants (2up/3up/4up), Asymmetric Layouts (2-1/1-2), Gap Sizes (none/sm/base/lg), Mobile Dividers, dan tabel All Variants — struktur 1:1 sesuai kumo-ui.com/components/grid.
- [grid-context] Grid sekarang meneruskan `variant`, `gap`, dan `mobileDivider` ke GridItem via Svelte context (setContext/getContext), sehingga `<Grid variant="4up" mobileDivider><GridItem /></Grid>` otomatis inherit prop tanpa harus ditulis ulang di tiap item.

### Added

- `[docs-demos]` Demo `With Error (Validation Object)` di InputDoc kini satu sumber: `src/lib/docs/demos/InputErrorObject.svelte` dirender sebagai preview sekaligus diimpor `?raw` sebagai snippet (`code={inputErrorObjectCode}`). String `errorObjectCode` duplikat dihapus; placeholder yang dulu hanya ada di live demo sekarang ikut di snippet. Guard `tests/docs-demos.test.js` memastikan tiap `demos/*.svelte` diimpor `?raw` + dirender dan benar-benar render node.

- `[icons-complete]` port lengkap Phosphor regular ke `icon-paths.js`: 1512 ikon dari `@phosphor-icons/core@2.1.1` (assets/regular), 1 `<path d>` per ikon, ditambah 4 nama lokal (`refresh`, `slider-horizontal`, `warning-fill`, `caret-down-bold`) → 1516 entri. Entri lama dipertahankan apa adanya (sebagian bold/fill mengikuti pemakaian upstream). Generator: `node scripts/generate-icon-paths.mjs [path/to/@phosphor-icons/core]`. Efek samping: bundle ikon naik ~0,6 MB; `IconDoc` sekarang menampilkan 1516 ikon.
- 2026-12-31 · [design] M7 menambahkan katalog komponen dan pola, kumo suggest, audit desain dengan keluaran JSON serta pemeriksaan sebelum build proyek baru.
- 2026-12-31 · [cli] M6 menambahkan kumo init, integrasi npm dan pnpm, serta starter Svelte 5 dengan panduan agent dan pengujian visual.
- 2026-12-28 · [visual] M5 menambahkan perbandingan PNG dan tata letak, laporan HTML/JSON, pengujian regresi buatan dan panduan agent untuk aplikasi konsumen.
- [snippet-parser] Tambahkan primitive props untuk Text, Input, Label, dan contoh docs terkait.
- [tooltip-mobile] Tambahkan trigger sentuh untuk toggle tooltip pada perangkat mobile dengan state terkontrol Bits UI.
- [icon-variants] Tambahkan varian warna `default`, `primary`, `success`, dan `danger` pada komponen Icon beserta dokumentasi.
- [icon-controlled] Daftarkan Icon pada renderer snippet controlled agar perubahan variant langsung mengubah preview.
- [m1b-batch-1] Port Badge (filled/dot), Grid/GridItem responsive layouts, dan Meter progress indicator ke Svelte; ditambahkan ekspor, halaman dokumentasi, dan navigasi sidebar. Verifikasi otomatis dicatat melalui build, unit test, dan browser test pada checkpoint migrasi.
- `[banner-icon]` Ikon Banner kini tegak di tengah dan lebih besar: wrapper memakai `self-center` (banner tetap `items-start`, jadi teks tidak bergeser) dan ukuran naik dari `1.375em`/`1.25em` ke `20px` (`base`) dan `18px` (`sm`) dengan `[&>svg]:h-full [&>svg]:w-full` supaya svg ikut membesar. Terukur di browser: 20×20 px, jarak atas = jarak bawah (21.6 px) di semua banner berikon.
- `[table-of-contents]` port TableOfContents compound ke Svelte 5 (M1d): `TableOfContents` (nav, aria-label default "Table of contents"), `TableOfContents.Title` (`<p>` uppercase), `TableOfContents.List` (ul dengan border rail kiri), `TableOfContents.Item` (anchor dengan state default/active, `aria-current="true"`, render snippet untuk elemen kustom), `TableOfContents.Group` (label klik via `href` atau title non-interaktif, nested ul indent). Scrollspy hook `useTableOfContentsActiveId({ ids, offset, root, trackHash })` — IntersectionObserver topmost-in-view + pin `selectSection` sampai scroll settle (150ms) + hash deep-link. Barrel `@dxd/kumo`, granular `@dxd/kumo/components/table-of-contents`, registry 5 entri, docs 7 demo, nav slug, route, 23 test.
- `[tabs]` parity audit terhadap kumo-ui.com: memperbaiki contoh Usage yang sebelumnya memakai shorthand `{tabs3}` sehingga preview kosong; sekarang 10 tablist/47 tab triggers tampil seperti upstream. `TabsIndicator` menerima list ref secara bindable dan mengukur tab terpilih; sebelumnya indikator ukurannya 0px. Tambahkan forced-colors focus offset dan regression tests untuk live preview count.
|- `[link]` port Link + `Link.ExternalIcon` + `LinkProvider` ke Svelte 5: varian `inline` (link color + underline, default), `current` (mewarisi warna parent), `plain` (link color tanpa underline) dengan kelas upstream apa adanya; `render` snippet untuk komposisi router (bypass provider), prop `to` deprecated tetap resolve + warning dev, provider berbasis context yang memetakan `href` ke komponen routing aplikasi, granular `@dxd/kumo/components/link`, docs `/link`, registry, nav slug, 20 test.
- `[button-group]` port ButtonGroup ke Svelte: layout wrapper `role="group"` untuk tombol-adjacent
  (split button); trigger render kustom via `DropdownMenu.Root` + `DropdownMenu.Trigger` + `DropdownMenu.Content`; registry, nav slug, ekspor barrel + granular.
- `[dropdown]` port DropdownMenu compound lengkap ke Svelte 5 berbasis Bits UI: Trigger/Content/Item/LinkItem/CheckboxItem/Sub/Separator/Group/Label/RadioGroup, variant danger, inset+icon, disabled/checked/radio state, nested menu, link compatibility, long-list scrolling, docs 8 examples, registry, route, dan root+granular exports.
- `[collapsible]` port Collapsible ke Svelte-native (0.1.15.154): komponen disclosure berbasis bits-ui untuk show/hide content dengan animasi. Sub-komponen: Collapsible.Root, Collapsible.Trigger, Collapsible.Panel, Collapsible.DefaultTrigger (tombol dengan caret icon animasi), Collapsible.DefaultPanel (panel dengan left border accent). Dukung controlled (open/onOpenChange) dan uncontrolled (defaultOpen). Pattern accordion via state index.
- `[code]` port Code + CodeBlock Svelte-native: `Code` menampilkan teks monospace tanpa syntax highlighting (5 lang hint: ts/tsx/jsonc/bash/css), `CodeBlock` membungkusnya dalam container bordered. Keduanya deprecated di upstream — pengganti `CodeHighlighted` belum di-port.
- `[popover]` port Popover compound ke Svelte 5 berbasis bits-ui: `Popover.Root` (bindable `open`, `onOpenChange`, `onOpenChangeComplete`), `Popover.Trigger` (menyerahkan `render` snippet `props` ke trigger), `Popover.Portal` (ke `document.body` atau `container`), `Popover.Backdrop`, `Popover.Content` (`side`/`align`/`sideOffset`/`alignOffset`/`strategy`/`anchor`/`customAnchor`), `Popover.Title`, `Popover.Description`, `Popover.Close`, `Popover.Arrow` (3-path stroke SVG mengikuti `data-[side=...]`). `popoverVariants()` + `KUMO_POPOVER_VARIANTS`/`KUMO_POPOVER_DEFAULT_VARIANTS` (side top/bottom/left/right, default bottom). Barrel `@dxd/kumo`, granular `@dxd/kumo/components/popover`, registry `Popover`, nav slug, `PopoverDoc`, 16 test.
- `[popover]` CSS parity dengan kumo-ui.com: `popupBaseClassName` 1:1 (`shadow-md outline outline-kumo-line kumo-popover-popup` menggantikan `shadow-lg ring`), hapus `min-w-48` tambahan, arrow memakai 3-path SVG upstream, dan rule `[data-mode="dark"] .kumo-popover-popup/.kumo-tooltip-popup { outline-offset: -1px }` di-port dari `kumo-binding.css` agar outline selaras stroke arrow di dark mode.
- `[popover]` Arrow sekarang ditempatkan CSS murni (`.kumo-popover-arrow` di `app.css`, dibaca dari `data-side` popup induk) seperti upstream: `-top-2` / `-bottom-2` / `right-[-13px]` / `left-[-13px]`, selalu di tengah tepi yang menghadap trigger. Sebelumnya memakai `BitsPopover.Arrow`, yang menyetel inline `visibility: hidden` saat `centerOffset != 0` sehingga panah HILANG di `side` left/right. Popup juga `relative` agar panah menempel di tepi, dan demo docs memakai `align` default (`center`).
- `[cloudflare-logo]` port CloudflareLogo + PoweredByCloudflare + `generateCloudflareLogoSvg()`: varian glyph/full, warna color/black/white, wordmark ikut `currentColor` agar menyesuaikan dark mode.
- `[surface]` port Surface sebagai compatibility wrapper di atas LayerCard: `color` primary/secondary, `render` snippet untuk ganti elemen root (pengganti prop `as` yang deprecated), marker `data-deprecated="surface"` + `data-surface-color`.

### Removed

- `[docs-cleanup]` Hapus 7 berkas yang tidak punya pengimpor: `src/lib/docs/CopyPageButton.svelte` (ditinggalkan setelah `BLUEPRINT.md` §1b melarangnya di topbar), `src/lib/docs/RadioRichLabelDemo.svelte`, `src/lib/docs/TableOfContents.svelte` (digantikan komponen `TableOfContents` + `TableOfContentsDoc`), `src/App.single.bak`, `src/lib/custom/Tooltip.bits.bak`, `tests/fixtures/ButtonHost.svelte`, `tests/fixtures/TmpSwHost.svelte`. Rujukan `TableOfContents.svelte` di daftar berkas `scripts/generate-component-map.mjs` ikut dibuang, dan `COMPONENT-MAP.md` di-regenerate.

### Fixed

- `[field-message-width]` Pesan error/description di Field kini memakai `w-0 min-w-full` sehingga membungkus ke lebar kontrol dan tidak lagi melebarkan Field/input. Sebelumnya error panjang membuat ikut melebar (terukur di demo Input "With Error (Validation Object)": input 198 → 256 px saat pesan muncul; setelah perbaikan tetap 198 px, pesan jadi 2 baris).

- `[field-controlfirst]` Field `controlFirst` disamakan dengan upstream #992 (`ee01199`): `fieldVariants` dapat `has-[input[type=checkbox]]:justify-end`, `has-[[role=switch]]:justify-end`, `[&>label]:max-w-fit`; error dan description dapat `basis-full` agar turun baris sendiri di layout flex. Sebelumnya label melebar penuh (terukur 991px di 1280px) dan description sebaris dengan label.
- `[input-parent-focus]` `inputVariants({ parentFocusIndicator: true })` sekarang menyertakan `has-focus-visible:outline-hidden` (upstream #910) — outline forced-colors tetap ada di `SensitiveInput` dan `TagInput`.
- `[inputarea-autoresize]` `InputArea` autoResize kini mengukur ulang saat `value` diganti programatik (draft load, reset, state parent). Sebelumnya hanya resize saat mengetik/lebar berubah: `value` 8 baris eksternal → tinggi tetap 37px, harusnya 184px (cap maxRows=8).
- `[input-a11y-warning]` Peringatan dev "Input must have an accessible name" tidak lagi muncul saat Input berada di dalam `<Field label=...>`: Field context menerbitkan `hasLabel`, dan Input memakainya. Kode mati `children?.label` di Input.svelte dihapus (snippet label masuk lewat prop `label`).

- `[combobox-anchor]` Tiga trigger Combobox (`Combobox.Trigger`, `Combobox.TriggerInput`, `Combobox.TriggerValue`) memakai `bind:this` pada komponen bits-ui, sehingga yang terdaftar sebagai anchor adalah instance komponen (objek `$destroy/$on/$set`), bukan elemen DOM. Akibatnya `customAnchor` yang diteruskan ke `@floating-ui` tanpa `getBoundingClientRect` → `TypeError: element.getBoundingClientRect is not a function` (6 unhandled rejection di `tests/combobox-audit.test.js`). Diganti `bind:ref` (bits-ui menyediakan `ref = $bindable`), sehingga anchor benar-benar elemen. Posisi popup tetap memakai wrapper lewat `findAnchor()`.
- `[test-layout-stub]` `tests/setup.js` kini memberi `HTMLElement.prototype.clientWidth/clientHeight` fallback 800×600. jsdom tidak punya layout: kontainer ECharts dilaporkan 0 px, transform geo/sankey jadi degenerat, `zrender` `matrix.invert()` mengembalikan `null`, lalu `echarts/lib/coord/View.js` crash `Cannot read properties of null (reading '0')` (3 uncaught exception di `tests/doc-snippet-paste.test.js`). Dengan stub ini `npx vitest run` keluar 0 (sebelumnya 1 walau semua test lulus).
- `[dialog-backdrop]` Klik backdrop pada dialog sekarang melaporkan lewat `onOpenChange`. Sebelumnya overlay punya `onclick` sendiri yang menulis `open = false` langsung, melewati setter bits-ui — satu-satunya jalur yang memanggil callback. Akibat terukur: panel hilang tapi konsumen terkontrol tidak menerima `false`, sehingga render ulang berikutnya memunculkan dialog lagi setelah user menutupnya. Handler manual dihapus; bits-ui `DismissibleLayer` sudah menangani dismiss dan `disablePointerDismissal` (diverifikasi: dialog base tertutup, demo `disablePointerDismissal` tetap terbuka). Helper `closeDialog` di `Dialog.Root` ikut dibuang karena hanya dipakai jalur yang salah itu. Test regresi ditambah, dan test backdrop lama diperbaiki: jsdom tidak punya layout, jadi `isClickTrulyOutside` butuh rect panel yang nyata.
- `[dialog-shadow]` Hapus kelas `shadow-m` dari `dialogVariants()` — bukan nilai skala Tailwind dan tidak menghasilkan rule CSS sama sekali (`.shadow-m` 0 kemunculan di `dist/styles/standalone.css`). Bayangan panel datang dari `shadow-xs` milik LayerCard plus `--tw-shadow` inline.
- `[dialog-overflow]` `overflow-x-hidden overflow-y-auto` diganti `overflow-auto overflow-x-hidden`. `twMerge` hanya mendeduksi shorthand terhadap shorthand, jadi pasangan longhand lama meninggalkan `overflow-hidden` dari LayerCard di daftar kelas. Scroll bekerja hanya karena `.overflow-y-auto` kebetulan di-emit setelah `.overflow-hidden`; urutan stylesheet lain akan mematikan scroll panel.
- [icon-variant-style] Tambahkan warna inline reactive pada Icon agar perubahan varian warna tetap terlihat setelah snippet diubah.
- [icon-variant-preview] Perbaiki deteksi nested component agar beberapa tag Icon self-closing dirender sebagai preview controlled.
- [grid-layercard-classname] LayerCard menerima prop `className` (sebelumnya hanya `class`), sehingga kelas seperti `rounded-lg p-4` dari demo GridDoc kini ter-merge dengan benar via `cn()`.
- [mobile-drawer-fix] Nav icon (☰) dan loader tidak muncul di content area karena class Tailwind `hidden` overrides CSS media query `display: inline-flex`. Dihapus binding `class:hidden={drawerOpen}` dari `.drawer-btn`. Ditambahkan `$effect` reactive untuk sinkronkan `transform` `.sidenav` ke state `drawerOpen` secara langsung, menghindari masalah specificity CSS `:global()` di dalam media query. Layout mobile sekarang benar: hamburger button 36px visible, content full-width (749px), sidebar collapsed (0px).
- [mobile-drawer-css] Diperbaiki CSS mobile drawer: `.sidebar-wrap` menggunakan `position: relative` saat tidak open (bukan `fixed overlay`), hanya `.sidenav` yang `position: fixed` saat drawer terbuka. Transition transform 0.25s smooth. Scrim overlay berfungsi dengan opacity transition.
- `[link]` Menubar sidebar `Link` sekarang aktif (bukan disabled): slug `link` ditambahkan ke `AVAILABLE_SLUGS`; sebelumnya tidak terdaftar sehingga labelnya mati "(belum di-port)".
- `[button-group]` Contoh Secondary dan Sizes di halaman docs sekarang benar-benar memakai `DropdownMenu` (bukan `Button` caret yang inert), sehingga dropdown terbuka di setiap contoh seperti upstream; trigger ikut `size` tombol label (sm 26px / base 36px / lg 40px) dan snippet yang disalin identik dengan preview.
- `[collapsible]` Trigger/Panel sekarang memakai primitive bits-ui, bukan tombol/div polos: `aria-expanded`, `aria-controls`, `data-state`, dan `hidden` benar-benar terpasang, sehingga disclosure-nya terbaca screen reader dan toggle lewat keyboard. `defaultOpen` ditangani dengan state lokal karena bits-ui hanya punya `open` bindable; `disabled` juga mencegah panel terbuka.
- `[collapsible]` Parity nama & prop dengan upstream: part panel kini `CollapsiblePanel` (alias `CollapsibleContent` dipertahankan), prop publik `keepMounted` (alias lokal `forceMount`), dan `CollapsibleTrigger` menerima snippet `render` sebagai pengganti Svelte-native dari prop `render` upstream — snippet menerima props primitive (aria/handler) yang wajib di-spread ke elemen sendiri.
- `[collapsible]` Urutan spread diperbaiki: atribut caller (`...rest`) tidak lagi bisa menimpa `aria-*`, `data-state`, `type`, atau handler primitive dari bits-ui.
- `[collapsible]` CollapsibleDoc disamakan dengan struktur web: Hero → Installation → Usage (With Default Styling, Custom Trigger) → Examples (Basic, Multiple Items, Custom Trigger live, Keep Mounted, Form Content, Accordion) → Sub-components → API Reference; section Usage, Multiple Items, Keep Mounted, Form Content, dan Sub-components yang hilang ditambahkan.
- `[collapsible]` Styling parity diperbaiki: semua demo live kembali full-width seperti wrapper web, Multiple/Accordion vertikal dengan `space-y-2`, isi panel memakai komponen `Text`, raw `Panel` tidak lagi mewarisi animasi/overflow milik `DefaultPanel`, dan caret memakai glyph Phosphor bold yang sama dengan upstream. State controlled tidak lagi berubah sebelum parent menerima callback, binding awal `undefined` kini write-through, dan event `preventDefault()` dihormati lewat `mergeProps` resmi `svelte-toolbelt`.
- `[collapsible]` Transisi panel disamakan dengan SidebarNav: grid `0fr → 1fr`, opacity, 250ms CSS `ease`; caret mengikuti timing nav 200ms. Controlled state direkonsiliasi setelah parent update agar tidak terjadi flicker close→open.
- `[collapsible]` Semua preview dokumentasi kini memakai panel mounted yang sama dengan contoh Edit details, termasuk custom trigger, sehingga timing buka/tutup konsisten. Panel tertutup diberi `inert` + `aria-hidden` agar form/control yang tetap mounted tidak dapat difokuskan screen reader atau keyboard.
- `[dropdown]` `DropdownMenuSubContent` offsetnya sekarang berasal dari `data-side` yang resolusi oleh primitive: `top`/`bottom` → sideOffset 8, alignOffset 0; `left`/`right` → sideOffset 2, alignOffset -6. Nilai caller (`sideOffset`/`alignOffset`) selalu menang, dan `onPlaced` dipanggil (bukan diabaikan). Test menutupi asumsi.
- `[popover]` Placement `side="right"` (dan sisi lain) kini tidak ter-flip oleh `avoidCollisions`/`flip` middleware floating-ui: `PopoverContent` menerima prop `avoidCollisions` (default `false`) dan meneruskannya ke `BitsPopover.Content`, sehingga popup tetap muncul di sisi yang diminta meski lebar popup sedikit melebihi sisa ruang viewport. Diuji untuk ke-4 sisi (top/bottom/left/right): gap ~8px, centering silang, arrow visible.

### Known issues
- [bug-icon-variant-preview] Terbuka: preview contoh varian warna Icon belum konsisten saat snippet diedit; perlu investigasi lanjutan pada renderer controlled dan sinkronisasi preview.

## [layer-card] fungsi auto-detect layered ala Svelte (0.1.9.33)
- Samakan fungsi dgn asli: layered vs surface auto-detect dari children (ada Primary/Secondary atau tidak).
- Svelte-idiomatik via use:detectSections + data-kumo-layer-section (tanpa bind:this).
- Prop layered jadi override manual (default auto). Doc hapus layered={false} manual.
- Registry update: layered default auto-detect.

## [layer-card-doc] small table 1:1 web (0.1.9.31)
- Search pakai komponen Input size=sm (26px 1:1 web, dulu input mentah 25.3px).
- Badge padding px-2 (8px 1:1 web, dulu px-1.5).
- Header/row/footer tabel sudah 1:1 (class, border, size, padding sama persis).

## [fix] class prop Svelte vs className (0.1.9.30)
- Root cause Next Steps beda: caller pakai class= tapi komponen declare className -> custom class override base via rest spread.
- Semua custom component terima class: klass (+ className tetap didukung), gabung di cn().
- Hero secondary sekarang p-4 + bg-kumo-elevated 1:1 web.

## [css] font Inter + h1 36px 1:1 web (0.1.9.29)
- Inter via Google Fonts (preconnect + css2 Inter 100..900) di index.html, --font-sans di @theme tokens.css.
- body font-family var(--font-sans), font-size 1rem (16px); html letter-spacing -0.01em + font-feature cv02/03/04/calt.
- h1 doc text-4xl 36px/600 fixed (bukan em) 1:1 web.

## [layer-card] port LayerCard + LayerCardDoc 1:1 web (0.1.9.25)
- Cek web kumo-ui.com/layer-card + original layer-card.tsx + LayerCardDemo + FilterMockupDemo + mdx.
- LayerCard.svelte (layered prop auto surface/layered) + Primary + Secondary + variants JS.
- LayerCardDoc 1:1 web: hero Next Steps + Installation Barrel/Granular + Usage + Surface + Basic/Multiple/Filter/TestIDs + 3 API tables.
- Filter demo interaktif: search + tab filter, footer Showing x of 3 (verified 1 of 3).
- Snippet Svelte @dxd/kumo; ArrowRight phosphor lokal.

## [docs] nav collapse animasi + indent (0.1.8.24)
- Animasi expand/collapse smooth via grid-template-rows 0fr->1fr 0.25s + opacity (ganti {#if} instan).
- Indent parent 8px + guide line hairline kiri + child padding 8px; chev rotate 90deg.
- State boolean per-key + $derived groupsState; hapus bind:this navEl (break reaktivitas toggle).
- Scroll persist via querySelector.


### Added 2026-11-02
- `[loader]` port Loader (sm 16 / base 24 / lg 32 / custom number, role=status, aria-label) + LoaderDoc (Default, Sizes, Installation, API Reference)
- `[m0]` fondasi: `cn()` conflict-aware, `resolveVariant`, App shell + docs routing awal

### Added 2026-11-02
- `[tooltip]` port Tooltip (native hover/focus + delay, side top/bottom/left/right, disabled) + TooltipDoc (Basic, Sides, Multiple, Long Content, Delay Control, API). Catatan: Bits UI Tooltip crash saat mount (disimpan di Tooltip.bits.bak buat investigasi), implementasi pakai native dulu.

### Fixed 2026-11-02
- `[audit]` `cn()`: ganti dedupe handmade (prefix sebelum `-` pertama, salah bunuh `text-sm` + `text-kumo-default`) dengan `tailwind-merge` langsung — setara source `cn.ts` (`export { cn } from "cn"`). Terverifikasi: `text-sm`+`text-kumo-default` keduanya survive, `rounded-lg`+`rounded-full` → `rounded-full`, `px-2`+`py-1` keduanya survive.
- `[audit]` `tokens.css`: tambah 3 token badge-subtle yang hilang (`orange/teal/neutral-subtle`, light+dark) + 4 line-height (`xs/sm/base/lg`, dari `@theme` source). Koreksi: skala `neutral-*` ternyata bukan token definisi (cuma `var()` reference + fallback oklch di source), jadi tidak perlu di-port.
- `[audit]` `tooltip-variants.js`: kembalikan 4 baris transition/animation yang dibuang (`transition-[transform,scale,opacity]`, `data-[starting-style]`, `data-[ending-style]`, `data-[instant]`) — 1:1 dengan source `tooltip.tsx`.
- `[audit]` `resolve-variant.js`: tambah `console.warn` dev-mode untuk unknown variant (format sama kayak source `[kumo] Unknown variant ...`).
- `[audit]` `app.css`: selector clickable lengkap 1:1 source (input types, label[for], select, summary, semua role + `:not([aria-disabled])` + `:not([data-disabled])`) + `@keyframes refresh` / `.animate-refresh` untuk RefreshButton.

### Added 2026-11-02
- `[docs]` Nav penuh 1:1 struktur source: 10 static flat + divider + 3 grup collapsible (Components 46, Charts 5, Blocks 3) + tombol Search (⌘K/Ctrl+K, dialog filter) + filter input + scroll persist sessionStorage + mobile drawer + theme persist localStorage + anti-FOUC. Semua slug yang belum di-port render StubDoc (tidak blank).

### Changed 2026-11-02
- `[docs]` Link nav yang halamannya belum di-port di-disable (opacity 40%, cursor not-allowed, tooltip "belum di-port") — hanya Loader + Tooltip yang bisa diklik. Search dialog tandai yang belum ada dengan badge "soon". Daftar enabled terpusat di `AVAILABLE` set (SidebarNav + SearchDialog).
- `[docs]` Theme konsisten habis reload: state awal `mode` baca localStorage + terapkan di `main.js` sebelum mount (anti-FOUC pindah dari `<svelte:head>` ke main.js biar pasti jalan). Toggle → persist → reload tetap dark.

### Added 2026-11-02
- `[docs]` Aturan text/spacing 1:1 source (`global.css`): install `@tailwindcss/typography` + port blok `.kumo-prose` penuh (prose tokens light+dark, h1-h4 sizing/spacing/tracking, p/li/ul/ol, inline code, pre, table, blockquote brand border, kbd, hr) + `<main class="kumo-prose">`. Hapus style h1/h2 ad-hoc yang konflik.
- `[button]` port Button (M1a-3): `button-variants.js` (shape/size/compactSize/variant 1:1, `buttonVariants()` + `cn()`, text-lift, icon-leading, emphasis style) + `Button.svelte` (loading→Loader, primary/destructive gradient, title→Tooltip, `data-kumo-component`) + `ButtonDoc.svelte` (6 varian, 4 size, shapes, loading, disabled, icon, title + Installation/Usage/API). Disederhanakan: LinkButton/RefreshButton tidak ikut (ronde sendiri), icon = string HTML/snippet, title = string saja.

### Fixed 2026-11-02
- `[theme]` daftarkan semua token Kumo ke Tailwind v4 via `@theme` (dikerjakan opencode, disupervisi): `bg-kumo-*`/`text-kumo-*`/`ring-kumo-*` ter-generate otomatis, mapping manual di app.css dihapus. Koreksi: `--text-color-kumo-placeholder` light = `oklch(70.8%)` sesuai source.
- `[button]` primary/destructive transparan → span emphasis pakai inline `background-color` + `background-image` gradient (sintaks `bg-(--var)` Tailwind tidak resolve CSS var). Terverifikasi: Primary = biru brand, Secondary = abu, Ghost = transparan (benar).
- `[docs]` refresh balik ke Loader → halaman persist via URL hash (`#button`): navigate tulis hash, init baca hash. Refresh tetap di halaman yang sama.
- `[snippet]` Shiki dual-theme bener: light pakai inline style bawaan Shiki (putih), dark override `#101010` via `[data-mode="dark"]`. Pelajaran: Shiki cuma set `--shiki-dark-*` vars (light jadi inline), jadi base override pakai `var(--shiki-light-bg)` = kosong/transparan. Jangan override light.
- `[button] LinkButton + RefreshButton` (port 1:1 dari `button.tsx`): `LinkButton.svelte` (`<a>` + buttonVariants, default ghost, external→target/rel, disabled→render Button, title→Tooltip) + `RefreshButton.svelte` (Button square + SVG ArrowsClockwise, `animate-refresh` saat loading). Demo di ButtonDoc: Link as Button, Disabled Link, Refresh Button + Snippet per-section. Terverifikasi: 2 anchor + 2 button-disabled.
- `[props]` `PropsTable.svelte` + `component-registry.js` (manual dari TSDoc source, sementara): tabel Prop/Type/Default/Description 1:1 style source (`border-kumo-hairline`, `text-kumo-strong`, `font-mono`), dipakai di ButtonDoc (Button + LinkButton + RefreshButton). Total 3 tabel, 23 baris props.
- `[layout] ComponentExample.svelte` 1:1 dari `ComponentExample.astro` (Preview box `min-h-120px bg-kumo-canvas border-hairline rounded-t + p-6` + Snippet bawah rounded-b border-top-0). ButtonDoc disusun ulang 1:1 web: H1+deskripsi → Installation (Barrel/Granular) → Usage → Examples (H3 per-demo: Variants/Sizes/With Icon/Icon Only/Loading/Disabled/Title/Link/Refresh) → API Reference. 17 container terverifikasi.
- `[topbar] hapus CopyPageButton + ToC dari nav atas` (file tetap ada, tidak dipakai).
- `[topbar] judul → ikon app (SVG cloud, klik → loader) + hamburger inline selalu tampil (desktop+mobile) + hapus filter search di SidebarNav` (Cmd+K global tetap). Dikerjakan lucif-coder, disupervisi.
- `[topbar] hapus hamburger floating dobel di mobile` — sisa 1 hamburger inline di topbar.
- `[topbar] hamburger desktop toggle sidebar` (collapse/show, drawer mobile tetap). Dikerjakan lucif-coder, disupervisi + verifikasi toggle.
- `[topbar] hamburger mobile floating + desktop inline` (media query 768px, masing-masing buka drawer / toggle collapse). Dikerjakan lucif-coder, disupervisi + verifikasi dua viewport.
- `[topbar] hamburger floating hide saat drawer mobile terbuka` (`class:hidden`, tampil lagi saat tertutup). Dikerjakan lucif-coder, disupervisi + verifikasi.
- `[topbar] animasi sidebar smooth 0.25s` (width/opacity/margin transition, bukan display:none; mobile slide+fade). Dikerjakan lucif-coder, disupervisi + verifikasi.
- `[loader+tooltip] LoaderDoc + TooltipDoc + registry disesuaikan standar baru` (H1 → demo utama → Installation Barrel/Granular → Usage → Examples → API PropsTable; demo pakai Button + ComponentExample). lucif-coder nyangkut di write_file guard → saya ambil alih eksekusi.
- `[label]` port Label (children, showOptional, optionalLabel, tooltip, tooltipAriaLabel, htmlFor, asContent) + LabelDoc (H1 Label → 4 ComponentExample: Basic/Optional/Tooltip/ReactNode → Installation Barrel/Granular → Usage → Examples → API Reference PropsTable) + registry. Tooltip dapat `render` prop. Koreksi: `{children}` → `{@render children?.()}`.
- `[field+input]` port Field (label, required, labelTooltip, error, description, controlFirst, hideLabel) + FieldDoc (H1 → Basic → Installation → Usage → Examples: Optional/Description/Error/Label Tooltip → API Reference PropsTable) + Input (size xs/sm/base/lg, variant default/error, error auto-apply, label/description/passwordManagerIgnore) + InputDoc (Sizes/Description/Error/Bare Input). Registry Field + Input props lengkap.
- `[input-doc]` InputDoc disesuaikan 1:1 web (14 examples: Label+Description, Error String, Error Object, Sizes, Disabled, Optional, Label Tooltip, ReactNode, onChange, onValueChange, Bare, Error No Label, Types + Usage Field/Bare + Validation Error Types + Accessibility). Field tidak ada halaman di web (404, internal wrapper saja).
- `[input-doc]` tambah section Password Manager Overlays (h3 ke-21 web, antara Input Types dan API Reference) — 15 examples total.
- `[input-doc]` demo Controlled onChange/onValueChange dibuat interaktif (`$state` + `oninput`, tampil "Current value") — di web interaktif, di kita sebelumnya statis.
- `[input-group]` port InputGroup compound (Root + Addon + Input + Button + Suffix + variants + context) + InputGroupDoc 1:1 web (Field/Bare usage, 9 examples: Icon/Text/Button/Tooltip/Kbd/Loading/Suffix/Sizes/States + Accessibility + 5 API tables) + registry 5 entries.
- `[docs]` sidebar desktop sticky full-height (`position:sticky + 100vh + align-self:flex-start` di `.sidebar-wrap`) — sebelumnya nav keangkat pas page panjang (kepotong di tengah).
- `[field]` urutan error/description di bawah input (label → input → error/description), sebelumnya error di atas input.