<script>
  import Table from '../../src/lib/custom/table-compound.js';

  let { onCheckedChange = undefined, onValueChange = undefined } = $props();
</script>

<table>
  <tbody>
    <tr>
      <Table.CheckCell checked={false} {onCheckedChange} {onValueChange} />
    </tr>
  </tbody>
</table>
