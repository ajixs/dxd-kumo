<script>
  import Table from '../../src/lib/custom/table-compound.js';

  let { onCheckedChange = undefined, onValueChange = undefined } = $props();
</script>

<table>
  <thead>
    <tr>
      <Table.CheckHead checked={false} {onCheckedChange} {onValueChange} />
    </tr>
  </thead>
</table>
