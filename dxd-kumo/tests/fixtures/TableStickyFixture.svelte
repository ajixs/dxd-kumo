<script>
  import Table from '../../src/lib/custom/table-compound.js';
</script>

<Table>
  <colgroup>
    <col />
  </colgroup>
  <Table.Header variant="compact">
    <Table.Row>
      <Table.Head sticky="left" data-testid="head-left">Subject</Table.Head>
      <Table.Head sticky="right" data-testid="head-right">Actions</Table.Head>
    </Table.Row>
  </Table.Header>
  <Table.Body>
    <Table.Row variant="selected">
      <Table.Cell sticky="left" data-testid="cell-left">Cell A</Table.Cell>
      <Table.Cell sticky="right" data-testid="cell-right">Cell B</Table.Cell>
    </Table.Row>
  </Table.Body>
  <Table.Footer>
    <Table.Row>
      <Table.Cell>Footer</Table.Cell>
    </Table.Row>
  </Table.Footer>
</Table>
