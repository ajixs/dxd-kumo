<script>
  // ComboboxItem — 1:1 port of upstream Combobox.Item
  // (combobox.tsx:422-448). Listbox item with a check indicator.
  // Live parity: group mx-1.5 grid grid-cols-[1fr_16px] gap-2 rounded px-2 py-1.5
  // text-base cursor-pointer data-highlighted:bg-kumo-tint;
  // disabled: muted text + not-allowed cursor, no highlight bg.
  import { getContext } from 'svelte';
  import { Combobox as BitsCombobox } from 'bits-ui';
  import { cn } from '../../utils/cn.js';
  import Icon from './Icon.svelte';

  let {
    children,
    value,
    disabled = false,
    label = undefined,
    class: klass = '',
    className = '',
    ...rest
  } = $props();

  const valuesCtx = getContext('kumo-combobox-values') ?? null;
  const comboCtx = getContext('kumo-combobox') ?? null;
  const itemKey = valuesCtx?.registerValue ? valuesCtx.registerValue(value) : '';
  // The text bits-ui uses as inputValue after an item is selected.
  // Dian's request (7 Nov): show the ID/value, not the name/label.
  // Order: explicit `label` prop → valueTextFor(context) → String(value).
  const labelText = $derived.by(() => {
    if (label != null) return label;
    const fromCtx = comboCtx?.valueTextFor?.(value);
    if (fromCtx != null && fromCtx !== '') return fromCtx;
    return value != null && typeof value !== 'object' ? String(value) : '';
  });

  const classes = $derived(
    cn(
      'group mx-1.5 flex cursor-pointer items-center justify-between gap-2 rounded px-2 py-1.5 text-base outline-none',
      'focus-visible:z-50 focus-visible:ring-2 focus-visible:ring-kumo-brand focus-visible:ring-inset',
      'data-highlighted:bg-kumo-tint',
      // Disabled rows: muted text, no pointer, suppress highlight bg even
      // when keyboard nav lands on them. Parity Select option + upstream Combobox.
      'data-[disabled]:cursor-not-allowed data-[disabled]:text-kumo-subtle data-[disabled]:opacity-60 data-[disabled]:data-highlighted:bg-transparent',
      klass,
      className,
    ),
  );

  // The check indicator follows the public state (context), not bits-ui's internal
  // aria-selected — the item uses a key bridge, so the internal comparison
  // doesn't always match.
  const isSelected = $derived(Boolean(comboCtx?.isSelected?.(value)));
</script>

<BitsCombobox.Item
  value={itemKey}
  label={labelText}
  {disabled}
  class={classes}
  data-kumo-component="Combobox"
  data-kumo-part="item"
  aria-disabled={disabled ? 'true' : undefined}
  {...rest}
>
  {#snippet children({ selected })}
    <div class="flex-1 min-w-0 truncate">{@render children?.()}</div>
    <span data-selected={isSelected ? 'true' : 'false'} aria-hidden="true">
      <Icon name="check" size="1em" class="fill-current" />
    </span>
  {/snippet}
</BitsCombobox.Item>
