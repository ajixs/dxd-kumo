<script>
  import { Pagination } from '@dxd/kumo';

  let page = $state(1);
</script>

<Pagination page={page} setPage={(p) => (page = p)} perPage={25} totalCount={100}>
  <Pagination.Info
    render={({ page, totalCount }) =>
      `Page ${page} of ${Math.ceil((totalCount ?? 1) / 25)}`}
  />
  <Pagination.Controls />
</Pagination>
