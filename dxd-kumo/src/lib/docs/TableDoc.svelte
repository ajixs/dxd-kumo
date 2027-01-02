<script>
  import ComponentExample from './ComponentExample.svelte';
  import PropsTable from './PropsTable.svelte';
  import Snippet from './Snippet.svelte';
  import TableIntro from './demos/table/Intro.svelte';
  import TableCheckboxes from './demos/table/Checkboxes.svelte';
  import TableCompactHeader from './demos/table/CompactHeader.svelte';
  import TableSelectedRow from './demos/table/SelectedRow.svelte';
  import TableFixedLayout from './demos/table/FixedLayout.svelte';
  import TableStickyColumn from './demos/table/StickyColumn.svelte';
  import TableCompactStickyColumn from './demos/table/CompactStickyColumn.svelte';
  import TableFullExample from './demos/table/FullExample.svelte';
  import introCode from './demos/table/Intro.svelte?raw';
  import checkboxCode from './demos/table/Checkboxes.svelte?raw';
  import compactHeaderCode from './demos/table/CompactHeader.svelte?raw';
  import selectedRowCode from './demos/table/SelectedRow.svelte?raw';
  import fixedLayoutCode from './demos/table/FixedLayout.svelte?raw';
  import stickyColumnCode from './demos/table/StickyColumn.svelte?raw';
  import compactStickyCode from './demos/table/CompactStickyColumn.svelte?raw';
  import fullExampleCode from './demos/table/FullExample.svelte?raw';

  const barrelCode = `import { Table } from '@dxd/kumo';`;
  const granularCode = `import { Table } from '@dxd/kumo/components/table';`;
  // Upstream ships this example in React (useReactTable + JSX). This is a Svelte
  // port, so a reader here cannot use any of it. Rewritten against
  // @tanstack/svelte-table's createSvelteTable + FlexRender, which is the Svelte
  // binding for the same headless core.
  const tanstackCode = `// Requires: npm install @tanstack/svelte-table
<script>
  import { Table } from '@dxd/kumo';
  import {
    createSvelteTable,
    getCoreRowModel,
    FlexRender,
  } from '@tanstack/svelte-table';

  let { data, columns } = $props();

  const table = createSvelteTable({
    get data() {
      return data;
    },
    get columns() {
      return columns;
    },
    getCoreRowModel: getCoreRowModel(),
    columnResizeMode: 'onChange',
  });
<\/script>

<Table layout="fixed">
  <colgroup>
    {#each $table.getVisibleLeafColumns() as column (column.id)}
      <col style="width: {column.getSize()}px" />
    {/each}
  </colgroup>
  <Table.Header>
    {#each $table.getHeaderGroups() as headerGroup (headerGroup.id)}
      <Table.Row>
        {#each headerGroup.headers as header (header.id)}
          <Table.Head>
            <FlexRender
              content={header.column.columnDef.header}
              context={header.getContext()}
            />
            <Table.ResizeHandle
              onmousedown={header.getResizeHandler()}
              ontouchstart={header.getResizeHandler()}
            />
          </Table.Head>
        {/each}
      </Table.Row>
    {/each}
  </Table.Header>
  <Table.Body>
    {#each $table.getRowModel().rows as row (row.id)}
      <Table.Row>
        {#each row.getVisibleCells() as cell (cell.id)}
          <Table.Cell>
            <FlexRender
              content={cell.column.columnDef.cell}
              context={cell.getContext()}
            />
          </Table.Cell>
        {/each}
      </Table.Row>
    {/each}
  </Table.Body>
</Table>`;
  const usageCode = `<script>
  import { Table } from '@dxd/kumo';
<\/script>

<Table layout="fixed">
  <Table.Header>
    <Table.Row>
      <Table.Head>Name</Table.Head>
      <Table.Head>Status</Table.Head>
    </Table.Row>
  </Table.Header>
  <Table.Body>
    <Table.Row>
      <Table.Cell>Worker A</Table.Cell>
      <Table.Cell>Active</Table.Cell>
    </Table.Row>
  </Table.Body>
</Table>`;
  const migrationCode = `<script>
  import { Table } from '@dxd/kumo';

  // The id of the row this cell belongs to.
  const id = '1';
  let selectedIds = $state(new Set());

  function toggleRow(value) {
    const next = new Set(selectedIds);
    if (next.has(value)) next.delete(value);
    else next.add(value);
    selectedIds = next;
  }
<\/script>

// Before (deprecated)
<Table.CheckCell onValueChange={(checked) => toggleRow(id)} />

// After
<Table.CheckCell onCheckedChange={(checked) => toggleRow(id)} />

// With event details
<Table.CheckCell
  onCheckedChange={(checked, eventDetails) => {
    toggleRow(id);
    eventDetails?.event.stopPropagation();
  }}
/>`;


</script>

<h1>Table</h1>
<p>A semantic HTML table with styled rows, cells, sticky columns, and row selection support.</p>

<ComponentExample code={introCode}>
  <TableIntro />
</ComponentExample>

<h2>Installation</h2>
<h3>Barrel</h3>
<Snippet code={barrelCode} lang="js" />
<h3>Granular</h3>
<Snippet code={granularCode} lang="js" />

<h2>Usage</h2>
<Snippet code={usageCode} lang="svelte" />

<h2>Examples</h2>

<h3>With Checkboxes</h3>
<p>
  Add row selection with <code>Table.CheckHead</code> and <code>Table.CheckCell</code>. Both accept
  <code>onCheckedChange</code>, which matches the underlying <code>Checkbox</code> component's
  signature and exposes optional event details as a second argument.
</p>
<p>
  The older <code>onValueChange</code> prop still works but is deprecated — the lint
  rule will flag it and it will be removed in a future major version. Migrate
  by renaming the prop:
</p>
<Snippet code={migrationCode} lang="svelte" />
<ComponentExample code={checkboxCode}>
  <TableCheckboxes />
</ComponentExample>

<h3>Compact Header</h3>
<p>A denser header variant with an elevated background.</p>
<ComponentExample code={compactHeaderCode}>
  <TableCompactHeader />
</ComponentExample>

<h3>Selected Row</h3>
<p>Set the row <code>variant="selected"</code> to highlight selected rows with a tinted background.</p>
<ComponentExample code={selectedRowCode}>
  <TableSelectedRow />
</ComponentExample>

<h3>Fixed Layout with Column Sizes</h3>
<p>Use <code>layout="fixed"</code> plus a <code>&lt;colgroup&gt;</code> for equal-width columns.</p>
<ComponentExample code={fixedLayoutCode}>
  <TableFixedLayout />
</ComponentExample>

<h3>Sticky Column</h3>
<p>Pin cells to either edge with <code>sticky="left"</code> or <code>sticky="right"</code> — gradient fade and opaque background are applied automatically.</p>
<ComponentExample code={stickyColumnCode}>
  <TableStickyColumn />
</ComponentExample>

<h3>Compact Header with Sticky Column</h3>
<p>Combining <code>variant="compact"</code> on <code>Table.Header</code> with <code>sticky</code> columns.</p>
<ComponentExample code={compactStickyCode}>
  <TableCompactStickyColumn />
</ComponentExample>

<h3>Full Example</h3>
<p>Complete table with checkboxes, badges, action buttons, and fixed column widths.</p>
<ComponentExample code={fullExampleCode}>
  <TableFullExample />
</ComponentExample>

<h2 id="table-api">API Reference</h2>

<h3>Table</h3>
<p>Root table component. Renders a semantic <code>&lt;table&gt;</code> element.</p>
<PropsTable component="Table" />

<h3>Table.Header</h3>
<p>Table header section. Renders <code>&lt;thead&gt;</code>. Set <code>sticky</code> to pin the header row to the top of the scroll container.</p>
<PropsTable component="Table.Header" />

<h3>Table.Body</h3>
<p>Table body section. Renders <code>&lt;tbody&gt;</code>.</p>
<PropsTable component="Table.Body" />

<h3>Table.Row</h3>
<p>Table row. Supports <code>variant="selected"</code> for highlighting.</p>
<PropsTable component="Table.Row" />

<h3>Table.Head</h3>
<p>Header cell. Renders <code>&lt;th&gt;</code>. Accepts <code>sticky="left"</code> or <code>sticky="right"</code> to pin the column.</p>
<PropsTable component="Table.Head" />

<h3>Table.Cell</h3>
<p>Body cell. Renders <code>&lt;td&gt;</code>. Accepts <code>sticky="left"</code> or <code>sticky="right"</code> to pin the column.</p>
<PropsTable component="Table.Cell" />

<h3>Table.CheckHead</h3>
<p>Header cell with checkbox for "select all" functionality.</p>
<PropsTable component="Table.CheckHead" />

<h3>Table.CheckCell</h3>
<p>Body cell with checkbox for row selection.</p>
<PropsTable component="Table.CheckCell" />

<h3>Table.ResizeHandle</h3>
<p>Draggable handle for column resizing. Use with TanStack Table or custom resize logic.</p>
<PropsTable component="Table.ResizeHandle" />

<h2>TanStack Table Integration</h2>
<p>
  For advanced features like sorting, filtering, and resizable columns, integrate with
  <a href="https://tanstack.com/table" class="text-kumo-link hover:underline" target="_blank" rel="noopener noreferrer">TanStack Table</a>.
  The Table component is designed to work seamlessly with TanStack's headless API.
</p>
<p>
  <strong>Note for this port:</strong> the reference implementation shows this in React
  (<code>useReactTable</code> plus JSX). This is a Svelte package, so the example below is
  written against <code>@tanstack/svelte-table</code> — the Svelte binding for the same
  headless core. Install it first with
  <code>npm install @tanstack/svelte-table</code>.
</p>
<Snippet code={tanstackCode} lang="svelte" />

<h2>Accessibility</h2>
<h3>Semantic HTML</h3>
<p>Table uses semantic <code>&lt;table&gt;</code>, <code>&lt;thead&gt;</code>, <code>&lt;tbody&gt;</code>, <code>&lt;th&gt;</code>, and <code>&lt;td&gt;</code> elements for proper screen reader navigation.</p>
<h3>Checkbox Labels</h3>
<p>Always provide <code>aria-label</code> for <code>Table.CheckHead</code> and <code>Table.CheckCell</code> to describe their purpose.</p>
<h3>Keyboard Navigation</h3>
<p><kbd class="rounded bg-kumo-control px-1.5 py-0.5">Tab</kbd> moves focus through interactive elements. Checkboxes respond to <kbd class="rounded bg-kumo-control px-1.5 py-0.5">Space</kbd>.</p>
