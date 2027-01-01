<script>
  import Requirements from '@dxd/kumo/templates/requirements';
  import { Button } from '@dxd/kumo/components/button';
  import { Dialog } from '@dxd/kumo/components/dialog';
  import { Input } from '@dxd/kumo/components/input';

  import SectionNav from '@dxd/kumo/patterns/navigation';
  import ViewTabs from '@dxd/kumo/patterns/tabs';
  import ActivityTimeline from '@dxd/kumo/patterns/timeline';
  import { Select } from '@dxd/kumo/components/select';
  import { Badge } from '@dxd/kumo/components/badge';

  const routes = [
    { href: '#kebutuhan', label: 'Kebutuhan' },
    { href: '#tugas', label: 'Tugas' },
    { href: '#aktivitas', label: 'Aktivitas' }
  ];
  const filters = [
    { value: 'all', label: 'Semua' },
    { value: 'open', label: 'Terbuka' },
    { value: 'done', label: 'Selesai' }
  ];
  const currentRoute = () => routes.find(r => r.href === location.hash) ?? routes[0];
  let route = $state.raw(currentRoute());
  let filter = $state('all');
  const initial = {
    name: 'Sinkronisasi status tugas', version: 1, source: 'Pemilik proyek',
    content: 'Perbarui status tugas saat halaman dibuka.',
    draft: { version: 2, content: 'Perbarui status tugas saat halaman dibuka dan saat koneksi pulih.' },
    tasks: [{ name: 'Uji koneksi ulang', done: true }, { name: 'Verifikasi perubahan status', done: false }],
    activity: [
      { label: 'AI mengusulkan draf v2', time: '28 Des, 08.32', at: '2026-12-28T08:32:00+08:00' },
      { label: 'Pemilik menyetujui v1', time: '28 Des, 08.28', at: '2026-12-28T08:28:00+08:00' },
    ]
  };
  let items = $state([structuredClone(initial), {
    name: 'Riwayat persetujuan', version: 1, source: 'Pemilik proyek',
    content: 'Catat waktu dan nama peninjau untuk setiap keputusan.',
    tasks: [{ name: 'Periksa riwayat versi', done: false }], activity: []
  }]);
  const code = index => 'REQ-' + String(Number(index) + 1).padStart(2, '0');
  const options = $derived(items.map((entry, index) => ({
    value: String(index), label: code(index) + ' · ' + entry.name
  })));
  let current = $state(0);
  let item = $derived(items[current]);
  let dark = $state(true);
  let open = $state(false);
  let action = $state('');
  let name = $state('');
  let content = $state('');
  $effect(() => { document.documentElement.dataset.mode = dark ? 'dark' : 'light'; });

  function show(next) {
    action = next;
    name = next === 'add' ? '' : next === 'duplicate' ? item.name + ' (salinan)' : item.name;
    content = next === 'add' ? '' : item.content;
    open = true;
  }

  function save(event) {
    event.preventDefault();
    if (action === 'review') {
      item.content = item.draft.content;
      item.version = item.draft.version;
      item.draft = null;
    } else {
      if (!name.trim() || !content.trim()) return;
      if (action === 'add' || action === 'duplicate') {
        items.push({ version: 1, source: 'Anda', activity: [], tasks: [] });
        current = items.length - 1;
      }
      item.name = name.trim();
      item.content = content.trim();
    }
    const label = action === 'add' ? 'Kebutuhan dibuat' :
      action === 'review' ? 'Draf disetujui' : action === 'duplicate' ? 'Kebutuhan diduplikasi' : 'Kebutuhan diedit';
    item.activity.unshift({ label, time: 'Baru saja', at: new Date().toISOString() });
    open = false;
  }
</script>

<svelte:window onhashchange={() => route = currentRoute()} />
<svelte:head><title>{route.label} · Project B</title></svelte:head>

<div class="bar">
  <SectionNav items={routes} current={route.href} label="Menu proyek" />
  <Select aria-label="Pilih kebutuhan" items={options} value={String(current)} renderValue={code}
    onValueChange={next => { if (next) current = Number(next); }} />
  <Button variant="ghost" shape="square" aria-label={dark ? 'Tema terang' : 'Tema gelap'} onclick={() => dark = !dark}>
    <svg width="18" height="18" viewBox="0 0 24 24" stroke="currentColor" stroke-width="1.7" fill="none" stroke-linecap="round" aria-hidden="true">
      {#if dark}
        <circle cx="12" cy="12" r="4"/><path d="M12 2v2m0 16v2M2 12h2m16 0h2M5 5l1.5 1.5m11 11L19 19M5 19l1.5-1.5m11-11L19 5"/>
      {:else}
        <path d="M21 13A9 9 0 0 1 11 3a9 9 0 1 0 10 10Z"/>
      {/if}
    </svg>
  </Button>
</div>
<main>
  {#if route.href === '#kebutuhan'}
    <Requirements project="Project B" {item} onadd={() => show('add')}
      onedit={() => show('edit')} onduplicate={() => show('duplicate')} onreview={() => show('review')} />
  {:else}
    <div class="page">
      <p>Project B</p>
      <h1>{route.label}</h1>
      {#if route.href === '#tugas'}
        <ViewTabs label="Status tugas" items={filters} bind:value={filter}>
          {#snippet panel(status)}
            {#each item.tasks.filter(task => status === 'all' || task.done === (status === 'done')) as task}
              <div class="task">
                <span>{task.name}</span>
                <Badge variant={task.done ? 'success' : 'secondary'}>{task.done ? 'Selesai' : 'Terbuka'}</Badge>
              </div>
            {:else}
              <p>Belum ada tugas untuk status ini.</p>
            {/each}
          {/snippet}
        </ViewTabs>
      {:else}
        <ActivityTimeline events={item.activity} />
      {/if}
    </div>
  {/if}
</main>
<footer>Demo lokal · Data sementara</footer>
<Dialog.Root bind:open>
  <Dialog class="p-4">
    <form onsubmit={save}>
      <Dialog.Title>{action === 'review' ? 'Tinjau draf' : action === 'add' ? 'Tambah kebutuhan' : action === 'duplicate' ? 'Duplikat kebutuhan' : 'Edit kebutuhan'}</Dialog.Title>
      <Dialog.Description>Perubahan hanya berlaku selama demo ini dibuka.</Dialog.Description>
      {#if action === 'review'}
        <p>{item.draft?.content}</p>
      {:else}
        <Input label="Judul" bind:value={name} required />
        <Input label="Isi" bind:value={content} required />
      {/if}
      <div class="buttons">
        <Button onclick={() => open = false}>Batal</Button>
        <Button variant="primary" type="submit" disabled={action !== 'review' && (!name.trim() || !content.trim())}>
          {action === 'review' ? 'Setujui' : 'Simpan'}
        </Button>
      </div>
    </form>
  </Dialog>
</Dialog.Root>

<style>
  :global(body) { margin: 0; background: var(--color-kumo-base); color: var(--text-color-kumo-default); }
  .bar, .page, footer {
    max-width: 72rem; margin: auto; padding-inline: clamp(1rem, 5vw, 1.5rem);
  }
  .bar { display: grid; grid-template-columns: minmax(0, 1fr) auto auto; gap: 0.5rem; align-items: center;
    min-height: 3.5rem; border-bottom: 1px solid var(--color-kumo-line); }
  :global([data-kumo-component="Select"][data-kumo-part="popup"]) {
    max-width: calc(100vw - 2rem);
    overflow-wrap: anywhere;
    white-space: normal;
  }
  .page { padding-block: clamp(1rem, 5vw, 1.5rem) 2rem; }
  .page h1 { margin: 0.25rem 0 1rem; font-size: clamp(1.25rem, 4vw, 1.5rem); font-weight: 600; }
  .page p, footer { color: var(--text-color-kumo-subtle); font-size: 0.75rem; }
  footer { padding-block: 0.75rem; border-top: 1px solid var(--color-kumo-line); }
  .task { display: flex; gap: 1rem; align-items: center; justify-content: space-between;
    max-width: 34rem; font-size: 0.875rem; padding-block: 0.5rem; overflow-wrap: anywhere; }
  .task + .task { border-top: 1px solid var(--color-kumo-line); }
  .buttons { display: flex; flex-wrap: wrap; gap: 0.5rem; justify-content: flex-end; }
  form { display: grid; gap: 1rem; padding: 0.5rem; overflow-wrap: anywhere; }
</style>
