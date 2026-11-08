<script>
  // CommandPaletteItems — render-prop iterator untuk item dalam sebuah Group.
  // Sama dengan AutocompleteList, tapi default items diambil dari Group context
  // bila ada (parity upstream Autocomplete.Collection).
  import { getContext } from 'svelte';
  import AutocompleteList from './AutocompleteList.svelte';

  let {
    items = undefined,
    render = undefined,
    children,
    class: klass = '',
    className = '',
    ...rest
  } = $props();

  const groupCtx = getContext('kumo-command-palette-group') ?? null;
  const resolvedItems = $derived(items ?? groupCtx?.items);
</script>

<AutocompleteList items={resolvedItems} {render} class={klass} className={className} {...rest}>
  {#if children}
    {@render children()}
  {/if}
</AutocompleteList>
