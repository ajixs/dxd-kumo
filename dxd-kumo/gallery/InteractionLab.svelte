<script>
  import { Select } from '@dxd/kumo/components/select';
  import ResourceTable from '@dxd/kumo/templates/resource-table';
  import TaskForm from '@dxd/kumo/templates/task-form';

  const original = [
    { id: 'T-101', name: 'Uji koneksi ulang', owner: 'Dian', done: false },
    { id: 'T-102', name: 'Audit akses', owner: 'Ayu', done: true }
  ];
  let rows = $state([...original]);
  let scenario = $state('ready');
  let message = $state('');
  const scenarios = [
    {value:'ready',label:'Daftar tugas'}, {value:'loading',label:'Memuat'},
    {value:'empty',label:'Data kosong'}, {value:'error',label:'Gagal dimuat'},
    {value:'delete',label:'Gagal menghapus'}, {value:'save',label:'Simpan tugas'},
    {value:'failed',label:'Gagal menyimpan'}
  ];
  const pause = () => new Promise(resolve=>setTimeout(resolve,650));
  function actions(row) {
    return [{id:'remove', label:'Hapus tugas', danger:true,
      confirm:'Hapus “'+row.name+'” dari daftar demo? Tugas ini akan hilang sampai demo diatur ulang.',
      run:async () => {
        const fail = scenario==='delete';
        await pause();
        if (fail) throw Error('demo');
        rows = rows.filter(item=>item.id!==row.id);
        message = 'Tugas dihapus dari demo.';
      }}];
  }
  async function save() {
    const fail = scenario==='failed';
    await pause();
    if (fail) throw Error('demo');
  }
  async function retry() {
    await pause();
    if (scenario==='error') scenario='ready';
  }
</script>

<div class="lab">
  <div class="intro">
    <Select label="Simulasi interaksi" bind:value={scenario} items={scenarios}
      onValueChange={() => { message = ''; rows = [...original]; }} />
    <p>Data contoh disimpan sementara. Ganti simulasi untuk mengatur ulang daftar.</p>
  </div>
  {#if ['save','failed'].includes(scenario)}
    <TaskForm title="Tambah tugas" owners={[{label:'Dian',value:'dian'}]} onsave={save} />
  {:else}
    <ResourceTable title="Daftar tugas" caption="Project B" {actions} rows={scenario==='empty'?[]:rows}
      loading={scenario==='loading'} error={scenario==='error'?'Daftar tugas gagal dimuat.':''} onretry={retry} />
    {#if message}<p class="result" role="status">{message}</p>{/if}
  {/if}
</div>

<style>
  .lab { max-width: 58rem; margin-inline: auto; }
  .intro { padding: 1.25rem clamp(1rem, 5vw, 1.5rem); border-bottom: 1px solid var(--color-kumo-line); display: flex; gap: 1rem; align-items: end; flex-wrap: wrap; }
  p { margin: 0; color: var(--text-color-kumo-subtle); font-size: 0.875rem; }
  .intro p { flex: 1 1 18rem; }
  .result { padding-inline: clamp(1rem, 5vw, 1.5rem); color: var(--text-color-kumo-success); }
</style>
