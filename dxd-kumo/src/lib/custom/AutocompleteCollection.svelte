<script>
  // AutocompleteCollection — parity upstream `Autocomplete.Collection`.
  // Upstream: `Collection: AutocompleteBase.Collection`, described in the docs as
  // "item container within a group". Base UI's Collection iterates the items of
  // the surrounding Group; bits-ui has no equivalent part, so this renders the
  // container and iterates the parent Group's items itself.
  //
  // Two forms, mirroring AutocompleteList:
  //   <Autocomplete.Collection>                                  (children)
  //   <Autocomplete.Collection>{#snippet render(item)}…{/snippet}  (iterator)
  import { getContext } from 'svelte';
  import { cn } from '../../utils/cn.js';

  let {
    items = undefined,
    render = undefined,
    children,
    class: klass = '',
    className = '',
    ...rest
  } = $props();

  const ctx = getContext('kumo-autocomplete') ?? {};
  // Set by the parent <Autocomplete.Group>.
  const group = getContext('kumo-autocomplete-group') ?? {};

  const source = $derived(items ?? group.items ?? []);
  const visible = $derived(ctx.filterItems ? ctx.filterItems(source) : source);

  function keyOf(item, index) {
    if (item && typeof item === 'object') return item.value ?? item.label ?? index;
    return item ?? index;
  }
</script>

<div
  class={cn('flex flex-col', klass, className)}
  data-kumo-component="Autocomplete"
  data-kumo-part="collection"
  {...rest}
>
  {#if render}
    {#each visible as item, index (keyOf(item, index))}
      {@render render(item)}
    {/each}
  {:else if children}
    {@render children()}
  {/if}
</div>
