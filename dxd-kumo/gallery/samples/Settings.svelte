<script>
  let { density = 'default' } = $props();
  import Settings from '@dxd/kumo/templates/settings';

  const options = [
    { key: 'assigned', label: 'Tugas baru', description: 'Saat tugas diberikan kepada saya.', checked: true },
    { key: 'review', label: 'Permintaan tinjauan', description: 'Saat draf baru menunggu persetujuan.', checked: true },
    { key: 'daily', label: 'Ringkasan harian', description: 'Kirim satu rangkuman di akhir hari.', checked: false }
  ];
  let preferences = $state(null);
  // Contoh lokal. Tunggu respons API sebelum menganggap perubahan tersimpan.
  async function save(values) { preferences = values; }
</script>

<Settings {density} title="Notifikasi" caption="Pengaturan proyek" {options} onsave={save} />
