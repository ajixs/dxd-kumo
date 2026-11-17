<script>
  // Autocomplete — free-form text input + filtered suggestion list.
  // Built on bits-ui Combobox Root (same machinery as Kumo Combobox/Select).
  //
  // Parity upstream kumo-ui Autocomplete:
  //   input [role=combobox] aria-haspopup=listbox, free-form value
  //   (value is NOT constrained to the list), popup [role=listbox], item [role=option],
  //   filter default = contains case-insensitive, arrow-key nav + Enter selects,
  //   Escape closes without clearing, click-outside closes.
  //
  // Divergensi vs Combobox:
  // - value = free-form text (input text), not a key from the items list.
  // - Item selected → bits-ui writes the item label to the input → value syncs.
  // - Query is NOT reset when the popup closes (free-form text is kept).
  import { setContext } from 'svelte';
  import { Combobox as BitsCombobox } from 'bits-ui';
  import { contains } from './combobox-filter.js';
  import { normalizeFieldError } from './field-variants.js';
  import Field from './Field.svelte';
  import AutocompleteInputGroup from './AutocompleteInputGroup.svelte';
  import AutocompleteContent from './AutocompleteContent.svelte';
  import AutocompleteList from './AutocompleteList.svelte';
  import AutocompleteItem from './AutocompleteItem.svelte';
  import AutocompleteEmpty from './AutocompleteEmpty.svelte';
  import { inputVariants } from './input-variants.js';
  import { KUMO_AC_DEFAULT_VARIANTS } from './autocomplete-variants.js';

  let {
    value = $bindable(undefined),
    defaultValue = undefined,
    onValueChange,
    onOpenChange,
    open = $bindable(undefined),
    items = [],
    filter,
    label = undefined,
    labelTooltip = undefined,
    description = undefined,
    error = undefined,
    required = undefined,
    size = KUMO_AC_DEFAULT_VARIANTS.size,
    disabled = false,
    placeholder = undefined,
    side = 'bottom',
    sideOffset = 4,
    align = 'start',
    alignOffset = undefined,
    container = undefined,
    class: klass = '',
    className = '',
    children,
    ...rest
  } = $props();

  const errorObj = $derived(normalizeFieldError(error));
  const hasError = $derived(Boolean(errorObj));

  let isOpen = $state(false);

  // Controlled open prop (parity upstream: open/onOpenChange).
  $effect(() => {
    if (open !== undefined) isOpen = open;
  });

  // ---- items normalization (string[] | {value,label}[]) ----
  function normalizeItems(rawItems) {
    if (!rawItems) return [];
    if (!Array.isArray(rawItems)) return [];
    return rawItems.map((item) => {
      if (typeof item === 'object' && item !== null && !Array.isArray(item)) {
        return { raw: item, value: item.value, label: item.label != null ? String(item.label) : String(item.value) };
      }
      return { raw: item, value: item, label: String(item) };
    });
  }
  const normalizedItems = $derived(normalizeItems(items));

  // ---- inputValue = free-form text (query) ----
  let inputValue = $state(value ?? defaultValue ?? '');

  // Sync external value (controlled mode)
  $effect(() => {
    if (value !== undefined && value !== inputValue) inputValue = value;
  });

  // Free-form: every text change = a public value change.
  // Item selected → bits-ui writes the label to the input → oninput → value = label.
  function syncValue() {
    value = inputValue;
    onValueChange?.(inputValue);
  }

  // ---- filter (layer port, parity upstream) ----
  const defaultFilter = (item, query) => contains(labelOf(item), query);
  function labelOf(item) {
    if (item === null || item === undefined) return '';
    if (typeof item === 'object') return item.label ?? item.value ?? '';
    return String(item);
  }
  function matches(item) {
    const fn = filter === null ? null : (filter ?? defaultFilter);
    if (!fn) return true;
    if (!inputValue) return true;
    try {
      return Boolean(fn(typeof item === 'object' && item !== null ? item : labelOf(item), inputValue));
    } catch {
      return true;
    }
  }
  function filterItems(list) {
    if (!Array.isArray(list)) return [];
    if (filter === null || !inputValue) return list;
    return list.filter((item) => {
      if (item && typeof item === 'object' && Array.isArray(item.items)) {
        return item.items.some((child) => matches(child));
      }
      return matches(item);
    });
  }

  // ---- bits-ui value: internal, free-form → use inputValue as the "value" ----
  // The bits-ui Combobox Root needs `value` = the selected item's key. For
  // free-form, we use inputValue as the key: when an item is selected,
  // bits-ui onValueChange memberi label item → inputValue disinkron.
  function handleBitsValueChange(key) {
    // key = the label string of the selected item (labelFor)
    inputValue = key ?? '';
    syncValue();
  }

  function handleBitsOpenChange(next) {
    isOpen = next;
    open = next;
    onOpenChange?.(next);
  }

  const acCtx = $state({
    id: 'kumo-ac-' + Math.random().toString(36).slice(2, 8),
    get size() { return size; },
    get hasError() { return hasError; },
    get disabled() { return disabled; },
    get open() { return isOpen; },
    get inputValue() { return inputValue; },
    get items() { return items; },
    get rawItems() { return normalizedItems.map((it) => it.raw); },
    filterItems,
    matches,
    labelOf,
    // The text bits-ui writes to the input after an item is selected.
    // labelOf fallback: nested items (inside a Group) are not in normalizedItems.
    valueTextFor(v) {
      const hit = normalizedItems.find((it) => it.raw === v || it.label === v || it.value === v);
      if (hit) return hit.label;
      return labelOf(v);
    },
    labelFor(v) {
      const hit = normalizedItems.find((it) => it.raw === v || it.label === v || it.value === v);
      if (hit) return hit.label;
      return labelOf(v);
    },
    isSelected(v) {
      const lbl = v != null && typeof v !== 'object' ? String(v) : labelOf(v);
      return inputValue !== '' && lbl === inputValue;
    },
    setInputValue(v) {
      inputValue = v ?? '';
      syncValue();
    },
    anchorEl: null,
    registerAnchor(el) {
      if (el) acCtx.anchorEl = el;
    },
    setOpen(v) {
      isOpen = v;
      open = v;
      onOpenChange?.(v);
    },
  });
  setContext('kumo-autocomplete', acCtx);

  const useFieldWrapper = $derived(label != null);
</script>

{#if useFieldWrapper}
  <Field {label} {required} {labelTooltip} {description} error={errorObj}>
    {@render AutocompleteInner()}
  </Field>
{:else}
  {@render AutocompleteInner()}
  {#if errorObj}
    <div class="text-sm text-kumo-danger">{errorObj.message}</div>
  {:else if description}
    <div class="text-sm leading-snug text-kumo-subtle">
      {#if typeof description === 'function'}{@render description()}{:else}{description}{/if}
    </div>
  {/if}
{/if}

{#snippet AutocompleteInner()}
  <BitsCombobox.Root
    type="single"
    bind:open={isOpen}
    onValueChange={handleBitsValueChange}
    onOpenChange={handleBitsOpenChange}
    {disabled}
    {required}
    items={normalizedItems.map((item) => ({ value: item.label, label: item.label }))}
  >
    {#if children}
      {@render children()}
    {:else}
      <AutocompleteInputGroup {placeholder} />
      <AutocompleteContent {align} {side} {sideOffset} {alignOffset} {container}>
        <AutocompleteList />
        <AutocompleteEmpty>No results found.</AutocompleteEmpty>
      </AutocompleteContent>
    {/if}
  </BitsCombobox.Root>
{/snippet}
