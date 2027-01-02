<script>
  import { Pagination } from '@dxd/kumo';

  let page = $state(1);
</script>

<Pagination
  page={page}
  setPage={(p) => (page = p)}
  perPage={10}
  totalCount={100}
  controls="simple"
/>
