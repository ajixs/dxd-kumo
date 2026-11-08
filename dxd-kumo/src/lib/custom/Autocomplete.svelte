<script>
  // Autocomplete — free-form text input dengan filtered suggestion list.
  // Parity upstream kumo-ui.com/components/autocomplete:
  //   - Input value TIDAK dibatasi ke items (beda dengan Combobox).
  //   - Compound: Root, InputGroup, Content, List, Item.
  //   - Field wrapper saat label ada.
  import { setContext } from 'svelte';
  import { tick } from 'svelte';
  import Field from './Field.svelte';
  import AutocompleteInputGroup from './AutocompleteInputGroup.svelte';
  import AutocompleteContent from './AutocompleteContent.svelte';
  import AutocompleteList from './AutocompleteList.svelte';
  import AutocompleteItem from './AutocompleteItem.svelte';

  let {
    items = [],
    value = $bindable(undefined),
    defaultValue = undefined,
    onValueChange,
    open = $bindable(false),
    onOpenChange,
    className = '',
    label,
    labelTooltip,
    description,
    error,
    required,
    size = 'base',
    children,
  } = $props();

  // Internal state (uncontrolled default; bridge controlled lewat $effect)
  let inputValue = $state(defaultValue ?? value ?? '');
  let isOpen = $state(false);
  let activeIndex = $state(-1);

  // Controlled sync
  $effect.pre(() => {
    if (value !== undefined && value !== inputValue) inputValue = value;
  });
  $effect.pre(() => {
    if (open !== undefined && open !== isOpen) isOpen = open;
  });

  const filteredItems = $derived(
    items.filter((item) =>
      String(item).toLowerCase().includes(String(inputValue).toLowerCase()),
    ),
  );
  const isEmpty = $derived(filteredItems.length === 0);

  function handleValueChange(newValue) {
    inputValue = newValue;
    onValueChange?.(newValue);
  }

  function handleOpenChange(newOpen) {
    isOpen = newOpen;
    onOpenChange?.(newOpen);
  }

  // Publish context untuk parts
  setContext('kumo-autocomplete', {
    hasError: Boolean(error),
    inputValue: { get current() { return inputValue; } },
    isOpen: { get current() { return isOpen; } },
    handleValueChange,
    handleOpenChange,
  });

  function selectItem(item) {
    handleValueChange(item);
    handleOpenChange(false);
  }
</script>

{#if label}
  <Field {label} {required} {labelTooltip} {description} {error}>
    <div class={className}>
      {@render children?.()}
    </div>
  </Field>
{:else}
  <div class={className}>
    {@render children?.()}
  </div>
{/if}

<AutocompleteInputGroup {size} placeholder="Search..." />
{#if isOpen}
  <AutocompleteContent>
    <AutocompleteList>
      {#each filteredItems as item}
        <AutocompleteItem value={item} onclick={() => selectItem(item)} />
      {/each}
      {#if isEmpty}
        <div class="py-2 text-kumo-inactive">No results</div>
      {/if}
    </AutocompleteList>
  </AutocompleteContent>
{/if}
