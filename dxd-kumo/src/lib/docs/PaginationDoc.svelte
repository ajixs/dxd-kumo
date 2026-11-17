<script>
  // Pagination docs page — mirrors upstream
  // packages/kumo-docs-astro/src/pages/components/pagination.mdx
  // plus every demo from PaginationDemo.tsx.
  import { Pagination } from '../custom/pagination-compound.js';
  import ComponentExample from './ComponentExample.svelte';
  import PropsTable from './PropsTable.svelte';
  import Snippet from './Snippet.svelte';

  const barrelCode = `import { Pagination } from '@dxd/kumo';`;
  const granularCode = `import { Pagination } from '@dxd/kumo/components/pagination';`;

  const usageCode = `<script>
  import { Pagination } from '@dxd/kumo';

  let page = $state(1);
<\/script>

<Pagination {page} setPage={(p) => (page = p)} perPage={10} totalCount={100} />`;

  // ---- Demo states ----
  let basicPage = $state(1);
  let simplePage = $state(1);
  let unknownPage = $state(1);
  let fullPage = $state(1);
  let midPage = $state(5);
  let emptyPage = $state(1);
  let largePage = $state(1);
  let customTextPage = $state(1);
  let pageSizePage = $state(1);
  let pageSizePerPage = $state(25);
  let customOptionsPage = $state(1);
  let customOptionsPerPage = $state(10);
  let customInfoPage = $state(1);
  let dropdownPage = $state(1);
  let dropdownPerPage = $state(25);
  let pageSizeRightPage = $state(1);
  let pageSizeRightPerPage = $state(25);
  let i18nPage = $state(1);

  const unknownHasNextPage = $derived(unknownPage < 3);

  const fullCode = `<script>
  import { Pagination } from '@dxd/kumo';

  let page = $state(1);
<\/script>

<Pagination
  page={page}
  setPage={(p) => (page = p)}
  perPage={10}
  totalCount={100}
  controls="full"
/>`;

  const simpleCode = `<script>
  import { Pagination } from '@dxd/kumo';

  let page = $state(1);
<\/script>

<Pagination
  page={page}
  setPage={(p) => (page = p)}
  perPage={10}
  totalCount={100}
  controls="simple"
/>`;

  const unknownTotalCode = `<script>
  import { Pagination } from '@dxd/kumo';

  let page = $state(1);
  let hasMore = $state(true);

  // Replace with your own fetch: load page \`page\`, then update \`hasMore\`.
  async function load(p) {
    const res = await fetch('/api/events?cursor=' + p);
    const data = await res.json();
    hasMore = data.hasMore;
  }
<\/script>

<Pagination
  {page}
  setPage={(p) => {
    page = p;
    load(p);
  }}
  hasNextPage={hasMore}
  text={({ page: current }) => 'Page ' + current}
/>`;

  const midPageCode = `<script>
  import { Pagination } from '@dxd/kumo';

  let page = $state(1);
<\/script>

<Pagination page={page} setPage={(p) => (page = p)} perPage={10} totalCount={100} />`;

  const emptyCode = `<script>
  import { Pagination } from '@dxd/kumo';

  let page = $state(1);
<\/script>

<Pagination page={page} setPage={(p) => (page = p)} perPage={10} totalCount={0} />`;

  const largeDatasetCode = `<script>
  import { Pagination } from '@dxd/kumo';

  let page = $state(1);
<\/script>

<Pagination page={page} setPage={(p) => (page = p)} perPage={25} totalCount={1250} />`;

  const customTextCode = `<script>
  import { Pagination } from '@dxd/kumo';

  let page = $state(1);
<\/script>

<Pagination
  text={({ perPage }) =>
    \`Page \${page} - showing \${perPage} per page\`}
  page={page}
  setPage={(p) => (page = p)}
  perPage={25}
  totalCount={100}
/>`;

  const pageSizeSelectorCode = `<script>
  import { Pagination } from '@dxd/kumo';

  let page = $state(1);
  let perPage = $state(25);
<\/script>

<Pagination page={page} setPage={(p) => (page = p)} {perPage} totalCount={500}>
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
</Pagination>`;

  const customPageSizeOptionsCode = `<script>
  import { Pagination } from '@dxd/kumo';

  let page = $state(1);
  let perPage = $state(10);
<\/script>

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
</Pagination>`;

  const compoundCustomInfoCode = `<script>
  import { Pagination } from '@dxd/kumo';

  let page = $state(1);
<\/script>

<Pagination page={page} setPage={(p) => (page = p)} perPage={25} totalCount={100}>
  <Pagination.Info
    render={({ page, totalCount }) =>
      \`Page \${page} of \${Math.ceil((totalCount ?? 1) / 25)}\`}
  />
  <Pagination.Controls />
</Pagination>`;

  const dropdownSelectorCode = `<script>
  import { Pagination } from '@dxd/kumo';

  let page = $state(1);
  let perPage = $state(25);
<\/script>

<Pagination page={page} setPage={(p) => (page = p)} {perPage} totalCount={500}>
  <Pagination.Info />
  <Pagination.Separator />
  <Pagination.PageSize
    value={perPage}
    onChange={(size) => {
      perPage = size;
      page = 1;
    }}
  />
  <Pagination.Controls pageSelector="dropdown" />
</Pagination>`;

  const pageSizeRightCode = `<script>
  import { Pagination } from '@dxd/kumo';

  let page = $state(1);
  let perPage = $state(25);
<\/script>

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
</Pagination>`;

  const i18nCode = `<script>
  import { Pagination } from '@dxd/kumo';

  let page = $state(1);
<\/script>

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
      \`Affichage de \${pageShowingRange} sur \${totalCount}\`}
  />
  <Pagination.Controls />
</Pagination>`;
</script>

<h1>Pagination</h1>
<p>A page navigation component for navigating through paginated content.</p>

<!-- Hero: basic demo -->
<ComponentExample code={usageCode} controlled>
  <Pagination
    page={basicPage}
    setPage={(p) => (basicPage = p)}
    perPage={10}
    totalCount={100}
  />
</ComponentExample>

<h2>Installation</h2>
<h3>Barrel</h3>
<Snippet code={barrelCode} lang="js" />
<h3>Granular</h3>
<Snippet code={granularCode} lang="js" />

<h2>Usage</h2>
<Snippet code={usageCode} lang="svelte" />

<h2>Examples</h2>

<h3>Full Controls (Default)</h3>
<p>
  The default pagination includes first, previous, page input, next, and last
  buttons.
</p>
<ComponentExample code={fullCode} controlled>
  <Pagination
    page={fullPage}
    setPage={(p) => (fullPage = p)}
    perPage={10}
    totalCount={100}
    controls="full"
  />
</ComponentExample>

<h3>Simple Controls</h3>
<p>
  Use <code>controls="simple"</code> for a minimal pagination with only previous
  and next buttons.
</p>
<ComponentExample code={simpleCode} controlled>
  <Pagination
    page={simplePage}
    setPage={(p) => (simplePage = p)}
    perPage={10}
    totalCount={100}
    controls="simple"
  />
</ComponentExample>

<h3>Unknown Totals</h3>
<p>
  Use <code>hasNextPage</code> when the data source does not return a total
  count. This is common for cursor-based APIs, where calculating the total can
  be expensive or unavailable. Set it from the response's next-page signal to
  keep Next enabled only while another result set exists.
</p>
<p>
  Without a total, users can only move sequentially, so Pagination hides the
  first, last, and page-selector controls. The <code>page</code> value remains
  useful for the UI, but your application is responsible for storing and
  sending the cursor or continuation token for each request.
</p>
<Snippet code={unknownTotalCode} lang="svelte" />
<ComponentExample code={unknownTotalCode} controlled>
  <Pagination
    page={unknownPage}
    setPage={(p) => (unknownPage = p)}
    hasNextPage={unknownHasNextPage}
    text={({ page: current }) => `Page ${current}`}
  />
</ComponentExample>

<h3>Mid-Page State</h3>
<p>Pagination in the middle of a dataset with all navigation enabled.</p>
<ComponentExample code={midPageCode} controlled>
  <Pagination
    page={midPage}
    setPage={(p) => (midPage = p)}
    perPage={10}
    totalCount={100}
  />
</ComponentExample>

<h3>Empty Results</h3>
<p>
  With <code>totalCount=&#123;0&#125;</code>, Pagination shows a single empty
  page and <code>setPage</code> is never called with page 0. On page 1, every
  navigation button is disabled. If results can become empty while on a later
  page (for example, after filtering), reset <code>page</code> to 1.
</p>
<ComponentExample code={emptyCode} controlled>
  <Pagination
    page={emptyPage}
    setPage={(p) => (emptyPage = p)}
    perPage={10}
    totalCount={0}
  />
</ComponentExample>

<h3>Page Input</h3>
<p>
  The page input accepts whole page numbers. Press Enter or move focus away to
  go to that page. Numbers outside the range go to the first or last page.
  Anything else, such as <code>abc</code>, <code>2.5</code> or <code>1e1</code>,
  puts back the current page without calling <code>setPage</code>.
</p>

<h3>Large Dataset</h3>
<p>Pagination handles large datasets with many pages.</p>
<ComponentExample code={largeDatasetCode} controlled>
  <Pagination
    page={largePage}
    setPage={(p) => (largePage = p)}
    perPage={25}
    totalCount={1250}
  />
</ComponentExample>

<h3>Custom Text</h3>
<p>You can set custom pagination text.</p>
<ComponentExample code={customTextCode} controlled>
  <Pagination
    text={({ perPage }) => `Page ${customTextPage} - showing ${perPage} per page`}
    page={customTextPage}
    setPage={(p) => (customTextPage = p)}
    perPage={25}
    totalCount={100}
  />
</ComponentExample>

<h2>Compound Components</h2>
<p>
  For more control over layout and features, use the compound component API.
  This allows you to compose <code>Pagination.Info</code>,
  <code>Pagination.PageSize</code>, <code>Pagination.Controls</code>, and
  <code>Pagination.Separator</code> in any order.
</p>

<h3>Page Size Selector</h3>
<p>Add a dropdown to let users select the number of items per page.</p>
<ComponentExample code={pageSizeSelectorCode} controlled>
  <Pagination
    page={pageSizePage}
    setPage={(p) => (pageSizePage = p)}
    perPage={pageSizePerPage}
    totalCount={500}
  >
    <Pagination.Info />
    <Pagination.Separator />
    <Pagination.PageSize
      value={pageSizePerPage}
      onChange={(size) => {
        pageSizePerPage = size;
        pageSizePage = 1;
      }}
    />
    <Pagination.Controls />
  </Pagination>
</ComponentExample>

<h3>Custom Page Size Options</h3>
<p>
  Customize the available page size options with the <code>options</code> prop.
  Defaults to <code>[25, 50, 100, 250]</code>.
</p>
<ComponentExample code={customPageSizeOptionsCode} controlled>
  <Pagination
    page={customOptionsPage}
    setPage={(p) => (customOptionsPage = p)}
    perPage={customOptionsPerPage}
    totalCount={200}
  >
    <Pagination.Info />
    <Pagination.Separator />
    <Pagination.PageSize
      value={customOptionsPerPage}
      onChange={(size) => {
        customOptionsPerPage = size;
        customOptionsPage = 1;
      }}
      options={[10, 20, 50]}
    />
    <Pagination.Controls />
  </Pagination>
</ComponentExample>

<h3>Custom Info Text</h3>
<p>Use a render function to customize the info text.</p>
<ComponentExample code={compoundCustomInfoCode} controlled>
  <Pagination
    page={customInfoPage}
    setPage={(p) => (customInfoPage = p)}
    perPage={25}
    totalCount={100}
  >
    <Pagination.Info
      render={({ page, totalCount }) =>
        `Page ${page} of ${Math.ceil((totalCount ?? 1) / 25)}`}
    />
    <Pagination.Controls />
  </Pagination>
</ComponentExample>

<h3>Custom Layout</h3>
<p>Arrange components in any order. Here the page size selector is on the right.</p>
<ComponentExample code={pageSizeRightCode} controlled>
  <Pagination
    page={pageSizeRightPage}
    setPage={(p) => (pageSizeRightPage = p)}
    perPage={pageSizeRightPerPage}
    totalCount={500}
  >
    <Pagination.Info />
    <div class="flex shrink-0 items-center gap-2">
      <Pagination.Controls />
      <Pagination.Separator />
      <Pagination.PageSize
        value={pageSizeRightPerPage}
        onChange={(size) => {
          pageSizeRightPerPage = size;
          pageSizeRightPage = 1;
        }}
      />
    </div>
  </Pagination>
</ComponentExample>

<h3>Dropdown Page Selector</h3>
<p>
  Use <code>pageSelector="dropdown"</code> on
  <code>Pagination.Controls</code> to render a dropdown select instead of a text
  input for page navigation. This is useful when you want users to pick from a
  list of available pages rather than typing a number.
</p>
<ComponentExample code={dropdownSelectorCode} controlled>
  <Pagination
    page={dropdownPage}
    setPage={(p) => (dropdownPage = p)}
    perPage={dropdownPerPage}
    totalCount={500}
  >
    <Pagination.Info />
    <Pagination.Separator />
    <Pagination.PageSize
      value={dropdownPerPage}
      onChange={(size) => {
        dropdownPerPage = size;
        dropdownPage = 1;
      }}
    />
    <Pagination.Controls pageSelector="dropdown" />
  </Pagination>
</ComponentExample>

<h2>Internationalization</h2>
<p>
  Use the <code>labels</code> prop to customize all UI strings for different
  locales. All labels default to English.
</p>
<ComponentExample code={i18nCode} controlled>
  <Pagination
    page={i18nPage}
    setPage={(p) => (i18nPage = p)}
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
    <Pagination.Info
      render={({ pageShowingRange, totalCount }) =>
        `Affichage de ${pageShowingRange} sur ${totalCount}`}
    />
    <Pagination.Controls />
  </Pagination>
</ComponentExample>

<h2>API Reference</h2>
<PropsTable component="Pagination" />
<PropsTable component="Pagination.Info" />
<PropsTable component="Pagination.PageSize" />
<PropsTable component="Pagination.Controls" />
<PropsTable component="Pagination.Separator" />
