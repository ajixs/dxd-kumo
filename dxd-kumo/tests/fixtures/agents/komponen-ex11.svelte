<script>
  import { Button, Popover } from '@dxd/kumo';
</script>

<Popover.Root>
  <Popover.Trigger>
    {#snippet render({ props })}<Button {...props}>Open</Button>{/snippet}
  </Popover.Trigger>
  <Popover.Portal>
    <Popover.Positioner>
      <Popover.Popup class="w-72">
        <Popover.Arrow />
        <Popover.Title>Notifications</Popover.Title>
        <Popover.Description>You are all caught up.</Popover.Description>
        <div class="mt-3">
          <Popover.Close>Close</Popover.Close>
        </div>
      </Popover.Popup>
    </Popover.Positioner>
  </Popover.Portal>
</Popover.Root>
