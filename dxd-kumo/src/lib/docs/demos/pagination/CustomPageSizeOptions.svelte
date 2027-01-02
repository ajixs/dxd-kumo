<script>
  import { Pagination } from '@dxd/kumo';

  let page = $state(1);
  let perPage = $state(10);
</script>

<Pagination page={page} setPage={(p) => (page = p)} {perPage} totalCount={200}>
  <Pagination.Info />
  <Pagination.Separator />
  <Pagination.PageSize
    value={perPage}
    onChange={(size) => {
      perPage = size;
      page = 1;
    }}
    options={[10, 20, 50]}
  />
  <Pagination.Controls />
</Pagination>
