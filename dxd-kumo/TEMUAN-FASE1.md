# Temuan dari Fase 1 (sapuan snippet)

Dokumen kerja, bukan dokumentasi final. Isinya hal-hal yang ditemukan saat
membuat snippet bisa di-copy-paste, tapi **bukan** masalah snippet — jadi tidak
diselesaikan di Fase 1.

## 1. `Checkbox.label` tidak menerima rich content (gap kapabilitas)

- Upstream: `label?: ReactNode` — boleh elemen, bukan hanya string.
- Port: `label` dirender sebagai `{label}` di dalam `<Label asContent>`, jadi
  hanya string yang benar-benar bekerja.
- Halaman `LabelDoc` punya section "ReactNode Label Content" dengan prosa
  "Labels support ReactNode content for rich formatting". Klaim itu **tidak
  benar** untuk port ini.

Snippet-nya sudah dibuat jujur (memakai `label="..."` biasa, sama dengan demo
live), tapi prosanya belum diubah karena aturan paritas. Keputusan yang
diperlukan: dukung snippet di `label`, atau tandai sebagai deviasi resmi di
AGENTS.md.

## 2. `Sidebar` — `useSidebar()` tidak bisa dipakai di file tunggal

Snippet `scrollToItemCode` memanggil `useSidebar()`, yang harus dijalankan di
komponen descendant dari `SidebarProvider`. Satu file `.svelte` yang di-paste
tidak bisa memenuhinya. Snippet ini tetap fragmen, dan itu wajar — bukan bug.

## 3. Snippet komponen anak tanpa induk

Beberapa bagian (`DropdownMenu.Item`, `Radio.Item`, `Select.Option`) tidak bisa
render sendiri karena membaca context dari induknya. Solusinya membungkusnya
dengan induk minimum, bukan menambah import. Konsekuensinya snippet jadi
beberapa baris lebih panjang daripada fragmen aslinya. Itu disengaja: kode yang
tampil harus sama dengan kode yang jalan.
