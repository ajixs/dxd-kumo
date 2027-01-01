# M5 · Pemeriksaan visual DXD Kumo

## Galeri di repo library

Jalankan dari dxd-kumo/ dengan Node 24.12.x, npm 11.6.x dan Chromium.
Untuk browser Playwright gunakan `npx playwright install chromium`.
Variabel CHROME_PATH dapat menunjuk executable Chromium yang sudah ada.
Untuk mereproduksi acuan awal, gunakan Linux dengan Chromium 158.0.8127.0,
font sistem yang sama dan skala 1. Tes melaporkan perbedaan lingkungan.
Versi browser, font sistem dan OS bisa mengubah rasterisasi.

```sh
npm ci
npm run check:ui
```

Perintah tersebut membangun galeri, membandingkan 40 tampilan, memeriksa
interaksi M4, memasang tarball di proyek sementara dan menguji alat M5
dengan regresi buatan. Untuk membandingkan ulang build yang sama saja,
jalankan `npm run test:visual`. Setelah perubahan sumber, bangun ulang.
Gunakan `npm run test:visual-tools` untuk menguji pemeriksanya sendiri.

Acuan awal dalam visual-baseline/ berasal dari galeri M4 (24cf9dd).
Ini titik awal teknis yang dapat ditinjau, tanpa klaim persetujuan visual
oleh pemilik. Acuan aplikasi konsumen disimpan terpisah di repo aplikasi.

## Menjalankan di aplikasi Svelte 5

Pasang paket Kumo M14 dan Playwright sebagai dependensi langsung aplikasi
(pakai `pnpm add -D playwright` dan `pnpm exec playwright install chromium`
untuk Playwright). Jalankan `node node_modules/@dxd/kumo/setup-ai.mjs --write`
sekali setelah upgrade. Skrip hanya menambahkan instruksi yang belum ada
di AGENTS.md. Buat kumo.visual.mjs di root aplikasi, misalnya untuk server
lokal dengan data uji tetap dan tema dari atribut data-mode.

```js
export default {
  pages: [{
    id: 'tugas', label: 'Daftar tugas',
    url: 'http://localhost:5173/tugas', ready: 'main h1'
  }],
  scope: 'main',
  async prepare(page, {theme}) {
    await page.locator('main h1').waitFor();
    await page.locator('html').evaluate((el, mode) => el.dataset.mode = mode, theme);
  }
};
```

Sesuaikan URL dan ready dengan halaman yang sudah memuat data. Gunakan
prepare untuk memilih tema melalui kontrol aplikasi atau menunggu data uji.
Jika atribut html berbeda, tetapkan themeAttribute ke namanya. Bila tema
dikontrol oleh class atau media query, verifikasi tema di prepare lalu set
themeAttribute ke null. Setiap kasus mendapat konteks browser baru dengan
prefers-color-scheme sesuai tema, locale id-ID, zona waktu Asia/Makassar.
Tandai baris kontrol sejajar dengan data-kumo-row dan kontainer dengan
data-kumo-gutter bila mengikuti aturan default. Atau atur selector rows dan
gutters relatif terhadap scope. Jangan masukkan data pribadi atau produksi
ke tangkapan layar. Tambahkan visual-results/ ke .gitignore aplikasi.

```sh
node node_modules/@dxd/kumo/visual/check.mjs --candidate
# Setelah peninjauan dan penempatan acuan, jalankan tanpa argumen
node node_modules/@dxd/kumo/visual/check.mjs
```

## Meninjau dan mengelola acuan

Setiap run membuat direktori baru di visual-results/. Buka index.html
untuk memilih halaman, ukuran dan tema. Jika piksel berubah, pilih Acuan,
Hasil terbaru atau Perbedaan. Area merah menunjukkan piksel yang berubah.
Lihat results.json untuk otomatisasi, current/ untuk PNG dan geometri,
serta *-diff.png untuk selisih. Perintah biasa keluar dengan kode gagal
jika acuan hilang, render gagal atau satu aturan dilanggar.

Untuk melihat kandidat galeri gunakan `npm run visual:candidate`.
Mode kandidat tidak membandingkan atau menulis ulang acuan. Tinjau
setiap gambar dan temuan, lalu minta persetujuan pemilik desain. Setelah
disetujui, salin pasangan PNG dan JSON yang disetujui dari current/ ke
visual-baseline/ di root proyek yang diuji. Simpan bersama perubahan
terkait di Git. Ulangi perbandingan normal sebelum menggabungkan perubahan.
Jangan memasang perintah kandidat sebagai syarat lulus CI.

## Kriteria dan batas pemeriksaan

- Lebar 1440, 768, 390, 320 px, tinggi viewport 900 px, screenshot seluruh
  halaman pada dua tema. Animasi dimatikan dan font ditunggu.
- Selisih kanal warna di atas 12 dari 255 dihitung. Gagal bila lebih dari
  0,02% piksel berubah atau dimensi PNG berubah. Pergeseran posisi atau
  ukuran elemen yang diukur lebih dari 1 px juga gagal secara independen.
- Gutter mengikuti clamp 16–24 px pada 5% lebar induk. Jarak kontrol minimal
  8 px dengan toleransi pembulatan 0,5 px. Pusat kontrol sebaris harus
  sejajar dalam 2 px. Baris yang membungkus diperiksa jarak vertikalnya.
- Pemeriksaan DOM mencari overflow, pemotongan oleh hidden/clip dan
  tumpang tindih kontrol atau judul dalam scope. Tinjau temuan manual
  untuk pemotongan yang disengaja. Screenshot mencakup area di luar scope.
  Jalankan juga tes interaksi untuk status dialog, menu dan validasi.

## M8 · Hierarki halaman

Pilih scope yang membungkus satu halaman lengkap, termasuk judulnya. Di galeri
gunakan .preview agar judul shell berada di luar pemeriksaan. Saat migrasi
dari M7, scope yang hanya mencakup potongan halaman perlu diperluas.
Pemeriksaan berikut berlaku juga untuk kandidat, tanpa mengganti acuan.

| Kode | Temuan pada h1 sampai h6 yang terlihat |
| --- | --- |
| VH01 | Jumlah h1 berbeda dari satu |
| VH02 | Judul tanpa teks, nama ARIA atau gambar berteks alternatif |
| VH03 | Urutan dimulai di bawah h1 atau melompati tingkat saat masuk subbagian |
| VH04 | Ukuran huruf anak lebih besar dari induk lebih dari 0.5 px |

Judul di dialog dan area aria-hidden dikecualikan. Pemeriksaan ini memakai
DOM dan CSS setelah render, terpisah dari audit statis KUMO01–12. Tinjau
manual nama aksesibel yang bergantung pada aria-labelledby dan judul ARIA.

## M9–M11 · Profil, susunan dan perbandingan beberapa halaman

Template M11 memasang penanda secara otomatis. Untuk aplikasi kustom
gunakan Page dan atribut di PAGE-DESIGN.md. Pasangkan dua rute yang
memiliki peran sama dalam sekali jalan. Contoh konfigurasi berikut memakai
tema sistem dari Playwright. Bila aplikasi memakai data-mode, gunakan prepare
dan themeAttribute sesuai contoh sebelumnya.

```js
export default {
  pages: [
    {id:'tugas',template:'resource-table',density:'compact',url:'http://localhost:5173/tugas',ready:'main tbody tr'},
    {id:'arsip',template:'resource-table',density:'compact',url:'http://localhost:5173/arsip',ready:'main tbody tr'}
  ],
  scope:'main',
  themeAttribute:null,
  gutters:'[data-kumo-frame]'
};
```

Gunakan selector ready yang sesuai jika data bisa kosong. Opsi template
dan density menyatakan ekspektasi, keduanya tidak mengubah tampilan aplikasi.
Tanpa kedua opsi tersebut pemeriksaan tambahan tetap aktif bila data-kumo-frame
ada. Untuk Page kustom, hilangkan template. Opsi template memeriksa area
wajib dari salah satu lima template bawaan.

| Kode | Yang diperiksa |
| --- | --- |
| DN01 | Kepadatan valid dan sesuai konfigurasi, satu frame ketika diminta |
| DN02–03 | Tinggi kontrol bertanda, lebar dan ukuran ikon menu |
| DN04–05 | Padding sel, gap grid dan field, rentang margin bawah header |
| LC01 | Lebar maksimum halaman, field dan preferensi |
| LC02–03 | Jumlah kolom responsif dan lebar panel split atau analysis |
| LC04–05 | Urutan DOM dan posisi vertikal zona, keberadaan area wajib per template |
| VC01 | Nama peran statis dalam huruf kecil, angka dan tanda hubung |
| VC02–03 | Perbedaan gaya dalam satu halaman atau lintas halaman |

Perbandingan VC memakai data-kumo-ui yang sama pada lebar viewport,
rentang kontainer, tema dan density yang sama. Properti meliputi tipografi,
radius, garis, padding, gap, alignment dan tinggi kontrol bertanda.
Warna dan shadow dibandingkan terpisah menurut status disabled, interaksi
aktif atau diam. Jika berbeda, kedua sisi ditandai untuk diperiksa.
Lihat daftar peran pembanding di laporan HTML atau results[].compared
dalam results.json. Daftar kosong berarti belum ada peran sepadan yang
dibandingkan lintas halaman. Cek visual manual tetap perlu untuk keadaan
dinamis, urutan fokus, keterbacaan dan pemilihan jenis wadah.

Di repo paket, setelah build jalankan `npm run test:page-design`. Pengujian
ini mengukur 120 tampilan layar penuh dan menyuntikkan regresi pada halaman
uji sementara. Perbandingan piksel tetap menggunakan 40 acuan galeri Default.

## M14 · Laporan terpadu

Dari root aplikasi jalankan `pnpm exec kumo review src --json` dengan
kumo.visual.mjs serta server uji yang sudah aktif. CLI memeriksa kode dan
mengambil gambar pada semua kombinasi, lalu menggabungkan sumber masalah,
saran dan halaman terdampak dalam index.html dan review.json. Perintah
visual/check.mjs tetap tersedia untuk pemeriksaan browser saja. Rincian
status dan penanganan saran ada di UX-REVIEW.md. Setiap halaman harus
disiapkan dalam keadaan stabil sebelum pengambilan gambar. Jangan menjalankan
aksi berisiko pada data nyata untuk menyiapkan sebuah kasus.
