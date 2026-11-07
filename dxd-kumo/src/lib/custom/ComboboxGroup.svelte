<script>
  // ComboboxGroup — port dari upstream Combobox.Group + Combobox.Collection
  // (combobox.tsx:502-509). Group menerima `items` + `label`, lalu mengiterasi
  // item yang lolos filter (upstream: Combobox.Collection di dalam Group).
  //
  // Pemakaian:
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
  const visible = $derived(items ? (ctx.filterItems ? ctx.filterItems(items) : items) : []);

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
  {#each visible as item, index (keyOf(item, index))}
    {#if children}
      {@render children(item)}
    {/if}
  {/each}
</BitsCombobox.Group>
