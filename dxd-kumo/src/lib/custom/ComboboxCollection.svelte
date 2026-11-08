<script>
  // ComboboxCollection — port of upstream Combobox.Collection
  // (ComboboxBase.Collection). Item container inside a Group that iterates
  // the filter results, parallel to Combobox.List at the popup level.
  //
  // Usage:
  //   <Combobox.Group items={group.items}>
  //     <Combobox.GroupLabel>{group.name}</Combobox.GroupLabel>
  //     <Combobox.Collection items={group.items}>
  //       {#snippet children(item)}<Combobox.Item value={item}>…{/snippet}
  //     </Combobox.Collection>
  //   </Combobox.Group>
  import { getContext } from 'svelte';

  let {
    items = undefined,
    children,
    ...rest
  } = $props();

  const ctx = getContext('kumo-combobox') ?? {};
  const source = $derived(items ?? []);
  const visible = $derived(ctx.filterItems ? ctx.filterItems(source) : source);

  function keyOf(item, index) {
    if (item && typeof item === 'object') return item.value ?? item.label ?? index;
    return item ?? index;
  }
</script>

<div data-kumo-component="Combobox" data-kumo-part="collection" {...rest}>
  {#each visible as item, index (keyOf(item, index))}
    {#if children}
      {@render children(item)}
    {/if}
  {/each}
</div>
