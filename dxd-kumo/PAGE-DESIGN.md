# M9–M11 · Merancang satu keluarga halaman

Baca VISUAL-HIERARCHY.md untuk urutan informasi. Sebelum coding, catat tujuan,
aksi utama, density, susunan panel, pola antarmuka yang dipakai ulang dan
halaman pembanding. Gunakan satu profil untuk satu alur, kecuali ada kebutuhan
khusus. Prioritaskan skala yang sudah disetujui tim.

```sh
pnpm exec kumo plan resource-table --density compact --json
pnpm exec kumo suggest "komposisi halaman"
```

Hasil plan adalah contoh lokal. Sesuaikan dengan tugas, data dan izin aktual.
Contoh untuk inventaris kamera dengan ratusan baris adalah resource-table,
compact, pencarian dan filter di atas tabel, status tertulis dekat identitas,
ActionMenu per baris dan pagination di bawah. Di HP pindahkan pemilik ke
baris kedua. Pertahankan nama, status dan akses aksi. Cek konsistensi dengan
halaman inventaris switch pada profil yang sama.

## M9 · Pilih kepadatan

| Profil | Cocok untuk | Kontrol utama | Padding vertikal per sisi sel | Antarfield | Antarbagian sempit / lebar | Ikon menu |
| --- | --- | --- | --- | --- | --- | --- |
| compact | Pemindaian tabel atau monitor padat | 32 | 6 | 12 | 16 / 20 | 16 |
| default | Alur campuran, detail dan pengaturan | 36 | 12 | 16 | 20 / 24 | 20 |
| comfortable | Input berulang, interaksi sentuh | 40 | 16 | 20 | 24 / 32 | 20 |

Ukuran nominal dalam px pada root 16px, diterapkan dengan rem. Lebar kontainer
mulai 40rem memakai jarak bagian lebar. Sampai 35rem, compact memakai kontrol
36px, ikon menu 20px, padding sel 8px dan antarfield 16px. Pointer kasar juga
memakai kontrol minimal 36px dan ikon menu 20px. Pertahankan ukuran teks isi.
Tinggi baris mengikuti konten termasuk nama panjang dan metadata. Jangan
mengunci tinggi sel atau memotong informasi demi jumlah baris. Hindari spacer
kosong dan tinggi minimal seukuran layar di antara kelompok.

Kelima template, Page dan DetailLayout menerima prop density. Default berlaku
saat prop tidak ada. Kontrol satu baris yang ditandai ikut profil. Switch,
textarea, Pagination dan isi popover mempertahankan ukuran bawaan. Gutter
halaman mengikuti DESIGN.md. Jangan menambahkan padding luar kedua.

```svelte
<script>
  import ResourceTable from '@dxd/kumo/templates/resource-table';
  const rows = [{ id:'T-01', name:'Periksa koneksi', owner:'Dian', done:false }];
</script>

<ResourceTable title="Tugas" caption="Operasional" density="compact" {rows} />
```

## M10 · Susun berdasarkan ruang konten

Pakai template siap pakai saat alurnya cocok. Untuk halaman kustom, gunakan
Page satu kali. Letakkan data-kumo-layout pada pembungkus langsung kelompok
di dalam Page atau DetailLayout. Breakpoint memakai lebar kontainer halaman
setelah sidebar, dalam rem. Setiap anak langsung mengisi satu area.

| data-kumo-layout | Susunan | Penggunaan |
| --- | --- | --- |
| stack | Satu kolom | Form, daftar, pengaturan |
| compare | Dua kolom sama mulai 40rem | Dua hasil setara |
| analysis | Grafik dan panel 34% mulai 46rem | Dashboard dan progres |
| split | Detail dan panel 30% minimal 16rem mulai 56rem | Objek dan riwayat |
| trio | Dua mulai 40rem, tiga mulai 64rem | Tiga ringkasan setara |

Di bawah ambang pertama, semua susunan menjadi satu kolom sesuai urutan DOM.
Hilangkan panel opsional yang kosong dari DOM agar kolom utama mengambil
ruang penuh. Letakkan konten utama lebih dahulu. Tempatkan grid ini selebar
area halaman. Gunakan Grid tersendiri untuk komposisi di dalam panel kecil.

```svelte
<script>
  import Page from '@dxd/kumo/layouts/page';
  import { Button } from '@dxd/kumo/components/button';
  let updated = $state(false);
</script>

<Page title="Status jaringan" caption="Kantor pusat" density="default">
  {#snippet actions()}
    <Button variant="primary" data-kumo-control="button" data-kumo-ui="primary"
      onclick={() => updated = true}>Perbarui</Button>
  {/snippet}
  <div data-kumo-layout="compare">
    <section><h2>Koneksi</h2><p>24 perangkat aktif</p></section>
    <section><h2>Gangguan</h2><p role="status">{updated ? 'Pemeriksaan selesai' : 'Belum diperiksa'}</p></section>
  </div>
</Page>

<style>
  h2 { margin: 0; font-size: 1rem; font-weight: 600; }
  p { margin: 0.5rem 0 0; }
</style>
```

- Batasi halaman 72rem, form tugas 36rem dan preferensi 42rem. Sisakan ruang
  di samping form jika menambah kolom akan memperpanjang perpindahan fokus.
  AppShell memakai sidebar 16.25rem, 57px saat diciutkan, drawer di bawah
  896px. Hindari sidebar baru dalam aplikasi yang sudah memiliki shell.
- Gunakan ruang biasa untuk satu alur. Tambahkan divider bila dua kelompok
  berkaitan. Gunakan LayerCard untuk objek yang dapat dikelola terpisah,
  misalnya satu integrasi dan statusnya. Hindari kartu per field atau kartu
  dalam kartu. Bandingkan KPI sejenis dengan kolom sejajar.
- Urutkan judul → toolbar pencarian dan filter → tabel → pagination. Taruh
  bulk action dekat baris terpilih. Gunakan panel filter tambahan jika perlu.
  Pertahankan aksi objek lewat ActionMenu. Samakan posisi Batal dan Simpan.
- Navigasi URL memakai Sidebar atau SectionNav. Gunakan ViewTabs untuk panel
  lokal, Select untuk satu pilihan. Deretan Button hanya untuk aksi langsung.

## M11 · Tetapkan peran yang konsisten

- Gunakan Page atau DetailLayout untuk judul, konteks dan area aksi. Pakai
  komponen Kumo dengan variant yang sama pada fungsi yang sama. Pertahankan
  radius bawaan kontrol base (8px), garis pemisah 1px var(--color-kumo-line),
  warna semantik dan shadow bawaan. Jangan menambah bayangan pada tiap bagian.
  Utamakan Icon dengan ukuran 16px dekat label dan 20px pada tombol ikon.
- Untuk kontrol satu baris di dalam Page, pakai data-kumo-control dengan
  nilai button, input, select atau menu. Menu berbentuk persegi. ActionMenu
  dan lima template sudah menandai elemen masing-masing.
- Beri data-kumo-ui pada elemen dengan peran visual yang sama, misalnya
  title, header, toolbar, actions, primary, input, select atau menu.
  Bedakan peran yang sengaja berbeda. Gunakan nama statis tanpa data pengguna.
  data-kumo-zone menandai urutan struktural sesuai composition.regions di plan.
- Jalankan audit statis dan visual dari VISUAL.md. Sertakan minimal dua rute
  dengan peran sama untuk menguji konsistensi lintas halaman. Periksa perubahan
  status, label panjang, keterbacaan dan ruang kosong secara manual.
  Jika desain berbeda, perbaiki komponen bersama lebih dahulu.

Di Galeri-Kumo.html pilih template → Layar penuh → Kepadatan. Ganti mode
sambil mengetik untuk mengecek apakah nilai dan fokus alur tetap terjaga.
