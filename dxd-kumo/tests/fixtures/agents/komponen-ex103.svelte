<script>
  import { Pagination } from '@dxd/kumo';

  let page = $state(1);
  let hasMore = $state(true);

  // Replace with your own fetch: load page `page`, then update `hasMore`.
  async function load(p) {
    const res = await fetch('/api/events?cursor=' + p);
    const data = await res.json();
    hasMore = data.hasMore;
  }
</script>

<Pagination
  {page}
  setPage={(p) => {
    page = p;
    load(p);
  }}
  hasNextPage={hasMore}
  text={({ page: current }) => 'Page ' + current}
/>
