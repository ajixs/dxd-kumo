# M14 · Pilih dan periksa komponen

## Sebelum menulis halaman

Dari aplikasi dengan @dxd/kumo M14 terpasang, gunakan pnpm exec kumo
atau npx kumo. Perintah bekerja lokal dengan katalog yang disertakan.

```sh
pnpm exec kumo suggest "menu navigasi"
pnpm exec kumo suggest "aksi per baris" --json
pnpm exec kumo check src
pnpm exec kumo check --strict --json src > kumo-report.json
```

Pencarian memakai kata kunci, nama komponen dan tujuan. Pilih berdasarkan
perilaku. Gunakan patterns.json untuk pola dan impor, components.json untuk
memeriksa ekspor publik per modul, AGENTS-KOMPONEN.md untuk props serta
gallery/samples/ untuk contoh halaman. Katalog dibuat ulang dengan
npm run catalog:ai di repo library. Jalankan npm run check:catalog
agar perubahan ekspor atau contoh tidak lolos dengan katalog lama.

| Kode | Yang ditinjau | Perbaikan |
| --- | --- | --- |
| KUMO01 | Deretan tombol dalam menu, tab atau grup panjang | SectionNav untuk URL, ViewTabs untuk panel, ActionMenu untuk aksi tambahan |
| KUMO02 | Button dengan href atau navigasi langsung | Link untuk satu tujuan, SectionNav untuk kumpulan tujuan |
| KUMO03 | Tombol menu atau tab berulang di each | SectionNav, Sidebar atau ViewTabs |
| KUMO04 | Dropdown manual atau role menu | DropdownMenu atau ActionMenu. Untuk memilih nilai pakai Select |
| KUMO05 | Modal manual atau dialog native | Dialog dengan judul dan pengelolaan fokus |
| KUMO06 | Tabel native atau role table | Table dan header kolom yang jelas |
| KUMO07 | Badge atau pill manual | Badge dengan status tertulis |
| KUMO08 | Warna literal atau palet utilitas umum | Token semantik Kumo, periksa terang dan gelap |
| KUMO09 | Jarak statis di luar skala | Tinjau jarak menurut DESIGN.md |
| KUMO10 | Beberapa tombol primary sejajar | Satu aksi utama per kelompok |
| KUMO11 | Jalur atau ekspor granular tidak tersedia | Salin impor dari katalog |
| KUMO12 | Kartu di dalam kartu | Gunakan pemisah dan Grid sesuai isi |
| KUMO13 | Nilai literal density template atau data-kumo-frame di luar profil | Pakai compact, default atau comfortable |
| KUMO14 | data-kumo-layout literal tidak dikenal | Pilih stack, compare, split, analysis atau trio |
| KUMO15 | Tombol hanya berisi ikon tanpa nama yang terdeteksi | Berikan aria-label berisi aksi dan objek |

STYLE01–05 masuk ke advice dan tidak memblokir build. Tinjau badge, ikon,
kartu, gradien dan proporsi sesuai UX-REVIEW.md. Jalankan
`pnpm exec kumo review src --json` untuk melihat hasil bersama laporan browser.

Pemeriksaan jarak mencakup margin, padding dan gap literal px atau rem
(dengan dasar 16 px) serta utilitas Tailwind seperti p-[13px]. Skala
pemeriksaan dalam px adalah 0, 2, 4, 6, 8, 10, 12, 14, 16, 20, 24, 28,
32, 36, 40, 44, 48, 56, 64, 72, 80, 96. Pilih jarak berdasarkan fungsi
dan tampilan. Jangan membulatkan otomatis hanya agar tes lulus.

## Verifikasi dan CI

Perintah check membaca file .svelte dan .css tanpa mengeksekusi kode
aplikasi. Path default adalah src. Gunakan beberapa path untuk membatasi
audit ke halaman yang diubah. Mode biasa melaporkan temuan. --strict
mengembalikan status 1 jika ada temuan. Kesalahan baca, sintaks atau
tidak ada file yang diperiksa menghasilkan status 2. JSON berisi checked,
findings, exceptions dan errors. Lihat file, line, column dan code.
Perintah check-navigation.mjs lama tetap tersedia untuk audit navigasi.

Saat membuat proyek baru, kumo init menambahkan check:design dan
memeriksa src sebelum build. Untuk aplikasi lama, pasang tarball M14
lalu jalankan perintah berikut dari root aplikasi. Tambahkan perintah
kedua ke CI sebelum build untuk memblokir temuan.

```sh
node node_modules/@dxd/kumo/setup-ai.mjs --write
node node_modules/@dxd/kumo/cli/kumo.mjs check --strict src
```

## Pengecualian

Bila tim sudah meninjau kebutuhan khusus, tandai kode aturan beserta
alasan pada baris tepat sebelum lokasi temuan. Semua temuan aturan
tersebut di baris berikutnya akan dicatat di exceptions. Contoh di CSS

```css
/* kumo-allow KUMO09: Jarak antarbatang mengikuti skala grafik. */
.bars { gap: 3px; }
```

Di markup gunakan format `<!-- kumo-allow KUMO08: Warna resmi logo. -->`.
Jangan menambahkan pengecualian massal. Agent perlu melaporkan alasan
kepada peninjau. Pemeriksa memakai struktur markup dan petunjuk statis.
Nilai dinamis, wrapper kustom, event handler eksternal, CSS hasil
kompilasi dan tata letak akhir perlu diperiksa lewat browser. Jalankan
juga tes interaksi dan regresi visual M5 pada halaman sebenarnya.
