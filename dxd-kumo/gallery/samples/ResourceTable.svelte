<script>
  let { density = 'default' } = $props();
  import ResourceTable from '@dxd/kumo/templates/resource-table';

  const names = ['Uji koneksi ulang', 'Validasi sesi', 'Integrasi notifikasi',
    'Audit akses', 'Periksa riwayat versi', 'Impor data', 'Uji tampilan HP',
    'Sinkronisasi tugas', 'Verifikasi status', 'Tinjau dokumentasi', 'Rilis internal'];
  let rows = $state(names.map((name, i) => ({
    id: 'T-' + (101 + i), name, owner: ['Dian', 'Ayu', 'Bima'][i % 3], done: i % 3 === 0
  })));
  const actions = row => [{
    id: 'toggle', label: row.done ? 'Buka kembali' : 'Tandai selesai',
    run: () => row.done = !row.done
  }];
</script>

<ResourceTable {density} title="Daftar tugas" caption="Project B" {rows} {actions} pageSize={5} />
