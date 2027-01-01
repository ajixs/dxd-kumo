<script>
  let { density = 'default' } = $props();
  import Dashboard from '@dxd/kumo/templates/dashboard';

  const days = ['Sen','Sel','Rab','Kam','Jum','Sab','Min'];
  const period = (value, label, remaining, opened, done) => ({
    value, label, remaining,
    days: days.map((day,i) => ({ label: day, opened: opened[i], done: done[i] }))
  });
  const periods = [
    period('current', 'Minggu ini', 12, [7,4,9,6,8,3,2], [4,6,5,8,7,4,3]),
    period('prior', 'Minggu lalu', 10, [4,6,5,9,3,1,2], [3,4,7,5,6,3,1])
  ];
  const progress = [
    { label: 'Antarmuka', value: 85 },
    { label: 'Integrasi API', value: 70 },
    { label: 'Pengujian', value: 45 }
  ];
</script>

<Dashboard {density} title="Ringkasan proyek" caption="Project B" {periods} {progress} />
