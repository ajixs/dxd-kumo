<script>
  import { CommandPalette } from '@dxd/kumo';
  import { Button } from '@dxd/kumo';
  import { Icon } from '@dxd/kumo';

  let open = $state(false);
  let search = $state('');

  const results = [
    {
      id: 'intro',
      icon: 'file',
      title: 'Introduction',
      breadcrumbs: ['Docs', 'Getting Started'],
    },
    {
      id: 'install',
      icon: 'gear',
      title: 'Installation',
      breadcrumbs: ['Docs', 'Getting Started'],
    },
  ];
</script>

<Button onclick={() => (open = true)}>Open with ResultItem</Button>

<CommandPalette.Root
  bind:open
  items={results}
  bind:value={search}
  itemToStringValue={(item) => item.title}
  getSelectableItems={(items) => items}
>
  <CommandPalette.Input placeholder="Search documentation..." />
  <CommandPalette.List>
    <CommandPalette.Results>
      {#snippet render(item)}
        <CommandPalette.ResultItem
          value={item}
          title={item.title}
          breadcrumbs={item.breadcrumbs}
          onClick={() => (open = false)}
        >
          {#snippet icon()}
            <Icon name={item.icon} size={16} />
          {/snippet}
        </CommandPalette.ResultItem>
      {/snippet}
    </CommandPalette.Results>
    <CommandPalette.Empty>No pages found</CommandPalette.Empty>
  </CommandPalette.List>
  <CommandPalette.Footer>
    <span class="flex items-center gap-2">
      <kbd class="rounded border border-kumo-hairline bg-kumo-base px-1.5 py-0.5 text-[10px]">↑↓</kbd>
      <span>Navigate</span>
    </span>
    <span class="flex items-center gap-2">
      <kbd class="rounded border border-kumo-hairline bg-kumo-base px-1.5 py-0.5 text-[10px]">⌘↵</kbd>
      <span>Open in new tab</span>
    </span>
  </CommandPalette.Footer>
</CommandPalette.Root>
