<script>
  import { Badge } from '@dxd/kumo/components/badge';
  import { Button } from '@dxd/kumo/components/button';
  import ActionMenu from '../patterns/ActionMenu.svelte';
  import ActivityTimeline from '../patterns/ActivityTimeline.svelte';
  import Page from './Page.svelte';
  import DetailLayout from './DetailLayout.svelte';

  let { project, item, loading = false, error, onretry, onadd, onedit, onduplicate, onreview, density = 'default', class: klass = '' } = $props();
</script>

{#snippet add()}
  <Button data-kumo-control="button" data-kumo-ui="primary" variant="primary" aria-label="Tambah kebutuhan" onclick={() => onadd()}>
    <span>+ Tambah<span class="subject">&nbsp;kebutuhan</span></span>
  </Button>
{/snippet}

{#snippet edit()}
  <ActionMenu label="Aksi kebutuhan" items={[
    { id: 'edit', label: 'Edit kebutuhan', hidden: !onedit, run: () => onedit(item) },
    { id: 'duplicate', label: 'Duplikat kebutuhan', hidden: !onduplicate, run: () => onduplicate(item) }
  ]} />
{/snippet}

{#if loading || error || !item}
  <Page title="Kebutuhan" caption={project} {density} class={klass} {loading} {error} {onretry}>
    {#snippet actions()}{#if onadd}{@render add()}{/if}{/snippet}
    <p data-kumo-request="empty" role="status">Belum ada kebutuhan.</p>
  </Page>
{:else}
<DetailLayout title="Kebutuhan" name={item.name} {density} class={klass}
  actions={onadd ? add : undefined} menu={onedit || onduplicate ? edit : undefined}>
  {#snippet context()}{project}{/snippet}
  {#snippet status()}
    <Badge variant="success">Aktif v{item.version}</Badge>
    {#if item.draft}<Badge variant="warning">Draf v{item.draft.version}</Badge>{/if}
  {/snippet}

  <section>
    <h3>Isi aktif</h3>
    <p>{item.content}</p>
    <p class="muted">Sumber · {item.source}</p>
  </section>
  {#if item.draft}
    <section class="proposal">
      <h3>Usulan perubahan</h3>
      <p>{item.draft.content}</p>
      {#if onreview}
        <Button data-kumo-control="button" onclick={() => onreview(item)}>Tinjau draf</Button>
      {/if}
    </section>
  {/if}
  <section>
    <h3>Tugas terkait</h3>
    {#each item.tasks ?? [] as task}
      <div class="task">
        <span>{task.name}</span>
        <Badge variant={task.done ? 'success' : 'secondary'}>{task.done ? 'Selesai' : 'Terbuka'}</Badge>
      </div>
    {:else}
      <p class="muted">Belum ada tugas terkait.</p>
    {/each}
  </section>

  {#snippet aside()}
    <h3>Aktivitas</h3>
    <ActivityTimeline events={item.activity} />
  {/snippet}
</DetailLayout>
{/if}

<style>
  @container detail (max-width: 24rem) { .subject { display: none; } }
  h3 { margin: 0 0 0.5rem; font-size: 1rem; line-height: 1.4; font-weight: 600; }
  p { margin: 0; white-space: pre-wrap; }
  .muted { font-size: 0.75rem; color: var(--text-color-kumo-subtle); }
  p.muted { margin-top: 0.25rem; }
  .proposal { border-inline-start: 3px solid var(--color-kumo-line); padding-inline-start: 0.875rem; padding-block: 0.25rem; }
  .proposal p:not(:last-child) { margin-bottom: 0.75rem; }
  .task {
    display: grid;
    grid-template-columns: minmax(0, 1fr) auto;
    align-items: start;
    gap: 1rem;
    max-width: 34rem;
    padding-block: calc(var(--kumo-fields) / 2);
  }
  .task + .task { border-top: 1px solid var(--color-kumo-line); }
  .task:first-of-type { padding-top: 0.25rem; }
  .task:last-child { padding-bottom: 0; }
</style>
