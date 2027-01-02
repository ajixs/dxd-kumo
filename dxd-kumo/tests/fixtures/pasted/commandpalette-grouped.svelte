<script>
  import { Button, CommandPalette, Icon } from '@dxd/kumo';

  let open = $state(false);
  let selected = $state(undefined);
  let search = $state('');

  const sampleGroups = [
    {
      id: 'commands',
      label: 'Commands',
      items: [
        { id: 'new-project', title: 'Create New Project', icon: 'folder' },
        { id: 'settings', title: 'Open Settings', icon: 'gear' },
        { id: 'search', title: 'Search Files', icon: 'magnifying-glass' },
      ],
    },
    {
      id: 'pages',
      label: 'Pages',
      items: [
        { id: 'home', title: 'Home', icon: 'house' },
        { id: 'dashboard', title: 'Dashboard', icon: 'chart-line' },
        { id: 'users', title: 'Users', icon: 'users' },
      ],
    },
  ];

  const getSelectableItems = (groups) => groups.flatMap((group) => group.items);

  function filterGroupsWithItems(groups, query) {
    if (!query) return groups;
    const lowerQuery = query.toLowerCase();
    return groups
      .map((group) => ({
        ...group,
        items: group.items.filter((item) => item.title.toLowerCase().includes(lowerQuery)),
      }))
      .filter((group) => group.items.length > 0);
  }

  const groups = $derived(filterGroupsWithItems(sampleGroups, search));
</script>

<div class="flex flex-col items-start gap-4">
  <Button onclick={() => (open = true)}>Open Command Palette</Button>
  {#if selected}
    <p class="text-sm text-kumo-subtle">
      Last selected: <span class="text-kumo-default">{selected}</span>
    </p>
  {/if}

  <CommandPalette.Root
    open={open}
    onOpenChange={(o) => (open = o)}
    items={groups}
    value={search}
    onValueChange={(v) => (search = v)}
    itemToStringValue={(group) => group.label}
    onSelect={(item) => {
      selected = item.title;
      open = false;
      search = '';
    }}
    {getSelectableItems}
  >
    <CommandPalette.Input placeholder="Type a command or search..." />
    <CommandPalette.List>
      <CommandPalette.Results>
        {#snippet render(group)}
          <CommandPalette.Group items={group.items}>
            <CommandPalette.GroupLabel>{group.label}</CommandPalette.GroupLabel>
            <CommandPalette.Items>
              {#snippet render(item)}
                <CommandPalette.Item
                  value={item}
                  onClick={() => {
                    selected = item.title;
                    open = false;
                    search = '';
                  }}
                >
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
</div>
