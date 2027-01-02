<script>
  import { Button, CommandPalette } from '@dxd/kumo';

  let open = $state(false);
  let search = $state('');
  let selected = $state('');

  const allItems = [
    { id: 'new-project', title: 'Create New Project' },
    { id: 'settings', title: 'Open Settings' },
    { id: 'search', title: 'Search Files' },
    { id: 'docs', title: 'Open Documentation' },
    { id: 'help', title: 'Show Help' },
  ];

  const items = $derived(
    search
      ? allItems.filter((item) => item.title.toLowerCase().includes(search.toLowerCase()))
      : allItems,
  );
</script>

<div class="flex flex-col items-start gap-4">
  <Button onclick={() => (open = true)}>Open Command Palette</Button>
  {#if selected}
    <p class="text-sm text-kumo-subtle">
      Last selected: <span class="text-kumo-default">{selected}</span>
    </p>
  {/if}

  <CommandPalette.Root
    {open}
    onOpenChange={(o) => (open = o)}
    {items}
    value={search}
    onValueChange={(v) => (search = v)}
    itemToStringValue={(item) => item.title}
    onSelect={(item) => {
      selected = item.title;
      open = false;
      search = '';
    }}
    getSelectableItems={(list) => list}
  >
    <CommandPalette.Input placeholder="Type a command or search..." />
    <CommandPalette.List>
      <CommandPalette.Results>
        {#snippet render(item)}
          <CommandPalette.Item
            value={item}
            onClick={() => {
              selected = item.title;
              open = false;
              search = '';
            }}
          >
            {item.title}
          </CommandPalette.Item>
        {/snippet}
      </CommandPalette.Results>
      <CommandPalette.Empty>No commands found</CommandPalette.Empty>
    </CommandPalette.List>
  </CommandPalette.Root>
</div>
