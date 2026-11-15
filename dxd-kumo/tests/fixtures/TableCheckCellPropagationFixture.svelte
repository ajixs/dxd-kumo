<script>
  import Table from '../../src/lib/custom/table-compound.js';

  let rowClicks = $state(0);
  let stoppedEvent = $state(false);
</script>

<table>
  <tbody>
    <tr onclick={() => rowClicks++}>
      <Table.CheckCell
        checked={false}
        onCheckedChange={(checked, details) => {
          details.event.stopPropagation();
          stoppedEvent = details.event.cancelBubble;
        }}
      />
      <td data-testid="row-clicks">{rowClicks}</td>
      <td data-testid="event-stopped">{String(stoppedEvent)}</td>
    </tr>
  </tbody>
</table>
