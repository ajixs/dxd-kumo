<script>
  import { CommandPalette } from '@dxd/kumo';
  import { Button } from '@dxd/kumo';
  import { Icon } from '@dxd/kumo';

  let open = $state(false);
  let loading = $state(false);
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

  const openWithLoading = () => {
    open = true;
    loading = true;
    setTimeout(() => (loading = false), 1500);
  };
</script>

<Button
  onclick={() => {
    openWithLoading();
  }}
>
  Open with Loading
</Button>

<CommandPalette.Root
  bind:open
  items={loading ? [] : groups}
  bind:value={search}
  itemToStringValue={(group) => group.label}
  {getSelectableItems}
  onSelect={() => (open = false)}
>
  <CommandPalette.Input placeholder="Search..." />
  <CommandPalette.List>
    {#if loading}
      <CommandPalette.Loading />
    {:else}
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
      <CommandPalette.Empty>No results found</CommandPalette.Empty>
    {/if}
  </CommandPalette.List>
</CommandPalette.Root>
