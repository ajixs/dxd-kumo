<script>
  import { DropdownMenu } from '@dxd/kumo';
</script>

<DropdownMenu.Root>
  <DropdownMenu.Trigger>
    {#snippet render(props)}
      <button {...props} type="button" class="flex h-8 w-8 items-center justify-center rounded-full bg-kumo-brand text-sm font-medium text-white" aria-label="Open account menu">MR</button>
    {/snippet}
  </DropdownMenu.Trigger>
  <DropdownMenu.Content>
    <DropdownMenu.Item icon="user">Profile</DropdownMenu.Item>
    <DropdownMenu.Item icon="gear">Settings</DropdownMenu.Item>
    <DropdownMenu.Separator />
    <DropdownMenu.Item icon="trash" variant="danger">Log out</DropdownMenu.Item>
  </DropdownMenu.Content>
</DropdownMenu.Root>
