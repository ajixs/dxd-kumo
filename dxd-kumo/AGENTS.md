# AGENTS.md — Kumo Svelte Port

Port of Cloudflare Kumo (React + Base UI) ke **Svelte 5 runes + bits-ui**.

- `dxd-kumo/` — port-nya, package `@dxd/kumo`. Hanya ini yang diedit.
- `original/` — salinan verbatim upstream. **READ-ONLY.** Gitignored, jadi tidak
  ada baseline git untuk membandingkannya; anggap sebagai konvensi.

Dokumen ini **diisi parsial**, hanya untuk halaman yang sudah diaudit. Setiap
bagian di bawah sudah diverifikasi terhadap kode, bukan hasil ingatan.

Versi lengkap sebelumnya (129 baris) ada di git: `git show f8cf8f6:./AGENTS.md`.

## ATURAN WAJIB

1. **Jangan pernah mengubah `original/`.** Bukan perbaikan typo, bukan rapikan
   format. Itu referensi yang dipakai untuk membandingkan port.
2. **Jangan "memperbaiki" deviasi yang sah.** Lihat tabel deviasi; beberapa hal
   memang sengaja beda dari upstream.
3. **Setiap perubahan komponen memperbarui `component-registry.js`.** Key yang
   hilang membuat `PropsTable` merender kotak kosong, tanpa error.
4. **Verifikasi di browser, bukan hanya vitest.** jsdom tidak menjalankan CSS
   dan tidak menangkap kegagalan render yang senyap.
5. **Setiap snippet di dokumen harus bisa di-copy-paste dan jalan.** Lihat
   bagian "Aturan snippet" — ini aturan yang paling sering dilanggar.
6. **Jangan menyebut sesuatu "selesai" hanya karena test hijau.** Beberapa bug
   di repo ini justru lolos dari test (lihat bagian Gotchas).

## DI MANA SESUATU BERADA

| Kebutuhan | Path |
| --- | --- |
| Implementasi komponen | `src/lib/custom/*.svelte` (240 file) |
| Compound namespace | `src/lib/custom/<name>-compound.js` |
| Helper variant | `src/lib/custom/<name>-variants.js` |
| Barrel + entry point per komponen | `src/lib/components/*.js` (53 file) |
| Halaman dokumen (hash route) | `src/lib/docs/*Doc.svelte` (69 file) |
| Komponen pendukung dokumen | `src/lib/docs/*.svelte` (ComponentExample, Snippet, PropsTable, …) |
| Sumber props tiap halaman | `src/lib/docs/component-registry.js` (166 key) |
| Test | `tests/*.test.js` (91 file) |
| CSS shell dokumen | `src/app.css` |
| CSS binding komponen | `src/lib/styles/binding.css` |
| Sumber komponen upstream | `original/packages/kumo/src/components/<name>/` |
| Doc `.mdx` upstream | `original/packages/kumo-docs-astro/src/pages/components/<name>.mdx` |
| Demo upstream | `original/packages/kumo-docs-astro/src/components/demos/<Name>Demo.tsx` |
| Ekstraktor snippet upstream | `original/packages/kumo-docs-astro/src/lib/extract-demo-snippet.ts` |

## Perintah

```bash
npx vitest run            # suite penuh. jsdom saja — tanpa layout, tanpa CSS.
npx vitest run --changed  # hanya test yang terpengaruh edit-mu (~13s vs ~60s)
npm run build             # wajib lulus sebelum menyebut selesai
npm run dev               # http://192.168.229.4:5144/
npm run test:layout       # browser nyata: route × 320/390/1023/1024/1280px
npm run catalog           # regenerate KUMO-COMPONENTS.md
npm run catalog:tokens    # regenerate src/lib/docs/color-tokens.js
npm run check:tokens      # gagal kalau daftar token basi
npm run build:styles      # compile dist/styles/standalone.css
npm run check:styles      # gagal kalau bundle style basi
```

---

## INSTALLATION

Halaman `Installation` mendokumentasikan cara memakai paket. Tiga hal yang harus
benar, semuanya dijaga `tests/installation-doc-imports.test.js` dan
`tests/standalone-styles.test.js`.

### Dua entry point style

| Export | File | Untuk siapa |
| --- | --- | --- |
| `@dxd/kumo/styles` / `styles/tailwind` | `src/lib/styles/tailwind.css` | Pengguna Tailwind. Token + binding. **Tidak** mengimpor Tailwind — app yang mengimpor. |
| `@dxd/kumo/styles/standalone` | `dist/styles/standalone.css` (**hasil build**) | Tanpa Tailwind. Pre-compiled: utilities + token + binding, semua resolved. |

- `tailwind.css` hanya berisi dua `@import`: `../../tokens.css` dan
  `./binding.css`. Urutan penting — Tailwind dulu, lalu Kumo, supaya token
  terdaftar sebagai theme value sebelum utility di-generate.
- `standalone.css` mengimpor `tailwindcss` sendiri, lalu token, lalu binding,
  ditambah `@source` untuk `src/lib/custom/**/*.svelte` dan `**/*.js`. Tanpa
  `@source` hasil compile hanya berisi token, tanpa satu pun utility.
- `scripts/build-styles.mjs` mengompilasi `standalone.css` →
  `dist/styles/standalone.css`. `compile()` saja **tidak cukup**: ia hanya
  memperluas CSS dan tidak memindai kandidat. Harus ditambah
  `new Scanner(...).scan()` dari `@tailwindcss/oxide`, lalu kandidatnya dioper ke
  `compile()`. Percobaan pertama menghasilkan 15.5 kB berisi token saja.
- `vite build` mengosongkan `dist/`, karena itu urutan `npm run build` adalah
  `vite build && node scripts/build-styles.mjs`. Dibalik urutannya, CSS-nya
  terhapus.
- `dist/` gitignored, jadi `tests/standalone-styles.test.js` membangun sendiri
  kalau file belum ada — clone bersih tetap bisa jalan.

### Aturan isi dokumentasi

- **Setiap specifier `@dxd/kumo…` di dokumen harus benar-benar resolve** lewat
  `package.json` exports plus filesystem. Dijaga
  `tests/installation-doc-imports.test.js`.
- **Jangan pernah menulis `@source … @dxd/kumo/dist`.** Paket ini mengekspor
  `src/`; `dist/` adalah hasil build docs app (berisi `index.html` + asset
  ber-hash), bukan sumber komponen.
- Snippet import harus memakai bentuk yang benar-benar ada. Contoh nyata yang
  pernah salah: `import Badge from '@dxd/kumo/components/badge'` (default) padahal
  entry-nya mengekspor **named** `{ Badge }`.
- `cn` dan `safeRandomId` diekspor dari barrel (`src/lib/custom/index.js`),
  meniru `export { cn, safeRandomId } from "./utils/cn"` upstream. Dijaga
  `tests/utilities-export.test.js`.

### Deviasi di halaman ini

Dua deviasi berlaku untuk Installation, keduanya ada di tabel
**DEVIASI YANG SAH** di bawah:

- h3 `Blocks (CLI Installation)` → `Blocks (Package Installation)`
- Block dipasang lewat paket, bukan `npx @cloudflare/kumo init` + `add <Block>`

`Blocks (Package Installation)` adalah **satu-satunya** deviasi heading di
seluruh 64 halaman upstream.

---

## COLOR

Halaman `Colors` menampilkan token dan mengajari cara memakainya. Dijaga
`tests/colors-doc.test.js` (21 test).

### Token

- Sumber tunggal: `src/tokens.css`. Jumlah terverifikasi: **64 token** —
  16 text, 24 core, 10 primitive, 14 component (arrow/badge/banner/shadow).
- `@theme static` pada blok primitive **wajib**. Tailwind v4 membuang variabel
  `@theme` yang tidak direferensikan utility mana pun. Tanpa `static`,
  `--color-kumo-neutral-450` resolve ke kosong dan `bg-kumo-neutral-450` mati.
  Ini yang merusak halaman Colors sebelumnya.
- `color-scheme: light` di `:root`, `dark` hanya di `[data-mode='dark']`.
  Upstream begitu (kumo-binding.css:41-47). Menulis `light dark` membuat browser
  mengikuti preferensi OS, sehingga scrollbar native jadi gelap di atas kanvas
  hampir putih. `app.css` dan `tokens.css` harus sama.
- Daftar token di `src/lib/docs/color-tokens.js` **digenerate** oleh
  `scripts/generate-color-tokens.mjs` dari `tokens.css`. Jangan edit manual;
  jalankan `npm run catalog:tokens`.

### Menampilkan token

- Nilai token dibaca **saat runtime** dengan `getComputedStyle`, bukan
  hard-coded, supaya swatch ikut mode dan override tema.
- `ColorTokenReference.svelte` menyampel dua mode dengan menulis `data-mode`,
  membaca, lalu mengembalikannya. **Wajib `observer.disconnect()` selama
  sampling** — observer memantau `data-mode`, jadi tanpa disconnect ia memicu
  dirinya sendiri tanpa henti dan route-nya menggantung.
- Nama token dibentuk `text-kumo-<x>` / `bg-kumo-<x>`. Menulis `text-<x>` membuat
  semua lookup kosong dan halaman merender 0 token.
- Deteksi grup komponen harus bekerja pada nama tanpa prefix:
  `bg-kumo-badge-red` → grup `badge`. Memecah nama utility mentah menghasilkan
  `bg` dan semua grup hilang.

### Yang dilarang

- **Jangan mereferensikan token yang tidak dideklarasikan.**
  `var(--text-color-kumo-muted, #666)` tampak aman, tapi token itu tidak ada,
  jadi fallback-nya yang diam-diam terpakai. Dijaga test.
- **Jangan menulis tabel swatch manual.** Dulu hanya 11 token yang tampil
  padahal ada 64. Sekarang dirender dari daftar hasil generate.

### Struktur yang harus sama dengan upstream

- Tabel token: Surface Hierarchy (6), Brand (2), Semantic Status Colors (4),
  Text Colors (11), Borders & Rings (2) — sudah diverifikasi baris per baris.
- `TokenGrid` merender **kartu per token berisi Light DAN Dark**, grid 2 kolom
  (`grid-cols-1 md:grid-cols-2 lg:grid-cols-2`). Bukan satu swatch mode aktif.
- `StatusBannerDemo` adalah **satu banner danger**, bukan beberapa banner+badge,
  dan dibungkus `ComponentExample` supaya punya kotak preview.
- Ikon memakai `<Icon name="warning-fill" size="1em" />`; Phosphor default-nya
  `1em`, bukan 20px.

---

## HALAMAN YANG SUDAH DIAUDIT

Ringkasan per halaman. Nomor commit berguna kalau perlu melihat diff-nya.

### Badge — `ef0cc26`, `f100095`

- `@dxd/kumo/components/badge` mengekspor **named** `{ Badge, KUMO_BADGE_BASE_STYLES }`,
  meniru `badge/index.ts`. Sebelumnya hanya default, sehingga
  `import Badge from …` menghasilkan `undefined`.
- `KUMO_BADGE_BASE_STYLES` tidak ada; sekarang diekspor dari
  `src/lib/custom/badge-variants.js` dan **komponen membacanya dari sana**, supaya
  konstanta yang diekspor tidak bisa menyimpang dari yang dirender.
- 17/17 variant class string identik dengan `badge.tsx`.
- Demo "Other color variants" upstream menampilkan **7** badge
  (neutral/red/green/orange/teal/blue/purple). `teal-subtle` dan `destructive`
  variant asli tapi **tidak** ada di demo itu.
- Test: `tests/badge-audit.test.js`.

### Banner — `df0ee27`, `f281e51`

- 11 dari 14 snippet tadinya React/JSX (`icon={<Icon/>}`, `action={<>…</>}`,
  `description={var}`) dan tidak bisa dijalankan. Sekarang 14/14 Svelte dan
  compile.
- `<PropsTable component="Banner.Action" />` merender **kosong** karena
  `Banner.Action` tidak ada di registry. Upstream hanya satu PropsTable (Banner).
- Snippet Custom content tadinya `description={customDescription}` sementara demo
  live memakai `{#snippet description()}` — kode di layar bukan kode yang jalan.
- Banner **tidak** punya `data-kumo-component` di root; upstream juga tidak.
- Test: `tests/banner-audit.test.js`.

### Breadcrumbs — `40c98db`

- Section `Usage` tadinya hanya `<Snippet>`. Upstream merender **demo live**
  (`<ComponentExample demo="BreadcrumbsDemo">`), jadi port kurang satu
  ComponentExample (5 vs 6).
- 5 snippet tanpa import. Sekarang tiap snippet punya `<script>` dengan import
  yang dipakai (`Breadcrumbs`, plus `Icon` bila merender ikon).
- Snippet `withIcons` / `loading` / `root` tidak menampilkan `{#snippet icon()}`
  padahal demo live-nya merender ikon.
- `Installation` hanya satu barrel import — upstream tidak punya split
  Barrel/Granular di halaman ini.
- Duplikasi markup responsif (`contents sm:hidden` + `hidden sm:contents`) adalah
  perilaku upstream (breadcrumbs.tsx:222-223). Dua tombol Copy di DOM itu paritas.
- Clipboard benar-benar menyalin `text` (diverifikasi dengan clipboard asli).
- Test: `tests/breadcrumbs-audit.test.js`.

### Button — `d8f0e4a`, `7cb83b6`

- 17 dari 19 snippet tanpa import.
- Empat section kehilangan prosa upstream sepenuhnya: **Title**, **Link as
  Button**, **Link with Tooltip**, **Disabled Link**.
- Paragraf Icon Only dipotong; upstream juga menebalkan
  **Always include `aria-label`** dan menjelaskan alasannya (screen reader).
- Registry masih berbahasa React: `ReactNode`, "React element",
  `@phosphor-icons/react`, `className`. Sekarang `Snippet`, `class`.
- 6/6 variant, 3/3 shape, 4/4 size class string identik dengan `button.tsx`.
- Perilaku terverifikasi di browser: size 20/26/36/40px, icon-only 36×36
  (square radius 8px, circle penuh), loading = disabled + spinner,
  `external` → `target=_blank` + `rel="noopener noreferrer"`, disabled
  LinkButton merender `<button disabled>` bukan `<a>`, dan semua `title`
  tooltip terbuka.
- Test: `tests/button-audit.test.js`.

### AutoComplete

- `Autocomplete.useFilter` tidak ada padahal dokumen mengajarkannya.
  `Autocomplete.Collection` juga tidak ada, padahal disebut di daftar
  sub-komponen dan dipakai demo upstream. Keduanya sudah ditambahkan.
- `size` ada di komponen yang salah. Upstream menaruh `size` di
  **`Autocomplete.InputGroup`**; `Combobox` justru di root. Ini per-komponen,
  bukan pola seragam. Sebelumnya `InputGroup size="xs"` merender base size
  **dan** membocorkan `size="xs"` sebagai atribut HTML tidak valid.
- Filter demo memakai `toLowerCase().includes()`, sehingga "cestina" tidak
  menemukan "Čeština" walau dokumen menjanjikan accent-insensitive. Sekarang
  memakai `Autocomplete.useFilter()`.
- Popup tidak pernah benar-benar tersembunyi saat tidak ada hasil: bits-ui
  menulis `display: flex` sebagai **inline style**, yang mengalahkan class
  `hidden`. Diperbaiki dengan atribut `data-kumo-empty` +
  `display: none !important` di `binding.css`.
- Test: `tests/autocomplete-interaction.test.js`.

---

## DEVIASI YANG SAH — JANGAN "DIPERBAIKI"

Ini beda dari upstream dengan sengaja. Mengembalikannya ke bentuk upstream
merusak port.

| Upstream (React) | Port (Svelte) | Alasan |
| --- | --- | --- |
| `forwardRef` | `bind:this` | Svelte tidak punya ref forwarding |
| Base UI primitives | bits-ui 2.x | padanan Svelte-nya |
| `className` | `class` | atribut Svelte |
| `cn()` dari paket util | `cn()` lokal | tanpa dependency |
| `useId()` | counter module-scope | `useId` tidak ada |
| `motion/react` | transisi CSS | tanpa dependency motion |
| `onValueChange` pada checkbox | `onCheckedChange` | mengikuti nama prop bits-ui |
| Ikon Phosphor multi-elemen | SVG inline di titik pakai | menghindari dependency 3 file per ikon |
| Render props `{(x) => <El/>}` | snippet `{#snippet render(x)}` | idiom Svelte |
| `focus:outline-none` | `focus:outline-hidden` | rename Tailwind v4 |
| `data-[highlighted]:` | `data-highlighted:` | shorthand Tailwind v4, setara |
| `has-[[data-checked]]` | `has-data-checked` | shorthand Tailwind v4 |
| Split h3 Barrel / Granular di docs | tetap dipisah | mengikuti struktur doc upstream |
| Mesin date-picker React | kalender vanilla internal | tanpa dependency; penamaan `onChange` dipertahankan |
| `@cloudflare/kumo` di contoh | `@dxd/kumo` | rename paket; snippet bash/CLI tetap verbatim upstream |
| Tipe registry `ReactNode` / "React element" | `Snippet` / "Icon snippet" | ini port Svelte; props table harus mendokumentasikan tipe Svelte |
| h3 `Blocks (CLI Installation)` | `Blocks (Package Installation)` | block ikut di dalam paket, tidak ada langkah copy CLI |
| Block via CLI ke `./components/kumo/...` | `npm install @dxd/kumo` + import Barrel/Granular | sama seperti di atas |
| `dist/styles/standalone.css` tidak ada sebagai file | dibangun oleh `scripts/build-styles.mjs` | port mengirim sheet terkompilasi supaya klaim docs benar |

## ATURAN SNIPPET — yang paling sering dilanggar

Upstream memakai `extract-demo-snippet.ts`: menelusuri AST demo, mengambil
identifier yang benar-benar dipakai, lalu **membangun ulang blok import** dan
menempelkannya di depan. Hasilnya setiap snippet di docs upstream bisa
di-copy-paste dan langsung jalan.

Snippet baru benar kalau **keempatnya** terpenuhi:

1. **Svelte, bukan React.** Tidak boleh `icon={<Icon/>}`, `action={<>…</>}`,
   `description={var}`, `{(item) => <Item/>}`, `onValueChange={…}`, `useCallback`.
   Pakai `{#snippet icon()}`, `{#snippet action()}`, `bind:value`.
2. **Membawa import yang dipakai.** `<Banner>` tanpa import bukan kode yang bisa
   dijalankan.
3. **Semua specifier resolve** lewat `package.json` exports, dan binding
   named-nya ada di modul hasil resolve.
4. **Kode yang tampil = kode yang jalan.** Kalau demo live memakai
   `{#snippet description()}`, snippet tidak boleh menampilkan
   `description={fn}`. Kalau demo live memakai `class="flex items-center gap-2"`,
   snippet tidak boleh memakai class scoped `.sentence-demo`.

Cara menguji:

- Assertion harus membaca **halaman yang dirender**, bukan file sumber. Snippet
  adalah template literal yang menginterpolasi konstanta bersama, jadi regex
  tingkat sumber hanya melihat `${IMPORT_BANNER}`. Render dengan
  `@testing-library/svelte` lalu baca `textContent` dari
  `.component-example-code pre`.
- Referensi implementasi: `tests/{badge,banner,breadcrumbs,button}-audit.test.js`
  dan `tests/autocomplete-interaction.test.js`.

## ATURAN PARITAS HALAMAN

| Aspek | Aturan |
| --- | --- |
| Urutan `<h2>`/`<h3>` | persis, termasuk kapitalisasi. `<h4>` ikut dihitung kalau upstream memakai `####` |
| Jumlah ComponentExample | sama (hero + Usage + Examples) |
| Jumlah PropsTable | sama, **dan setiap target harus ada di registry** |
| Isi demo | judul, teks, dan jumlah kontrol identik dengan `.tsx` upstream |
| Prosa | dikembalikan verbatim, bukan diparafrase |
| Snippet | keempat aturan snippet di atas |

Jebakan yang sudah pernah menggigit:

- **Heading terindentasi.** Upstream kadang menulis `      ### Label Requirement`.
  Regex yang di-anchor di `^##` akan melewatkannya; tiga heading pernah terhapus
  karena ini. Izinkan spasi di depan.
- **`<Banner\b` juga cocok dengan `<Banner.Action>`** — `\b` berada antara `r`
  dan `.`. Pakai `/<Banner[\s>]/`.
- **Slice markup, bukan seluruh file.** Blok `<script>` memuat konstanta kode yang
  juga berisi `<Banner>`, jadi menghitung tag di seluruh file jadi dobel. Mulai
  dari `</script>`.
- **Tidak semua section punya PropsTable.** Cek upstream dulu; PropsTable untuk
  key yang tidak ada di registry merender **tidak ada apa-apa**.
- **Duplikasi responsif itu disengaja** (lihat Breadcrumbs).

## GOTCHAS

- **HMR basi**: setelah edit struktural, hard-reload dulu sebelum menyimpulkan.
- **State ganda**: sebagian doc mendeklarasikan state demo dua kali — di dalam
  `` const code = `...` `` dan di markup live. `replace()` polos mengenai
  keduanya. Cek nomor baris dulu.
- **`bind:this={map[key]}` tidak reaktif.** Pakai `use:` action yang mengisi entry
  di `update()`.
- **Popup ter-portal ke `document.body`.** Test harus query `document`, bukan
  `container`. Tambahkan `afterEach(cleanup)`, kalau tidak popup dari test yang
  sudah unmount bocor ke test berikutnya.
- **Seleksi butuh `pointerdown` lalu `pointerup`**, bukan `click`.
- **Hash router tidak me-reload dokumen.** `goto('#lain')` tetap memasang halaman
  SEBELUMNYA, jadi pengukuran setelahnya adalah halaman lama. Panggil
  `goto('about:blank')` dulu.
- **`page.mouse.move()` tidak melakukan scroll.** Hover elemen di bawah fold tidak
  memicu event pointer, sehingga tooltip terlihat rusak padahal baik-baik saja.
  `scrollIntoViewIfNeeded()` dulu, lalu gerakkan dengan `{ steps: 12 }`.
- **Chromium bawaan Playwright butuh `libasound.so.2`.** Tersedia di
  `/home/dian/.local/chromium-sysroot/root/usr/lib/x86_64-linux-gnu/`; prefix
  perintah dengan
  `LD_LIBRARY_PATH=/home/dian/.local/chromium-sysroot/root/usr/lib/x86_64-linux-gnu:$LD_LIBRARY_PATH`.
- **Jangan menulis ulang file CSS dengan memotong dari satu anchor.** Memotong
  dari `.shell {` sampai EOF pernah menghapus `.topbar`, `.app-icon`,
  `.app-mark`, `.topbar-right`, `.build-badge`, `.drawer-btn-inline` sekaligus.
  Pakai edit bertarget.
- **`npm run catalog` setelah mengubah registry atau doc.**
  `catalog-freshness.test.js` membandingkan `KUMO-COMPONENTS.md` dengan hasil
  generate baru.
- **CSS scoped mengalahkan `app.css`.** Jangan pernah menaruh `width` / `height` /
  `position` di `<style>` komponen untuk bagian shell. Ini yang membuat
  `.no-scrollbar` mati untuk Empty/SidebarContent dan drawer macet di 240px.

## `npm run test:layout` — kapan dijalankan

jsdom tidak menjalankan layout, jadi tidak akan pernah menangkap "halaman lebih
lebar dari HP". Skrip ini menyalakan Vite, mengemudikan Chromium nyata, dan gagal
kalau `scrollWidth` melebihi `clientWidth`. Ia juga gagal pada error runtime,
karena halaman yang throw merender kosong dan kalau tidak akan "lulus".

- Jalankan setelah **setiap edit doc/demo** — terutama perubahan pada baris flex,
  tabel, lebar tetap (`w-[280px]`), atau blok kode di dalam prosa.
- Ia menyebut elemen mana yang bocor, jadi kegagalannya bisa ditindaklanjuti.
- Loop lebih cepat: `ROUTES=button,tooltip WIDTHS=320 npm run test:layout`.
- Resolusi browser: `CHROME_PATH` → Chrome sistem → Chromium bawaan Playwright →
  Chrome yang sudah jalan lewat `CDP_URL` (default `http://127.0.0.1:9222`).
- Lambat (tiap route satu document load penuh, karena hash router tidak remount).
  Jalankan di background sambil mengerjakan hal lain.

## DOKUMEN LAIN

- `KUMO-COMPONENTS.md` — katalog komponen **hasil generate** (semua komponen,
  bentuk import, parts, props, satu contoh). Regenerate dengan `npm run catalog`
  setelah mengubah komponen, doc, atau registry. Jangan diedit manual.
- `KUMO-PORT.md` — **untuk konsumen**: peta API Kumo React → `@dxd/kumo` Svelte.
  Arahkan agent yang *memakai* library ini ke file itu, bukan ke file ini.
- `PORTING-PLAYBOOK.md` — alur porting per komponen, tabel pemetaan bits-ui,
  checklist test, batasan jsdom.
- `src/lib/custom/AGENTS.md` — konvensi komponen (penamaan file, pola compound,
  pola context, file variant).
- `tests/AGENTS.md` — konvensi penulisan test.
