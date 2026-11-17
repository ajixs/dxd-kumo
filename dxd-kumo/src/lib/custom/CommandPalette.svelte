<script>
  // CommandPalette Root — Dialog + Panel digabung (port CommandPalette.Root).
  // For drill-down/swappable content, use CommandPalette.Dialog + .Panel.
  import CommandPaletteDialog from './CommandPaletteDialog.svelte';
  import CommandPalettePanel from './CommandPalettePanel.svelte';

  let {
    open,
    onOpenChange,
    onBackdropClick = undefined,
    items,
    value = undefined,
    onValueChange = undefined,
    onItemHighlighted = undefined,
    itemToStringValue = undefined,
    filter = undefined,
    onSelect = undefined,
    getSelectableItems = undefined,
    container = undefined,
    label = 'Command palette',
    children,
  } = $props();
</script>

<CommandPaletteDialog {open} {onOpenChange} {onBackdropClick} {container} {label}>
  <CommandPalettePanel
    {items}
    {value}
    {onValueChange}
    {onItemHighlighted}
    {itemToStringValue}
    {filter}
    {open}
    {onSelect}
    {getSelectableItems}
  >
    {@render children?.()}
  </CommandPalettePanel>
</CommandPaletteDialog>
