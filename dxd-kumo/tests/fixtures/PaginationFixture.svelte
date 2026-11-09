<script>
  // Fixture exercising the Pagination compound + legacy surface for the
  // vitest suite.
  import { Pagination } from '@dxd/kumo/components/pagination';

  let basicPage = $state(1);
  let midPage = $state(5);
  let unknownPage = $state(1);
  let perPage = $state(25);
</script>

<div>
  <!-- Legacy API -->
  <div data-testid="legacy">
    <Pagination
      page={basicPage}
      setPage={(v) => (basicPage = v)}
      perPage={10}
      totalCount={100}
    />
  </div>

  <!-- Legacy API, simple controls -->
  <div data-testid="legacy-simple">
    <Pagination
      page={basicPage}
      setPage={(v) => (basicPage = v)}
      perPage={10}
      totalCount={100}
      controls="simple"
    />
  </div>

  <!-- Legacy text render prop -->
  <div data-testid="legacy-text">
    <Pagination
      page={basicPage}
      setPage={(v) => (basicPage = v)}
      perPage={10}
      totalCount={100}
      text={({ perPage: pp }) => `Page ${basicPage} - showing ${pp} per page`}
    />
  </div>

  <!-- Unknown totals -->
  <div data-testid="unknown-total">
    <Pagination
      page={unknownPage}
      setPage={(v) => (unknownPage = v)}
      hasNextPage={unknownPage < 3}
      text={() => `Page ${unknownPage}`}
    />
  </div>

  <!-- Empty results -->
  <div data-testid="empty">
    <Pagination
      page={basicPage}
      setPage={(v) => (basicPage = v)}
      perPage={10}
      totalCount={0}
    />
  </div>

  <!-- Mid page -->
  <div data-testid="mid-page">
    <Pagination
      page={midPage}
      setPage={(v) => (midPage = v)}
      perPage={10}
      totalCount={100}
    />
  </div>

  <!-- Compound API -->
  <div data-testid="compound">
    <Pagination
      page={basicPage}
      setPage={(v) => (basicPage = v)}
      {perPage}
      totalCount={500}
    >
      <Pagination.Info />
      <Pagination.Separator />
      <Pagination.PageSize
        value={perPage}
        onChange={(size) => {
          perPage = size;
        }}
      />
      <Pagination.Controls />
    </Pagination>
  </div>

  <!-- Compound API with custom info text -->
  <div data-testid="compound-custom-info">
    <Pagination
      page={basicPage}
      setPage={(v) => (basicPage = v)}
      perPage={25}
      totalCount={100}
    >
      <Pagination.Info
        render={({ page, totalCount }) =>
          `Page ${page} of ${Math.ceil((totalCount ?? 1) / 25)}`}
      />
      <Pagination.Controls />
    </Pagination>
  </div>

  <!-- Custom i18n labels -->
  <div data-testid="i18n">
    <Pagination
      page={basicPage}
      setPage={(v) => (basicPage = v)}
      perPage={10}
      totalCount={100}
      labels={{
        firstPage: 'Première page',
        previousPage: 'Page précédente',
        nextPage: 'Page suivante',
        lastPage: 'Dernière page',
        pageNumber: 'Numéro de page',
        pageSize: 'Taille de page',
      }}
    >
      <Pagination.Info />
      <Pagination.Controls />
    </Pagination>
  </div>
</div>
