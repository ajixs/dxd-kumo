# M8 · Hierarki visual

Dalam tiga detik, pengguna seharusnya bisa menemukan nama halaman, informasi
utama, status yang perlu perhatian dan tindakan berikutnya. Uji dengan data
realistis dan nama panjang, termasuk saat tidak ada tindakan tertunda.

## Sebelum menulis kode

Jalankan `pnpm exec kumo plan requirements --json` dari aplikasi.
Pilih slug dari tabel. Sesuaikan contoh JSON terhadap tujuan pengguna,
izin, status data dan shell yang sudah ada. Tulis hasil singkat di rencana
kerja sebelum mengubah UI. CLI hanya mencetak contoh lokal.

| Template | Urutan baca awal | Penyesuaian HP |
| --- | --- | --- |
| dashboard | Judul dan periode → peringatan kritis → KPI → grafik → tabel | Prioritaskan ringkasan dan peringatan |
| resource-table | Judul dan aksi → pencarian dan filter → daftar → pagination | Filter tambahan dalam panel, identitas dan status tetap terlihat |
| requirements | Proyek → judul → nama → status → isi aktif → draf dan tinjauan → tugas → riwayat | Menu di kanan nama, status di bawah, panel terkait turun |
| task-form | Judul → field wajib dan validasi → opsional → lanjutan → Simpan dan Batal | Satu kolom, pesan di dekat input |
| settings | Judul → navigasi → kelompok kontrol dan bantuan → Simpan → tindakan berisiko | Label boleh membungkus, kontrol tetap terjangkau |

Catat page_type, page_purpose, primary_information, secondary_information,
contextual_information, primary_action, secondary_actions, navigation,
layout.desktop, layout.mobile dan visual_priority. Jika halaman hanya untuk
dibaca, gunakan null untuk primary_action. Dahulukan risiko yang menghambat tugas.

## Prioritas dan contoh Project B

| Prioritas | Perlakuan | Contoh |
| --- | --- | --- |
| P1 | Fokus pertama, judul atau angka kunci | Kebutuhan → Requirement Beta |
| P2 | Status, ringkasan, bagian yang perlu keputusan | Aktif v1, Draf v2 dan Tinjau draf |
| P3 | Data yang dibaca atau diubah | Isi aktif, usulan dan tugas terkait |
| P4 | Konteks dalam teks lebih tenang | Sumber, waktu, ID |
| P5 | Detail sesuai permintaan | Riwayat lama dan opsi lanjutan |

Jika tugas utama adalah meninjau perubahan, tampilkan isi aktif dan usulan
berdekatan sebelum aktivitas. Naikkan isi yang menentukan keputusan ke P1.
Tempatkan Tinjau draf di dekat usulan hanya ketika ada draf dan izin.
Tambah kebutuhan berada di header daftar bila dibutuhkan. Di tampilan khusus
tinjauan, abaikan onadd. Edit dan Duplikat masuk ActionMenu. Pertahankan
menu di ujung baris ketika nama panjang membungkus. Hindari pengulangan badge
versi di setiap bagian.

## Skala dan ritme

Ukuran awal dalam px. Pakai rem sesuai skala aplikasi dan token DESIGN.md.

| Peran | Desktop / HP | Bobot |
| --- | --- | --- |
| KPI utama | 28 / 24 | 600 |
| Judul halaman | 24 / 20 | 600 |
| Objek | 18 / 18 | 600 |
| Bagian | 16 / 16 | 600 |
| Subbagian | 14 / 14 | 600 |
| Isi dan sel | 14 / 14 | 400 |
| Label input dan kepala tabel | 13 / 13 | 500 |
| Bantuan dan metadata | 12 / 12 | 400 |

Gunakan satu h1 per halaman dan umumnya sampai h3. Pilih tingkat dari struktur
isi. Mulai dengan tinggi baris 1.2–1.35 untuk judul, 1.4–1.6 untuk isi.
Gunakan angka tabular untuk data yang dibandingkan. Gunakan kumo-default untuk
isi utama, kumo-subtle untuk konteks, aksen merek untuk fokus aksi dan varian
status semantik disertai teks. Periksa kontras kedua tema. Hindari opacity acak.

| Hubungan | Jarak awal (px) |
| --- | --- |
| Label ke nilai, input ke bantuan | 4 |
| Judul ke deskripsi | 4–8 |
| Ikon ke label, label ke input, antarbadge | 6–8 |
| Antartombol | 8 |
| Dalam kelompok | 8–12 |
| Antarfield | 16 |
| Header ke konten | 16–24 |
| Antarbagian | 20–24 |
| Antarkelompok utama | 24–32 |

Utamakan gap pada induk. Satu pemilik padding tiap batas. Hindari penjumlahan
margin anak dan padding induk. Ikuti kontrak gutter serta baris di DESIGN.md.

## Pilih wadah dan kontrol

- Gunakan ruang kosong untuk satu kelompok, divider untuk batas ringan,
  LayerCard untuk informasi mandiri, grid untuk perbandingan, Collapsible
  untuk rincian dan Dialog untuk satu keputusan. Hindari card bertumpuk.
- Satu aksi utama per konteks. Batal sebagai aksi sekunder, tautan atau ghost
  untuk aksi ringan. Pisahkan tindakan berisiko. Gunakan Sidebar atau SectionNav
  untuk URL, ViewTabs untuk panel lokal dan ActionMenu untuk aksi objek.
  Jangan menyusun menu dari deretan Button.
- Di HP, pindahkan sidebar ke drawer dan filter tambahan ke panel. Pertahankan
  judul, aksi utama, status kritis serta error. Urutan keyboard mengikuti bacaan.
- Hindari hero besar pada halaman operasional, judul berulang, semua teks tebal,
  badge warna-warni, ikon dekoratif berlebihan, bayangan dan gradien tanpa fungsi.

## Sebelum menyerahkan

Jalankan `pnpm exec kumo check --strict src` lalu uji sesuai VISUAL.md.
Bandingkan fokus pertama dengan rencana pada 320, 390, 768 dan 1440 px dalam
dua tema. Periksa nama panjang, riwayat banyak, status kosong, loading dan error.
Laporkan perbedaan dan pengujian yang belum bisa dilakukan. Pemeriksaan otomatis
tidak menilai tujuan pengguna, kecukupan kontras atau kualitas komposisi.
