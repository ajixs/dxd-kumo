<script>
  import { Popover } from '@dxd/kumo';
</script>

<Popover.Root>
  <Popover.Trigger>Open Settings</Popover.Trigger>
  <Popover.Portal>
    <Popover.Positioner>
      <Popover.Popup>
        <Popover.Arrow />
        <Popover.Title>Settings</Popover.Title>
        <Popover.Description>
          Configure your preferences below.
        </Popover.Description>
        <div class="mt-3">
          <Popover.Close>Close</Popover.Close>
        </div>
      </Popover.Popup>
    </Popover.Positioner>
  </Popover.Portal>
</Popover.Root>
