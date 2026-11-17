<script>
  import { Table } from '@dxd/kumo';

  const rows = [
    { id: '1', subject: 'Hello', from: 'a@example.com' },
    { id: '2', subject: 'World', from: 'b@example.com' },
  ];
</script>

<Table>
  <Table.Header>
    <Table.Row>
      <Table.Head>Subject</Table.Head>
      <Table.Head>From</Table.Head>
    </Table.Row>
  </Table.Header>
  <Table.Body>
    {#each rows as row (row.id)}
      <Table.Row>
        <Table.Cell>{row.subject}</Table.Cell>
        <Table.Cell>{row.from}</Table.Cell>
      </Table.Row>
    {/each}
  </Table.Body>
</Table>
