<script>
  let { density = 'default' } = $props();
  import TaskForm from '@dxd/kumo/templates/task-form';
  const owners = ['Dian', 'Ayu', 'Bima'].map(name => ({ value: name, label: name }));
  let tasks = $state([]);
  // Contoh lokal. Ganti dengan pemanggilan API dan lempar error jika gagal.
  function save(task) { tasks.push(task); }
</script>

<TaskForm {density} title="Tambah tugas" caption="Project B" {owners} onsave={save} />
{#if tasks.length}
  <p aria-live="polite">Terakhir ditambah · {tasks.at(-1).name} · {tasks.at(-1).owner}</p>
{/if}

<style>
  p { padding-inline: clamp(1rem, 5%, 1.5rem); padding-bottom: 1rem; font-size: 0.875rem; overflow-wrap: anywhere; }
</style>
