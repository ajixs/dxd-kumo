<script>
  // CommandPaletteResults — iterator groups (space-y-3).
  // Upstream: `<Autocomplete.List className="space-y-3">` di mana List
  // base-ui adalah div polos — viewport scrollable adalah peran
  // CommandPaletteList. Memakai AutocompleteList (BitsCombobox.Viewport
  // + overflow/flex-1) di sini menciptakan viewport nested.
  import { getContext } from 'svelte';
  import { cn } from '../../utils/cn.js';
  import AutocompleteItem from './AutocompleteItem.svelte';

  let {
    items = undefined,
    render = undefined,
    children,
    class: klass = '',
    className = '',
    ...rest
  } = $props();

  const acCtx = getContext('kumo-autocomplete') ?? {};
  const source = $derived(items ?? acCtx.rawItems ?? []);
  const visible = $derived(acCtx.filterItems ? acCtx.filterItems(source) : source);

  const classes = $derived(cn('space-y-3', klass, className));

  function keyOf(item, index) {
    if (item && typeof item === 'object') return item.value ?? item.label ?? index;
    return item ?? index;
  }
</script>

<div class={classes} data-kumo-component="CommandPalette" data-kumo-part="results" {...rest}>
  {#if render}
    {#each visible as item, index (keyOf(item, index))}
      {@render render(item)}
    {/each}
  {:else if children}
    {@render children()}
  {:else}
    {#each visible as item, index (keyOf(item, index))}
      <AutocompleteItem value={item}>{acCtx.labelOf(item)}</AutocompleteItem>
    {/each}
  {/if}
</div>
