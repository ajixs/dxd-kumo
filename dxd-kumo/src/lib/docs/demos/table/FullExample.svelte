<script>
  import { Badge, Button, DropdownMenu, LayerCard, Table } from '@dxd/kumo';

  const rows = [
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
    selectedIds =
      selectedIds.size === rows.length
        ? new Set()
        : new Set(rows.map((row) => row.id));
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
          checked={selectedIds.size === rows.length}
          indeterminate={selectedIds.size > 0 && selectedIds.size < rows.length}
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
      {#each rows as row (row.id)}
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
