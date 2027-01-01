# Mulai di sini · aplikasi Svelte 5

Sebelum coding, baca [VISUAL-HIERARCHY.md](VISUAL-HIERARCHY.md) dan sesuaikan
rencana dari `pnpm exec kumo plan requirements --json` dengan slug halaman.

Path di bawah relatif terhadap node_modules/@dxd/kumo. Untuk mengaktifkan
panduan di root aplikasi jalankan `node node_modules/@dxd/kumo/setup-ai.mjs --write`.
Jika agent tidak membaca AGENTS.md otomatis, tempel output perintah tanpa
`--write` di instruksi proyek. Jangan edit salinan dalam node_modules.

## M9–M11 · Rencanakan dalam konteks aplikasi

Baca PAGE-DESIGN.md. Sesuaikan hasil plan dengan kepadatan aplikasi dan
pilih satu halaman pembanding. Untuk halaman baru gunakan template publik
atau @dxd/kumo/layouts/page. Ambil keputusan berdasarkan ruang sesudah
sidebar. Uji bersama rute lain sesuai VISUAL.md untuk membandingkan gaya.

## M12–M14 · Interaksi dan tinjauan

Baca UX-REVIEW.md. Uji keadaan yang sesuai tugas. Gunakan RequestState untuk
pemuatan awal, ActionMenu dengan danger untuk konfirmasi dan feedback role
status setelah simpan. Dengan server uji aktif jalankan
`pnpm exec kumo review src --json`. Periksa index.html dan review.json,
perbaiki masalah nyata dan ulangi. Laporkan temuan tersisa, saran STYLE
serta cakupan uji. Kandidat tetap membutuhkan persetujuan acuan.

## Pilih contoh halaman sebelum implementasi

Baca gallery/catalog.json. Cocokkan tugas dengan useFor, lalu baca hanya
gallery/samples/<name>.svelte untuk contoh terdekat. Impor komponen publik
dengan `@dxd/kumo/templates/<slug>`. Periksa kontrak di PATTERNS.md.
Gunakan layout aplikasi yang sudah ada. AppShell tersedia untuk proyek baru.
Buka dist/gallery/index.html untuk membandingkan hasil di browser.

Contoh permintaan yang konkret untuk agent

> Buat daftar tugas memakai template resource-table. Peta data API ke
> id, name, owner, done. Pertahankan semua permission, filter dan pagination
> yang sudah ada. Jika server yang menangani paging, susun Table dengan
> Pagination terkontrol dari API dan gunakan contoh sebagai acuan tampilan.
> Uji pencarian kosong, perubahan status, menu baris, 390px dan desktop.
> Laporkan pengecualian desain.

## Pilih komponen menu berdasarkan perilaku

Jangan membuat deretan Button atau ButtonGroup sebagai menu. Tanyakan apa
yang berubah saat item dipilih. URL memakai SectionNav atau Sidebar, panel
memakai ViewTabs, pilihan nilai memakai Select, perintah tambahan memakai
ActionMenu. Baca contoh dan pengecualian di PATTERNS.md. Periksa komponen
yang sudah ada sebelum menulis CSS atau logika keyboard baru.

Sesudah mengubah UI, jalankan dari aplikasi

```sh
node node_modules/@dxd/kumo/check-navigation.mjs src
```

Tinjau lokasi yang dilaporkan. Jika src tidak ada, ganti dengan path file
atau folder Svelte. Pemeriksaan ini membaca markup lokal tanpa mengubahnya.
Jalankan setup-ai.mjs --write kembali setelah upgrade dari M1–M2 agar
petunjuk menu ditambahkan ke AGENTS.md aplikasi tanpa menggandakan aturan.

## Sebelum menulis markup

1. Baca aturan tim, route, layout induk, CSS global, dan satu halaman sejenis.
   Tentukan tugas pengguna, aksi utama, serta data yang harus langsung terlihat.
2. Baca DESIGN.md dan pilih satu baris di PATTERNS.md. Dahulukan komposisi
   yang sudah disetujui di aplikasi. Untuk detail berversi lihat
   templates/Requirements.svelte dan templates/DetailLayout.svelte.
3. Cari heading `## NamaKomponen` di AGENTS-KOMPONEN.md. Baca sampai heading
   berikutnya. Cek prop, snippet dan event sebelum memakai komponen. Gunakan
   API publik paket. Jangan menyalin impor internal dari situs dokumentasi.
4. Hubungkan data dan callback aplikasi. Pertahankan izin, validasi, navigasi
   dan hasil operasi. Jika mengganti layout, periksa loading, kosong, error
   serta tampilan pengguna tanpa izin. Jangan tampilkan tombol tanpa aksi.

## CSS di aplikasi

Pilih satu jalur. Untuk Tailwind 4 di src/app.css gunakan urutan ini.
Sesuaikan path @source relatif terhadap file CSS jika folder berbeda.

```css
@import "tailwindcss";
@import "@dxd/kumo/styles";
@source "../node_modules/@dxd/kumo/src/lib/custom/**/*.{js,svelte}";
```

Tanpa Tailwind, impor `@dxd/kumo/styles/standalone` sekali di entry aplikasi
dari paket yang sudah dibangun. Template menggunakan CSS scoped dan
token Kumo. Periksa data-mode="light" atau "dark" di html. Bila gaya hilang,
cek CSS yang termuat dan nilai computed sebelum menambah override lokal.

## Selesai ketika sudah diperiksa

Jalankan build dan tes aplikasi. Ikuti cek visual di DESIGN.md pada route
sebenarnya. Laporkan pola yang dipakai, viewport, tema, aksi yang diuji,
penyimpangan desain beserta alasannya, serta hal yang belum terverifikasi.
Jika browser tidak tersedia, sebutkan batas tersebut. Tes DOM saja tidak
memeriksa susunan visual.

## M5 · Sebelum menyerahkan UI

Baca VISUAL.md. Uji halaman aplikasi yang diubah dengan data tetap.
Jika kumo.visual.mjs tersedia di aplikasi, jalankan dari root aplikasi
`node node_modules/@dxd/kumo/visual/check.mjs`. Laporkan jumlah halaman,
lebar, tema, error dan lokasi laporan. Tinjau PNG dan ukuran yang berbeda.
Perbaiki kode lalu ulangi pengujian. Jangan memperbarui acuan, menyembunyikan
elemen atau melonggarkan ambang agar tes lulus. Saat acuan belum ada, buat
kandidat untuk ditinjau dan nyatakan bahwa perbandingan belum dilakukan.

## M7 · Memilih komponen dan mencegah regresi

Gunakan `node node_modules/@dxd/kumo/cli/kumo.mjs suggest "menu navigasi" --json`
sebelum menulis markup. Tentukan apakah pilihan mengubah URL, mengganti panel,
memilih nilai atau menjalankan perintah. Gunakan patterns.json untuk komposisi,
components.json untuk ekspor dan AGENTS-KOMPONEN.md untuk kontrak API. Cari
berdasarkan tugas sebenarnya. Konfirmasi kecocokan rekomendasi terhadap perilaku.

Jalankan `node node_modules/@dxd/kumo/cli/kumo.mjs check --strict src`
setelah perubahan. Periksa lokasi dan rekomendasi, perbaiki lalu uji kembali
di browser. Pertahankan aksi utama yang sah dan komponen bantu aksesibilitas.
Baca ENFORCEMENT.md untuk kode aturan, hasil JSON dan integrasi CI.
