# M14 · Memulai aplikasi Kumo

Dari ZIP yang sudah diekstrak jalankan `node kumo.mjs init panel`.
Untuk proyek baru gunakan folder kosong atau nama folder yang belum ada.
Starter memakai Svelte 5 dan Vite. Proyek baru mendapat skrip dev, build,
check:menu, check:design, review:ui, visual:candidate dan test:visual. Aplikasi memerlukan Node 24
dan akses registry untuk dependensi. Versi build library mengikuti AGENTS.md.

## Menjalankan CLI dari paket lokal

Jika @dxd/kumo M14 sudah terpasang di aplikasi, jalankan `npx @dxd/kumo init`
di root aplikasi atau `pnpm exec kumo init`. Untuk melihat rencana, tambahkan
`--dry-run`. Gunakan launcher ZIP atau tarball lokal sebelum publikasi ke npm.
Dari repo yang telah dibangun gunakan `node cli/kumo.mjs init ../panel`
di folder dxd-kumo. CLI mengemas salinan paket lokal melalui npm pack.
Instalasi tidak membutuhkan @dxd/kumo dari registry publik.

| Pilihan | Fungsi |
| --- | --- |
| init [folder] | Folder tujuan, default direktori saat ini |
| --template | dashboard (default), resource-table, requirements, task-form atau settings |
| --density | compact, default atau comfortable. Default mempertahankan ukuran M8 |
| --pm | npm (default proyek baru) atau pnpm. Pada aplikasi lama ikuti lockfile dan packageManager |
| --css | standalone atau tailwind. Proyek baru default standalone |
| --dry-run | Tampilkan rencana tanpa menulis file atau menjalankan instalasi |
| --no-install | Siapkan file tanpa mengunduh dependensi. Lanjutkan dengan install sesuai package manager |

## Aplikasi lama

Gunakan root aplikasi dengan package.json. Svelte 5 + Vite mendapat
kumo.html untuk dev server. SvelteKit mendapat src/routes/kumo/+page.svelte
untuk URL /kumo. CLI memakai struktur src standar. Halaman utama, layout,
konfigurasi Vite dan skrip tim tetap utuh. Aplikasi dengan Tailwind memakai
plugin v4 yang sudah dikonfigurasi di proyek. Contoh memuat CSS Kumo.
Jika aplikasi telah mengimpor CSS yang sama secara global, gunakan langsung
src/kumo/Starter.svelte di layout aplikasi dan periksa hasil build.

Paket lama perlu diperbarui melalui tarball M14 sebelum init. CLI tidak
mengganti versi yang sudah dipilih tim. CLI memeriksa konflik nama sebelum
menulis, menambah dependensi yang belum ada ke package.json dan menyisipkan
instruksi ke AGENTS.md. Perintah install bisa memperbarui lockfile. Jika
koneksi gagal, jalankan install lagi di folder aplikasi. Pengulangan init
mempertahankan hasil edit. Untuk mengganti halaman, edit Starter.svelte.

## Untuk AI agent

Baca AGENTS.md dan panduan DESIGN.md, AI-GUIDE.md, PATTERNS.md di
node_modules/@dxd/kumo. Ganti data contoh dan callback dengan API aplikasi.
Periksa menu dengan `node node_modules/@dxd/kumo/check-navigation.mjs src`.
Untuk tes visual lihat VISUAL.md di folder paket. Konfigurasi M5 dibuat
otomatis untuk proyek baru. Aplikasi lama memakai konfigurasi tim sendiri.

Untuk proyek baru dengan pnpm 11, pnpm-workspace.yaml menonaktifkan
postinstall esbuild dan memakai paket biner sesuai platform. Jangan
menghilangkan dependensi opsional saat instalasi. Kebijakan pnpm aplikasi
yang sudah ada tidak diubah.


## M14 · Sebelum build

Pada proyek baru, skrip build menjalankan kumo check --strict src sebelum
Vite. Saat upgrade aplikasi lama, jalankan setup-ai.mjs --write untuk
menambahkan instruksi. Skrip tim tetap utuh. Lihat ENFORCEMENT.md untuk
memasang pemeriksaan di CI.

## M14 · Rencanakan halaman

Contoh proyek padat dari ZIP adalah `node kumo.mjs init panel --template resource-table --density compact --pm pnpm`.
Perintah plan membaca density awal dari kumo.init.json di direktori aktif
jika tersedia. Opsi --density mengesampingkan pilihan itu untuk satu rencana.
Untuk mengubah tampilan setelah init, edit prop density di src/kumo/Preview.svelte
dan sesuaikan kepadatan yang diuji di kumo.visual.mjs serta kumo.init.json.
Lihat PAGE-DESIGN.md untuk contoh lain.

Jalankan `pnpm exec kumo plan requirements --json` atau
`npx kumo plan requirements --json`. Sesuaikan slug dengan gallery/catalog.json.
Untuk aplikasi M11, salin dxd-kumo-m14.tgz ke vendor di aplikasi lalu jalankan
`pnpm add ./vendor/dxd-kumo-m14.tgz` dan
`node node_modules/@dxd/kumo/setup-ai.mjs --write`. Periksa scope di
kumo.visual.mjs sesuai VISUAL.md. Lihat VISUAL-HIERARCHY.md untuk prioritas.

## M14 · Tinjauan UI

Proyek baru mendapat review:ui. Pastikan server dev aktif dan KUMO_URL
sesuai URL aktual. Untuk kandidat awal jalankan
`pnpm exec kumo review src --candidate`, lalu ikuti VISUAL.md.
Setelah acuan tersedia, jalankan `pnpm run review:ui`. Pada aplikasi lama
jalankan `pnpm exec kumo review src` langsung. Baca UX-REVIEW.md sebelum
migrasi ActionMenu dengan danger agar konfirmasi tidak berulang.
