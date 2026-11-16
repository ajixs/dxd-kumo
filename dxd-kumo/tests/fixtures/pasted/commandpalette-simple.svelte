<script>
  import { CommandPalette } from '@dxd/kumo';
  import { Button } from '@dxd/kumo';

  let open = $state(false);
  let search = $state('');

  const items = [
    { id: 'home', title: 'Home' },
    { id: 'dashboard', title: 'Dashboard' },
    { id: 'users', title: 'Users' },
  ];
</script>

<Button onclick={() => (open = true)}>Open Simple Palette</Button>

<CommandPalette.Root
  bind:open
  items={items}
  bind:value={search}
  itemToStringValue={(item) => item.title}
  getSelectableItems={(items) => items}
  onSelect={() => (open = false)}
>
  <CommandPalette.Input placeholder="Search actions..." />
  <CommandPalette.List>
    <CommandPalette.Results>
      {#snippet render(item)}
        <CommandPalette.Item value={item} onClick={() => (open = false)}>
          {item.title}
        </CommandPalette.Item>
      {/snippet}
    </CommandPalette.Results>
    <CommandPalette.Empty>No actions found</CommandPalette.Empty>
  </CommandPalette.List>
</CommandPalette.Root>
