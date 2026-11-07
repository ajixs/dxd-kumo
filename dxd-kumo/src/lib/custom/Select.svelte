<script>
  // Select — 1:1 port dari upstream packages/kumo/src/components/select/select.tsx
  // (compound Select dengan Field wrapper, items normalization, object-value
  // bridge, skeleton loading, error/description, dan portal popup).
  //
  // Parity live kumo-ui.com/components/select (6 Nov 2026):
  //   trigger [role=combobox], popup [role=listbox], option [role=option],
  //   group [role=group], group label div (bits-ui GroupHeading),
  //   separator div role=presentation my-1 h-px bg-kumo-hairline,
  //   caret svg 16 text-kumo-subtle, check svg 14 pada option terpilih.
  //
  // Divergensi terdokumentasi:
  // - bits-ui tidak punya Select.Positioner/Popup terpisah — Content merangkap
  //   keduanya (PopperLayer). Kelas popup ditaruh di Content, kelas listbox di
  //   Viewport.
  // - bits-ui Select.Root hanya menerima string values. Object values
  //   (demo Language/Author) di-bridge lewat registry key ↔ value
  //   (SelectOption.registerValue) dan comparator isItemEqualToValue.
  // - alignItemWithTrigger tidak ada di bits-ui — selalu anchored placement
  //   (side/align/sideOffset), collision avoidance tetap flip otomatis.
  import { getContext, setContext, tick, untrack } from 'svelte';
  import { uniqueId } from './field-variants.js';
  import { Select as BitsSelect } from 'bits-ui';
  import { cn } from '../../utils/cn.js';
  import {
    KUMO_SELECT_DEFAULT_VARIANTS,
    KUMO_SELECT_TRIGGER_ICONS,
    selectVariants,
  } from './select-variants.js';
  import Field from './Field.svelte';
  import Label from './Label.svelte';
  import SkeletonLine from './SkeletonLine.svelte';
  import Icon from './Icon.svelte';
  import SelectOption from './SelectOption.svelte';

  let {
    // Value bridging
    value = $bindable(undefined),
    defaultValue = undefined,
    onValueChange,
    multiple = false,
    items = undefined,
    // Field
    label = undefined,
    hideLabel = undefined,
    placeholder = undefined,
    loading = false,
    labelTooltip = undefined,
    description = undefined,
    error = undefined,
    required = undefined,
    // Variants
    size = KUMO_SELECT_DEFAULT_VARIANTS.size,
    // Popup placement
    side = 'bottom',
    sideOffset = 4,
    align = 'start',
    alignOffset = undefined,
    container: containerProp = undefined,
    // Value rendering
    renderValue = undefined,
    isItemEqualToValue = undefined,
    disabled = false,
    name = undefined,
    class: klass = '',
    className = '',
    children,
    ...rest
  } = $props();

  // Deprecation warning hideLabel — parity upstream (dev only).
  if (import.meta.env?.DEV && hideLabel !== undefined) {
    console.warn(
      '[Kumo Select]: `hideLabel` is deprecated. For hidden labels, use `aria-label` instead of `label` + `hideLabel={true}`.',
    );
  }

  const labelId = uniqueId('kumo-select-label');

  // ---- items normalization (upstream select.tsx:150-163) ----
  function normalizeItems(rawItems) {
    if (!rawItems) return null;
    if (Array.isArray(rawItems)) return rawItems.filter((item) => item?.value !== null && item?.value !== undefined);
    return Object.entries(rawItems)
      .filter(([, entry]) => entry !== null && entry !== undefined)
      .map(([key, entry]) => ({
        value: key,
        label: entry && typeof entry === 'object' && !Array.isArray(entry) && entry.label !== undefined ? entry.label : entry,
        disabled: entry && typeof entry === 'object' && !Array.isArray(entry) ? Boolean(entry.disabled) : false,
      }));
  }

  const normalizedItems = $derived(normalizeItems(items));

  // ---- object-value bridge: registry key ↔ value ----
  // Entry map dari SelectOption yang sudah mount + dari items. Key primitive
  // deterministik ('s:<v>'); object pakai counter. Comparator default:
  // reference equality untuk object, === untuk primitive.
  let childEntries = $state.raw({});
  let objectCounter = 0;

  function keyForPrimitive(v) {
    return 's:' + String(v);
  }

  function registerValue(v) {
    if (v === null || v === undefined) return '';
    if (typeof v !== 'object') {
      const key = keyForPrimitive(v);
      // Simpan juga entry primitive agar valueForKey() bisa invert.
      if (childEntries[key]?.value !== v) {
        untrack(() => {
          childEntries = { ...childEntries, [key]: { value: v } };
        });
      }
      return key;
    }
    const key = 'o:' + ++objectCounter;
    untrack(() => {
      childEntries = { ...childEntries, [key]: { value: v } };
    });
    return key;
  }

  const entries = $derived.by(() => {
    const map = { ...childEntries };
    if (normalizedItems) {
      for (const item of normalizedItems) {
        if (typeof item.value === 'object' && item.value !== null) {
          // Object dari items: daftarkan deterministik per index jika belum ada.
          const existing = Object.entries(map).find(
            ([, e]) => equalsValue(e.value, item.value),
          );
          if (!existing) {
            const key = 'i:' + normalizedItems.indexOf(item);
            map[key] = { value: item.value };
          }
        }
      }
    }
    return map;
  });

  function equalsValue(a, b) {
    if (a === b) return true;
    if (isItemEqualToValue) {
      try {
        return Boolean(isItemEqualToValue(a, b));
      } catch {
        return false;
      }
    }
    return false;
  }

  function keyForValue(v) {
    if (v === null || v === undefined || v === '') return undefined;
    if (typeof v !== 'object') return keyForPrimitive(v);
    const found = Object.entries(entries).find(([, e]) => equalsValue(e.value, v));
    return found?.[0];
  }

  function valueForKey(k) {
    return entries[k]?.value ?? undefined;
  }

  // Provide context untuk SelectOption.
  setContext('kumo-select', {
    registerValue,
    get size() {
      return size;
    },
  });

  // ---- controlled vs uncontrolled (pola RadioGroup/Slider) ----
  // svelte-ignore state_referenced_locally
  const isControlled = value !== undefined;
  let innerValue = $state.raw(defaultValue);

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

  // bits-ui hanya menerima string (single) / string[] (multiple).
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
      resolved = next == null || next === '' ? undefined : valueForKey(next);
      if (resolved === undefined && next) {
        // Primitive string fallback (belum teregistrasi).
        resolved = next;
      }
    }
    if (!isControlled) innerValue = resolved;
    // Tulis bindable SEBELUM callback (pola pitfall #3: tanpa ini parent
    // binding revert per klik).
    else value = resolved;
    onValueChange?.(resolved);
    // Setelah tick, paksa sinkron ulang bila parent menolak (refuse) perubahan.
    await tick();
    const want = multiple ? selectedKeys : (selectedKeys[0] ?? '');
    if (JSON.stringify(want) !== JSON.stringify(primitiveValue)) primitiveValue = want;
  }

  // ---- Field wrapper decision (upstream select.tsx:418-420) ----
  const useFieldWrapper = $derived(label != null && hideLabel !== true);

  // ---- aria wiring (upstream select.tsx:422-429) ----
  const propAriaLabel = rest['aria-label'];
  const propAriaLabelledby = rest['aria-labelledby'];
  const fallbackLabel = typeof label === 'string' ? label : placeholder;
  const triggerLabelledBy = $derived(
    useFieldWrapper ? undefined : (propAriaLabelledby ?? (label ? labelId : undefined)),
  );
  const triggerAriaLabel = $derived(
    propAriaLabel ?? (!triggerLabelledBy ? fallbackLabel : undefined),
  );
  // Exclude aria-label/labelledby dari spread trigger (kita pass eksplisit).
  const {
    'aria-label': _al,
    'aria-labelledby': _alb,
    ...triggerRest
  } = rest;

  // ---- variants ----
  const triggerClasses = $derived(
    cn(
      selectVariants({ size }),
      disabled && 'cursor-not-allowed opacity-50',
      error && '!ring-kumo-danger focus:ring-[1.5px] focus:ring-kumo-danger/50',
      klass,
      className,
    ),
  );
  const iconStyles = $derived(KUMO_SELECT_TRIGGER_ICONS[size] ?? KUMO_SELECT_TRIGGER_ICONS.base);

  // ---- auto options dari items (upstream select.tsx:432-437) ----
  const showAutoOptions = $derived(!children && normalizedItems);

  // ---- value display ----
  const showPlaceholder = $derived(!loading && (currentValue == null || currentValue === '' || (multiple && Array.isArray(currentValue) && currentValue.length === 0)));

  function defaultLabel(v) {
    if (normalizedItems) {
      const match = normalizedItems.find((item) => equalsValue(item.value, v) || item.value === v);
      if (match) return match.label;
    }
    return typeof v === 'string' ? v : '';
  }

  const displayText = $derived.by(() => {
    if (showPlaceholder) return '';
    if (multiple) {
      const arr = Array.isArray(currentValue) ? currentValue : [];
      return arr.map(defaultLabel).join(', ');
    }
    return defaultLabel(currentValue);
  });
</script>

{#if useFieldWrapper}
  <Field
    {label}
    {required}
    {labelTooltip}
    {description}
    error={error ? (typeof error === 'string' ? { message: error, match: true } : error) : undefined}
    hideLabel
  >
    {@render SelectInner()}
  </Field>
{:else}
  <div class="grid gap-2">
    {#if label}
      <span id={labelId} class="sr-only">{label}</span>
    {/if}
    {@render SelectInner()}
    {#if error}
      <span class="text-sm text-kumo-danger">
        {typeof error === 'string' ? error : error.message}
      </span>
    {:else if description}
      <span class="text-sm leading-snug text-kumo-subtle">{description}</span>
    {/if}
  </div>
{/if}

{#snippet SelectInner()}
  <BitsSelect.Root
    type={multiple ? 'multiple' : 'single'}
    bind:value={primitiveValue}
    onValueChange={handleValueChange}
    disabled={loading || disabled}
    {required}
    {name}
    items={normalizedItems}
  >
    {#if label && useFieldWrapper}
      <!-- Label DI DALAM control (parity upstream select.tsx:468-480):
           SelectBase.Label m-0 text-base font-medium text-kumo-default select-none
           + Label asContent. Field menyembunyikan label html (hideLabel) agar
           tidak ada hover/focus coupling native <label> ke trigger. -->
      <div
        id={labelId}
        class="m-0 text-base font-medium text-kumo-default select-none"
        data-kumo-part="label"
      >
        <Label showOptional={required === false} tooltip={hideLabel ? undefined : labelTooltip} asContent>
          {label}
        </Label>
      </div>
    {/if}

    <BitsSelect.Trigger
      class={triggerClasses}
      data-kumo-component="Select"
      data-kumo-part="trigger"
      aria-label={triggerAriaLabel}
      aria-labelledby={triggerLabelledBy}
      {...triggerRest}
    >
      {#snippet children()}
        {#if loading}
          <SkeletonLine class="w-32" />
        {:else if showPlaceholder}
          <!-- parity upstream select.tsx:503 -->
          <span class="min-w-0 truncate data-[placeholder]:text-kumo-placeholder">{placeholder}</span>
        {:else if renderValue}
          <!-- parity upstream: trigger value dalam nested span (select.tsx:503:
               <span><span>Name, Location, Size</span></span>) -->
          <span class="min-w-0 truncate" data-kumo-part="value">
            <span>{renderValue(currentValue)}</span>
          </span>
        {:else}
          <span class="min-w-0 truncate" data-kumo-part="value">
            <!-- upstream: <span>{valueChildrenFn}</span> — nested span parity -->
            <span>{displayText}</span>
          </span>
        {/if}
        <Icon
          name="caret-up-down"
          size={iconStyles.iconSize}
          class={cn('shrink-0 fill-current', iconStyles.className)}
        />
      {/snippet}
    </BitsSelect.Trigger>

    <BitsSelect.Portal to={containerProp}>
      <BitsSelect.Content
        {side}
        {sideOffset}
        {align}
        {alignOffset}
        class={cn(
          'flex flex-col',
          'max-h-[var(--available-height)] bg-kumo-base text-kumo-default',
          'rounded-lg shadow-lg ring ring-kumo-line',
          // bits-ui FloatingLayer wrapper sets minWidth="max-content" (override class),
          // we need to match anchor width. Upstream sets min-w-[--anchor-width]
          // on Popup. We override inline style with !important in CSS (see app.css).
          'py-1.5',
        )}
        data-kumo-component="Select"
        data-kumo-part="popup"
        style="min-width: var(--bits-floating-anchor-width);"
      >
        <BitsSelect.Viewport
          class={cn(
            'min-h-0 flex-1 scroll-pt-2 scroll-pb-2 overflow-y-auto overscroll-none',
            // overflow-auto scroll container (upstream select.tsx:566).
          )}
        >
          {#if children}
            {@render children()}
          {:else if normalizedItems}
            {#each normalizedItems as item, index (item.value != null && typeof item.value === 'object' ? 'i:' + index : keyForPrimitive(item.value))}
              <SelectOption
                value={item.value}
                disabled={item.disabled}
              >
                {item.label}
              </SelectOption>
            {/each}
          {/if}
        </BitsSelect.Viewport>
      </BitsSelect.Content>
    </BitsSelect.Portal>
  </BitsSelect.Root>
{/snippet}

