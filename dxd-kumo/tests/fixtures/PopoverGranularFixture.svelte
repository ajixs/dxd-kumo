<script>
  // Demonstrates the granular barrel path: `<Popover.Root|Trigger|...>`.
  import { Popover } from '@dxd/kumo/components/popover';

  let open = $state(false);
</script>

<p data-testid="popover-open">{String(open)}</p>

<Popover.Root bind:open>
  <Popover.Trigger data-testid="granular-trigger" class="caller-trigger">
    Open popover
  </Popover.Trigger>
  <Popover.Portal>
    <Popover.Content data-testid="granular-content" class="caller-content" side="top">
      <Popover.Title data-testid="granular-title">Notifications</Popover.Title>
      <Popover.Close data-testid="granular-close">Close</Popover.Close>
    </Popover.Content>
  </Popover.Portal>
</Popover.Root>
