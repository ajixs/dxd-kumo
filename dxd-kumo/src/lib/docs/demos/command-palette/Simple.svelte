<script>
  import { Button, CommandPalette } from '@dxd/kumo';

  let open = $state(false);
  let search = $state('');

  const simpleItems = [
    { id: '1', title: 'Copy' },
    { id: '2', title: 'Paste' },
    { id: '3', title: 'Cut' },
    { id: '4', title: 'Delete' },
    { id: '5', title: 'Select All' },
  ];
</script>

<div class="flex flex-col items-start gap-4">
  <Button onclick={() => (open = true)}>Open Simple Palette</Button>

  <CommandPalette.Root
    open={open}
    onOpenChange={(o) => (open = o)}
    items={simpleItems}
    value={search}
    onValueChange={(v) => (search = v)}
    itemToStringValue={(item) => item.title}
    onSelect={() => (open = false)}
    getSelectableItems={(items) => items}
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
</div>
