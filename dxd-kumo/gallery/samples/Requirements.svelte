<script>
  let { density = 'default' } = $props();
  import Requirements from '@dxd/kumo/templates/requirements';

  let item = $state({
    name: 'Sinkronisasi status tugas', version: 1, source: 'Pemilik proyek',
    content: 'Perbarui status saat halaman dibuka.',
    draft: { version: 2, content: 'Perbarui status juga saat koneksi pulih.' },
    tasks: [{ name: 'Uji koneksi ulang', done: true }, { name: 'Verifikasi perubahan status', done: false }],
    activity: [
      { label: 'Draf v2 diajukan', at: '2026-12-28T08:32:00+08:00', time: '28 Des, 08.32' },
      { label: 'Versi awal disetujui', at: '2026-12-28T08:28:00+08:00', time: '28 Des, 08.28' }
    ]
  });
</script>

<Requirements {density} project="Project B" {item} />
