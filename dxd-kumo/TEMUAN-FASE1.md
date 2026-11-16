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

## 4. `useKumoToastManager()` tidak bisa dipakai di snippet satu file

`useKumoToastManager()` memakai `getContext(TOAST_CONTEXT_KEY)`. Di file
`.svelte` tunggal, script komponen berada di ATAS `<Toasty>` di pohon yang sama,
jadi context provider belum ada dan ia jatuh ke manager default yang tidak punya
viewport. Terbukti: klik tombol menghasilkan 0 node `[role="status"]`.

Snippet karena itu memakai bentuk yang setara dan resmi:
`createKumoToastManager()` lalu `<Toasty {toastManager}>`. Terbukti: klik
menghasilkan 1 node `[role="status"]` berisi teks toast.

Di aplikasi nyata `useKumoToastManager()` TETAP benar dan tetap didokumentasikan:
ia dipakai di komponen anak yang berada DI DALAM `<Toasty>`, bukan di file yang
sama. Perbedaan ini perlu ditulis di AGENTS.md supaya tidak dianggap bug.

## 5. Snippet yang isinya komponen lokal pembaca

`LinkDoc.providerCode` menunjukkan pola app-root: `import AppLink from
"./AppLink.svelte"` lalu `<LinkProvider component={AppLink}><App /></LinkProvider>`.
Isinya dua file milik pembaca, dan Svelte tidak bisa mendeklarasikan komponen di
dalam satu file. `LinkProvider` hanya menerima prop `component`, tidak ada bentuk
snippet. Snippet ini tetap fragmen; mengubahnya berarti berhenti menunjukkan
wrapper yang justru dijelaskan prosanya.

`StreamingDoc.fullCode` adalah sampel TSX untuk modul `@cloudflare/kumo/catalog`
yang menurut halaman itu sendiri tidak ada di `@dxd/kumo`. Tidak ada bentuk
Svelte standalone yang bisa merender tanpa specifier yang gagal resolve.

## 6. `InputGroupDoc.heroCode` berbeda dari demo live

Snippet tidak memasang `oninput`, jadi komentar "typing -> loading (1.5s) ->
success check" di snippet tidak pernah terjadi di demo. Ini kondisi lama, bukan
akibat Fase 1, dan di luar lingkup (tugasnya hanya import + state binding).
