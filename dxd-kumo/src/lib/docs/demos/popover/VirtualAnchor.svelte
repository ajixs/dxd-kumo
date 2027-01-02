<script>
  import { Popover, Button, Icon } from '@dxd/kumo';

  let selectedRow = $state(null);
  let anchorRect = $state(null);
  const rowRefs = new Map();

  const rows = [
    { id: '1', name: 'api-gateway', status: 'Active' },
    { id: '2', name: 'auth-service', status: 'Active' },
    { id: '3', name: 'worker-prod', status: 'Paused' },
  ];

  // A Svelte action only runs `update` when its parameter CHANGES, so the first
  // render never populated the map and `handleEdit` found no row — the popover
  // simply never opened. Register inside the action body too.
  function registerRow(row, id) {
    rowRefs.set(id, row);
    return {
      update(nextId) {
        rowRefs.set(nextId, row);
      },
    };
  }

  function handleEdit(id) {
    const row = rowRefs.get(id);
    if (row) {
      anchorRect = row.getBoundingClientRect();
      selectedRow = id;
    }
  }
</script>

<div class="w-full">
  <div class="overflow-hidden rounded-lg border border-kumo-hairline">
    <table class="w-full text-sm">
      <thead class="bg-kumo-elevated">
        <tr>
          <th class="px-4 py-2 text-left font-medium">Name</th>
          <th class="px-4 py-2 text-left font-medium">Status</th>
          <th class="w-12 px-4 py-2"></th>
        </tr>
      </thead>
      <tbody class="divide-y divide-kumo-hairline">
        {#each rows as row (row.id)}
          <tr
            class={selectedRow === row.id ? 'bg-kumo-recessed' : 'bg-kumo-base'}
            use:registerRow={row.id}
          >
            <td class="px-4 py-2 font-mono">{row.name}</td>
            <td class="px-4 py-2 text-kumo-subtle">{row.status}</td>
            <td class="px-4 py-2">
              <Button
                size="xs"
                variant="ghost"
                shape="square"
                aria-label={`Actions for ${row.name}`}
                onclick={() => handleEdit(row.id)}
              >
                <Icon name="dots-three" size={16} />
              </Button>
            </td>
          </tr>
        {/each}
      </tbody>
    </table>
  </div>
  <Popover.Root
    open={selectedRow !== null}
    onOpenChange={(nextOpen) => !nextOpen && (selectedRow = null)}
  >
    <Popover.Portal>
      <Popover.Positioner
        side="left"
        anchor={anchorRect ? { getBoundingClientRect: () => anchorRect } : undefined}
      >
        <Popover.Popup class="w-72">
          <Popover.Arrow />
          <Popover.Title>
            Edit {rows.find((row) => row.id === selectedRow)?.name}
          </Popover.Title>
          <Popover.Description>
            The popover anchors to the selected row, not the icon button.
          </Popover.Description>
          <div class="mt-3">
            <Popover.Close>Close</Popover.Close>
          </div>
        </Popover.Popup>
      </Popover.Positioner>
    </Popover.Portal>
  </Popover.Root>
</div>
