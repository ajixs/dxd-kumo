<script>
  // ComboboxGroup — port of upstream Combobox.Group + Combobox.Collection
  // (combobox.tsx:502-509). Group takes `items` + `label`, then iterates
  // the items that pass the filter (upstream: Combobox.Collection inside the Group).
  //
  // Usage:
  //   <Combobox.Group items={group.items} label={group.name}>
  //     {(item) => <Combobox.Item value={item}>{item.label}</Combobox.Item>}
  //   </Combobox.Group>
  //
  // Live parity: mt-2 border-t border-kumo-hairline pt-2,
  // first:mt-0 first:border-t-0 first:pt-0; label mx-1.5 px-2 py-1.5 text-sm.
  import { getContext } from 'svelte';
  import { Combobox as BitsCombobox } from 'bits-ui';
  import { cn } from '../../utils/cn.js';

  let {
    items = undefined,
    label = undefined,
    children,
    class: klass = '',
    className = '',
    ...rest
  } = $props();

  const ctx = getContext('kumo-combobox') ?? {};
  // Two modes (upstream parity):
  // 1. iterator: `items` + `label` → the Group iterates the items that pass the filter
  //    and renders its built-in heading.
  // 2. manual: without `label` → children render ONCE; the consumer provides
  //    its own GroupLabel + Collection (upstream pattern).
  // Note: in iterator mode, items are already raw items (not a Collection);
  // in manual mode, items can be raw or a Collection → use ctx.items when there is no
  // items prop (the consumer uses root-level items, not collection-level).
  const iteratorMode = $derived(Boolean(items && label));
  const source = $derived(
    iteratorMode ? items : (items ?? ctx.rawItems ?? []),
  );
  const visible = $derived(
    iteratorMode ? (ctx.filterItems ? ctx.filterItems(source) : source) : null,
  );

  const classes = $derived(
    cn(
      'mt-2 border-t border-kumo-hairline pt-2',
      'first:mt-0 first:border-t-0 first:pt-0',
      klass,
      className,
    ),
  );

  function keyOf(item, index) {
    if (item && typeof item === 'object') return item.value ?? item.label ?? index;
    return item ?? index;
  }
</script>

<BitsCombobox.Group
  class={classes}
  data-kumo-component="Combobox"
  data-kumo-part="group"
  {...rest}
>
  {#if label}
    <BitsCombobox.GroupHeading
      class="mx-1.5 px-2 py-1.5 text-sm text-kumo-subtle"
      data-kumo-component="Combobox"
      data-kumo-part="group-heading"
    >
      {label}
    </BitsCombobox.GroupHeading>
  {/if}
  {#if visible}
    {#each visible as item, index (keyOf(item, index))}
      {#if children}
        {@render children(item)}
      {/if}
    {/each}
  {:else if children}
    {@render children()}
  {/if}
</BitsCombobox.Group>
