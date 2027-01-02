<script>
  import { Popover } from '@dxd/kumo';
</script>

<Popover.Root>
  <Popover.Trigger>Open scrollable Popover</Popover.Trigger>
  <Popover.Portal>
    <Popover.Positioner>
      <Popover.Popup class="w-72">
        <Popover.Arrow />
        <Popover.Title>Recent notifications</Popover.Title>
        <Popover.Description>
          The list scrolls while the heading and arrow stay in place.
        </Popover.Description>
        <div
          aria-label="Recent notifications"
          class="mt-3 max-h-40 overflow-y-auto rounded-md border border-kumo-hairline outline-none focus-visible:ring-2 focus-visible:ring-kumo-brand"
          tabindex="0"
        >
          {#each Array.from({ length: 10 }, (_, index) => index + 1) as index (index)}
            <div class="border-b border-kumo-hairline px-3 py-2 last:border-b-0">Notification {index}</div>
          {/each}
        </div>
      </Popover.Popup>
    </Popover.Positioner>
  </Popover.Portal>
</Popover.Root>
