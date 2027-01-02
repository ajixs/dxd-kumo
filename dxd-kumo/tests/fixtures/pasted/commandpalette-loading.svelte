<script>
  import { Button, CommandPalette, Icon } from '@dxd/kumo';

  let open = $state(false);
  let loading = $state(false);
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

  function openWithLoading() {
    open = true;
    loading = true;
    setTimeout(() => (loading = false), 1500);
  }
</script>

<div class="flex flex-col items-start gap-4">
  <Button onclick={openWithLoading}>Open with Loading</Button>

  <CommandPalette.Root
    open={open}
    onOpenChange={(o) => (open = o)}
    items={loading ? [] : groups}
    value={search}
    onValueChange={(v) => (search = v)}
    itemToStringValue={(group) => group.label}
    {getSelectableItems}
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
</div>
