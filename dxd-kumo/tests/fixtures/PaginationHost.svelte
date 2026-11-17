<script>
  // Host for the Pagination audit: shorthand modes plus the composed API.
  import { Pagination } from '../../src/lib/custom/pagination-compound.js';

  let { mode = 'default' } = $props();

  let page = $state(1);
  let perPage = $state(25);

  const setPage = (p) => (page = p);
</script>

{#if mode === 'default'}
  <Pagination {page} {setPage} perPage={10} totalCount={100} />
{:else if mode === 'unknown'}
  <Pagination
    {page}
    {setPage}
    hasNextPage={true}
    text={({ page: current }) => `Page ${current}`}
  />
{:else if mode === 'empty'}
  <Pagination {page} {setPage} perPage={10} totalCount={0} />
{:else if mode === 'compound'}
  <Pagination {page} {setPage} {perPage} totalCount={500}>
    <Pagination.Info />
    <Pagination.Separator />
    <Pagination.PageSize
      value={perPage}
      onChange={(size) => {
        perPage = size;
        page = 1;
      }}
    />
    <Pagination.Controls />
  </Pagination>
{/if}
