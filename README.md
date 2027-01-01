# @dxd/kumo · Svelte 5

[Menggunakan Kumo di aplikasi](dxd-kumo/AI-GUIDE.md) · [Standar visual](dxd-kumo/DESIGN.md) · [Pola halaman](dxd-kumo/PATTERNS.md) · [Contoh Requirements](dxd-kumo/templates/Requirements.svelte)

## Menyiapkan paket dari repo

Gunakan Node 24.12.x dan npm 11.6.x. Jalankan dari root repo.

```sh
cd dxd-kumo
npm ci
npm run build
npm run test:consumer
npm pack
```

Tes konsumen memerlukan Chromium lokal atau browser Playwright. Atur
`CHROME_PATH` untuk memilih executable. Tes membuat aplikasi sementara dari
tarball, menjalankan contoh dan membersihkan direktori sementara.
Untuk menyimpan demo HTML mandiri dan screenshot pratinjau di Linux,
gunakan `KUMO_PREVIEW_DIR=dist/preview npm run test:consumer`.
Buka dist/preview/standalone.html di browser. Perubahan data hanya ada
dalam memori selama tab terbuka.

## Menghubungkan aplikasi

Pasang tarball hasil build di aplikasi Svelte 5. Dari folder aplikasi yang
memiliki package.json dan dependency langsung @dxd/kumo, jalankan

```sh
node node_modules/@dxd/kumo/setup-ai.mjs --write
```

Tanpa `--write` hanya pratinjau. Perintah menambah bagian Kumo di AGENTS.md
sekali, tanpa mengubah CSS, route, data atau aturan tim. Commit AGENTS.md
di aplikasi. Untuk agent yang tidak memuat AGENTS.md, gunakan isi bagian
tersebut di instruksi proyek. Lanjutkan dengan konfigurasi CSS di AI-GUIDE.

Untuk pengembangan library baca [AGENTS.md](dxd-kumo/AGENTS.md).

## M3 · Navigasi dan aksi

[Petunjuk pemilihan komponen dan contoh kode](dxd-kumo/PATTERNS.md) mencakup
SectionNav, ViewTabs, ActionMenu serta ActivityTimeline. Demo menggunakan
Select untuk pindah kebutuhan. Jalankan ulang setup-ai.mjs --write di aplikasi
lama untuk menambah petunjuk menu tanpa menimpa panduan sebelumnya.

Untuk memeriksa file Svelte di aplikasi, jalankan dari folder aplikasi

```sh
node node_modules/@dxd/kumo/check-navigation.mjs src
```

Laporan menyertakan nama file dan nomor baris. Periksa apakah tombol memang
menjalankan aksi atau dipakai untuk meniru menu. Opsi --strict tersedia
untuk file yang ingin dijaga di CI. Pemeriksaan tidak mengubah kode.

## M4 · Galeri template

`npm run build` dari folder dxd-kumo membangun CSS dan galeri mandiri di
`dist/gallery/index.html`. Buka langsung atau jalankan `npm run preview`
dan buka `/gallery/`. Setelah CSS tersedia, `npm run gallery` cukup untuk
membangun ulang galeri. Jalankan `npm run test:gallery` untuk memeriksa
navigasi, tampilan dan interaksi di Chromium. Gunakan CHROME_PATH jika perlu.

Galeri dibangun dari tarball melalui aplikasi sementara dengan Vite tanpa
alias internal. Galeri HTML, katalog, contoh Svelte, AppShell dan template
ikut didistribusikan dalam paket. Kode di tab Kode Svelte dibaca dari
contoh yang dirender. Contoh memakai data lokal yang direset ketika
berpindah template, membuka tampilan lain atau memuat ulang halaman.

Di aplikasi, jalankan kembali setup-ai.mjs --write setelah upgrade. Perintah
menambahkan petunjuk galeri ke AGENTS.md tanpa menggandakan bagian lama.
Lihat [katalog](dxd-kumo/gallery/catalog.json) dan [kontrak komponen](dxd-kumo/PATTERNS.md).

## M5 · Pengujian regresi visual

Dari dxd-kumo/, jalankan `npm run check:ui` untuk membangun paket dan
memeriksa galeri, acuan visual, interaksi, serta pemasangan di aplikasi.
Lihat [VISUAL.md](dxd-kumo/VISUAL.md) untuk konfigurasi Chromium, cara
membaca laporan HTML dan langkah menguji halaman aplikasi sendiri.

## M6 · CLI

Lihat [panduan inisialisasi](dxd-kumo/INIT.md). Dari dxd-kumo/ yang telah
dibangun, gunakan `node cli/kumo.mjs init ../panel`. Pada aplikasi dengan
paket M6 yang sudah terpasang gunakan `npx @dxd/kumo init --dry-run`.
Jalankan `npm run test:init` untuk memeriksa tarball dan starter.

## M7 · Pemilihan dan pemeriksaan komponen

Dari root aplikasi dengan Kumo M7 gunakan `pnpm exec kumo suggest "aksi per baris"`
dan `pnpm exec kumo check --strict src`. Proyek baru menjalankan pemeriksa
sebelum build. Aplikasi lama dapat menambahkannya ke CI. Lihat
[aturan dan contoh](dxd-kumo/ENFORCEMENT.md), [katalog](dxd-kumo/components.json)
dan [pola](dxd-kumo/patterns.json). Jalankan `npm run test:init` dari folder
library untuk memeriksa proyek hasil CLI.
