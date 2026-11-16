<script>
  // AutocompleteGroup — port of upstream Autocomplete.Group.
  // Iterator mode (items + label) iterates the items that pass the filter;
  // manual mode (children) renders once — the consumer provides its own GroupLabel.
  import { getContext, setContext } from 'svelte';
  import { Combobox as BitsCombobox } from 'bits-ui';
  import { cn } from '../../utils/cn.js';
  import AutocompleteItem from './AutocompleteItem.svelte';

  let {
    items = undefined,
    label = undefined,
    children,
    class: klass = '',
    className = '',
    ...rest
  } = $props();

  const ctx = getContext('kumo-autocomplete') ?? {};
  const iteratorMode = $derived(Boolean(items && label));
  const source = $derived(iteratorMode ? items : (items ?? ctx.rawItems ?? []));
  const visible = $derived(
    iteratorMode ? (ctx.filterItems ? ctx.filterItems(source) : source) : null,
  );

  const classes = $derived(
    cn(
      'mt-2 border-t border-kumo-line pt-2',
      'first:mt-0 first:border-t-0 first:pt-0',
      klass,
      className,
    ),
  );

  function keyOf(item, index) {
    if (item && typeof item === 'object') return item.value ?? item.label ?? index;
    return item ?? index;
  }

  // Expose this group's items so <Autocomplete.Collection> can iterate them
  // (parity upstream `AutocompleteBase.Collection`, which reads the parent Group).
  setContext('kumo-autocomplete-group', {
    get items() { return source; },
  });
</script>

<BitsCombobox.Group
  class={classes}
  data-kumo-component="Autocomplete"
  data-kumo-part="group"
  {...rest}
>
  {#if label}
    <BitsCombobox.GroupHeading
      class="mx-1.5 px-2 py-1.5 text-sm text-kumo-strong"
      data-kumo-component="Autocomplete"
      data-kumo-part="group-heading"
    >
      {label}
    </BitsCombobox.GroupHeading>
  {/if}
  {#if visible}
    {#each visible as item, index (keyOf(item, index))}
      <AutocompleteItem value={item}>{ctx.labelOf(item)}</AutocompleteItem>
    {/each}
  {:else if children}
    {@render children()}
  {/if}
</BitsCombobox.Group>
