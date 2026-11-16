<script>
  import { CommandPalette } from '@dxd/kumo';
  import { Button } from '@dxd/kumo';
  import { Icon } from '@dxd/kumo';

  let open = $state(false);
  let selected = $state(undefined);
  let search = $state('');

  const groups = [
    {
      label: 'Commands',
      items: [
        { id: 'new', icon: 'file', title: 'Create New Project' },
        { id: 'settings', icon: 'gear', title: 'Open Settings' },
        { id: 'search', icon: 'magnifying-glass', title: 'Search Files' },
      ],
    },
  ];

  const getSelectableItems = (items) => items.flatMap((group) => group.items);
</script>

<Button onclick={() => (open = true)}>Open Command Palette</Button>

<CommandPalette.Root
  bind:open
  items={groups}
  bind:value={search}
  itemToStringValue={(group) => group.label}
  {getSelectableItems}
  onSelect={(item) => {
    selected = item.title;
    search = '';
  }}
>
  <CommandPalette.Input placeholder="Type a command or search..." />
  <CommandPalette.List>
    <CommandPalette.Results>
      {#snippet render(group)}
        <CommandPalette.Group items={group.items}>
          <CommandPalette.GroupLabel>{group.label}</CommandPalette.GroupLabel>
          <CommandPalette.Items>
            {#snippet render(item)}
              <CommandPalette.Item value={item} onClick={() => (open = false)}>
                <span class="flex items-center gap-3">
                  {#if item.icon}
                    <span class="text-kumo-subtle">
                      <Icon name={item.icon} size={16} />
                    </span>
                  {/if}
                  <span>{item.title}</span>
                </span>
              </CommandPalette.Item>
            {/snippet}
          </CommandPalette.Items>
        </CommandPalette.Group>
      {/snippet}
    </CommandPalette.Results>
    <CommandPalette.Empty>No commands found</CommandPalette.Empty>
  </CommandPalette.List>
  <CommandPalette.Footer>
    <span class="flex items-center gap-2">
      <kbd class="rounded border border-kumo-hairline bg-kumo-base px-1.5 py-0.5 text-[10px]">↑↓</kbd>
      <span>Navigate</span>
    </span>
    <span class="flex items-center gap-2">
      <kbd class="rounded border border-kumo-hairline bg-kumo-base px-1.5 py-0.5 text-[10px]">↵</kbd>
      <span>Select</span>
    </span>
  </CommandPalette.Footer>
</CommandPalette.Root>
