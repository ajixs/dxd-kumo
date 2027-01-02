<script>
  // Pagination docs page — mirrors upstream
  // packages/kumo-docs-astro/src/pages/components/pagination.mdx
  // plus every demo from PaginationDemo.tsx.
  import ComponentExample from './ComponentExample.svelte';
  import PropsTable from './PropsTable.svelte';
  import Snippet from './Snippet.svelte';
  import PaginationUsage from './demos/pagination/Usage.svelte';
  import PaginationFullControls from './demos/pagination/FullControls.svelte';
  import PaginationSimpleControls from './demos/pagination/SimpleControls.svelte';
  import PaginationUnknownTotals from './demos/pagination/UnknownTotals.svelte';
  import PaginationMidPage from './demos/pagination/MidPage.svelte';
  import PaginationEmptyResults from './demos/pagination/EmptyResults.svelte';
  import PaginationLargeDataset from './demos/pagination/LargeDataset.svelte';
  import PaginationCustomText from './demos/pagination/CustomText.svelte';
  import PaginationPageSizeSelector from './demos/pagination/PageSizeSelector.svelte';
  import PaginationCustomPageSizeOptions from './demos/pagination/CustomPageSizeOptions.svelte';
  import PaginationCustomInfoText from './demos/pagination/CustomInfoText.svelte';
  import PaginationCustomLayout from './demos/pagination/CustomLayout.svelte';
  import PaginationDropdownSelector from './demos/pagination/DropdownSelector.svelte';
  import PaginationInternationalization from './demos/pagination/Internationalization.svelte';
  import usageCode from './demos/pagination/Usage.svelte?raw';
  import fullCode from './demos/pagination/FullControls.svelte?raw';
  import simpleCode from './demos/pagination/SimpleControls.svelte?raw';
  import unknownTotalCode from './demos/pagination/UnknownTotals.svelte?raw';
  import midPageCode from './demos/pagination/MidPage.svelte?raw';
  import emptyCode from './demos/pagination/EmptyResults.svelte?raw';
  import largeDatasetCode from './demos/pagination/LargeDataset.svelte?raw';
  import customTextCode from './demos/pagination/CustomText.svelte?raw';
  import pageSizeSelectorCode from './demos/pagination/PageSizeSelector.svelte?raw';
  import customPageSizeOptionsCode from './demos/pagination/CustomPageSizeOptions.svelte?raw';
  import compoundCustomInfoCode from './demos/pagination/CustomInfoText.svelte?raw';
  import pageSizeRightCode from './demos/pagination/CustomLayout.svelte?raw';
  import dropdownSelectorCode from './demos/pagination/DropdownSelector.svelte?raw';
  import i18nCode from './demos/pagination/Internationalization.svelte?raw';

  const barrelCode = `import { Pagination } from '@dxd/kumo';`;
  const granularCode = `import { Pagination } from '@dxd/kumo/components/pagination';`;















</script>

<h1>Pagination</h1>
<p>A page navigation component for navigating through paginated content.</p>

<!-- Hero: basic demo -->
<ComponentExample code={usageCode}>
  <PaginationUsage />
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
<ComponentExample code={fullCode}>
  <PaginationFullControls />
</ComponentExample>

<h3>Simple Controls</h3>
<p>
  Use <code>controls="simple"</code> for a minimal pagination with only previous
  and next buttons.
</p>
<ComponentExample code={simpleCode}>
  <PaginationSimpleControls />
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
<ComponentExample code={unknownTotalCode}>
  <PaginationUnknownTotals />
</ComponentExample>

<h3>Mid-Page State</h3>
<p>Pagination in the middle of a dataset with all navigation enabled.</p>
<ComponentExample code={midPageCode}>
  <PaginationMidPage />
</ComponentExample>

<h3>Empty Results</h3>
<p>
  With <code>totalCount=&#123;0&#125;</code>, Pagination shows a single empty
  page and <code>setPage</code> is never called with page 0. On page 1, every
  navigation button is disabled. If results can become empty while on a later
  page (for example, after filtering), reset <code>page</code> to 1.
</p>
<ComponentExample code={emptyCode}>
  <PaginationEmptyResults />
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
<ComponentExample code={largeDatasetCode}>
  <PaginationLargeDataset />
</ComponentExample>

<h3>Custom Text</h3>
<p>You can set custom pagination text.</p>
<ComponentExample code={customTextCode}>
  <PaginationCustomText />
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
<ComponentExample code={pageSizeSelectorCode}>
  <PaginationPageSizeSelector />
</ComponentExample>

<h3>Custom Page Size Options</h3>
<p>
  Customize the available page size options with the <code>options</code> prop.
  Defaults to <code>[25, 50, 100, 250]</code>.
</p>
<ComponentExample code={customPageSizeOptionsCode}>
  <PaginationCustomPageSizeOptions />
</ComponentExample>

<h3>Custom Info Text</h3>
<p>Use a render function to customize the info text.</p>
<ComponentExample code={compoundCustomInfoCode}>
  <PaginationCustomInfoText />
</ComponentExample>

<h3>Custom Layout</h3>
<p>Arrange components in any order. Here the page size selector is on the right.</p>
<ComponentExample code={pageSizeRightCode}>
  <PaginationCustomLayout />
</ComponentExample>

<h3>Dropdown Page Selector</h3>
<p>
  Use <code>pageSelector="dropdown"</code> on
  <code>Pagination.Controls</code> to render a dropdown select instead of a text
  input for page navigation. This is useful when you want users to pick from a
  list of available pages rather than typing a number.
</p>
<ComponentExample code={dropdownSelectorCode}>
  <PaginationDropdownSelector />
</ComponentExample>

<h2>Internationalization</h2>
<p>
  Use the <code>labels</code> prop to customize all UI strings for different
  locales. All labels default to English.
</p>
<ComponentExample code={i18nCode}>
  <PaginationInternationalization />
</ComponentExample>

<h2>API Reference</h2>
<PropsTable component="Pagination" />
<PropsTable component="Pagination.Info" />
<PropsTable component="Pagination.PageSize" />
<PropsTable component="Pagination.Controls" />
<PropsTable component="Pagination.Separator" />
