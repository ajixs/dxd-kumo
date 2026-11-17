<script>
  import Table from '../custom/table-compound.js';
  import LayerCard from '../custom/LayerCard.svelte';
  import Badge from '../custom/Badge.svelte';
  import Button from '../custom/Button.svelte';
  import DropdownMenu from '../custom/dropdown-compound.js';
  import ComponentExample from './ComponentExample.svelte';
  import PropsTable from './PropsTable.svelte';
  import Snippet from './Snippet.svelte';

  const introCode = `<script>
  import { Table } from '@dxd/kumo';

  const rows = [
    { id: '1', subject: 'Kumo v1.0.0 released', from: 'Visal In', date: '5 seconds ago' },
    { id: '2', subject: 'New Job Offer', from: 'Cloudflare', date: '10 minutes ago' },
    { id: '3', subject: 'Daily Email Digest', from: 'Cloudflare', date: '1 hour ago', tags: ['promotion'] },
  ];
<\/script>

<Table>
  <Table.Header>
    <Table.Row>
      <Table.Head>Subject</Table.Head>
      <Table.Head>From</Table.Head>
      <Table.Head>Date</Table.Head>
    </Table.Row>
  </Table.Header>
  <Table.Body>
    {#each rows as row (row.id)}
      <Table.Row>
        <Table.Cell>{row.subject}</Table.Cell>
        <Table.Cell>{row.from}</Table.Cell>
        <Table.Cell>{row.date}</Table.Cell>
      </Table.Row>
    {/each}
  </Table.Body>
</Table>`;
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
  const checkboxCode = `<script>
  import { Table } from '@dxd/kumo';

  const rows = [
    { id: '1', subject: 'Kumo v1.0.0 released', subject: 'Kumo v1.0.0 released' },
    { id: '2', subject: 'New Job Offer', subject: 'New Job Offer' },
    { id: '3', subject: 'Daily Email Digest', subject: 'Daily Email Digest' },
  ];
  let selectedIds = $state(new Set());

  function toggleRow(id) {
    const next = new Set(selectedIds);
    if (next.has(id)) next.delete(id);
    else next.add(id);
    selectedIds = next;
  }

  function toggleAll() {
    selectedIds =
      selectedIds.size === rows.length
        ? new Set()
        : new Set(rows.map((row) => row.id));
  }
<\/script>

<Table.CheckHead
  checked={selectedIds.size === rows.length}
  indeterminate={selectedIds.size > 0 && selectedIds.size < rows.length}
  onCheckedChange={toggleAll}
/>
{#snippet row(row)}
  <Table.CheckCell
    checked={selectedIds.has(row.id)}
    onCheckedChange={() => toggleRow(row.id)}
  />
{/snippet}`;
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
  const compactHeaderCode = `<script>
  import { Table } from '@dxd/kumo';
<\/script>

<Table.Header variant="compact">
  <Table.Row>
    <Table.Head>Subject</Table.Head>
    <Table.Head>From</Table.Head>
    <Table.Head>Date</Table.Head>
  </Table.Row>
</Table.Header>`;
  const selectedRowCode = `<script>
  import { Table } from '@dxd/kumo';

  const rows = [
    { id: '1', subject: 'Kumo v1.0.0 released', from: 'Visal In', date: '5 seconds ago' },
    { id: '2', subject: 'New Job Offer', from: 'Cloudflare', date: '10 minutes ago' },
  ];

  let selectedIds = $state(new Set());

  function toggleRow(id) {
    const next = new Set(selectedIds);
    if (next.has(id)) next.delete(id);
    else next.add(id);
    selectedIds = next;
  }
<\/script>

<Table>
  <Table.Header>
    <Table.Row>
      <Table.Head>Subject</Table.Head>
      <Table.Head>From</Table.Head>
      <Table.Head>Date</Table.Head>
    </Table.Row>
  </Table.Header>
  <Table.Body>
    {#each rows as row (row.id)}
      <Table.Row variant={selectedIds.has(row.id) ? 'selected' : 'default'}>
        <Table.CheckCell
          checked={selectedIds.has(row.id)}
          onCheckedChange={() => toggleRow(row.id)}
        />
        <Table.Cell>{row.subject}</Table.Cell>
        <Table.Cell>{row.from}</Table.Cell>
        <Table.Cell>{row.date}</Table.Cell>
      </Table.Row>
    {/each}
  </Table.Body>
</Table>`;
  const fixedLayoutCode = `<script>
  import { Table } from '@dxd/kumo';
<\/script>

<Table layout="fixed">
  <colgroup>
    <col />
    <col class="w-[150px]" />
    <col class="w-[150px]" />
  </colgroup>
  <!-- … -->
</Table>`;
  const stickyColumnCode = `<script>
  import { Table, Button, DropdownMenu } from '@dxd/kumo';

  const rows = [
    { id: '1', subject: 'Kumo v1.0.0 released', from: 'Visal In', date: '5 seconds ago' },
    { id: '2', subject: 'New Job Offer', from: 'Cloudflare', date: '10 minutes ago' },
    { id: '3', subject: 'Daily Email Digest', from: 'Cloudflare', date: '1 hour ago', tags: ['promotion'] },
    { id: '4', subject: 'GitLab - New Comment', from: 'Rob Knecht', date: '1 day ago' },
  ];
<\/script>

<Table>
  <Table.Header>
    <Table.Row>
      <Table.Head>Subject</Table.Head>
      <Table.Head>From</Table.Head>
      <Table.Head>Date</Table.Head>
      <Table.Head>Tags</Table.Head>
      <Table.Head sticky="right"><span class="sr-only">Actions</span></Table.Head>
    </Table.Row>
  </Table.Header>
  <Table.Body>
    {#each rows as row (row.id)}
      <Table.Row>
        <Table.Cell class="whitespace-nowrap">{row.subject}</Table.Cell>
        <Table.Cell class="whitespace-nowrap">{row.from}</Table.Cell>
        <Table.Cell class="whitespace-nowrap">{row.date}</Table.Cell>
        <Table.Cell class="whitespace-nowrap">{row.tags ?? '—'}</Table.Cell>
        <Table.Cell sticky="right" class="text-right">
          <DropdownMenu>
            <DropdownMenu.Trigger>
              {#snippet render(props)}
                <Button {...props} variant="ghost" size="sm" shape="square" aria-label="More options">
                  <!-- Phosphor DotsThree bold, inlined -->
                  <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 256 256" fill="currentColor" aria-hidden="true">
                    <path d="M144,128a16,16,0,1,1-16-16A16,16,0,0,1,144,128ZM60,112a16,16,0,1,0,16,16A16,16,0,0,0,60,112Zm136,0a16,16,0,1,0,16,16A16,16,0,0,0,196,112Z" />
                  </svg>
                </Button>
              {/snippet}
            </DropdownMenu.Trigger>
            <DropdownMenu.Content>
              <DropdownMenu.Item icon="eye">View</DropdownMenu.Item>
              <DropdownMenu.Item icon="pencil">Edit</DropdownMenu.Item>
              <DropdownMenu.Separator />
              <DropdownMenu.Item variant="danger" icon="trash">Delete</DropdownMenu.Item>
            </DropdownMenu.Content>
          </DropdownMenu>
        </Table.Cell>
      </Table.Row>
    {/each}
  </Table.Body>
</Table>`;

  const compactStickyCode = `<script>
  import { Table, Button, DropdownMenu } from '@dxd/kumo';

  const rows = [
    { id: '1', subject: 'Kumo v1.0.0 released', from: 'Visal In', date: '5 seconds ago' },
    { id: '2', subject: 'New Job Offer', from: 'Cloudflare', date: '10 minutes ago' },
    { id: '3', subject: 'Daily Email Digest', from: 'Cloudflare', date: '1 hour ago', tags: ['promotion'] },
    { id: '4', subject: 'GitLab - New Comment', from: 'Rob Knecht', date: '1 day ago' },
  ];
<\/script>

<Table>
  <Table.Header variant="compact">
    <Table.Row>
      <Table.Head>Subject</Table.Head>
      <Table.Head>From</Table.Head>
      <Table.Head>Date</Table.Head>
      <Table.Head>Tags</Table.Head>
      <Table.Head sticky="right"><span class="sr-only">Actions</span></Table.Head>
    </Table.Row>
  </Table.Header>
  <Table.Body>
    {#each rows as row (row.id)}
      <Table.Row>
        <Table.Cell class="whitespace-nowrap">{row.subject}</Table.Cell>
        <Table.Cell class="whitespace-nowrap">{row.from}</Table.Cell>
        <Table.Cell class="whitespace-nowrap">{row.date}</Table.Cell>
        <Table.Cell class="whitespace-nowrap">{row.tags ?? '—'}</Table.Cell>
        <Table.Cell sticky="right" class="text-right">
          <DropdownMenu>
            <DropdownMenu.Trigger>
              {#snippet render(props)}
                <Button {...props} variant="ghost" size="sm" shape="square" aria-label="More options">
                  <!-- Phosphor DotsThree bold, inlined -->
                  <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 256 256" fill="currentColor" aria-hidden="true">
                    <path d="M144,128a16,16,0,1,1-16-16A16,16,0,0,1,144,128ZM60,112a16,16,0,1,0,16,16A16,16,0,0,0,60,112Zm136,0a16,16,0,1,0,16,16A16,16,0,0,0,196,112Z" />
                  </svg>
                </Button>
              {/snippet}
            </DropdownMenu.Trigger>
            <DropdownMenu.Content>
              <DropdownMenu.Item icon="eye">View</DropdownMenu.Item>
              <DropdownMenu.Item icon="pencil">Edit</DropdownMenu.Item>
              <DropdownMenu.Separator />
              <DropdownMenu.Item variant="danger" icon="trash">Delete</DropdownMenu.Item>
            </DropdownMenu.Content>
          </DropdownMenu>
        </Table.Cell>
      </Table.Row>
    {/each}
  </Table.Body>
</Table>`;

  const fullExampleCode = `<script>
  import { Table, Button, DropdownMenu, Badge } from '@dxd/kumo';

  const rows = [
    { id: '1', subject: 'Kumo v1.0.0 released', from: 'Visal In', date: '5 seconds ago' },
    { id: '2', subject: 'New Job Offer', from: 'Cloudflare', date: '10 minutes ago' },
    { id: '3', subject: 'Daily Email Digest', from: 'Cloudflare', date: '1 hour ago', tags: ['promotion'] },
    { id: '4', subject: 'GitLab - New Comment', from: 'Rob Knecht', date: '1 day ago' },
  ];
  let selectedIds = $state(new Set());

  function toggleRow(id) {
    const next = new Set(selectedIds);
    if (next.has(id)) next.delete(id);
    else next.add(id);
    selectedIds = next;
  }

  function toggleAll() {
    selectedIds =
      selectedIds.size === rows.length
        ? new Set()
        : new Set(rows.map((row) => row.id));
  }
<\/script>

<Table layout="fixed">
  <colgroup>
    <col />
    <col />
    <col style="width: 150px" />
    <col style="width: 120px" />
    <col style="width: 50px" />
  </colgroup>
  <Table.Header>
    <Table.Row>
      <Table.CheckHead checked={selectedIds.size === rows.length}
        indeterminate={selectedIds.size > 0 && selectedIds.size < rows.length}
        onCheckedChange={toggleAll} />
      <Table.Head>Subject</Table.Head>
      <Table.Head>From</Table.Head>
      <Table.Head>Date</Table.Head>
      <Table.Head></Table.Head>
    </Table.Row>
  </Table.Header>
  <Table.Body>
    {#each rows as row (row.id)}
      <Table.Row variant={selectedIds.has(row.id) ? 'selected' : 'default'}>
        <Table.CheckCell checked={selectedIds.has(row.id)} onCheckedChange={() => toggleRow(row.id)} />
        <Table.Cell>
          <div class="flex items-center gap-2">
            <span class="truncate">{row.subject}</span>
            {#if row.tags}
              <div class="ml-2 inline-flex gap-1">
                {#each row.tags as tag (tag)}
                  <Badge>{tag}</Badge>
                {/each}
              </div>
            {/if}
          </div>
        </Table.Cell>
        <Table.Cell class="truncate">{row.from}</Table.Cell>
        <Table.Cell class="whitespace-nowrap">{row.date}</Table.Cell>
        <Table.Cell sticky="right" class="text-right">
          <DropdownMenu>
            <DropdownMenu.Trigger>
              {#snippet render(props)}
                <Button {...props} variant="ghost" size="sm" shape="square" aria-label="More options">
                  <!-- Phosphor DotsThree bold, inlined -->
                  <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 256 256" fill="currentColor" aria-hidden="true">
                    <path d="M144,128a16,16,0,1,1-16-16A16,16,0,0,1,144,128ZM60,112a16,16,0,1,0,16,16A16,16,0,0,0,60,112Zm136,0a16,16,0,1,0,16,16A16,16,0,0,0,196,112Z" />
                  </svg>
                </Button>
              {/snippet}
            </DropdownMenu.Trigger>
            <DropdownMenu.Content>
              <DropdownMenu.Item icon="eye">View</DropdownMenu.Item>
              <DropdownMenu.Item icon="pencil">Edit</DropdownMenu.Item>
              <DropdownMenu.Separator />
              <DropdownMenu.Item variant="danger" icon="trash">Delete</DropdownMenu.Item>
            </DropdownMenu.Content>
          </DropdownMenu>
        </Table.Cell>
      </Table.Row>
    {/each}
  </Table.Body>
</Table>`;
  // Sample data for demos (mirrors upstream TableDemo.tsx)
  const emailData = [
    { id: '1', subject: 'Kumo v1.0.0 released', from: 'Visal In', date: '5 seconds ago' },
    { id: '2', subject: 'New Job Offer', from: 'Cloudflare', date: '10 minutes ago' },
    { id: '3', subject: 'Daily Email Digest', from: 'Cloudflare', date: '1 hour ago', tags: ['promotion'] },
    { id: '4', subject: 'GitLab - New Comment', from: 'Rob Knecht', date: '1 day ago' },
    { id: '5', subject: 'Out of Office', from: 'Johnnie Lappen', date: '3 days ago' },
  ];

  let selectedIds = $state(new Set());

  function toggleRow(id) {
    const next = new Set(selectedIds);
    if (next.has(id)) next.delete(id);
    else next.add(id);
    selectedIds = next;
  }

  function toggleAll() {
    if (selectedIds.size === emailData.length) {
      selectedIds = new Set();
    } else {
      selectedIds = new Set(emailData.map((r) => r.id));
    }
  }
</script>

{#snippet actionMenu()}
  <DropdownMenu>
    <DropdownMenu.Trigger>
      {#snippet render(props)}
        <Button {...props} variant="ghost" size="sm" shape="square" aria-label="More options">
          <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 256 256" fill="currentColor" aria-hidden="true">
            <path d="M144,128a16,16,0,1,1-16-16A16,16,0,0,1,144,128ZM60,112a16,16,0,1,0,16,16A16,16,0,0,0,60,112Zm136,0a16,16,0,1,0,16,16A16,16,0,0,0,196,112Z" />
          </svg>
        </Button>
      {/snippet}
    </DropdownMenu.Trigger>
    <DropdownMenu.Content>
      <DropdownMenu.Item icon="eye">View</DropdownMenu.Item>
      <DropdownMenu.Item icon="pencil">Edit</DropdownMenu.Item>
      <DropdownMenu.Separator />
      <DropdownMenu.Item variant="danger" icon="trash">Delete</DropdownMenu.Item>
    </DropdownMenu.Content>
  </DropdownMenu>
{/snippet}

<h1>Table</h1>
<p>A semantic HTML table with styled rows, cells, sticky columns, and row selection support.</p>

<ComponentExample code={introCode}>
  <LayerCard class="p-0">
    <Table>
      <Table.Header>
        <Table.Row>
          <Table.Head>Subject</Table.Head>
          <Table.Head>From</Table.Head>
          <Table.Head>Date</Table.Head>
        </Table.Row>
      </Table.Header>
      <Table.Body>
        {#each emailData.slice(0, 3) as row (row.id)}
          <Table.Row>
            <Table.Cell>{row.subject}</Table.Cell>
            <Table.Cell>{row.from}</Table.Cell>
            <Table.Cell>{row.date}</Table.Cell>
          </Table.Row>
        {/each}
      </Table.Body>
    </Table>
  </LayerCard>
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
  <LayerCard class="p-0">
    <Table>
      <Table.Header>
        <Table.Row>
          <Table.CheckHead
            checked={selectedIds.size === emailData.length}
            indeterminate={selectedIds.size > 0 && selectedIds.size < emailData.length}
            onCheckedChange={toggleAll}
            aria-label="Select all rows"
          />
          <Table.Head>Subject</Table.Head>
          <Table.Head>From</Table.Head>
          <Table.Head>Date</Table.Head>
        </Table.Row>
      </Table.Header>
      <Table.Body>
        {#each emailData.slice(0, 3) as row (row.id)}
          <Table.Row>
            <Table.CheckCell
              checked={selectedIds.has(row.id)}
              onCheckedChange={() => toggleRow(row.id)}
              aria-label="Select {row.subject}"
            />
            <Table.Cell>{row.subject}</Table.Cell>
            <Table.Cell>{row.from}</Table.Cell>
            <Table.Cell>{row.date}</Table.Cell>
          </Table.Row>
        {/each}
      </Table.Body>
    </Table>
  </LayerCard>
</ComponentExample>

<h3>Compact Header</h3>
<p>A denser header variant with an elevated background.</p>
<ComponentExample code={compactHeaderCode}>
  <LayerCard class="p-0">
    <Table>
      <Table.Header variant="compact">
        <Table.Row>
          <Table.Head>Subject</Table.Head>
          <Table.Head>From</Table.Head>
          <Table.Head>Date</Table.Head>
        </Table.Row>
      </Table.Header>
      <Table.Body>
        {#each emailData.slice(0, 3) as row (row.id)}
          <Table.Row>
            <Table.Cell>{row.subject}</Table.Cell>
            <Table.Cell>{row.from}</Table.Cell>
            <Table.Cell>{row.date}</Table.Cell>
          </Table.Row>
        {/each}
      </Table.Body>
    </Table>
  </LayerCard>
</ComponentExample>

<h3>Selected Row</h3>
<p>Set the row <code>variant="selected"</code> to highlight selected rows with a tinted background.</p>
<ComponentExample code={selectedRowCode}>
  <LayerCard class="p-0">
    <Table>
      <Table.Header>
        <Table.Row>
          <Table.CheckHead
            checked={selectedIds.size === emailData.length}
            indeterminate={selectedIds.size > 0 && selectedIds.size < emailData.length}
            onCheckedChange={toggleAll}
            aria-label="Select all rows"
          />
          <Table.Head>Subject</Table.Head>
          <Table.Head>From</Table.Head>
          <Table.Head>Date</Table.Head>
        </Table.Row>
      </Table.Header>
      <Table.Body>
        {#each emailData.slice(0, 3) as row (row.id)}
          <Table.Row variant={selectedIds.has(row.id) ? 'selected' : 'default'}>
            <Table.CheckCell
              checked={selectedIds.has(row.id)}
              onCheckedChange={() => toggleRow(row.id)}
              aria-label="Select {row.subject}"
            />
            <Table.Cell>{row.subject}</Table.Cell>
            <Table.Cell>{row.from}</Table.Cell>
            <Table.Cell>{row.date}</Table.Cell>
          </Table.Row>
        {/each}
      </Table.Body>
    </Table>
  </LayerCard>
</ComponentExample>

<h3>Fixed Layout with Column Sizes</h3>
<p>Use <code>layout="fixed"</code> plus a <code>&lt;colgroup&gt;</code> for equal-width columns.</p>
<ComponentExample code={fixedLayoutCode}>
  <LayerCard class="p-0">
    <Table layout="fixed">
      <colgroup>
        <col />
        <col class="w-[150px]" />
        <col class="w-[150px]" />
      </colgroup>
      <Table.Header>
        <Table.Row>
          <Table.Head>Subject</Table.Head>
          <Table.Head>From</Table.Head>
          <Table.Head>Date</Table.Head>
        </Table.Row>
      </Table.Header>
      <Table.Body>
        {#each emailData as row (row.id)}
          <Table.Row>
            <Table.Cell>{row.subject}</Table.Cell>
            <Table.Cell>{row.from}</Table.Cell>
            <Table.Cell>{row.date}</Table.Cell>
          </Table.Row>
        {/each}
      </Table.Body>
    </Table>
  </LayerCard>
</ComponentExample>

<h3>Sticky Column</h3>
<p>Pin cells to either edge with <code>sticky="left"</code> or <code>sticky="right"</code> — gradient fade and opaque background are applied automatically.</p>
<ComponentExample code={stickyColumnCode}>
  <LayerCard class="w-full max-w-md overflow-x-auto p-0">
    <Table>
      <Table.Header>
        <Table.Row>
          <Table.Head>Subject</Table.Head>
          <Table.Head>From</Table.Head>
          <Table.Head>Date</Table.Head>
          <Table.Head>Tags</Table.Head>
          <Table.Head sticky="right">
            <span class="sr-only">Actions</span>
          </Table.Head>
        </Table.Row>
      </Table.Header>
      <Table.Body>
        {#each emailData as row (row.id)}
          <Table.Row>
            <Table.Cell class="whitespace-nowrap">{row.subject}</Table.Cell>
            <Table.Cell class="whitespace-nowrap">{row.from}</Table.Cell>
            <Table.Cell class="whitespace-nowrap">{row.date}</Table.Cell>
            <Table.Cell class="whitespace-nowrap">
              {#if row.tags}
                <div class="inline-flex gap-1">
                  {#each row.tags as tag (tag)}
                    <Badge>{tag}</Badge>
                  {/each}
                </div>
              {:else}
                —
              {/if}
            </Table.Cell>
            <Table.Cell sticky="right" class="text-right">{@render actionMenu()}</Table.Cell>
          </Table.Row>
        {/each}
      </Table.Body>
    </Table>
  </LayerCard>
</ComponentExample>

<h3>Compact Header with Sticky Column</h3>
<p>Combining <code>variant="compact"</code> on <code>Table.Header</code> with <code>sticky</code> columns.</p>
<ComponentExample code={compactStickyCode}>
  <LayerCard class="w-full max-w-md overflow-x-auto p-0">
    <Table>
      <Table.Header variant="compact">
        <Table.Row>
          <Table.Head>Subject</Table.Head>
          <Table.Head>From</Table.Head>
          <Table.Head>Date</Table.Head>
          <Table.Head>Tags</Table.Head>
          <Table.Head sticky="right">
            <span class="sr-only">Actions</span>
          </Table.Head>
        </Table.Row>
      </Table.Header>
      <Table.Body>
        {#each emailData as row (row.id)}
          <Table.Row>
            <Table.Cell class="whitespace-nowrap">{row.subject}</Table.Cell>
            <Table.Cell class="whitespace-nowrap">{row.from}</Table.Cell>
            <Table.Cell class="whitespace-nowrap">{row.date}</Table.Cell>
            <Table.Cell class="whitespace-nowrap">
              {#if row.tags}
                <div class="inline-flex gap-1">
                  {#each row.tags as tag (tag)}
                    <Badge>{tag}</Badge>
                  {/each}
                </div>
              {:else}
                —
              {/if}
            </Table.Cell>
            <Table.Cell sticky="right" class="text-right">{@render actionMenu()}</Table.Cell>
          </Table.Row>
        {/each}
      </Table.Body>
    </Table>
  </LayerCard>
</ComponentExample>

<h3>Full Example</h3>
<p>Complete table with checkboxes, badges, action buttons, and fixed column widths.</p>
<ComponentExample code={fullExampleCode}>
  <LayerCard class="w-full overflow-x-auto p-0">
    <Table layout="fixed">
      <colgroup>
        <col />
        <col />
        <col style="width: 150px" />
        <col style="width: 120px" />
        <col style="width: 50px" />
      </colgroup>
      <Table.Header>
        <Table.Row>
          <Table.CheckHead
            checked={selectedIds.size === emailData.length}
            indeterminate={selectedIds.size > 0 && selectedIds.size < emailData.length}
            onCheckedChange={toggleAll}
            aria-label="Select all rows"
          />
          <Table.Head>Subject</Table.Head>
          <Table.Head>From</Table.Head>
          <Table.Head>Date</Table.Head>
          <Table.Head></Table.Head>
        </Table.Row>
      </Table.Header>
      <Table.Body>
        {#each emailData as row (row.id)}
          <Table.Row variant={selectedIds.has(row.id) ? 'selected' : 'default'}>
            <Table.CheckCell
              checked={selectedIds.has(row.id)}
              onCheckedChange={() => toggleRow(row.id)}
              aria-label="Select {row.subject}"
            />
            <Table.Cell>
              <div class="flex items-center gap-2">
                <span class="truncate">{row.subject}</span>
                {#if row.tags}
                  <div class="ml-2 inline-flex gap-1">
                    {#each row.tags as tag (tag)}
                      <Badge>{tag}</Badge>
                    {/each}
                  </div>
                {/if}
              </div>
            </Table.Cell>
            <Table.Cell class="truncate">{row.from}</Table.Cell>
            <Table.Cell class="whitespace-nowrap">{row.date}</Table.Cell>
            <Table.Cell sticky="right" class="text-right">{@render actionMenu()}</Table.Cell>
          </Table.Row>
        {/each}
      </Table.Body>
    </Table>
  </LayerCard>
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
