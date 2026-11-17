<script>
  import { Button, Popover } from '@dxd/kumo';

  // DOMRect baris tabel, diambil saat tombolnya diklik.
  let rect = $state(null);
  let open = $state(false);

  function pick(event) {
    rect = event.currentTarget.closest('tr').getBoundingClientRect();
    open = true;
  }
</script>

<Button onclick={pick}>Actions</Button>

<Popover.Root bind:open>
  <Popover.Portal>
    <Popover.Positioner side="left" anchor={{ getBoundingClientRect: () => rect }}>
      <Popover.Popup class="w-72">
        <Popover.Title>Row actions</Popover.Title>
        <Popover.Description>Anchored to the row, not to the button.</Popover.Description>
      </Popover.Popup>
    </Popover.Positioner>
  </Popover.Portal>
</Popover.Root>
