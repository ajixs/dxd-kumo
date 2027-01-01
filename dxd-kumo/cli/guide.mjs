const marker = '<!-- dxd-kumo:guide -->';
const block = `${marker}
## UI aplikasi · @dxd/kumo

Sebelum mengubah UI, baca node_modules/@dxd/kumo/AI-GUIDE.md,
DESIGN.md dan PATTERNS.md di direktori paket yang sama.
Pilih pola halaman terdekat dan cek hanya bagian API yang dipakai dalam
AGENTS-KOMPONEN.md. Pertahankan perilaku aplikasi. Verifikasi hasil di
browser pada lebar sempit dan lebar desktop, lalu laporkan hasil aktual.
<!-- /dxd-kumo:guide -->
`;

const menuMarker = '<!-- dxd-kumo:menus -->';
const menus = `${menuMarker}
## Pemilihan komponen menu

Jangan membuat menu dari deretan Button atau ButtonGroup. Gunakan SectionNav
atau Sidebar untuk tujuan URL, ViewTabs untuk panel, Select untuk memilih
entri, ActionMenu untuk opsi per objek. Pertahankan tombol aksi langsung
seperti Simpan dan Batal. Ikuti node_modules/@dxd/kumo/PATTERNS.md.
Setelah mengedit UI jalankan node node_modules/@dxd/kumo/check-navigation.mjs src
dan tinjau temuan pada file yang berubah.
<!-- /dxd-kumo:menus -->
`;

const galleryMarker = '<!-- dxd-kumo:gallery -->';
const gallery = `${galleryMarker}
## Template aplikasi

Sebelum membuat halaman, periksa node_modules/@dxd/kumo/gallery/catalog.json.
Baca contoh gallery/samples/<name>.svelte yang relevan di paket yang sama.
Impor @dxd/kumo/templates/<slug> dan adaptasi data, callback serta izin.
Gunakan @dxd/kumo/layouts/app-shell jika aplikasi memerlukan shell baru.
Jangan menambah sidebar atau header kedua di dalam shell yang sudah ada.
<!-- /dxd-kumo:gallery -->
`;

const visualMarker = '<!-- dxd-kumo:visual -->';
const visual = `${visualMarker}
## Verifikasi visual di browser

Setelah mengubah UI, baca node_modules/@dxd/kumo/VISUAL.md. Gunakan rute
aplikasi dengan data uji tetap. Bila kumo.visual.mjs sudah tersedia, jalankan
node node_modules/@dxd/kumo/visual/check.mjs. Periksa laporan HTML dan
results.json untuk 1440, 768, 390, 320 px dalam tema gelap dan terang.
Perbaiki penyebab regresi lalu uji ulang. Jangan mengganti acuan tanpa
persetujuan pemilik desain. Bila acuan, konfigurasi atau browser belum
tersedia, laporkan keterbatasan itu. Kandidat bukan hasil perbandingan.
<!-- /dxd-kumo:visual -->
`;

const designMarker = '<!-- dxd-kumo:design -->';
const design = `${designMarker}
## Pemilihan komponen dan verifikasi desain

Sebelum membuat UI, jalankan dari root aplikasi
node node_modules/@dxd/kumo/cli/kumo.mjs suggest "aksi per baris" --json
dengan kebutuhan sebenarnya. Cek patterns.json dan components.json dalam
paket. Baca kontrak komponen yang dipilih di AGENTS-KOMPONEN.md.
Setelah mengubah UI, jalankan
node node_modules/@dxd/kumo/cli/kumo.mjs check --strict src
dan uji di browser. Tinjau temuan berdasarkan fungsi kontrol. Jangan
menambahkan pengecualian otomatis. Laporkan aturan dan hasil pengujian
yang masih bermasalah. Rincian ada di ENFORCEMENT.md.
<!-- /dxd-kumo:design -->
`;

const hierarchyMarker = '<!-- dxd-kumo:hierarchy -->';
const hierarchy = `${hierarchyMarker}
## Hierarki visual sebelum implementasi

Baca node_modules/@dxd/kumo/VISUAL-HIERARCHY.md. Jalankan
node node_modules/@dxd/kumo/cli/kumo.mjs plan requirements --json
dengan slug template yang sesuai. Sesuaikan dan tulis rencana singkat sebelum
coding. Tentukan tujuan, urutan informasi, aksi utama per konteks, navigasi
dan susunan desktop serta HP. Verifikasi hasil render terhadap rencana.
<!-- /dxd-kumo:hierarchy -->
`;

const pageMarker = '<!-- dxd-kumo:page-design -->';
const pageDesign = `${pageMarker}
## Kepadatan, komposisi dan konsistensi halaman

Baca node_modules/@dxd/kumo/PAGE-DESIGN.md. Saat membuat rencana,
tambahkan --density compact, --density default atau --density comfortable
pada perintah plan sesuai konteks dan kumo.init.json. Gunakan density yang
sama di template. Catat susunan saat panel menyempit, jenis wadah, posisi
filter dan aksi. Gunakan kembali Page atau DetailLayout dan token Kumo.
Uji beberapa rute dalam satu konfigurasi visual. Periksa hasil DN, LC dan
VC serta jumlah peran yang dibandingkan. Laporkan jika belum bisa dibandingkan.
<!-- /dxd-kumo:page-design -->
`;

const uxMarker = '<!-- dxd-kumo:ux-review -->';
const uxReview = `${uxMarker}
## Interaksi dan tinjauan akhir

Baca node_modules/@dxd/kumo/UX-REVIEW.md. Rencanakan kondisi memuat,
kosong, gagal, coba lagi, berhasil dan konfirmasi untuk aksi berisiko.
Uji keyboard, sentuhan, fokus setelah dialog dan kirim ganda.
Sesudah build, dengan server dan data uji tetap, jalankan
node node_modules/@dxd/kumo/cli/kumo.mjs review src --json
dari root aplikasi. Buka index.html di direktori run. Perbaiki temuan
yang terverifikasi lalu jalankan ulang. Tinjau saran STYLE menurut fungsi
halaman. Laporkan alasan untuk saran yang tidak diterapkan, kondisi yang
belum diuji dan apakah perbandingan acuan tersedia. Jangan mengubah acuan.
<!-- /dxd-kumo:ux-review -->
`;

export const preview = [block, menus, gallery, visual, design, hierarchy, pageDesign, uxReview].join('\n');

export function guideSuffix(previous) {
  const missing = [previous.includes(marker) ? '' : block, previous.includes(menuMarker) ? '' : menus,
    previous.includes(galleryMarker) ? '' : gallery, previous.includes(visualMarker) ? '' : visual,
    previous.includes(designMarker) ? '' : design, previous.includes(hierarchyMarker) ? '' : hierarchy, previous.includes(pageMarker) ? '' : pageDesign,
    previous.includes(uxMarker) ? '' : uxReview]
    .filter(Boolean).join('\n');
  if (!missing) return '';
  const ending = previous.includes('\r\n') ? '\r\n' : '\n';
  const separator = previous && !previous.endsWith(ending.repeat(2)) ? (previous.endsWith('\n') ? ending : ending.repeat(2)) : '';
  return separator + missing.replaceAll('\n', ending);
}
