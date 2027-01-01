# M12–M14 · Interaksi dan tinjauan desain

Rencanakan satu alur nyata sebelum mengubah halaman. Catat kondisi data,
aksi, izin dan tujuan fokus setelah aksi. Baca PAGE-DESIGN.md untuk
kepadatan, komposisi dan halaman pembanding. Pertahankan data uji tetap.

## M12 · Alur dan status

| Kondisi | Perilaku |
| --- | --- |
| Memuat | Pertahankan judul dan berikan status yang dapat dibaca. Jangan menampilkan data kosong sementara. |
| Kosong | Bedakan daftar baru dengan pencarian tanpa hasil. Berikan akses ke Hapus filter jika ada data. |
| Gagal memuat | Pesan singkat dan tindakan Coba lagi jika aman. Hindari menampilkan isi exception atau detail sensitif. |
| Validasi | Tunjukkan kesalahan dan arahkan fokus ke field bermasalah. Pertahankan isian. |
| Menyimpan | Cegah kirim ganda saat operasi berlangsung. Berikan status dan nonaktifkan kontrol yang memengaruhi permintaan. |
| Gagal menyimpan | Pertahankan isian, aktifkan kembali kontrol dan izinkan percobaan ulang yang disengaja. |
| Berhasil | Perbarui data dan nyatakan hasil lewat role status. Hapus pesan lama setelah pengguna mengedit nilai. |
| Berisiko | Sebut nama objek dan konsekuensi. Batal dan Escape harus tersedia sebelum konfirmasi. |

**Perubahan perilaku M11 ke M14.** ActionMenu kini membuka Dialog dengan
role alertdialog untuk item danger. Pada M11 flag ini hanya mengubah gaya.
Jika run sebelumnya membuka dialog konfirmasi sendiri, satukan konfirmasi
agar pengguna tidak diminta dua kali. Beri id stabil, label aksi dan confirm
berisi objek serta konsekuensi. run baru dipanggil setelah pengguna menyetujui.
Kembalikan Promise yang selesai sesudah API memberikan hasil. Lempar error
jika gagal agar pesan dan pilihan mencoba lagi muncul. Pastikan permintaan
berakhir atau memiliki timeout di lapisan layanan. Saat pending, tombol
dan Escape tidak membatalkan permintaan yang telah dikirim. Tangani kegagalan
aksi biasa di callback aplikasi. Periksa izin kembali di server.

Page, Dashboard, ResourceTable dan Requirements menerima loading, error
dan onretry opsional. Kirim error berupa pesan yang aman untuk pengguna.
Pembaruan data milik aplikasi. onretry memperbarui data dan membersihkan
error jika berhasil. RequestState tersedia untuk bagian kustom. Kondisi
memuat menggantikan konten anak sehingga cocok untuk pemuatan awal.
Untuk pembaruan latar belakang, pertahankan data yang masih relevan dan
tampilkan status pembaruan terpisah. Jangan melepas form dengan draf aktif.

```svelte
<script>
  import RequestState from '@dxd/kumo/patterns/request-state';
  import ActionMenu from '@dxd/kumo/patterns/actions';
  let error = $state('Data contoh gagal dimuat.');
  let empty = $state(false);
  function retry() { error = ''; }
</script>

<RequestState {error} {empty} emptyText="Tidak ada draf." onretry={retry}>
  <ActionMenu label="Aksi draf A" items={[{
    id:'remove', label:'Hapus draf', danger:true,
    confirm:'Hapus draf A dari daftar contoh?',
    run:() => { empty = true; }
  }]} />
</RequestState>
```

Uji hover pada perangkat berpointer, fokus terlihat saat Tab, perpindahan
balik Shift+Tab, aktivasi Enter atau Spasi, Escape dan kontrol disabled.
Pertahankan indikator selected dari Select, ViewTabs atau SectionNav.
Jangan bergantung pada hover atau warna saja. Di HP pastikan kontrol bisa
disentuh, menu tetap di layar dan pesan dapat dibaca. Setelah Batal atau
Escape kembalikan fokus ke pemicu. Jika baris dihapus, arahkan fokus ke
pencarian atau tujuan berikut yang masih ada.

Di Galeri-Kumo.html buka Layar penuh → Uji interaksi. Coba ketujuh skenario
lokal. Ganti Gagal menyimpan ke Simpan tugas tanpa menghapus isian.
Tes repo `npm run test:interactions` menggunakan Chromium di 320 dan 1440 px.

## M13 · Tinjau dekorasi berdasarkan fungsi

| Kode | Petunjuk awal | Keputusan desain |
| --- | --- | --- |
| STYLE01 | Sedikitnya empat badge bersaudara | Sisakan badge untuk status, letakkan ID atau waktu sebagai teks biasa |
| STYLE02 | Tiga ikon sejajar atau empat lebih heading bagian yang semuanya berikon dekoratif | Pertahankan ikon yang membedakan aksi atau membantu orientasi |
| STYLE03 | Tiga kartu bersaudara atau lebih | Gunakan divider untuk satu alur dan kartu untuk objek yang mandiri |
| STYLE04 | Gradien kustom pada kode atau sedikitnya dua permukaan bergradien saat render | Prioritaskan warna semantik, terutama pada tabel dan form |
| STYLE05 | Teks besar mulai 48px, kelas text-5xl ke atas atau blok tinggi | Pastikan aksi utama serta data penting terlihat di layar awal |

Ini saran untuk peninjauan. KPI penting, legenda grafik dan kumpulan objek
yang terpisah bisa memerlukan pola tersebut. Catat alasannya bila dipertahankan.
Audit statis membaca elemen langsung dan CSS literal. Pemeriksaan browser
menambah cakupan untuk data dinamis, termasuk badge dan judul. Beberapa
wrapper kustom tidak dapat dikenali. KUMO12 tetap mendeteksi kartu bersarang.
KUMO15 serta UX01 mendeteksi tombol tanpa nama yang jelas. Tinjau label
sebenarnya dengan keyboard dan teknologi bantu.

## M14 · Review sebelum penyerahan

1. Gunakan data sintetis. Jalankan server aplikasi. Periksa URL, selector
   ready, scope dan tema di kumo.visual.mjs sesuai VISUAL.md. Konfigurasi
   adalah modul JS lokal, gunakan hanya file proyek tepercaya.
2. Untuk acuan pertama gunakan `pnpm exec kumo review src --candidate`.
   Tinjau hasil dan ikuti prosedur persetujuan acuan di VISUAL.md.
3. Sesudah ada acuan, jalankan `pnpm exec kumo review src --json`.
   Ganti src dengan satu atau beberapa folder sumber yang sesuai.
4. Buka index.html dalam direktori run. Klik kode ukuran layar pada kelompok
   masalah untuk melihat gambar. Bandingkan hasil, acuan dan selisih jika ada.
   review.json berisi kelompok temuan dan saran. results.json berisi rincian
   tiap tampilan. Direktori current berisi PNG dan metrik.
5. Perbaiki penyebab terverifikasi pada komponen bersama. Jalankan ulang dan
   sebutkan temuan tersisa, peran yang belum punya pembanding, pengujian
   interaksi aktual dan status acuan. Jangan mengganti acuan untuk meloloskan CI.

| Status | Arti |
| --- | --- |
| pass | Audit dan perbandingan otomatis lulus |
| review | Hanya saran gaya, perlu keputusan desain |
| candidate | Pemeriksaan kandidat selesai tanpa perbandingan piksel acuan |
| fail | Ada kegagalan audit atau render. Lihat juga flag candidate |
| incomplete | Konfigurasi atau alat belum tersedia sehingga review belum selesai |

Kode keluar 0 untuk pass, review dan kandidat bersih, 1 untuk temuan yang
memblokir, 2 untuk sumber yang tidak bisa diaudit atau kegagalan setup.
Untuk CI gunakan review tanpa --candidate. Proyek baru mendapat skrip
review:ui. Pada aplikasi lama jalankan CLI langsung. Perintah review
mengambil gambar dari kondisi yang dikonfigurasi. Siapkan rute uji terpisah
untuk kondisi kosong dan gagal. Perintah ini tidak mengeklik aksi berisiko
pada aplikasi pengguna, tidak mengubah kode, dan tidak menyetujui acuan.
