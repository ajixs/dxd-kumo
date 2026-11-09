<script>
  import Table from '../custom/table-compound.js';
  import LayerCard from '../custom/LayerCard.svelte';
  import Badge from '../custom/Badge.svelte';
  import ComponentExample from './ComponentExample.svelte';
  import PropsTable from './PropsTable.svelte';
  import Snippet from './Snippet.svelte';

  const introCode = `<Table>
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
  const granularCode = `import Table from '@dxd/kumo/components/table';`;
  const usageCode = `<Table layout="fixed">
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
  const basicCode = `<Table>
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
  const checkboxCode = `<Table.CheckHead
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
  const compactHeaderCode = `<Table.Header variant="compact">
  <Table.Row>
    <Table.Head>Subject</Table.Head>
    <Table.Head>From</Table.Head>
    <Table.Head>Date</Table.Head>
  </Table.Row>
</Table.Header>`;
  const selectedRowCode = `<Table.Row variant={selectedIds.has(row.id) ? 'selected' : 'default'}>
  <Table.CheckCell
    checked={selectedIds.has(row.id)}
    onCheckedChange={() => toggleRow(row.id)}
  />
  <Table.Cell>{row.subject}</Table.Cell>
</Table.Row>`;
  const fixedLayoutCode = `<Table layout="fixed">
  <colgroup>
    <col />
    <col class="w-[150px]" />
    <col class="w-[150px]" />
  </colgroup>
  <!-- … -->
</Table>`;
  const stickyColumnCode = `<Table.Cell sticky="right">{row.date}</Table.Cell>`;

  const compactStickyCode = `<Table.Header variant="compact">
  <Table.Row>
    <Table.Head>Subject</Table.Head>
    <Table.Head sticky="right"><span class="sr-only">Actions</span></Table.Head>
  </Table.Row>
</Table.Header>`;

  const fullExampleCode = `<Table layout="fixed">
  <colgroup>
    <col />
    <col />
    <col style="width: 150px" />
    <col style="width: 120px" />
    <col style="width: 50px" />
  </colgroup>
  <Table.Header>
    <Table.Row>
      <Table.CheckHead checked={selectedIds.size === emailData.length}
        indeterminate={selectedIds.size > 0 && selectedIds.size < emailData.length}
        onCheckedChange={toggleAll} />
      ...
    </Table.Row>
  </Table.Header>
  <Table.Body>
    {#each emailData as row (row.id)}
      <Table.Row variant={selectedIds.has(row.id) ? 'selected' : 'default'}>
        <Table.CheckCell checked={selectedIds.has(row.id)} onCheckedChange={() => toggleRow(row.id)} />
        ...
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

  function toggle(id) {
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

<h3>Basic</h3>
<p>By default, body rows use alternating backgrounds without row borders.</p>
<ComponentExample code={basicCode}>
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

<h3>With Checkbox</h3>
<p>Use <code>Table.CheckHead</code> and <code>Table.CheckCell</code> to make the entire cell area a hit target for row selection.</p>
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
              onCheckedChange={() => toggle(row.id)}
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
              onCheckedChange={() => toggle(row.id)}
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

<h3>Fixed Layout</h3>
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
            <Table.Cell sticky="right" class="text-right">•••</Table.Cell>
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
            <Table.Cell sticky="right" class="text-right">•••</Table.Cell>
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
            <Table.Cell sticky="right" class="text-right">•••</Table.Cell>
          </Table.Row>
        {/each}
      </Table.Body>
    </Table>
  </LayerCard>
</ComponentExample>

<h2 id="table-api">API Reference</h2>
<PropsTable component="Table" />
<PropsTable component="Table.Header" />
<PropsTable component="Table.Head" />
<PropsTable component="Table.Row" />
<PropsTable component="Table.CheckHead" />
<PropsTable component="Table.CheckCell" />
