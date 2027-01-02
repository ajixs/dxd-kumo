<script>
  import { Popover, Button } from '@dxd/kumo';
</script>

<Popover.Root>
  <Popover.Trigger>User Profile</Popover.Trigger>
  <Popover.Portal>
    <Popover.Positioner>
      <Popover.Popup class="w-64">
        <Popover.Arrow />
        <div class="flex items-center gap-3">
          <div class="size-10 rounded-full bg-kumo-recessed"></div>
          <div>
            <Popover.Title>Jane Doe</Popover.Title>
            <p class="text-sm text-kumo-subtle">jane@example.com</p>
          </div>
        </div>
        <div class="mt-3 flex gap-2 border-t border-kumo-hairline pt-3">
          <Button variant="secondary" size="sm" class="flex-1">Profile</Button>
          <Popover.Close class="flex-1">Sign Out</Popover.Close>
        </div>
      </Popover.Popup>
    </Popover.Positioner>
  </Popover.Portal>
</Popover.Root>
