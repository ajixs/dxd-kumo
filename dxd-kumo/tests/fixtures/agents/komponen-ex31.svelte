<script>
  import { CommandPalette } from '@dxd/kumo';

  const groups = [
    {
      label: 'Commands',
      items: [
        { id: 'new', title: 'Create New Project' },
        { id: 'settings', title: 'Open Settings' },
      ],
    },
  ];

  let open = $state(false);
  let search = $state('');
</script>

<button onclick={() => (open = true)}>Open</button>

<CommandPalette.Root
  bind:open
  items={groups}
  bind:value={search}
  itemToStringValue={(group) => group.label}
  getSelectableItems={(items) => items.flatMap((group) => group.items)}
>
  <CommandPalette.Input placeholder="Search..." />
  <CommandPalette.List>
    <CommandPalette.Results>
      {#snippet render(group)}
        <CommandPalette.Group items={group.items}>
          <CommandPalette.GroupLabel>{group.label}</CommandPalette.GroupLabel>
          <CommandPalette.Items>
            {#snippet render(item)}
              <CommandPalette.Item value={item} onClick={() => (open = false)}>
                {item.title}
              </CommandPalette.Item>
            {/snippet}
          </CommandPalette.Items>
        </CommandPalette.Group>
      {/snippet}
    </CommandPalette.Results>
    <CommandPalette.Empty>No results found</CommandPalette.Empty>
  </CommandPalette.List>
</CommandPalette.Root>
