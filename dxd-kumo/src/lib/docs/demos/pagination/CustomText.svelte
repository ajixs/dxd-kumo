<script>
  import { Pagination } from '@dxd/kumo';

  let page = $state(1);
</script>

<Pagination
  text={({ perPage }) =>
    `Page ${page} - showing ${perPage} per page`}
  page={page}
  setPage={(p) => (page = p)}
  perPage={25}
  totalCount={100}
/>
