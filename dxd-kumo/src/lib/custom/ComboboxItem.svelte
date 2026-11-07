<script>
  // ComboboxItem — 1:1 port dari upstream Combobox.Item
  // (combobox.tsx:422-448). Item listbox dengan check indicator.
  // Live parity: group mx-1.5 grid grid-cols-[1fr_16px] gap-2 rounded px-2 py-1.5
  // text-base cursor-pointer data-highlighted:bg-kumo-tint;
  // disabled: muted text + not-allowed cursor, tanpa highlight bg.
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
  const itemKey = valuesCtx?.registerValue ? valuesCtx.registerValue(value) : '';
  const labelText = label ?? (typeof value !== 'object' ? String(value) : undefined);

  const classes = $derived(
    cn(
      'group mx-1.5 grid grid-cols-[1fr_16px] gap-2 rounded px-2 py-1.5 text-base',
      'cursor-pointer data-highlighted:bg-kumo-tint',
      // Disabled rows: muted text, no pointer, no highlight even on keyboard nav.
      'data-[disabled]:cursor-not-allowed data-[disabled]:text-kumo-subtle data-[disabled]:opacity-60 data-[disabled]:data-highlighted:bg-transparent',
      klass,
      className,
    ),
  );
</script>

<BitsCombobox.Item
  value={itemKey}
  {label}
  {disabled}
  class={classes}
  data-kumo-component="Combobox"
  data-kumo-part="item"
  aria-disabled={disabled ? 'true' : undefined}
  {...rest}
>
  {#snippet children({ selected })}
    <div class="col-start-1">{@render children?.()}</div>
    <div class="col-start-2 flex items-center">
      <Icon name="check" size="1em" class="fill-current opacity-0" style={selected ? 'opacity:100' : ''} />
    </div>
  {/snippet}
</BitsCombobox.Item>
