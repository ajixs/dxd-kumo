<script>
  import { Table } from '@dxd/kumo';

  const rows = [
    { id: '1', subject: 'Hello' },
    { id: '2', subject: 'World' },
  ];
  let selected = $state(new Set());

  function toggleRow(id) {
    const next = new Set(selected);
    if (next.has(id)) next.delete(id);
    else next.add(id);
    selected = next;
  }

  function toggleAll() {
    selected = selected.size === rows.length ? new Set() : new Set(rows.map((r) => r.id));
  }
</script>

<Table>
  <Table.Header>
    <Table.Row>
      <Table.CheckHead
        checked={selected.size === rows.length}
        indeterminate={selected.size > 0 && selected.size < rows.length}
        onCheckedChange={toggleAll}
        aria-label="Select all rows"
      />
      <Table.Head>Subject</Table.Head>
    </Table.Row>
  </Table.Header>
  <Table.Body>
    {#each rows as row (row.id)}
      <Table.Row variant={selected.has(row.id) ? 'selected' : 'default'}>
        <Table.CheckCell
          checked={selected.has(row.id)}
          onCheckedChange={() => toggleRow(row.id)}
          aria-label="Select {row.subject}"
        />
        <Table.Cell>{row.subject}</Table.Cell>
      </Table.Row>
    {/each}
  </Table.Body>
</Table>
