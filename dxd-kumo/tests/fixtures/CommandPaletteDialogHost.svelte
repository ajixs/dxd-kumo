<script>
  // Host for the CommandPalette audit: a minimal palette opened by prop.
  import { CommandPalette } from '../../src/lib/custom/command-palette-compound.js';

  let { open = true, label = 'Command palette' } = $props();

  const items = [{ id: '1', title: 'Copy' }, { id: '2', title: 'Paste' }];

  const noop = () => {};
</script>

<CommandPalette.Root
  {open}
  onOpenChange={noop}
  {items}
  value=""
  onValueChange={noop}
  itemToStringValue={(item) => item.title}
  getSelectableItems={(list) => list}
  {label}
>
  <CommandPalette.Input placeholder="Type a command or search..." />
  <CommandPalette.List>
    <CommandPalette.Results>
      {#snippet render(item)}
        <CommandPalette.Item value={item} onClick={noop}>{item.title}</CommandPalette.Item>
      {/snippet}
    </CommandPalette.Results>
    <CommandPalette.Empty>No commands found</CommandPalette.Empty>
  </CommandPalette.List>
</CommandPalette.Root>
