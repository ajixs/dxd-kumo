<script>
  // Autocomplete — free-form text input dengan filtered suggestion list.
  // Popup HANYA terbuka saat input difokus/ketik.
  // Parity upstream kumo-ui.com/components/autocomplete.
  import { setContext } from 'svelte';
  import Field from './Field.svelte';
  import AutocompleteInputGroup from './AutocompleteInputGroup.svelte';
  import AutocompleteContent from './AutocompleteContent.svelte';
  import AutocompleteList from './AutocompleteList.svelte';
  import AutocompleteItem from './AutocompleteItem.svelte';

  let {
    items = [],
    value = $bindable(''),
    defaultValue = '',
    onValueChange,
    open = $bindable(false),
    onOpenChange,
    className = '',
    label,
    labelTooltip,
    description,
    error,
    required,
    disabled,
    size = 'base',
    placeholder = 'Search...',
    children,
  } = $props();

  // Internal state — popup tertutup default (parity live)
  let inputValue = $state(defaultValue);
  let isOpen = $state(false);
  let inputEl = $state(null); // expose to Content via context

  // Sync value → inputValue when external value changes (controlled mode)
  $effect(() => {
    inputValue = value;
  });

  // Item label extraction: string or { value, label }
  function itemLabel(item) {
    return typeof item === 'object' && item !== null
      ? item.label ?? String(item.value)
      : String(item);
  }

  // Filter items by label (case-insensitive)
  const filteredItems = $derived(
    items.filter((item) =>
      itemLabel(item).toLowerCase().includes(inputValue.toLowerCase()),
    ),
  );

  function selectItem(item) {
    const label = itemLabel(item);
    inputValue = label;
    value = label;
    isOpen = false;
    onValueChange?.(label);
    onOpenChange?.(false);
  }

  function handleInputChange(v) {
    inputValue = v;
    value = v;
    isOpen = true;
    onValueChange?.(v);
    onOpenChange?.(true);
  }

  function handleFocus() {
    isOpen = true;
    onOpenChange?.(true);
  }

  function handleKeyDown(e) {
    if (e.key === 'ArrowDown') {
      e.preventDefault();
      isOpen = true;
      onOpenChange?.(true);
    }
  }

  setContext('kumo-autocomplete', {
    get hasError() { return Boolean(error); },
    get inputValue() { return inputValue; },
    get isOpen() { return isOpen; },
    get inputEl() { return inputEl; },
  });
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

<AutocompleteInputGroup
  {size}
  {disabled}
  {placeholder}
  bind:inputEl
  onInputChange={handleInputChange}
  onFocus={handleFocus}
  onKeyDown={handleKeyDown}
/>

{#if isOpen}
  <AutocompleteContent>
    <AutocompleteList>
      {#each filteredItems as item, idx (idx)}
        <AutocompleteItem value={itemLabel(item)} onSelect={() => selectItem(item)} />
      {/each}
      {#if filteredItems.length === 0}
        <div class="py-2 text-kumo-inactive">No results</div>
      {/if}
    </AutocompleteList>
  </AutocompleteContent>
{/if}
