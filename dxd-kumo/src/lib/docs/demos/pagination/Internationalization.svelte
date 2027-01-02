<script>
  import { Pagination } from '@dxd/kumo';

  let page = $state(1);
</script>

<Pagination
  page={page}
  setPage={(p) => (page = p)}
  perPage={10}
  totalCount={100}
  labels={{
    firstPage: "Première page",
    previousPage: "Page précédente",
    nextPage: "Page suivante",
    lastPage: "Dernière page",
    pageNumber: "Numéro de page",
    pageSize: "Taille de page",
  }}
>
  <Pagination.Info
    render={({ pageShowingRange, totalCount }) =>
      `Affichage de ${pageShowingRange} sur ${totalCount}`}
  />
  <Pagination.Controls />
</Pagination>
