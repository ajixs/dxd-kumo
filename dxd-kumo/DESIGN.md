# Standar tampilan aplikasi Kumo

Gunakan ini sebagai default untuk halaman baru. Pertahankan skala aplikasi
yang sudah disetujui jika berbeda. Terapkan perubahan di layout bersama,
hindari override global pada h1, button atau elemen internal komponen.

| Peran | Default |
| --- | --- |
| Judul halaman | satu h1, 20px pada ruang sempit dan 24px pada ruang lebar |
| Judul objek dan bagian | 18px dan 16px, semibold |
| Isi / metadata | 14px / 12px dengan line-height minimal 1.4 |
| Jarak | 4px label, 8px kelompok kontrol, 16px isi, 20px antarbagian di HP dan 24px di desktop |
| Gutter | clamp(16px, 5% lebar kontainer, 24px), satu pemilik padding per halaman |
| Warna | kumo-base, kumo-default, kumo-subtle, kumo-line dan variant semantik Badge |
| Aksi | satu aksi utama per konteks, aksi lain secondary atau DropdownMenu |

## Responsif

- Ikuti lebar area konten setelah sidebar. Sejajarkan judul dan aksi utama
  selama muat, sisakan minimal 12px. Pada Requirements hingga 24rem,
  persingkat label menjadi “+ Tambah” dengan nama aksesibel tetap lengkap.
  Jika konten tidak muat, izinkan aksi turun ke baris baru. Mulai 56rem panel tambahan boleh ke kanan. Pertahankan
  urutan baca utama lalu panel tambahan saat bertumpuk.
- Jarak dari header ke garis pembatas dan dari garis ke teks judul berikutnya
  adalah 16px pada HP dan 20px mulai 40rem. Hitung juga padding dalam judul.
  Untuk daftar tugas, tempatkan status di kolom kanan dan atur padding baris
  8px. Hapus margin bawah terakhir agar jarak tidak terhitung dua kali.
- Kunci menu objek di ujung kanan judul. Status berada di baris terpisah
  yang boleh membungkus. Judul dan ID panjang memakai min-width:0 dan
  overflow-wrap:anywhere. Biarkan angka dan label singkat mudah dipindai.
- Hindari card bersarang. Pakai pemisah antarbagian terkait. Pertahankan
  status penting dan tindakan yang tertunda saat riwayat dilipat.
- Pastikan kontrol memiliki nama aksesibel, fokus keyboard terlihat dan dapat
  disentuh. Sampaikan status dengan teks selain warna. Jangan menyembunyikan
  overflow halaman untuk menutupi masalah layout.

## Pemeriksaan di browser

Cek 320, 390, 768 dan 1440px dalam tema terang dan gelap. Uji juga di
kontainer sempit pada desktop. Gunakan judul panjang, dua badge, daftar
kosong dan konten nyata. Pastikan judul dan menu tidak bertabrakan, aksi
terlihat, dialog atau menu bisa dibuka dan ditutup dengan keyboard, dan
halaman tidak bergeser horizontal. Bandingkan screenshot dengan contoh yang
disetujui pada ukuran yang sama. Periksa alignment, keterbacaan, urutan fokus
dan jarak. Simpan hasil pemeriksaan sesuai kebijakan data aplikasi.

## M9–M11 · Profil halaman

Angka standar di atas berlaku untuk default. Gunakan PAGE-DESIGN.md untuk
compact dan comfortable. Pertahankan gutter, tipografi dan akses ke aksi
objek di ketiga profil. Gunakan props density agar perubahan terpadu.
