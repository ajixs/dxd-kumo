# Pilih pola berdasarkan tugas

| Kebutuhan pengguna | Susunan yang dipilih | Pada area sempit |
| --- | --- | --- |
| Membandingkan banyak entri | ResourceList, Toolbar, Table, Pagination | Tampilkan identitas dan status dahulu. Sediakan detail untuk kolom yang disembunyikan. |
| Membaca satu entri | DetailLayout dengan judul, status dan aksi | Menu tetap di sebelah judul, panel tambahan turun. |
| Meninjau kebutuhan berversi | Requirements dengan versi aktif, usulan dan aktivitas | Tampilkan usulan sebelum riwayat. Pertahankan aksi tinjau. |
| Mengubah beberapa opsi | PageHeader, Field, Input atau Switch, Button | Susun satu kolom, bantuan dekat field. |
| Mengonfirmasi satu aksi | Dialog dengan judul dan penjelasan tindakan | Fokus kembali ke pemicu saat ditutup. |
| Memeriksa riwayat panjang | Ringkasan terbaru lalu Collapsible untuk entri lama | Tampilkan waktu di bawah peristiwa. |

Pilih satu pemilik judul halaman. ResourceList dan DetailLayout sudah punya
h1. Untuk halaman dengan PageHeader, gunakan prop title dan slot aksi yang
tersedia. Hindari membungkus tiap komponen dalam LayerCard.

## Menu dan aksi

Tentukan apa yang berubah saat pengguna memilih satu entri. Pertahankan
spacing R2 dan navigasi keyboard. Gunakan impor publik berikut.

| Fungsi | Pilihan | Contoh |
| --- | --- | --- |
| Berpindah URL atau hash | SectionNav atau Link | Kebutuhan, Tugas, Aktivitas |
| Banyak modul, grup, submenu | Sidebar dengan tautan dan sheet mobile | Dashboard, inventaris, admin |
| Panel dalam halaman yang sama | ViewTabs | Semua, Terbuka, Selesai |
| Pilih satu record atau nilai | Select atau Combobox untuk pencarian | REQ-01, REQ-02 |
| Aksi tambahan atas satu objek | ActionMenu berlabel spesifik | Edit, Duplikat |
| Aksi utama atau pasangan konfirmasi | Button | Tambah, atau Batal dan Simpan |
| Riwayat berurutan | ActivityTimeline | Persetujuan, perubahan versi |

Hindari pola `{#each routes as r}<Button onclick={() => goto(r.href)}>{r.label}</Button>{/each}`.
ButtonGroup untuk perintah terkait seperti alat editor. Jangan gunakan
ButtonGroup untuk menyamarkan menu navigasi. Pertahankan tombol utama yang
sering dipakai. Hapus opsi yang tidak diizinkan sebelum memanggil pola dan
tegakkan izin di server. Untuk aksi destruktif, letakkan terakhir dan buka
Dialog konfirmasi dari handler.

### Contoh komposisi Svelte 5

```svelte
<script>
  import SectionNav from '@dxd/kumo/patterns/navigation';
  import ViewTabs from '@dxd/kumo/patterns/tabs';
  import ActionMenu from '@dxd/kumo/patterns/actions';
  import ActivityTimeline from '@dxd/kumo/patterns/timeline';

  const routes = [{ href: '#tugas', label: 'Tugas' }, { href: '#log', label: 'Aktivitas' }];
  const views = [{ value: 'open', label: 'Terbuka' }, { value: 'done', label: 'Selesai' }];
  let route = $state('#tugas');
  $effect(() => { route = location.hash || '#tugas'; });
  let status = $state('open');
  let events = $state([]);
  function finish() {
    status = 'done';
    events = [{ label: 'Tugas selesai', at: new Date().toISOString(), time: 'Baru saja' }];
  }
</script>

<svelte:window onhashchange={() => route = location.hash || '#tugas'} />
<SectionNav items={routes} current={route} label="Menu proyek" />
{#if route === '#log'}
  <ActivityTimeline {events} />
{:else}
  <ViewTabs items={views} bind:value={status} label="Status tugas">
    {#snippet panel(key)}
      {#if key === (events.length ? 'done' : 'open')}
        Uji koneksi
        <ActionMenu label="Aksi uji koneksi"
          items={[{ id: 'finish', label: 'Selesaikan', run: finish, hidden: !!events.length }]} />
      {:else}
        Belum ada tugas.
      {/if}
    {/snippet}
  </ViewTabs>
{/if}
```

- SectionNav menerima href unik dan current dari router. Di bawah lebar
  kontainer 32rem atau lebih dari empat tujuan, satu pemicu membuka
  DropdownMenu dengan LinkItem. Di desktop tautan aktif punya aria-current.
  Untuk SvelteKit hubungkan current ke URL route sejak render awal.
- ViewTabs memakai Tabs.Root, List, Trigger dan Content. Inisialisasi value
  ke salah satu item aktif dengan value string unik. Berikan snippet panel
  untuk setiap nilai. Opsi disabled melewati fokus keyboard.
- ActionMenu menerima id unik, label, run, serta hidden, disabled dan
  danger opsional. Menu kosong otomatis hilang. Sejak M12, danger membuka
  dialog konfirmasi. Gunakan confirm untuk pesan spesifik sebelum memanggil
  run. Bila run sebelumnya membuka dialog sendiri, tinjau migrasi di UX-REVIEW.md.
- ActivityTimeline menerima events dalam urutan yang ditentukan aplikasi.
  Setiap entri memuat label, at dalam ISO 8601 dan time siap tampil.

### Cek kode

Jalankan `node node_modules/@dxd/kumo/check-navigation.mjs src` di aplikasi.
KUMO01 menandai saudara langsung berupa minimal tiga tombol, atau dua di nav.
KUMO02 menandai tombol dengan href atau navigasi inline yang dikenali.
KUMO03 menandai tombol di perulangan dalam navigasi. Gunakan --strict untuk
exit code 1 jika ada temuan. Skrip ini tidak menilai tujuan callback eksternal
atau semua wrapper. Tinjau hasil secara manual, termasuk pengecualian toolbar.
Uji tab dengan panah dan Enter, menu dengan Escape serta riwayat Back/Forward.

## DetailLayout

Default import dari `@dxd/kumo/layouts/detail`. Berikan title (h1), name
(h2), dan isi utama sebagai children. Snippet opsional context, actions, menu,
status, aside. Tempatkan di area konten yang lebarnya sudah ditentukan oleh
shell. Komponen mengatur gutter sendiri. Class opsional untuk wrapper.
Contoh komposisi lengkap ada di templates/Requirements.svelte.

## Requirements

Default import dari `@dxd/kumo/templates/requirements`. Contoh baca saja
berikut siap ditempel setelah CSS aplikasi dimuat.

```svelte
<script>
  import Requirements from '@dxd/kumo/templates/requirements';

  const item = {
    name: 'Sinkronisasi status tugas',
    version: 1,
    source: 'Pemilik proyek',
    content: 'Perbarui status saat halaman dibuka.',
    draft: { version: 2, content: 'Perbarui juga saat koneksi pulih.' },
    tasks: [{ name: 'Uji koneksi ulang', done: true }],
    activity: [
      { label: 'Draf v2 diajukan', at: '2026-12-28T08:32:00+08:00', time: '28 Des, 08.32' }
    ]
  };
</script>

<Requirements project="Project B" {item} />
```

Gunakan angka versi tanpa awalan v. Urutkan activity terbaru dahulu dan
format time dalam zona waktu aplikasi. Tanpa draft, bagian usulan hilang.
Untuk mengaktifkan aksi, berikan fungsi onadd(), onedit(item), onduplicate(item) dan
onreview(item) sesuai izin. Template tidak menyimpan perubahan sendiri.
Jika nama field berbeda, petakan di route. Untuk workflow berbeda gunakan
DetailLayout dengan isi dan label sendiri.

## Galeri M4

Gunakan default import dari path publik. Semua nama file contoh relatif
terhadap gallery/samples di paket. Komponen halaman sudah memiliki h1 dan
padding. Pastikan hanya satu shell mengelilingi area utama.

| Impor @dxd/kumo/templates/… | Contoh | Kontrak utama |
| --- | --- | --- |
| dashboard | Dashboard.svelte | title, caption, periods, progress |
| resource-table | ResourceTable.svelte | title, caption, rows, pageSize, actions(row) |
| requirements | Requirements.svelte | project, item, callback opsional pada bagian Requirements |
| task-form | TaskForm.svelte | title, caption, owners, initial, onsave(task) |
| settings | Settings.svelte | title, caption, options, onsave(values) |

- Dashboard menerima periode dengan value string unik, label, remaining (angka
  tersisa pada akhir periode), days berisi label singkat, opened dan done.
  Grafik dirancang untuk tujuh hari dengan jumlah harian kecil. Progress
  berisi label dan value 0–100 yang mencerminkan kondisi saat ini.
- ResourceTable menerima satu daftar lokal lengkap berisi id unik, name, owner,
  done boolean. Pagination lokal default 10. actions(row) mengembalikan
  daftar ActionMenu. Untuk data besar dengan paging server, gunakan pola
  tampilan ini dengan Pagination terkontrol. Jangan memfilter satu halaman saja.
- TaskForm menerima owners berupa pasangan value dan label. Nilai initial
  memuat name, owner (value) dan notes. onsave menerima objek yang sama.
  Settings memakai opsi key unik, label, description, checked dan disabled
  opsional. onsave menerima objek key ke boolean. Nilai awal kedua formulir
  diambil saat mount. Pakai blok Svelte {#key} saat mengganti identitas data.
  Lakukan validasi dan otorisasi di backend. Pastikan callback melempar
  error bila API gagal agar input dipertahankan dan pesan gagal tampil.
- AppShell di `@dxd/kumo/layouts/app-shell` menyediakan sidebar desktop dan
  panel navigasi seluler pada lebar di bawah 896px. Berikan title, items
  dengan href, label dan icon Kumo opsional, current berupa href aktif, dan
  children. Snippet tools, brand(expanded) dan footer bersifat opsional.
  Berikan URL aktif dari router aplikasi. Gunakan gallery/Gallery.svelte
  sebagai contoh integrasi shell, bukan sebagai halaman runtime aplikasi.

## M9–M11 · Page dan profil

Setiap template galeri menerima density opsional (compact, default atau
comfortable). Untuk konten kustom, impor Page sebagai default dari
`@dxd/kumo/layouts/page`. Berikan title, children, caption opsional, snippet
actions opsional dan class bila diperlukan. Page mengatur satu h1, gutter,
lebar maksimal dan profil. DetailLayout menerima density yang sama.
Jangan membungkus template lengkap di dalam Page. Baca PAGE-DESIGN.md
untuk data-kumo-layout dan peran kontrol yang dapat diperiksa.

## RequestState

Impor default dari `@dxd/kumo/patterns/request-state`. Props loading, error,
onretry, empty, emptyText, children dan class bersifat opsional.
Page, ResourceTable, Dashboard dan Requirements juga menerima loading,
error dan onretry. Lihat UX-REVIEW.md untuk contoh dan batas pemakaian.
