<script>
  // Fixture host untuk test CommandPalette — struktur sama dengan
  // renderCommandPalette di upstream command-palette.test.tsx.
  import CommandPalette from '../../src/lib/custom/command-palette-compound.js';

  let {
    open = true,
    items,
    value = '',
    placeholder = 'Search commands...',
    showLoading = false,
    showEmpty = false,
    onOpenChange,
    onValueChange,
    onSelect,
    onItemHighlighted,
    useResultItem = false,
    resultItems = [],
    flatItems = null,
  } = $props();

  const groups = items ?? [
    {
      id: 'group-1',
      label: 'Commands',
      items: [
        { id: 'item-1', title: 'Create New Project' },
        { id: 'item-2', title: 'Open Settings' },
      ],
    },
    {
      id: 'group-2',
      label: 'Pages',
      items: [
        { id: 'item-3', title: 'Dashboard' },
        { id: 'item-4', title: 'Analytics' },
      ],
    },
  ];

  const displayItems = $derived(showEmpty ? [] : (flatItems !== null ? flatItems : groups));
  const getSelectableItems = (list) =>
    list.flatMap((group) => group.items ?? group);

  function itemToStringValue(group) {
    return group.label ?? group.title ?? String(group);
  }
</script>

<CommandPalette.Root
  {open}
  {onOpenChange}
  items={displayItems}
  {value}
  {onValueChange}
  {onItemHighlighted}
  {itemToStringValue}
  {onSelect}
  {getSelectableItems}
>
  <CommandPalette.Input {placeholder} />
  <CommandPalette.List>
    {#if showLoading}
      <CommandPalette.Loading />
    {:else if flatItems !== null}
      <CommandPalette.Results>
        {#snippet render(item)}
          <CommandPalette.Item value={item} onClick={() => onSelect?.(item, { newTab: false })}>
            {item.title}
          </CommandPalette.Item>
        {/snippet}
      </CommandPalette.Results>
      <CommandPalette.Empty>No results found</CommandPalette.Empty>
    {:else}
      <CommandPalette.Results>
        {#snippet render(group)}
          <CommandPalette.Group items={group.items}>
            <CommandPalette.GroupLabel>{group.label}</CommandPalette.GroupLabel>
            <CommandPalette.Items>
              {#snippet render(item)}
                {#if useResultItem}
                  <CommandPalette.ResultItem
                    value={item}
                    title={item.title}
                    onClick={() => onSelect?.(item, { newTab: false })}
                  />
                {:else}
                  <CommandPalette.Item
                    value={item}
                    onClick={() => onSelect?.(item, { newTab: false })}
                  >
                    {item.title}
                  </CommandPalette.Item>
                {/if}
              {/snippet}
            </CommandPalette.Items>
          </CommandPalette.Group>
        {/snippet}
      </CommandPalette.Results>
      <CommandPalette.Empty>No results found</CommandPalette.Empty>
    {/if}
  </CommandPalette.List>
  <CommandPalette.Footer>
    <span>Use arrow keys to navigate</span>
  </CommandPalette.Footer>
</CommandPalette.Root>
