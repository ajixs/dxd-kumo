<script>
  import { Pagination } from '@dxd/kumo';

  let page = $state(1);
  let perPage = $state(25);
</script>

<Pagination page={page} setPage={(p) => (page = p)} {perPage} totalCount={500}>
  <Pagination.Info />
  <div class="flex shrink-0 items-center gap-2">
    <Pagination.Controls />
    <Pagination.Separator />
    <Pagination.PageSize
      value={perPage}
      onChange={(size) => {
        perPage = size;
        page = 1;
      }}
    />
  </div>
</Pagination>
