<script>
  import { Popover } from '@dxd/kumo';
</script>

<Popover.Root>
  <Popover.Trigger>Open tall Popover</Popover.Trigger>
  <Popover.Portal>
    <Popover.Positioner>
      <Popover.Popup class="h-80 max-h-[var(--available-height)] w-72">
        <Popover.Arrow />
        <Popover.Title>Available-height popup</Popover.Title>
        <Popover.Description>
          The popup is 320px tall unless the viewport provides less space.
        </Popover.Description>
        <div
          aria-label="Popover rows"
          class="mt-3 min-h-0 flex-1 overflow-y-auto rounded-md border border-kumo-hairline outline-none focus-visible:ring-2 focus-visible:ring-kumo-brand"
          tabindex="0"
        >
          {#each Array.from({ length: 12 }, (_, index) => index + 1) as index (index)}
            <div class="border-b border-kumo-hairline px-3 py-2 last:border-b-0">Row {index}</div>
          {/each}
        </div>
      </Popover.Popup>
    </Popover.Positioner>
  </Popover.Portal>
</Popover.Root>
