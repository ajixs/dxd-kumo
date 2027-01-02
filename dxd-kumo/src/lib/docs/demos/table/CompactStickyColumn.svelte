<script>
  import { Badge, Button, DropdownMenu, LayerCard, Table } from '@dxd/kumo';

  const rows = [
    { id: '1', subject: 'Kumo v1.0.0 released', from: 'Visal In', date: '5 seconds ago' },
    { id: '2', subject: 'New Job Offer', from: 'Cloudflare', date: '10 minutes ago' },
    { id: '3', subject: 'Daily Email Digest', from: 'Cloudflare', date: '1 hour ago', tags: ['promotion'] },
    { id: '4', subject: 'GitLab - New Comment', from: 'Rob Knecht', date: '1 day ago' },
    { id: '5', subject: 'Out of Office', from: 'Johnnie Lappen', date: '3 days ago' },
  ];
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
      {#each rows as row (row.id)}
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
