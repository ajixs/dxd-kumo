# DXD Kumo

Kode paket berada di dxd-kumo/. Sebelum mengubah library, baca
dxd-kumo/AGENTS.md dan instruksi lokal di folder yang akan diedit.
Jalankan perintah npm dari folder paket.

Untuk desain halaman aplikasi, mulai dengan dxd-kumo/AI-GUIDE.md,
dxd-kumo/DESIGN.md dan dxd-kumo/PATTERNS.md. Gunakan API publik yang
terpasang. Contoh pemakaian ada di dxd-kumo/examples/RequirementsDemo.svelte.

Jika mengubah panduan konsumen, template atau ekspor package, jalankan
npm run build dan npm run test:consumer. Verifikasi tampilan terang dan
gelap. Laporkan kegagalan yang terpisah dari perubahan beserta bukti.

Untuk M4, gunakan dxd-kumo/gallery/catalog.json sebagai daftar template.
Perubahan pada template, galeri atau AppShell memerlukan npm run test:gallery
setelah build. Periksa sidebar saat diperluas, diciutkan, dan dibuka di HP.

Untuk perubahan visual, jalankan npm run check:ui dari dxd-kumo/.
Baca VISUAL.md, tinjau hasil dan laporkan kasus gagal beserta jalur laporan.
Jangan perbarui visual-baseline/ tanpa persetujuan pemilik desain.

Untuk M7, periksa components.json dan patterns.json di folder paket sebelum
memilih komponen. Baca ENFORCEMENT.md dan jalankan npm run check:design.
Jika ekspor atau pola berubah, jalankan npm run catalog:ai lalu npm run
check:catalog. Jalankan npm run test:design untuk memeriksa aturan pada
tarball. Jangan mengubah acuan visual atau menambahkan pengecualian hanya
agar tes berhasil.

Untuk M8, baca dxd-kumo/VISUAL-HIERARCHY.md dan susun prioritas halaman
sebelum coding. Jalankan node cli/kumo.mjs plan requirements dari folder
paket dengan slug yang sesuai. Uji VH01–04 melalui npm run check:ui.

Untuk M9–M11, baca dxd-kumo/PAGE-DESIGN.md. Gunakan opsi --density pada
plan dan init. Sesuaikan komposisi dengan ruang kontainer. Verifikasi
peran lintas halaman di laporan visual dan jalankan npm run test:init
setelah perubahan CLI atau starter.

Untuk M12–M14 baca dxd-kumo/UX-REVIEW.md. Jalankan npm run check:ui
untuk review gabungan dan tes interaksi. Laporkan saran STYLE yang tersisa,
kondisi yang belum dapat diverifikasi dan status acuan.
