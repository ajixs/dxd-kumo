<script>
  import { Button, DropdownMenu } from '@dxd/kumo';

  let lastAction = $state('None');
</script>

<div class="flex flex-col items-start gap-2">
  <DropdownMenu.Root>
    <DropdownMenu.Trigger>
      {#snippet render(props)}<Button {...props}>Actions</Button>{/snippet}
    </DropdownMenu.Trigger>
    <DropdownMenu.Content>
      <DropdownMenu.Item icon="copy" onSelect={() => (lastAction = 'Duplicated')}>Duplicate</DropdownMenu.Item>
      <DropdownMenu.Item icon="pencil" onSelect={() => (lastAction = 'Renamed')}>Rename</DropdownMenu.Item>
      <DropdownMenu.Item icon="trash" variant="danger" onSelect={() => (lastAction = 'Deleted')}>Delete</DropdownMenu.Item>
    </DropdownMenu.Content>
  </DropdownMenu.Root>
  <p class="text-sm text-kumo-subtle">Last action: <span class="text-kumo-default">{lastAction}</span></p>
</div>
