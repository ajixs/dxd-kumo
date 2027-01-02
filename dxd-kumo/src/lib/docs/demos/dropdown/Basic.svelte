<script>
  import { Button, DropdownMenu, Icon } from '@dxd/kumo';
</script>

{#snippet plusIcon()}<Icon name="plus" size={16} />{/snippet}

<DropdownMenu.Root>
  <DropdownMenu.Trigger>
    {#snippet render(props)}<Button {...props} icon={plusIcon}>Add</Button>{/snippet}
  </DropdownMenu.Trigger>
  <DropdownMenu.Content>
    <DropdownMenu.Item icon="user">Profile</DropdownMenu.Item>
    <DropdownMenu.Item icon="gear">Settings</DropdownMenu.Item>
    <DropdownMenu.Separator />
    <DropdownMenu.Item icon="trash" variant="danger">Log out</DropdownMenu.Item>
  </DropdownMenu.Content>
</DropdownMenu.Root>
