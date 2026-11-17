<script>
  // Combobox — compound Combobox on top of bits-ui Combobox (Base UI).
  // Parity live kumo-ui.com/components/combobox (7 Nov 2026).
  //
  // Structure:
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
  // Divergences from bits-ui 2.20.3:
  // - bits-ui has no Chip/ChipRemove/TriggerValue/TriggerMultipleWithInput/
  //   List/Empty — implemented in the port layer.
  // - bits-ui Combobox.Input already has an input inside the popup (searchable-inside);
  //   TriggerInput is an Input outside the popup (searchable-outside).
  // - bits-ui does not filter items; filtering is done by the port layer based on
  //   the Root's bindable inputValue.
  // - bits-ui has no Clear part; the native clear button uses onOpenChange.
  // - the bits-ui Root only accepts strings; object values are bridged via a key ↔ value
  //   registry (Select pattern).
  import { setContext, tick, untrack } from 'svelte';
  import { Combobox as BitsCombobox } from 'bits-ui';
  import { contains } from './combobox-filter.js';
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

  // ---- error / hasError — defined before the context ----
  const errorObj = $derived(normalizeFieldError(error));
  const hasError = $derived(Boolean(errorObj));

  // ---- open state (bound to the bits-ui Root) ----
  let isOpen = $state(false);

  // ---- input value (bound from the Root) ----
  let bitsInputValue = $state('');

  // ---- filter (layer port; parity upstream Base UI: contains, case+accent-insensitive) ----
  const defaultFilter = (item, query) => contains(labelOf(item), query);

  function labelOf(item) {
    if (item === null || item === undefined) return '';
    if (typeof item === 'object') return item.label ?? item.value ?? item.group ?? '';
    return String(item);
  }

  // Filter predicate for a single raw item.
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

  // Effective label: prefer the Collection label (createItems) for domain objects
  // like { id, name } that have no label/value fields.
  function labelForFilter(item) {
    const hit = normalizedItems.find((it) => it.raw === item);
    return hit ? hit.label : labelOf(item);
  }

  // Filter list (used by ComboboxList/ComboboxGroup — upstream useFilter parity).
  // A group descriptor ({ items: [...] }) is kept when any of its
  // children match, so cross-group filtering behaves like the live site:
  // query "ger" → the Europe group still shows with the Germany item.
  function filterItems(list) {
    if (!Array.isArray(list)) return [];
    if (filter === null || !bitsInputValue) return list;
    return list.filter((item) => {
      if (item && typeof item === 'object' && Array.isArray(item.items)) {
        return item.items.some((child) => matches(child));
      }
      return matches(item);
    });
  }

  const comboboxCtx = $state({
    // Stable id connecting the popup to the anchor without storing an element
    // (the trigger element is replaced on re-render → old references break).
    id: 'kumo-cb-' + Math.random().toString(36).slice(2, 8),
    get size() { return size; },
    get hasError() { return hasError; },
    get disabled() { return disabled; },
    get open() { return isOpen; },
    get inputValue() { return bitsInputValue; },
    get items() { return items; },
    // Normalized item source (string[] / object[] / Collection →
    // raw array). Used by ComboboxList/Group/Empty as the default source so
    // `items={createItems(...)}` still gets iterated.
    get rawItems() { return normalizedItems.map((it) => it.raw); },
    get multiple() { return multiple; },
    get selectedValues() { return currentValue; },
    get selectedLabel() {
      if (multiple) {
        const arr = Array.isArray(currentValue) ? currentValue : [];
        return arr.map((v) => {
          const hit = normalizedItems.find((it) => equalsValue(it.value, v) || (it.raw === v));
          return hit?.label ?? (typeof v === 'object' ? v?.label : String(v));
        }).filter(Boolean).join(', ');
      }
      if (currentValue == null || currentValue === '') return '';
      const hit = normalizedItems.find((it) => equalsValue(it.value, currentValue) || (it.raw === currentValue));
      if (hit) return hit.label;
      return typeof currentValue === 'object' ? (currentValue?.label ?? currentValue?.name ?? '') : String(currentValue);
    },
    setInputValue(v) {
      bitsInputValue = v ?? '';
      // Sync to the bits-ui internal state (root.opts.inputValue) so the value
      // shown in the <input> follows the port layer — we don't use the `bind:inputValue`
      // binding, so update manually via the input element handler.
      const el = document.querySelector('[data-kumo-part="popup"] [data-kumo-part="input"]');
      if (el && el.value !== (v ?? '')) {
        const setter = Object.getOwnPropertyDescriptor(HTMLInputElement.prototype, 'value').set;
        setter.call(el, v ?? '');
        el.dispatchEvent(new Event('input', { bubbles: true }));
      }
    },
    // The text bits-ui displays inside the input after an item is selected.
    // Dian's request: show the ID/value, not the name/label. bits-ui uses
    // the item's `label` prop as inputValue, so that's what we supply.
    valueTextFor(v) {
      const hit = normalizedItems.find((it) => equalsValue(it.value, v) || it.raw === v);
      if (hit) return String(hit.value);
      return v != null && typeof v !== 'object' ? String(v) : '';
    },
    // Human-readable label (used by trigger/chip/heading, not the input).
    labelFor(v) {
      const hit = normalizedItems.find((it) => equalsValue(it.value, v) || it.raw === v);
      return hit ? hit.label : undefined;
    },
    // Selected status for one value — used by Combobox.Item so the check
    // indicator doesn't depend on bits-ui's internal aria-selected (which
    // stays false because items use a key bridge, not the public value).
    isSelected(v) {
      const cur = currentValue;
      if (multiple) {
        const arr = Array.isArray(cur) ? cur : cur != null ? [cur] : [];
        return arr.some((item) => equalsValue(item, v) || item === v);
      }
      return equalsValue(cur, v) || cur === v;
    },
    filterItems,
    matches,
    labelOf,
    // Anchor element for the popup — bits-ui 2.20.3 Combobox.Trigger does NOT
    // register a triggerNode with the floating root (attachRef without a callback),
    // so demos using only TriggerValue/Trigger end up with
    // a null anchorNode → the popup is never positioned (stuck at -200%).
    // The port layer registers its own trigger element and Content uses it
    // as the customAnchor.
    anchorEl: null,
    registerAnchor(el) {
      if (el) comboboxCtx.anchorEl = el;
    },
    setOpen(v) {
      isOpen = v;
      // Reset the query on close — live parity: reopening always starts with an empty input
      // + full list; the previous session's query leaves no trace.
      if (!v) {
        bitsInputValue = '';
        const el = document.querySelector('[data-kumo-part="popup"] [data-kumo-part="input"]');
        if (el && el.value) el.value = '';
      }
    },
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

  // ---- items normalization: string[] | object[] | Collection (createItems) ----
  function normalizeItems(rawItems) {
    if (!rawItems) return [];
    // Collection from createItems(): { rawItems, getValue, getLabel }
    if (rawItems && !Array.isArray(rawItems) && Array.isArray(rawItems.rawItems)) {
      const getValue = rawItems.getValue ?? rawItems.getItemValue;
      const getLabel = rawItems.getLabel ?? rawItems.getItemLabel;
      return rawItems.rawItems.map((item) => ({
        raw: item,
        value: getValue ? getValue(item) : (item?.value ?? item),
        label: getLabel ? getLabel(item) : (item?.label ?? String(item?.value ?? item)),
      }));
    }
    if (!Array.isArray(rawItems)) return [];
    return rawItems.map((item) => {
      if (typeof item === 'object' && item !== null && !Array.isArray(item)) {
        return { raw: item, value: item.value, label: item.label };
      }
      return { raw: item, value: item, label: String(item) };
    });
  }

  const normalizedItems = $derived(normalizeItems(items));

  // ---- object-value bridge (Select pattern) ----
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
    // Object: also match via `raw`, because {value,label} items normalize
    // the value to a primitive so direct object comparison fails and the row
    // falls back to the temporary 'o:N' key (making the check indicator not appear).
    const fromItems = normalizedItems.find((it) => it.raw === v || equalsValue(it.value, v));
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
    const fromItems = normalizedItems.find((it) => it.raw === v || equalsValue(it.value, v));
    if (fromItems) return 'i:' + normalizedItems.indexOf(fromItems);
    const found = Object.entries(childEntries).find(([, e]) => equalsValue(e.value, v));
    return found?.[0];
  }

  function valueForKey(k) {
    if (!k) return undefined;
    // 'i:<index>' points at an item from the `items` list; return the original
    // (raw) object, not the primitive value, so the public value stays an object
    // as the consumer provided.
    if (typeof k === 'string' && k.startsWith('i:')) {
      return normalizedItems[Number(k.slice(2))]?.raw;
    }
    return childEntries[k]?.value ?? undefined;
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

  // bits-ui only accepts a string (single) / string[] (multiple).
  let primitiveValue = $state(multiple ? [] : '');
  $effect(() => {
    const next = multiple ? selectedKeys : (selectedKeys[0] ?? '');
    if (JSON.stringify(next) !== JSON.stringify(primitiveValue)) primitiveValue = next;
  });

  async function handleValueChange(next) {
    let resolved;
    if (multiple) {
      const keys = Array.isArray(next) ? next : next != null ? [next] : [];
      // An element can be an object/raw (from removeChipValue) — bridge it to
      // a key first, then back to the original value. Don't assume every element is a key.
      resolved = keys
        .map((k) => {
          if (typeof k === 'object' && k !== null) return keyForValue(k) ?? k;
          return k;
        })
        .map(valueForKey)
        .filter((v) => v !== undefined);
    } else {
      resolved = next == null || next === '' ? null : (valueForKey(next) ?? next);
    }
    if (!isControlled) innerValue = resolved;
    else value = resolved;
    onValueChange?.(resolved);
    await tick();
    const want = multiple ? selectedKeys : (selectedKeys[0] ?? '');
    if (JSON.stringify(want) !== JSON.stringify(primitiveValue)) primitiveValue = want;

    // Multiple mode keeps the popup open, so the typed query must be cleared here
    // or the list stays filtered to whatever the user typed before picking. Base UI
    // does the same (`input-clear` with `isItemPress`). Single mode instead shows
    // the selected label, so it is left alone.
    if (multiple) {
      bitsInputValue = '';
      await tick();
      const el = document.querySelector('[data-kumo-part="trigger-multiple"] input');
      if (el && el.value) {
        // Write through the native setter + a real input event so bits-ui's own
        // inputValue follows. Setting `el.value` alone is undone on the next
        // render, and controlling `inputValue` from here would blank the input in
        // single mode, where bits-ui is the one that fills in the selected label.
        const setter = Object.getOwnPropertyDescriptor(HTMLInputElement.prototype, 'value').set;
        setter.call(el, '');
        el.dispatchEvent(new Event('input', { bubbles: true }));
      }
    }
  }

  async function handleOpenChange(open) {
    isOpen = open;
    // Reset the query on close — live parity: reopening always shows the full list.
    if (!open) {
      bitsInputValue = '';
      await tick();
      const el = document.querySelector('[data-kumo-part="popup"] [data-kumo-part="input"]');
      if (el && el.value) el.value = '';
    }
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
    <div class="text-sm leading-snug text-kumo-subtle">
      {#if typeof description === 'function'}{@render description()}{:else}{description}{/if}
    </div>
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
