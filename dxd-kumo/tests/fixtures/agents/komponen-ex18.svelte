<script>
  import { CommandPalette } from '@dxd/kumo';

  const items = [
    { id: '1', title: 'Create Project' },
    { id: '2', title: 'Open Settings' },
  ];

  let open = $state(false);
  let search = $state('');
</script>

<button onclick={() => (open = true)}>Open</button>

<CommandPalette.Root
  bind:open
  {items}
  bind:value={search}
  itemToStringValue={(item) => item.title}
  getSelectableItems={(items) => items}
>
  <CommandPalette.Input placeholder="Search..." />
  <CommandPalette.List>
    <CommandPalette.Results>
      {#snippet render(item)}
        <CommandPalette.Item value={item} onClick={() => (open = false)}>
          {item.title}
        </CommandPalette.Item>
      {/snippet}
    </CommandPalette.Results>
    <CommandPalette.Empty>No results</CommandPalette.Empty>
  </CommandPalette.List>
</CommandPalette.Root>
