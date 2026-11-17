<script>
  // Host for the Table audit: proves Table.ResizeHandle renders a labelled button.
  import { Table } from '../../src/lib/custom/index.js';
</script>

<Table>
  <Table.Header>
    <Table.Row>
      <Table.Head>Name<Table.ResizeHandle /></Table.Head>
    </Table.Row>
  </Table.Header>
  <Table.Body>
    <Table.Row><Table.Cell>x</Table.Cell></Table.Row>
  </Table.Body>
</Table>
