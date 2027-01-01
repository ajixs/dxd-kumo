# AGENTS.md — Kumo Svelte

**Membangun aplikasi dengan Kumo?** Mulai dari [AI-GUIDE.md](AI-GUIDE.md).
Aturan pemeliharaan library di bawah hanya berlaku saat mengedit library.

Panduan untuk agent yang bekerja di repo ini. Isinya: apa saja yang ada, cara
memakainya, dan cara memverifikasi bahwa semuanya benar.

Dokumen ini **hanya memuat yang sudah final**. Bagian per komponen di bawah
adalah API yang sudah terpasang dan diuji; pakai apa adanya.

## APA ISI REPO INI

Komponen UI Svelte 5 (runes) di atas bits-ui, dipaketkan sebagai `@dxd/kumo`.

| Folder | Isi |
| --- | --- |
| `dxd-kumo/` | Paketnya. Ini satu-satunya yang diedit. |
| `original/` | Salinan dokumen acuan untuk perbandingan tampilan. **READ-ONLY.** |

`original/` di-gitignore, jadi tidak ada baseline git untuknya. Anggap
"jangan diubah" sebagai konvensi, bukan sesuatu yang ditegakkan repo.

## ATURAN KERJA

1. **Jangan pernah mengubah `original/`.** Bukan perbaikan typo, bukan rapikan
   format. Itu acuan pembanding.
2. **Setiap komponen harus punya entri di `component-registry.js`.** Key yang
   hilang membuat `PropsTable` merender kotak kosong tanpa error apa pun.
3. **Verifikasi di browser, bukan hanya vitest.** jsdom tidak menjalankan CSS
   dan tidak menangkap kegagalan render yang senyap.
4. **Setiap snippet di dokumen harus bisa di-copy-paste dan langsung jalan.**
   Ini aturan yang paling sering dilanggar. Lihat "Aturan snippet".
5. **Jangan sebut sesuatu selesai hanya karena test hijau.** Beberapa bug di repo
   ini lolos dari test. Lihat "Jebakan".
6. **Atribut styling adalah `class`, bukan `className`.** Registry dan snippet
   harus konsisten. Menambah komponen baru berarti menambah dukungan `class`,
   lalu memasukkannya ke `tests/class-prop.test.js`.

## DI MANA SESUATU BERADA

| Kebutuhan | Path |
| --- | --- |
| Implementasi komponen | `src/lib/custom/*.svelte` (241 file) |
| Compound namespace | `src/lib/custom/<name>-compound.js` |
| Helper variant | `src/lib/custom/<name>-variants.js` |
| Barrel + entry point per komponen | `src/lib/components/*.js` (53 file) |
| Halaman dokumen (hash route) | `src/lib/docs/*Doc.svelte` (69 file) |
| Komponen pendukung dokumen | `src/lib/docs/*.svelte` (ComponentExample, Snippet, PropsTable, ColorTokenReference, …) |
| Sumber props tiap halaman | `src/lib/docs/component-registry.js` (166 key) |
| Test | `tests/*.test.js` (163 file) |
| Snippet hasil tempel (fixture) | `tests/fixtures/pasted/*.svelte` (69, hasil generate) |
| Token warna | `src/tokens.css` |
| Daftar token (hasil generate) | `src/lib/docs/color-tokens.js` |
| CSS shell dokumen | `src/app.css` |
| CSS binding komponen | `src/lib/styles/binding.css` |

## PERINTAH

Jalankan dari `dxd-kumo/`, bukan dari root repo.

```bash
npx vitest run            # suite penuh. jsdom saja — tanpa layout, tanpa CSS.
npx vitest run --changed  # hanya test yang terpengaruh edit-mu (~13s vs ~60s)
npx vitest run tests/x.test.js
npm run build             # wajib lulus sebelum menyebut selesai
npm run dev               # http://localhost:5173/  (hash route: /#button)
npm run test:layout       # browser nyata: route × 320/390/1280px (set WIDTHS untuk lebih)
npm run catalog           # regenerate KUMO-COMPONENTS.md
npm run catalog:map       # regenerate COMPONENT-MAP.md (nama komponen → file)
npm run catalog:tokens    # regenerate src/lib/docs/color-tokens.js
npm run catalog:snippets  # regenerate tests/fixtures/pasted/*.svelte
npm run check:tokens      # gagal kalau daftar token basi
npm run build:styles      # compile dist/styles/standalone.css
npm run check:styles      # gagal kalau bundle style basi
```

### Catatan Windows

Repo ini sejak Nov 2026 juga dikembangkan di Windows. Tiga hal yang berbeda dari
host Linux aslinya:

- **Node 24.12.x wajib.** `.npmrc` memakai `engine-strict=true`, jadi versi lain
  ditolak mentah-mentah saat `npm ci`. Jangan turunkan versinya untuk "sementara".
- **Zona waktu dipaku ke UTC** oleh `tests/global-setup.js`. Banyak test
  menurunkan tanggal kalender dengan `toISOString()`, dan di mesin UTC+7 itu
  menggeser setiap tanggal sehari. `test.env` di `vitest.config.js` **tidak**
  cukup: pada pool `vmThreads` nilainya hanya masuk sandbox dan tidak pernah
  dibaca implementasi `Date`.
- **`test:layout` memakai Chrome sistem** kalau ada — Windows (Program Files,
  x86, LocalAppData) dan Linux (path lama). Set `CHROME_PATH` untuk menunjuk
  binary lain.

---

# CARA MEMAKAI PAKET

## Pasang

```bash
npm install @dxd/kumo
```

## Impor

Dua bentuk, keduanya sah:

```js
// Barrel — satu impor untuk banyak komponen
import { Button, Badge, Banner } from '@dxd/kumo';

// Granular — hanya mengambil yang dipakai
import { Button } from '@dxd/kumo/components/button';
```

**Entry point mengekspor named binding, bukan default.** Menulis
`import Badge from '@dxd/kumo/components/badge'` menghasilkan `undefined`.
Selalu pakai `{ Badge }`.

## Style

Ada dua entry point. Pilih sesuai toolchain-mu.

| Export | File | Untuk siapa |
| --- | --- | --- |
| `@dxd/kumo/styles` / `styles/tailwind` | `src/lib/styles/tailwind.css` | Pengguna Tailwind. Token + binding. **Tidak** mengimpor Tailwind — app yang mengimpor. |
| `@dxd/kumo/styles/standalone` | `dist/styles/standalone.css` (**hasil build**) | Tanpa Tailwind. Pre-compiled: utilities + token + binding, semua resolved. |

**Dengan Tailwind.** Urutannya penting: Tailwind dulu, lalu Kumo, supaya token
terdaftar sebagai theme value sebelum utility di-generate.

```css
@import "tailwindcss";
@import "@dxd/kumo/styles/tailwind";
```

**Tanpa Tailwind.**

```css
@import "@dxd/kumo/styles/standalone";
```

Catatan build:

- `standalone.css` mengimpor `tailwindcss` sendiri, lalu token, lalu binding,
  ditambah `@source` untuk `src/lib/custom/**/*.svelte` dan `**/*.js`. Tanpa
  `@source`, hasil compile hanya berisi token tanpa satu pun utility.
- `scripts/build-styles.mjs` mengompilasi `standalone.css` →
  `dist/styles/standalone.css`. `compile()` saja tidak cukup: ia hanya
  memperluas CSS dan tidak memindai kandidat. Harus ditambah
  `new Scanner(...).scan()` dari `@tailwindcss/oxide`, lalu kandidatnya dioper
  ke `compile()`.
- `vite build` mengosongkan `dist/`, karena itu urutan `npm run build` adalah
  `vite build && node scripts/build-styles.mjs`. Dibalik, CSS-nya terhapus.
- `dist/` di-gitignore, jadi `tests/standalone-styles.test.js` membangun sendiri
  kalau file belum ada — clone bersih tetap bisa jalan.

## Aturan penulisan impor di dokumen

- Setiap specifier `@dxd/kumo…` di dokumen harus benar-benar resolve lewat
  `package.json` exports plus filesystem. Dijaga
  `tests/installation-doc-imports.test.js`.
- Jangan menulis `@source … @dxd/kumo/dist`. Paket ini mengekspor `src/`.
- `cn` dan `safeRandomId` diekspor dari barrel, jadi bisa diimpor langsung:

```js
import { cn, safeRandomId } from '@dxd/kumo';
```

## Pakai internal

Paket ini **belum ada di npm registry**, jadi `npm install @dxd/kumo` akan gagal.
Untuk pemakaian internal ada tiga cara. Dua di antaranya sudah diuji dengan
memasang ke proyek Svelte baru dan me-render komponennya di browser.

**A. Dari folder — untuk kerja berdampingan.**

```bash
npm install /path/ke/dxd-kumo svelte@^5
```

npm membuat **symlink**, bukan menyalin. Konsekuensinya:

- `files` diabaikan sepenuhnya. Konsumen melihat seluruh repo: `tests/`,
  `scripts/`, bahkan `node_modules/` paket ini.
- Edit di repo langsung terlihat di konsumen, tanpa install ulang. Ini yang
  membuatnya enak untuk kerja berdampingan.
- `dist/` **wajib sudah dibangun** kalau konsumen memakai
  `@dxd/kumo/styles/standalone`. Jalankan `npm run build` sekali.

**B. Dari tarball — untuk versi yang dibekukan.**

```bash
cd dxd-kumo && npm run build && npm pack     # menghasilkan dxd-kumo-0.1.0.tgz
cd /path/ke/konsumen && npm install /path/ke/dxd-kumo-0.1.0.tgz svelte@^5
```

Ini menghormati `files`: yang terpasang hanya `src/`, `dist/`, `package.json`, dan
dua AGENTS. Terukur 400 file / 1,4 MB. Tidak ikut: `tests/`, `scripts/`, halaman
dokumen. Cocok kalau ingin perilaku yang sama dengan rilis nanti.

**C. Dari git** — butuh remote. Repo ini belum punya, jadi belum bisa dipakai:

```bash
npm install git+ssh://git@host/team/dxd-kumo.git#v0.1.0
```

### Yang wajib ada di app konsumen

**Tailwind.** Urutannya penting, dan `@source` tidak boleh lupa:

```css
@import "tailwindcss";
@import "@dxd/kumo/styles";
@source "../node_modules/@dxd/kumo/src/lib/custom/**/*.{js,svelte}";
```

Tanpa `@source`, Tailwind hanya meng-generate utilitas milik app sendiri.
Terukur: **12,75 kB** CSS tanpa `@source` dan komponen tampil tanpa gaya;
**143,91 kB** dengan `@source` dan semuanya bergaya.

**Tanpa Tailwind.** Pakai `@dxd/kumo/styles/standalone` saja, tapi `dist/` harus
sudah dibangun.

### Kalau mengubah kode paket

Metode A memakai symlink, jadi perubahan `.svelte` langsung terbaca. Tapi kalau
yang berubah adalah `src/tokens.css` atau apa pun yang memengaruhi CSS, konsumen
perlu build ulang CSS-nya sendiri. Untuk metode B, `npm pack` ulang lalu install
lagi.

---

## Publikasi

Paket ini bisa di-publish. Empat hal yang membuatnya begitu, dan alasannya:

| Hal | Nilai sekarang | Kenapa |
| --- | --- | --- |
| `private` | tidak ada | `private: true` membuat npm menolak publish |
| `peerDependencies` | `svelte: ^5.0.0` | Tanpa ini konsumen bisa punya dua salinan Svelte. Gejalanya bukan error, tapi context tidak terbaca dan `$state` diam |
| `kumo-svelte` | `devDependencies` | Itu CLI untuk memasang block. Kalau jadi `dependency`, setiap pemakai komponen ikut mengunduhnya |
| `files` | allowlist | Tanpa ini `npm pack` mengirim 1057 file / 8,2 MB, termasuk 354 fixture test dan seluruh halaman dokumen |

Sesudah allowlist: **400 file / 1,4 MB**. Dijaga
`tests/package-publishable.test.js`, yang juga memastikan `prepublishOnly`
menjalankan build — `exports["./styles/standalone"]` menunjuk ke
`dist/styles/standalone.css` yang tidak ada di git.

`files` harus memuat **`src/lib/docs/code-highlighter.js`**. Itu satu-satunya file
di luar pohon komponen yang dibutuhkan API publik, karena
`CodeHighlighted.svelte` mengimpornya. Menambah folder `src/lib/docs` secara utuh
akan mengirim semua halaman dokumen; menghapusnya akan memutus `CodeHighlighted`.

**`@source` wajib ditulis konsumen.** Dengan Tailwind, app konsumen harus
memindai sumber Kumo:

```css
@source "../node_modules/@dxd/kumo/src/lib/custom/**/*.{js,svelte}";
```

Tanpa baris itu Tailwind hanya meng-generate utilitas milik app sendiri. Terukur:
**12,75 kB** CSS tanpa `@source`, **143,91 kB** dengan `@source` — dan di 12,75 kB
itu setiap komponen Kumo tampil tanpa gaya.

Sebelum menyebut rilis siap, uji paketnya sungguhan:

```bash
npm pack
# lalu di proyek Svelte kosong:
npm install ./dxd-kumo-0.1.0.tgz svelte@^5 vite@^6 @sveltejs/vite-plugin-svelte@^5
```

Yang harus benar: hanya **satu** salinan `svelte`, `kumo-svelte` **tidak**
terpasang, impor barrel + granular + compound semuanya resolve, dan kedua jalur
style (`@dxd/kumo/styles` dengan Tailwind, `@dxd/kumo/styles/standalone` tanpa
Tailwind) menghasilkan komponen bergaya.

---

# KOMPONEN

Semua komponen menerima `class` untuk styling tambahan dan meneruskan atribut
lain lewat `...rest`. Konten memakai `children` (snippet default). Ikon dan
render slot memakai `{#snippet}`.

**Selalu pakai `class`, jangan `className`.** Sebagian besar komponen masih
menerima `className` demi kompatibilitas, tapi jangan pernah menuliskannya di
snippet. Kalau `className` jatuh ke `...rest`, ia berubah jadi atribut HTML
literal `classname` dan CSS-nya tidak pernah dipakai. Dijaga
`tests/class-prop.test.js`, yang merender tiap komponen dengan class penanda dan
memastikan penanda itu benar-benar masuk ke DOM.

## Daftar komponen

API lengkap tiap komponen ada di **[`AGENTS-KOMPONEN.md`](AGENTS-KOMPONEN.md)**.
Berkas itu dipisah supaya `AGENTS.md` tetap di bawah batas ukuran instruksi;
kalau butuh prop atau contoh satu komponen, buka ke sana.

| Komponen | Untuk apa | Halaman |
| --- | --- | --- |
| `Autocomplete` | Input dengan daftar saran | `#autocomplete` |
| `Badge` | Label status kecil | `#badge` |
| `Banner` | Kotak pesan dengan ikon dan aksi | `#banner` |
| `Breadcrumbs` | Jejak navigasi | `#breadcrumbs` |
| `BubbleMap` | Peta dengan gelembung pada koordinat | `#charts/maps` |
| `ChoroplethMap` | Peta dengan wilayah diwarnai nilai | `#charts/maps` |
| `Button`, `LinkButton` | Tombol aksi dan tautan berbentuk tombol | `#button` |
| `ButtonGroup` | Menggabungkan tombol jadi satu kontrol (split button) | `#button-group` |
| `Chart` | Root ECharts wrapper | `#charts/custom` |
| `ChartLegend` | Entri legenda seri chart | `#charts` |
| `Checkbox` | Kotak centang, tunggal dan bergrup | `#checkbox` |
| `ClipboardText` | Teks read-only dengan tombol salin | `#clipboard-text` |
| `CloudflareLogo` | Logo Cloudflare, glyph atau penuh | `#cloudflare-logo` |
| `Code` | Tampilan kode polos tanpa highlighting (deprecated) | `#code` |
| `CodeHighlighted` | Blok kode dengan syntax highlighting | `#code-highlighted` |
| `Collapsible` | Disclosure dengan animasi tinggi | `#collapsible` |
| `Combobox` | Dropdown yang bisa dicari, tunggal atau ganda | `#combobox` |
| `CommandPalette` | Dialog pencarian dengan navigasi keyboard | `#command-palette` |
| `DatePicker` | Kalender satu tanggal, banyak tanggal, rentang | `#date-picker` |
| `DeleteResource` | Dialog konfirmasi hapus dengan ketik-nama | `#blocks/delete-resource` |
| `Dialog` | Modal dengan backdrop dan focus trap | `#dialog` |
| `DropdownMenu` | Menu konteks dengan submenu dan checkbox | `#dropdown` |
| `Empty` | Keadaan kosong: ikon, judul, perintah, aksi | `#empty` |
| `Field` | Pembungkus kontrol: label, deskripsi, error | `#field` |
| `Flow` | Diagram alur dengan konektor otomatis dan pan | `#flow` |
| `GlobeMap` | Bumi 3D dengan marker | `#charts/maps` |
| `Grid` | Tata letak kolom responsif, dengan `GridItem` | `#grid` |
| `Icon` | Ikon Phosphor lokal tanpa dependensi | `#icon` |
| `InlineCopyText` | Kontrol salin ringkas untuk ID dan nilai pendek | `#inline-copy-text` |
| `Input` | Input teks dengan label, deskripsi, dan error | `#input` |
| `InputArea` | Textarea dengan auto-resize | `#input-area` |
| `InputGroup` | Input dengan addon, tombol, dan suffix | `#input-group` |
| `Label` | Caption form dengan penanda opsional dan tooltip | `#label` |
| `LayerCard` | Kartu satu lapis atau berlapis (Secondary + Primary) | `#layer-card` |
| `LayerDialog` | Dialog dengan aturan komposisi dan sheet mobile | `#layer-dialog` |
| `Link` | Tautan teks dengan varian inline, current, plain | `#link` |
| `Loader` | Spinner untuk proses yang sedang berjalan | `#loader` |
| `Meter` | Bar nilai terukur dalam rentang tertentu | `#meter` |
| `PageHeader` | Header halaman: breadcrumbs, judul, tab, aksi | `#blocks/page-header` |
| `Pagination` | Navigasi halaman dengan info rentang dan ukuran halaman | `#pagination` |
| `Popover` | Panel mengambang dengan panah dan judul | `#popover` |
| `PoweredByCloudflare` | Badge "Powered by Cloudflare" | `#cloudflare-logo` |
| `Radio` | Pilihan eksklusif, termasuk tampilan kartu dan segmented | `#radio` |
| `ResourceList` | Layout halaman daftar resource dengan sidebar | `#blocks/resource-list` |
| `SankeyChart` | Diagram aliran node dan link | `#charts/sankey` |
| `Select` | Dropdown pilihan tunggal atau ganda | `#select` |
| `SensitiveInput` | Input nilai rahasia: tersamar, bisa dibuka dan disalin | `#sensitive-input` |
| `Sidebar` | Panel navigasi dengan collapse, resize, dan sheet mobile | `#sidebar` |
| `SkeletonLine` | Placeholder shimmer untuk konten yang dimuat | `#skeleton-line` |
| `Slider` | Slider satu nilai atau rentang | `#slider` |
| `Surface` | Kartu satu lapis (deprecated, pakai `LayerCard`) | `#surface` |
| `Switch` | Sakelar nyala/mati | `#switch` |
| `Tabs` | Tab bar dengan indicator bergeser | `#tabs` |
| `Text` | Tipografi: heading, body, mono, warna semantik | `#text` |
| `Table` | Tabel semantik dengan seleksi baris dan kolom sticky | `#table` |
| `TableOfContents` | Navigasi "on this page" dengan item aktif | `#table-of-contents` |
| `TagInput` | Input berisi banyak nilai sebagai chip | `#tag-input` |
| `TimeseriesChart` | Grafik deret waktu dengan marker dan threshold | `#charts/timeseries` |
| `Toast` | Notifikasi pojok layar lewat manager | `#toast` |
| `Toolbar` | Deretan kontrol bergabung dengan navigasi panah | `#toolbar` |
| `Tooltip` | Keterangan saat hover atau fokus | `#tooltip` |

Komponen lain yang sudah ada di paket tapi belum masuk daftar di atas: lihat
`KUMO-COMPONENTS.md` (katalog hasil generate, memuat semua komponen beserta props
dan satu contoh).

## Halaman tanpa komponen

`src/lib/docs/StubDoc.svelte` adalah **fallback router**, bukan komponen. Kalau
slug di hash tidak ada di map `PAGES` milik `src/App.svelte`, halaman itu
merender `StubDoc` yang menampilkan judul dari slug plus catatan "belum di-port".

Tidak ada komponen `Stub` di paket ini, dan tidak ada di `original/`. Jangan
menambahkan entri registry untuknya.

Label judulnya diturunkan dari slug: prefix `charts/` atau `blocks/` dibuang,
dash dipecah, tiap kata dikapitalkan. Kalau hasilnya kosong, ia jatuh ke slug
mentah lalu ke "Documentation". Ini penting: slug grup seperti `blocks/` pernah
menghasilkan `<h1></h1>` — heading tanpa nama aksesibel.

---

# TOKEN WARNA

Sumber tunggal: `src/tokens.css`. Total **64 token** — 16 text, 24 core,
10 primitive, 14 component.

Pakai lewat utility biasa:

```svelte
<div class="bg-kumo-base text-kumo-default ring-kumo-line">…</div>
```

Aturan:

- **`@theme static` pada blok primitive wajib.** Tailwind v4 membuang variabel
  `@theme` yang tidak direferensikan utility mana pun. Tanpa `static`,
  `--color-kumo-neutral-450` resolve ke kosong dan `bg-kumo-neutral-450` mati.
- **`color-scheme: light` di `:root`, `dark` hanya di `[data-mode='dark']`.**
  Menulis `light dark` membuat browser mengikuti preferensi OS, sehingga
  scrollbar native jadi gelap di atas kanvas hampir putih. `app.css` dan
  `tokens.css` harus sama.
- **Jangan mereferensikan token yang tidak dideklarasikan.**
  `var(--text-color-kumo-muted, #666)` tampak aman, tapi token itu tidak ada,
  jadi fallback-nya yang diam-diam terpakai.
- Daftar token di `src/lib/docs/color-tokens.js` **digenerate** oleh
  `scripts/generate-color-tokens.mjs`. Jangan edit manual; jalankan
  `npm run catalog:tokens`.

## Menampilkan token di dokumen

- Nilai dibaca saat runtime dengan `getComputedStyle`, bukan hard-coded, supaya
  swatch ikut mode dan override tema.
- `ColorTokenReference.svelte` menyampel dua mode dengan menulis `data-mode`,
  membaca, lalu mengembalikannya. **Wajib `observer.disconnect()` selama
  sampling** — observer memantau `data-mode`, jadi tanpa disconnect ia memicu
  dirinya sendiri tanpa henti dan route-nya menggantung.
- Nama utility dibentuk `text-kumo-<x>` / `bg-kumo-<x>`. Menulis `text-<x>`
  membuat semua lookup kosong dan halaman merender 0 token.
- Deteksi grup komponen bekerja pada nama tanpa prefix: `bg-kumo-badge-red` →
  grup `badge`. Memecah nama utility mentah menghasilkan `bg` dan grup hilang.
- `TokenGrid` merender **kartu per token berisi Light DAN Dark**, grid 2 kolom.
  Bukan satu swatch mode aktif.
- Ikon memakai `<Icon name="warning-fill" size="1em" />`.

---

# ATURAN SNIPPET

Setiap snippet di halaman dokumen harus bisa di-copy-paste ke file `.svelte`
baru dan langsung jalan. Snippet baru benar kalau **keempatnya** terpenuhi:

1. **Svelte yang valid dan idiomatik.** Konten dan slot memakai
   `{#snippet nama()}…{/snippet}`, binding dua arah memakai `bind:value`, kelas
   memakai `class`, bukan `className`. Jangan menuliskan fungsi sebagai nilai
   atribut.
2. **Membawa import yang dipakai.** `<Banner>` tanpa import bukan kode yang bisa
   dijalankan. Bungkus dalam blok `<script>` berisi persis yang dipakai.
3. **Semua specifier resolve** lewat `package.json` exports, dan binding
   named-nya ada di modul hasil resolve.
4. **Kode yang tampil = kode yang jalan.** Kalau demo live memakai
   `{#snippet description()}`, snippet tidak boleh menampilkan bentuk lain. Kalau
   demo live memakai `class="flex items-center gap-2"`, snippet tidak boleh
   memakai class scoped seperti `.sentence-demo`.

Contoh snippet yang benar:

```svelte
<script>
  import { Button, Icon } from '@dxd/kumo';
</script>

{#snippet plusIcon()}
  <Icon name="plus" size={16} />
{/snippet}

<Button variant="secondary" icon={plusIcon}>Create Worker</Button>
```

## Alat untuk mengerjakan snippet

Dua skrip, dipakai sebelum menyentuh halaman:

```bash
# Apa saja yang masih fragmen, dan apa yang dibutuhkannya
node scripts/analyse-snippet-fragments.mjs
node scripts/analyse-snippet-fragments.mjs SelectDoc RadioDoc   # halaman tertentu

# Buktikan satu halaman benar-benar bisa di-copy-paste
DOC=SelectDoc npx vitest run tests/snippet-verify.test.js
```

`analyse-snippet-fragments.mjs` hanya membaca. Ia melaporkan, per halaman, tiap
snippet yang masih markup telanjang, plus komponen yang perlu diimpor, variabel
yang perlu dideklarasikan, dan identifier bebas yang perlu dicek manusia. Angka
`fragmen` adalah backlog, bukan regresi.

`snippet-verify.test.js` adalah bukti terkuat. Ia membaca teks snippet **persis
seperti tampil di halaman**, menulisnya ke file `.svelte` nyata, lalu
merender-nya. Lulus berarti pembaca benar-benar bisa menempelkannya. Ia menulis
ke `tests/.snippet-tmp/<Doc>/` yang dibersihkan tiap jalan, jadi beberapa
halaman bisa diverifikasi bersamaan.

Beberapa pola memang butuh dua file, misalnya apa pun yang memanggil context
hook seperti `useSidebar()`: Svelte membaca context saat komponen
diinisialisasi, jadi snippet yang didefinisikan di file yang sama dengan
provider-nya menutup context yang salah. Tandai pemisahnya dengan baris
`// File: Nama.svelte` sebelum tiap file; verifier menulis semuanya lalu
merender bagian terakhir.

Cara menguji, dari yang paling lemah ke paling kuat:

1. **Baca halaman yang dirender**, bukan file sumber. Snippet adalah template
   literal yang menginterpolasi konstanta bersama, jadi regex tingkat sumber
   hanya melihat `${IMPORT_BUTTON}`. Render dokumen dengan
   `@testing-library/svelte`, lalu baca `textContent` dari
   `.component-example-code pre`.

2. **Compile tiap snippet.** Menangkap sintaks yang salah, tapi **tidak**
   menangkap import yang hilang: snippet tanpa blok `<script>` tetap compile,
   lalu gagal saat render dengan `X is not defined`.

3. **Tempel lalu render.** Ini satu-satunya cara yang membuktikan klaim
   "bisa di-copy-paste". Ambil string persis dari panel kode, tulis ke file
   `.svelte` kosong, import, render.

```bash
npm run catalog:snippets   # regenerate tests/fixtures/pasted/*.svelte
```

`scripts/gen-pasted-snippets.mjs` mengekstrak snippet dari dokumen (termasuk
modul snippet bersama dan alias seperti `const heroCode = demoSnippet`) lalu
menuliskannya sebagai file nyata. `tests/doc-snippet-paste.test.js` mengimpor
file itu dan merender-nya, memeriksa jumlah elemen, `role`, `aria-label`, dan
nama aksesibel tiap kontrol.

Jalankan ulang `npm run catalog:snippets` setiap kali snippet dokumen berubah;
test-nya gagal kalau fixture basi.

Test acuan yang sudah memakai ketiga lapis:
`tests/doc-snippet-paste.test.js`, `tests/button-group-audit.test.js`,
`tests/{badge,banner,breadcrumbs,button}-audit.test.js`, dan
`tests/autocomplete-interaction.test.js`.

# ATURAN PARITAS HALAMAN

Saat membandingkan halaman dokumen dengan acuan di `original/`:

| Aspek | Aturan |
| --- | --- |
| Urutan `<h2>`/`<h3>` | persis, termasuk kapitalisasi. `<h4>` ikut dihitung |
| Jumlah ComponentExample | sama (hero + Usage + Examples) |
| Jumlah PropsTable | sama, **dan setiap target harus ada di registry** |
| Isi demo | judul, teks, dan jumlah kontrol identik |
| Prosa | disalin apa adanya, bukan diparafrase |
| `<h1>` | **tidak** termasuk kontrak. Enam halaman upstream memakai nama komponen sebagai judul; di sini ditulis dengan spasi. Lihat `tests/page-title-casing.test.js` |
| Snippet | keempat aturan snippet di atas |

Jebakan yang sudah pernah menggigit:

- **Heading terindentasi.** Acuan kadang menulis `      ### Label Requirement`
  dengan spasi di depan. Regex yang di-anchor di `^##` akan melewatkannya.
  Izinkan spasi di depan.
- **`<Banner\b` juga cocok dengan `<Banner.Action>`** — `\b` berada antara `r`
  dan `.`. Pakai `/<Banner[\s>]/`.
- **Slice markup, bukan seluruh file.** Blok `<script>` memuat konstanta kode yang
  juga berisi `<Banner>`, jadi menghitung tag di seluruh file jadi dobel. Mulai
  dari `</script>`.
- **Tidak semua section punya PropsTable.** Cek acuan dulu; PropsTable untuk key
  yang tidak ada di registry merender **tidak ada apa-apa**.

---

# JEBAKAN

## Svelte

- **HMR basi.** Setelah edit struktural, hard-reload dulu sebelum menyimpulkan.
- **State ganda.** Sebagian doc mendeklarasikan state demo dua kali — di dalam
  `` const code = `...` `` dan di markup live. `replace()` polos mengenai
  keduanya. Cek nomor baris dulu.
- **`bind:this={map[key]}` tidak reaktif.** Pakai `use:` action yang mengisi entry
  di `update()`.
- **CSS scoped mengalahkan `app.css`.** Jangan pernah menaruh `width` / `height` /
  `position` di `<style>` komponen untuk bagian shell. Ini juga yang membuat
  `.no-scrollbar` mati untuk Empty dan SidebarContent, dan drawer macet di 240px.
- **Jangan menulis ulang file CSS dengan memotong dari satu anchor.** Memotong
  dari `.shell {` sampai EOF pernah menghapus `.topbar`, `.app-icon`,
  `.app-mark`, `.topbar-right`, `.build-badge`, `.drawer-btn-inline` sekaligus.
  Pakai edit bertarget.

## bits-ui

- **Popup ter-portal ke `document.body`.** Test harus query `document`, bukan
  `container`. Tambahkan `afterEach(cleanup)`, kalau tidak popup dari test yang
  sudah unmount bocor ke test berikutnya.
- **Seleksi butuh `pointerdown` lalu `pointerup`**, bukan `click`.
- **`data-selected` hanya dirender saat true** (`undefined` saat false), karena
  varian Tailwind mencocokkan keberadaan atribut.
- **bits-ui menulis inline style pada popup** (`display: flex`,
  `min-width: max-content`). Inline style mengalahkan class, jadi `hidden` tidak
  berpengaruh. Pakai atribut data plus aturan `!important` di `binding.css`.

## Verifikasi di browser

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

## Dokumen

- **`npm run catalog` setelah mengubah registry atau doc.**
  `catalog-freshness.test.js` membandingkan `KUMO-COMPONENTS.md` dengan hasil
  generate baru.
- **`npm run catalog:tokens` setelah mengubah `src/tokens.css`.**
  `tests/colors-doc.test.js` gagal kalau daftarnya basi.
- **`original/` bisa tidak ada.** Folder itu di-gitignore, jadi clone bersih dan
  salinan proyek tanpa folder itu tidak memilikinya. Jangan pernah menulis path
  absolut ke `original/`; pakai helper di `tests/upstream.js`:

  ```js
  import { readUpstream, hasUpstream, upstreamPath, hasOriginal } from './upstream.js';

  const UPSTREAM = readUpstream('packages/kumo/src/components/surface/surface.tsx');

  it.skipIf(!UPSTREAM)('matches upstream', () => {
    expect(UPSTREAM).toContain('…');
  });
  ```

  `readUpstream()` mengembalikan **isi file** atau `null`; `hasUpstream()` untuk
  cek folder; `upstreamPath()` hanya kalau benar-benar butuh path-nya. Test yang
  butuh acuan diberi `skipIf`, jadi tanpa `original/` hasilnya "di-skip" yang
  jujur, bukan gagal ENOENT. Dijaga `tests/upstream-optional.test.js`.

## `npm run test:layout`

jsdom tidak menjalankan layout, jadi tidak akan menangkap "halaman lebih lebar
dari HP". Skrip ini menyalakan Vite, mengemudikan Chromium nyata, dan gagal kalau
`scrollWidth` melebihi `clientWidth`. Ia juga gagal pada error runtime, karena
halaman yang throw merender kosong dan kalau tidak akan "lulus".

- Jalankan setelah setiap edit doc/demo — terutama perubahan pada baris flex,
  tabel, lebar tetap (`w-[280px]`), atau blok kode di dalam prosa.
- Ia menyebut elemen mana yang bocor, jadi kegagalannya bisa ditindaklanjuti.
- Loop lebih cepat: `ROUTES=button,tooltip WIDTHS=320 npm run test:layout`.
- Resolusi browser: `CHROME_PATH` → Chrome sistem → Chromium bawaan Playwright →
  Chrome yang sudah jalan lewat `CDP_URL` (default `http://127.0.0.1:9222`).
- Lambat (tiap route satu document load penuh, karena hash router tidak remount).
  Jalankan di background sambil mengerjakan hal lain.

---

# DOKUMEN LAIN

- `KUMO-COMPONENTS.md` — katalog komponen **hasil generate** (semua komponen,
  bentuk import, parts, props, satu contoh). Regenerate dengan `npm run catalog`
  setelah mengubah komponen, doc, atau registry. Jangan diedit manual.
- `COMPONENT-MAP.md` — peta **komponen → file**: barrel, implementasi, part
  internal, halaman docs, test, dan route. Regenerate dengan `npm run catalog:map`.
  Jangan diedit manual.
- `KUMO-PORT.md` — peta API untuk konsumen yang memakai library ini.
- `PORTING-PLAYBOOK.md` — alur porting per komponen, tabel pemetaan bits-ui,
  checklist test, batasan jsdom.
- `src/lib/custom/AGENTS.md` — konvensi komponen (penamaan file, pola compound,
  pola context, file variant).
- `tests/AGENTS.md` — konvensi penulisan test.

## M8 · Rencana halaman

Ikuti VISUAL-HIERARCHY.md sebelum mengubah halaman. Sesuaikan hasil
`node cli/kumo.mjs plan requirements --json` dengan template dan tujuan.

## M9–M11 · Profil, komposisi dan konsistensi

Baca PAGE-DESIGN.md. Nilai profil dan breakpoint untuk CLI serta pemeriksa
ada di templates/design.mjs. Jaga kesesuaiannya dengan templates/page.css.
Uji semua profil dengan npm run check:ui dan starter dengan npm run test:init.

## M12–M14 · Interaksi dan tinjauan

Baca UX-REVIEW.md. Jalankan npm run test:interactions setelah membangun
galeri dan npm run review:ui untuk temuan kode dan hasil render gabungan.
Keduanya termasuk npm run check:ui. Pertahankan acuan yang sudah disetujui.
