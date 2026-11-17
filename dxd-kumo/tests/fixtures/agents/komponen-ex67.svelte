<script>
  import { Button, DropdownMenu } from '@dxd/kumo';
</script>

<DropdownMenu.Root>
  <DropdownMenu.Trigger>
    {#snippet render(props)}<Button {...props}>Open</Button>{/snippet}
  </DropdownMenu.Trigger>
  <DropdownMenu.Content>
    <DropdownMenu.Item onclick={() => console.log('edit')}>Edit</DropdownMenu.Item>
    <DropdownMenu.Item>Duplicate</DropdownMenu.Item>
    <DropdownMenu.Separator />
    <DropdownMenu.LinkItem href="/settings">Settings</DropdownMenu.LinkItem>
  </DropdownMenu.Content>
</DropdownMenu.Root>
