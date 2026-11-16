<script>
  // Host for the pointer-activation audit. Kept separate from
  // CommandPaletteHost.svelte because this one must distinguish the two
  // selection paths: `onClick` on the item (pointer / assistive tech / Enter
  // bridge) versus `onSelect` (Cmd/Ctrl+Enter, which reports newTab).
  import CommandPalette from '../../src/lib/custom/command-palette-compound.js';

  let {
    onItemClick = () => {},
    onSelect = () => {},
    disabledFirst = false,
  } = $props();

  let open = $state(false);
  let search = $state('');

  const items = [
    { id: '1', title: 'Alpha', disabled: disabledFirst },
    { id: '2', title: 'Beta', disabled: false },
  ];

  const getSelectableItems = (list) => list;
</script>

<button onclick={() => (open = true)}>Open</button>

<CommandPalette.Root
  bind:open
  {items}
  bind:value={search}
  itemToStringValue={(item) => item.title}
  {getSelectableItems}
  {onSelect}
>
  <CommandPalette.Input placeholder="Search" />
  <CommandPalette.List>
    <CommandPalette.Results>
      {#snippet render(item)}
        <CommandPalette.Item
          value={item}
          disabled={item.disabled}
          onClick={() => onItemClick(item)}
        >
          {item.title}
        </CommandPalette.Item>
      {/snippet}
    </CommandPalette.Results>
    <CommandPalette.Empty>None</CommandPalette.Empty>
  </CommandPalette.List>
</CommandPalette.Root>
