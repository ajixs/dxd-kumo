<script>
  import { Button } from '@dxd/kumo/components/button';
  import Page from './Page.svelte';
  import { Table } from '@dxd/kumo/components/table';
  import { Badge } from '@dxd/kumo/components/badge';
  import { Input } from '@dxd/kumo/components/input';
  import { Select } from '@dxd/kumo/components/select';
  import { Pagination } from '@dxd/kumo/components/pagination';
  import ActionMenu from '../patterns/ActionMenu.svelte';

  let { title, caption, loading = false, error, onretry, rows = [], actions, pageSize = 10, density = 'default', class: klass = '' } = $props();
  let filtersNode;
  function clearFilters() {
    query = '';
    status = 'all';
    requested = 1;
    filtersNode.querySelector('input')?.focus();
  }
  let query = $state('');
  let status = $state('all');
  let requested = $state(1);
  const filters = [{ value: 'all', label: 'Semua status' }, { value: 'open', label: 'Terbuka' }, { value: 'done', label: 'Selesai' }];
  const filtered = $derived(rows.filter(r => (status === 'all' || r.done === (status === 'done')) &&
    [r.name, r.owner, r.id].join(' ').toLowerCase().includes(query.trim().toLowerCase())));
  const limit = $derived(Math.max(1, Math.floor(pageSize) || 10));
  const page = $derived(Math.min(requested, Math.max(1, Math.ceil(filtered.length / limit))));
  const visible = $derived(filtered.slice((page - 1) * limit, page * limit));
</script>

<Page {title} {caption} {loading} {error} {onretry} {density} class={klass}>
  <div bind:this={filtersNode} class="filters" data-kumo-zone="toolbar" data-kumo-ui="toolbar">
    <Input data-kumo-control="input" data-kumo-ui="input" type="search" aria-label="Cari tugas" placeholder="Cari tugas atau pemilik" bind:value={query} oninput={() => requested = 1} />
    <Select data-kumo-control="select" data-kumo-ui="select" aria-label="Filter status" items={filters} bind:value={status} onValueChange={() => requested = 1}/>
  </div>
  {#if visible.length}
    <Table data-kumo-zone="records" layout="fixed" aria-label={title}>
      <colgroup>
        <col/><col class="owner" style="width:22%"/><col style="width:6rem"/>
        {#if actions}<col style="width:3rem"/>{/if}
      </colgroup>
      <Table.Header><Table.Row>
        <Table.Head>Tugas</Table.Head><Table.Head class="owner">Pemilik</Table.Head>
        <Table.Head>Status</Table.Head>
        {#if actions}<Table.Head aria-label="Aksi"></Table.Head>{/if}
      </Table.Row></Table.Header>
      <Table.Body>
        {#each visible as row (row.id)}
          <Table.Row>
            <Table.Cell>{row.name}<small>{row.id}<span> · {row.owner}</span></small></Table.Cell>
            <Table.Cell class="owner">{row.owner}</Table.Cell>
            <Table.Cell><Badge variant={row.done ? 'success' : 'secondary'}>{row.done ? 'Selesai' : 'Terbuka'}</Badge></Table.Cell>
            {#if actions}
              <Table.Cell><ActionMenu label={'Aksi ' + row.name} items={actions(row)} /></Table.Cell>
            {/if}
          </Table.Row>
        {/each}
      </Table.Body>
    </Table>
    <div class="paging" data-kumo-zone="pagination">
      <Pagination {page} perPage={limit} totalCount={filtered.length} setPage={p => requested = p}
        controls="simple" text={({pageShowingRange}) => pageShowingRange + ' dari ' + filtered.length}
        labels={{ nextPage: 'Berikutnya', previousPage: 'Sebelumnya' }} />
    </div>
  {:else}
    <p role="status">{rows.length ? 'Tidak ada tugas yang cocok.' : 'Belum ada tugas.'}</p>
    {#if rows.length}
      <Button variant="ghost" data-kumo-control="button" onclick={clearFilters}>Hapus filter</Button>
    {/if}
  {/if}
</Page>

<style>
  .filters { display: flex; flex-wrap: wrap; gap: 0.75rem; margin-bottom: var(--kumo-fields); }
  .filters > :global(:first-child) { flex: 1 1 14rem; min-width: 0; }
  .paging { margin-top: var(--kumo-fields); }
  small { display: block; font-size: 0.75rem; color: var(--text-color-kumo-subtle); margin-top: 0.25rem; }
  small span { display: none; }
  @container page (max-width: 35rem) {
    small span { display: inline; }
    .paging { margin-top: 0.75rem; }
    .filters { gap: 0.5rem; }
    .filters > :global(:first-child) { flex-basis: 100%; }
    .filters ~ :global(table .owner) { display: none; }
    .filters ~ :global(table :is(th,td)) { padding-inline: 0.25rem; }
    .filters ~ :global(table col:nth-child(3)) { width: 5rem !important; }
  }
</style>
