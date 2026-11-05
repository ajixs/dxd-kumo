<script>
  import { Popover, Button } from '@dxd/kumo';

  let open = $state(false);
</script>

<p data-testid="popover-open">{String(open)}</p>

<Popover.Root bind:open>
  <Popover.Trigger data-testid="popover-trigger" class="caller-trigger">
    Open popover
  </Popover.Trigger>
  <Popover.Portal>
    <Popover.Content
      data-testid="popover-content"
      class="caller-content"
      side="bottom"
      align="start"
    >
      <Popover.Title data-testid="popover-title">Notifications</Popover.Title>
      <Popover.Description data-testid="popover-description">You have 1 new message.</Popover.Description>
      <Popover.Close data-testid="popover-close">Close</Popover.Close>
    </Popover.Content>
  </Popover.Portal>
</Popover.Root>
