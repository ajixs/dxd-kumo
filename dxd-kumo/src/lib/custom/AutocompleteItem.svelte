<script>
  // AutocompleteItem — 1:1 port of upstream Autocomplete.Item.
  // Live parity: group mx-1.5 grid grid-cols-[1fr_16px] gap-2 rounded px-2 py-1.5
  // text-base data-highlighted:bg-kumo-tint data-selected:font-medium;
  // check icon hidden → group-data-selected:flex.
  import { getContext } from 'svelte';
  import { Combobox as BitsCombobox } from 'bits-ui';
  import { cn } from '../../utils/cn.js';
  import Icon from './Icon.svelte';

  let {
    children,
    value,
    disabled = false,
    label = undefined,
    onSelect,
    class: klass = '',
    className = '',
    ...rest
  } = $props();

  const ctx = getContext('kumo-autocomplete') ?? null;
  // Key for the bits-ui Item — must be primitive. For a free-form autocomplete,
  // key = the label string (the value written to the input when selected).
  const itemKey = $derived(ctx?.labelFor(value) ?? (value != null && typeof value !== 'object' ? String(value) : ''));
  const labelText = $derived(label != null ? label : itemKey);

  const classes = $derived(
    cn(
      'group mx-1.5 grid cursor-pointer grid-cols-[1fr_16px] gap-2 rounded px-2 py-1.5 text-base',
      'data-highlighted:bg-kumo-tint data-selected:font-medium',
      klass,
      className,
    ),
  );

  const isSelected = $derived(Boolean(ctx?.isSelected?.(value)));

  function handleClick() {
    onSelect?.(value);
  }
</script>

<BitsCombobox.Item
  value={itemKey}
  label={labelText}
  {disabled}
  class={classes}
  data-kumo-component="Autocomplete"
  data-kumo-part="item"
  aria-disabled={disabled ? 'true' : undefined}
  data-selected={isSelected ? 'true' : undefined}
  onclick={handleClick}
  {...rest}
>
  {#snippet children({ selected })}
    <div class="col-start-1 truncate">{@render children?.()}</div>
    <span class="col-start-2 hidden items-center justify-center group-data-selected:flex">
      <Icon name="check" size="14" />
    </span>
  {/snippet}
</BitsCombobox.Item>
