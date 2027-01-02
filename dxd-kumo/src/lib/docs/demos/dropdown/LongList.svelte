<script>
  import { Button, DropdownMenu } from '@dxd/kumo';

  const longItems = Array.from({ length: 30 }, (_, i) => `Option ${i + 1}`);
</script>

<DropdownMenu.Root>
  <DropdownMenu.Trigger>
    {#snippet render(props)}<Button {...props}>Open long list</Button>{/snippet}
  </DropdownMenu.Trigger>
  <DropdownMenu.Content>
    {#each longItems as item (item)}<DropdownMenu.Item>{item}</DropdownMenu.Item>{/each}
  </DropdownMenu.Content>
</DropdownMenu.Root>
