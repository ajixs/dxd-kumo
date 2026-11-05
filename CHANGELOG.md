# Changelog

- [button-group] Port ButtonGroup ke Svelte: layout wrapper `role="group"` untuk tombol-adjacent (split button), `data-kumo-component`, flat border-radius + overlap 1px antar anak, drop shadow per-tombol dihapus, child di-stack saat focus-visible; halaman docs (installation/usage/examples/API), registry, nav slug, ekspor barrel + granular.

- [snippet-controlled] Aktifkan controlled editing pada seluruh demo `ComponentExample`, dengan renderer allowlist untuk komponen datar dan fallback aman untuk markup bersarang.
- [snippet-ui] Samakan ukuran tombol pencil/check dengan tombol copy: 1.625rem persegi.
- [snippet-parser] Tambahkan primitive props untuk Text, Input, Label, dan contoh docs terkait.
- [tooltip-mobile] Tambahkan trigger sentuh untuk toggle tooltip pada perangkat mobile dengan state terkontrol Bits UI.
- [icon-variants] Tambahkan varian warna `default`, `primary`, `success`, dan `danger` pada komponen Icon beserta dokumentasi.
- [icon-controlled] Daftarkan Icon pada renderer snippet controlled agar perubahan variant langsung mengubah preview.
- [icon-variant-style] Tambahkan warna inline reactive pada Icon agar perubahan varian warna tetap terlihat setelah snippet diubah.
- [icon-variant-preview] Perbaiki deteksi nested component agar beberapa tag Icon self-closing dirender sebagai preview controlled.
- [bug-icon-variant-preview] Terbuka: preview contoh varian warna Icon belum konsisten saat snippet diedit; perlu investigasi lanjutan pada renderer controlled dan sinkronisasi preview.

- [m1b-batch-1] Port Badge (filled/dot), Grid/GridItem responsive layouts, dan Meter progress indicator ke Svelte; ditambahkan ekspor, halaman dokumentasi, dan navigasi sidebar. Verifikasi otomatis dicatat melalui build, unit test, dan browser test pada checkpoint migrasi.
- [grid-layercard-classname] LayerCard menerima prop `className` (sebelumnya hanya `class`), sehingga kelas seperti `rounded-lg p-4` dari demo GridDoc kini ter-merge dengan benar via `cn()`.
- [grid-context] Grid meneruskan `variant`, `gap`, dan `mobileDivider` ke GridItem via Svelte context, sehingga `<Grid variant="4up" mobileDivider><GridItem /></Grid>` otomatis inherit tanpa perlu menulis ulang prop di tiap item.
- [mobile-drawer-fix] Nav icon (☰) dan loader tidak muncul di content area karena class Tailwind `hidden` overrides CSS media query `display: inline-flex`. Dihapus binding `class:hidden={drawerOpen}` dari `.drawer-btn`. Ditambahkan `$effect` reactive untuk sinkronkan `transform` `.sidenav` ke state `drawerOpen` secara langsung, menghindari masalah specificity CSS `:global()` di dalam media query. Layout mobile sekarang benar: hamburger button 36px visible, content full-width (749px), sidebar collapsed (0px).
- [mobile-drawer-css] Diperbaiki CSS mobile drawer: `.sidebar-wrap` menggunakan `position: relative` saat tidak open (bukan `fixed overlay`), hanya `.sidenav` yang `position: fixed` saat drawer terbuka. Transition transform 0.25s smooth. Scrim overlay berfungsi dengan opacity transition.
- [route-fix] Routing memakai satu map `PAGES`, `$derived(PAGES[current])`, dan `{#key current}` agar route terdaftar di satu tempat dan halaman di-remount saat hash berubah.
- [grid-doc-rebuild] GridDoc rebuilt 1:1 sesuai kumo-ui.com: Installation, Usage, Grid Variants (2up/3up/4up), Asymmetric Layouts (2-1/1-2), Gap Sizes (none/sm/base/lg), Mobile Dividers, All Variants table, API Reference. Demo cards memakai `LayerCard className="rounded-lg p-4 overflow-visible"` untuk paritas overflow dengan Surface asli.
