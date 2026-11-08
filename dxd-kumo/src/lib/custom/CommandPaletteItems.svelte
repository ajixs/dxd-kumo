<script>
  // CommandPaletteItems — item iterator inside a Group.
  // Upstream parity `const Items = Autocomplete.Collection`: items render
  // as DIRECT SIBLINGS (no wrapper div) so the spacing
  // (`space-y-0.5`) from the Group applies between items.
  import { getContext } from 'svelte';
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
  const groupCtx = getContext('kumo-command-palette-group') ?? null;
  const resolvedItems = $derived(items ?? groupCtx?.items ?? acCtx.rawItems ?? []);
  const visible = $derived(acCtx.filterItems ? acCtx.filterItems(resolvedItems) : resolvedItems);

  function keyOf(item, index) {
    if (item && typeof item === 'object') return item.value ?? item.label ?? index;
    return item ?? index;
  }
</script>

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
