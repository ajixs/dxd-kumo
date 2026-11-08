<script>
  import { Popover } from '@dxd/kumo';
</script>

<Popover.Root>
  <Popover.Trigger data-testid="parts-trigger">Open composed</Popover.Trigger>
  <Popover.Portal>
    <Popover.Positioner data-testid="parts-positioner" side="bottom">
      <Popover.Popup data-testid="parts-popup">
        <Popover.Arrow />
        <Popover.Viewport data-testid="parts-viewport">
          <Popover.Title>Composed</Popover.Title>
          <Popover.Description>Renders via Positioner + Popup + Viewport.</Popover.Description>
          <Popover.Close data-testid="parts-close">Close</Popover.Close>
        </Popover.Viewport>
      </Popover.Popup>
    </Popover.Positioner>
  </Popover.Portal>
</Popover.Root>
