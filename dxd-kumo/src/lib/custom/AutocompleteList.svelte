<script>
  // AutocompleteList — port dari upstream Autocomplete.List.
  // - Tanpa children/render: mengiterasi item yang lolos filter dan merender
  //   AutocompleteItem default.
  // - Dengan render: per-item render snippet (parity render-prop upstream):
  //   {#snippet render(item)}…{/snippet}
  // - Dengan children: consumer meng-composisikan Group/Item sendiri.
  import { getContext } from 'svelte';
  import { Combobox as BitsCombobox } from 'bits-ui';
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

  const ctx = getContext('kumo-autocomplete') ?? {};
  const source = $derived(items ?? ctx.rawItems ?? []);
  const visible = $derived(ctx.filterItems ? ctx.filterItems(source) : source);

  const classes = $derived(
    cn(
      'min-h-0 flex-1 scroll-pt-2 scroll-pb-2 overflow-y-auto overscroll-contain',
      klass,
      className,
    ),
  );

  function keyOf(item, index) {
    if (item && typeof item === 'object') return item.value ?? item.label ?? index;
    return item ?? index;
  }
</script>

<BitsCombobox.Viewport
  class={classes}
  data-kumo-component="Autocomplete"
  data-kumo-part="list"
  {...rest}
>
  {#if render}
    {#each visible as item, index (keyOf(item, index))}
      {@render render(item)}
    {/each}
  {:else if children}
    {@render children()}
  {:else}
    {#each visible as item, index (keyOf(item, index))}
      <AutocompleteItem value={item}>{ctx.labelOf(item)}</AutocompleteItem>
    {/each}
  {/if}
</BitsCombobox.Viewport>
