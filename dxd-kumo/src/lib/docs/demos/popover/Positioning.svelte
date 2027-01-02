<script>
  import { Popover, Button } from '@dxd/kumo';
</script>

<div class="flex flex-wrap gap-4">
  <Popover.Root>
    <Popover.Trigger>
      {#snippet render({ props })}
        <Button {...props} variant="secondary">Bottom</Button>
      {/snippet}
    </Popover.Trigger>
    <Popover.Portal>
      <Popover.Positioner side="bottom">
        <Popover.Popup>
          <Popover.Arrow />
          <Popover.Title>Bottom</Popover.Title>
          <Popover.Description>Popover on bottom (default).</Popover.Description>
        </Popover.Popup>
      </Popover.Positioner>
    </Popover.Portal>
  </Popover.Root>

  <Popover.Root>
    <Popover.Trigger>
      {#snippet render({ props })}
        <Button {...props} variant="secondary">Top</Button>
      {/snippet}
    </Popover.Trigger>
    <Popover.Portal>
      <Popover.Positioner side="top">
        <Popover.Popup>
          <Popover.Arrow />
          <Popover.Title>Top</Popover.Title>
          <Popover.Description>Popover on top.</Popover.Description>
        </Popover.Popup>
      </Popover.Positioner>
    </Popover.Portal>
  </Popover.Root>

  <Popover.Root>
    <Popover.Trigger>
      {#snippet render({ props })}
        <Button {...props} variant="secondary">Left</Button>
      {/snippet}
    </Popover.Trigger>
    <Popover.Portal>
      <Popover.Positioner side="left">
        <Popover.Popup>
          <Popover.Arrow />
          <Popover.Title>Left</Popover.Title>
          <Popover.Description>Popover on left.</Popover.Description>
        </Popover.Popup>
      </Popover.Positioner>
    </Popover.Portal>
  </Popover.Root>

  <Popover.Root>
    <Popover.Trigger>
      {#snippet render({ props })}
        <Button {...props} variant="secondary">Right</Button>
      {/snippet}
    </Popover.Trigger>
    <Popover.Portal>
      <Popover.Positioner side="right">
        <Popover.Popup>
          <Popover.Arrow />
          <Popover.Title>Right</Popover.Title>
          <Popover.Description>Popover on right.</Popover.Description>
        </Popover.Popup>
      </Popover.Positioner>
    </Popover.Portal>
  </Popover.Root>
</div>
