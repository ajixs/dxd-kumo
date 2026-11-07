<script>
  // Combobox — compound Combobox di atas bits-ui Combobox (Base UI).
  // Parity live kumo-ui.com/components/combobox (7 Nov 2026).
  //
  // Struktur:
  //   <Combobox>                        ← Root / wrapper (Field + value bridge)
  //     <ComboboxTriggerInput />         ← input + clear + trigger button
  //     <ComboboxContent>               ← portal popup
  //       <ComboboxList>                ← scrollable viewport
  //         <ComboboxGroup>             ← group container
  //           <ComboboxGroupLabel />    ← group label
  //           <ComboboxItem />           ← option item
  //         <ComboboxEmpty />           ← empty state
  //       </ComboboxList>
  //     </ComboboxContent>
  //   </Combobox>
  //
  // Divergensi dari bits-ui 2.20.3:
  // - bits-ui tidak punya Chip/ChipRemove/TriggerValue/TriggerMultipleWithInput/
  //   List/Empty — diimplementasikan layer port.
  // - bits-ui Combobox.Input sudah punya input di dalam popup (searchable-inside);
  //   TriggerInput adalah Input di luar popup (searchable-outside).
  // - bits-ui tidak memfilter items; filter dilakukan layer port berdasarkan
  //   inputValue bindable dari Root.
  // - bits-ui tidak punya Clear part; clear button native pakai onOpenChange.
  // - bits-ui Root hanya terima string; object values di-bridge lewat registry
  //   key ↔ value (pola Select).
  import { setContext, tick, untrack } from 'svelte';
  import { Combobox as BitsCombobox } from 'bits-ui';
  import { normalizeFieldError } from './field-variants.js';
  import Field from './Field.svelte';
  import ComboboxItem from './ComboboxItem.svelte';
  import ComboboxEmpty from './ComboboxEmpty.svelte';
  import ComboboxChip from './ComboboxChip.svelte';

  let {
    // Value bridging
    value = $bindable(undefined),
    defaultValue = undefined,
    onValueChange,
    multiple = false,
    items = [],
    filter,
    isItemEqualToValue,
    // Field
    label = undefined,
    labelTooltip = undefined,
    description = undefined,
    error = undefined,
    required = undefined,
    // Variants
    size = 'base',
    // Popup placement
    side = 'bottom',
    sideOffset = 4,
    align = 'start',
    alignOffset = undefined,
    container = undefined,
    disabled = false,
    name = undefined,
    class: klass = '',
    className = '',
    children,
    ...rest
  } = $props();

  // ---- error / hasError — didefinisikan sebelum context ----
  const errorObj = $derived(normalizeFieldError(error));
  const hasError = $derived(Boolean(errorObj));

  // ---- open state (di-bind ke bits-ui Root) ----
  let isOpen = $state(false);

  // ---- input value (di-bind dari Root) ----
  let bitsInputValue = $state('');

  // ---- filter (layer port; live probe 7 Nov: default = contains) ----
  function contains(fnQuery, fnValue) {
    return String(fnValue).toLowerCase().includes(String(fnQuery).toLowerCase());
  }
  const defaultFilter = (item, query) => contains(query, item?.label ?? item?.value ?? item);

  function labelOf(item) {
    if (item === null || item === undefined) return '';
    if (typeof item === 'object') return item.label ?? item.value ?? '';
    return String(item);
  }

  // Predikat filter untuk satu raw item.
  function matches(item) {
    const fn = filter === null ? null : (filter ?? defaultFilter);
    if (!fn) return true;
    if (!bitsInputValue) return true;
    try {
      return Boolean(fn(typeof item === 'object' && item !== null ? item : labelOf(item), bitsInputValue));
    } catch {
      return true;
    }
  }

  // Filter list (dipakai ComboboxList/ComboboxGroup — parity upstream useFilter).
  function filterItems(list) {
    if (!Array.isArray(list)) return [];
    if (filter === null || !bitsInputValue) return list;
    return list.filter((item) => matches(item));
  }

  // ---- context untuk child parts (size + hasError + open control) ----
  const comboboxCtx = $state({
    get size() { return size; },
    get hasError() { return hasError; },
    get disabled() { return disabled; },
    get open() { return isOpen; },
    get inputValue() { return bitsInputValue; },
    get items() { return items; },
    get multiple() { return multiple; },
    get selectedValues() { return currentValue; },
    get selectedLabel() {
      if (multiple) {
        const arr = Array.isArray(currentValue) ? currentValue : [];
        return arr.map((v) => {
          const hit = normalizedItems.find((it) => equalsValue(it.value, v));
          return hit?.label ?? (typeof v === 'object' ? v?.label : String(v));
        }).filter(Boolean).join(', ');
      }
      if (currentValue == null || currentValue === '') return '';
      const hit = normalizedItems.find((it) => equalsValue(it.value, currentValue));
      if (hit) return hit.label;
      return typeof currentValue === 'object' ? (currentValue?.label ?? '') : String(currentValue);
    },
    setInputValue(v) { bitsInputValue = v ?? ''; },
    filterItems,
    matches,
    labelOf,
    setOpen(v) { isOpen = v; },
    clearValue() {
      if (disabled) return;
      handleValueChange(multiple ? [] : '');
      bitsInputValue = '';
    },
    removeChipValue(v) {
      if (disabled || !multiple) return;
      const arr = Array.isArray(currentValue) ? currentValue : [];
      handleValueChange(arr.filter((item) => !equalsValue(item, v)));
    },
  });
  setContext('kumo-combobox', comboboxCtx);

  // ---- items normalization: string[] | object[] | Collection ----
  function normalizeItems(rawItems) {
    if (!rawItems) return [];
    if (rawItems && Array.isArray(rawItems.rawItems)) {
      return rawItems.rawItems.map((item) => ({
        raw: item,
        value: rawItems.getValue(item),
        label: rawItems.getLabel(item),
      }));
    }
    return rawItems.map((item) => {
      if (typeof item === 'object' && item !== null && !Array.isArray(item)) {
        return { raw: item, value: item.value, label: item.label };
      }
      return { raw: item, value: item, label: String(item) };
    });
  }

  const normalizedItems = $derived(normalizeItems(items));

  // ---- object-value bridge (pola Select) ----
  let childEntries = $state.raw({});
  let objectCounter = 0;

  function keyForPrimitive(v) {
    return 'c:' + String(v);
  }

  function registerValue(v) {
    if (v === null || v === undefined) return '';
    if (typeof v !== 'object') {
      const key = keyForPrimitive(v);
      if (childEntries[key]?.value !== v) {
        untrack(() => {
          childEntries = { ...childEntries, [key]: { value: v } };
        });
      }
      return key;
    }
    const fromItems = normalizedItems.find((it) => equalsValue(it.value, v));
    const key = fromItems ? 'i:' + normalizedItems.indexOf(fromItems) : 'o:' + ++objectCounter;
    if (!childEntries[key]) {
      untrack(() => {
        childEntries = { ...childEntries, [key]: { value: v } };
      });
    }
    return key;
  }

  function equalsValue(a, b) {
    if (a === b) return true;
    if (isItemEqualToValue) {
      try { return Boolean(isItemEqualToValue(a, b)); } catch { return false; }
    }
    return false;
  }

  function keyForValue(v) {
    if (v === null || v === undefined || v === '') return undefined;
    if (typeof v !== 'object') return keyForPrimitive(v);
    const fromItems = normalizedItems.find((it) => equalsValue(it.value, v));
    if (fromItems) return 'i:' + normalizedItems.indexOf(fromItems);
    const found = Object.entries(childEntries).find(([, e]) => equalsValue(e.value, v));
    return found?.[0];
  }

  function valueForKey(k) {
    return childEntries[k]?.value ?? normalizedItems[Number(k.slice(2))]?.value ?? undefined;
  }

  setContext('kumo-combobox-values', { registerValue });

  // ---- controlled vs uncontrolled ----
  // svelte-ignore state_referenced_locally
  const isControlled = value !== undefined;
  let innerValue = $state.raw(multiple
    ? (Array.isArray(defaultValue) ? [...defaultValue] : defaultValue ?? [])
    : defaultValue);

  const currentValue = $derived(isControlled ? value : innerValue);

  const selectedKeys = $derived.by(() => {
    if (multiple) {
      const arr = Array.isArray(currentValue) ? currentValue : currentValue != null ? [currentValue] : [];
      return arr.map(keyForValue).filter(Boolean);
    }
    if (currentValue == null || currentValue === '') return [];
    const k = keyForValue(currentValue);
    return k ? [k] : [];
  });

  // bits-ui hanya terima string (single) / string[] (multiple).
  let primitiveValue = $state(multiple ? [] : '');
  $effect(() => {
    const next = multiple ? selectedKeys : (selectedKeys[0] ?? '');
    if (JSON.stringify(next) !== JSON.stringify(primitiveValue)) primitiveValue = next;
  });

  async function handleValueChange(next) {
    let resolved;
    if (multiple) {
      const keys = Array.isArray(next) ? next : next != null ? [next] : [];
      resolved = keys.map(valueForKey).filter((v) => v !== undefined);
    } else {
      resolved = next == null || next === '' ? null : (valueForKey(next) ?? next);
    }
    if (!isControlled) innerValue = resolved;
    else value = resolved;
    onValueChange?.(resolved);
    await tick();
    const want = multiple ? selectedKeys : (selectedKeys[0] ?? '');
    if (JSON.stringify(want) !== JSON.stringify(primitiveValue)) primitiveValue = want;
  }

  function handleOpenChange(open) {
    isOpen = open;
  }

  // ---- Field wrapper decision ----
  const useFieldWrapper = $derived(label != null);

  const { 'aria-label': _al, ...triggerRest } = rest;
  const triggerAriaLabel = $derived(rest['aria-label'] ?? (typeof label === 'string' ? label : undefined));
</script>

{#if useFieldWrapper}
  <Field {label} {required} {labelTooltip} {description} error={errorObj}>
    {@render ComboboxInner()}
  </Field>
{:else}
  {@render ComboboxInner()}
  {#if errorObj}
    <div class="text-sm text-kumo-danger">{errorObj.message}</div>
  {:else if description}
    <div class="text-sm leading-snug text-kumo-subtle">{description}</div>
  {/if}
{/if}

{#snippet ComboboxInner()}
  <BitsCombobox.Root
    type={multiple ? 'multiple' : 'single'}
    bind:value={primitiveValue}
    bind:open={isOpen}
    onValueChange={handleValueChange}
    onOpenChange={handleOpenChange}
    disabled={disabled}
    {required}
    {name}
    items={normalizedItems.map((item) => ({ value: item.value, label: item.label }))}
  >
    {@render children?.()}
  </BitsCombobox.Root>
{/snippet}
