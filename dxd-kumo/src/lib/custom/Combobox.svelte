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

  // ---- error / hasError — didefinisikan sebelum context ----
  const errorObj = $derived(normalizeFieldError(error));
  const hasError = $derived(Boolean(errorObj));

  // ---- open state (di-bind ke bits-ui Root) ----
  let isOpen = $state(false);

  // ---- input value (di-bind dari Root) ----
  let bitsInputValue = $state('');

  // ---- filter (layer port; parity upstream Base UI: contains, case+accent-insensitive) ----
  const defaultFilter = (item, query) => contains(labelOf(item), query);

  function labelOf(item) {
    if (item === null || item === undefined) return '';
    if (typeof item === 'object') return item.label ?? item.value ?? item.group ?? '';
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

  // Label efektif: prioritas label dari Collection (createItems) untuk objek
  // domain seperti { id, name } yang tidak punya field label/value.
  function labelForFilter(item) {
    const hit = normalizedItems.find((it) => it.raw === item);
    return hit ? hit.label : labelOf(item);
  }

  // Filter list (dipakai ComboboxList/ComboboxGroup — parity upstream useFilter).
  // Group descriptor ({ items: [...] }) tetap dipertahankan bila salah satu
  // child-nya cocok, supaya filter lintas-grup berperilaku seperti live:
  // query "ger" → grup Europe tetap tampil dengan item Germany.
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
    // id stabil untuk menghubungkan popup ke anchor tanpa menyimpan element
    // (element trigger diganti saat re-render → referensi lama putus).
    id: 'kumo-cb-' + Math.random().toString(36).slice(2, 8),
    get size() { return size; },
    get hasError() { return hasError; },
    get disabled() { return disabled; },
    get open() { return isOpen; },
    get inputValue() { return bitsInputValue; },
    get items() { return items; },
    // Sumber item yang sudah dinormalisasi (string[] / object[] / Collection →
    // raw array). Dipakai ComboboxList/Group/Empty sebagai default source agar
    // `items={createItems(...)}` tetap teriterasi.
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
      // Sinkron ke state internal bits-ui (root.opts.inputValue) supaya value
      // yang tampil di <input> mengikuti layer port — binding `bind:inputValue`
      // tidak kita pakai, jadi update manual via handler input element.
      const el = document.querySelector('[data-kumo-part="popup"] [data-kumo-part="input"]');
      if (el && el.value !== (v ?? '')) {
        const setter = Object.getOwnPropertyDescriptor(HTMLInputElement.prototype, 'value').set;
        setter.call(el, v ?? '');
        el.dispatchEvent(new Event('input', { bubbles: true }));
      }
    },
    // Teks yang ditampilkan bits-ui di dalam input setelah item dipilih.
    // Permintaan Dian: tampilkan ID/value, bukan nama/label. bits-ui memakai
    // prop `label` item sebagai inputValue, jadi ini yang kita suplai.
    valueTextFor(v) {
      const hit = normalizedItems.find((it) => equalsValue(it.value, v) || it.raw === v);
      if (hit) return String(hit.value);
      return v != null && typeof v !== 'object' ? String(v) : '';
    },
    // Label manusiawi (dipakai trigger/chip/heading, bukan input).
    labelFor(v) {
      const hit = normalizedItems.find((it) => equalsValue(it.value, v) || it.raw === v);
      return hit ? hit.label : undefined;
    },
    // Status terpilih untuk satu value — dipakai Combobox.Item agar check
    // indicator tidak bergantung pada aria-selected internal bits-ui (yang
    // tetap false karena item memakai key bridge, bukan value publik).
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
    // Element anchor untuk popup — bits-ui 2.20.3 Combobox.Trigger TIDAK
    // mendaftarkan triggerNode ke floating root (attachRef tanpa callback),
    // sehingga demo yang hanya memakai TriggerValue/Trigger menghasilkan
    // anchorNode null → popup tidak pernah diposisikan (stuck -200%).
    // Layer port mendaftarkan element trigger sendiri dan Content memakainya
    // sebagai customAnchor.
    anchorEl: null,
    registerAnchor(el) {
      if (el) comboboxCtx.anchorEl = el;
    },
    setOpen(v) {
      isOpen = v;
      // Reset query saat menutup — parity live: buka ulang selalu input kosong
      // + daftar penuh, sisa query sesi sebelumnya tidak membekas.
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
    // Collection dari createItems(): { rawItems, getValue, getLabel }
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
    // Object: cocokkan lewat `raw` juga, karena items {value,label} menormalkan
    // value ke primitive sehingga perbandingan langsung object gagal dan baris
    // jatuh ke key sementara 'o:N' (menyebabkan check indicator tidak muncul).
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
    // 'i:<index>' menunjuk item dari daftar `items`; kembalikan objek aslinya
    // (raw), bukan primitive value, agar public value tetap object seperti
    // yang diberikan consumer.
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
      // Elemen bisa berupa object/raw (dari removeChipValue) — jembatani ke
      // key dulu, lalu balik ke nilai asli. Jangan menganggap semua elemen key.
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
  }

  async function handleOpenChange(open) {
    isOpen = open;
    // Reset query saat menutup — parity live: buka ulang selalu daftar penuh.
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
