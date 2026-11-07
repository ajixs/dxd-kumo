<script>
  // ComboboxList — port dari upstream Combobox.List (combobox.tsx:475-488).
  // Upstream memakai render-prop: `(item) => <Combobox.Item .../>` dan Base UI
  // mengiterasi item yang lolos filter. Di sini List yang melakukan iterasi
  // memakai context filter dari Combobox root.
  //
  // Live parity: min-h-0 flex-1 scroll-pt-2 scroll-pb-2 overflow-y-auto
  // overscroll-contain.
  import { getContext } from 'svelte';
  import { Combobox as BitsCombobox } from 'bits-ui';
  import { cn } from '../../utils/cn.js';

  let {
    items = undefined,
    children,
    class: klass = '',
    className = '',
    ...rest
  } = $props();

  const ctx = getContext('kumo-combobox') ?? {};
  const source = $derived(items ?? ctx.items ?? []);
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
  data-kumo-component="Combobox"
  data-kumo-part="list"
  data-kumo-filter-q={ctx.inputValue ?? ''}
  data-kumo-filter-count={visible.length}
  {...rest}
>
  {#each visible as item, index (keyOf(item, index))}
    {#if children}
      {@render children(item)}
    {/if}
  {/each}
</BitsCombobox.Viewport>
