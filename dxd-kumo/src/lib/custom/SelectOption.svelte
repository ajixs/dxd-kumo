<script>
  // SelectOption — 1:1 port dari upstream Select.Option
  // (select.tsx:625-658).
  //
  // Bridge object-value: bits-ui hanya menerima string values, jadi option
  // mendaftarkan value-nya ke registry root dan memakai key hasil bridge
  // sebagai item value. Primitive → key deterministik 's:<v>'; object →
  // 'o:<n>' unik per mount (parity dengan `option-${index}` upstream).
  //
  // bits-ui v2 tidak punya Select.ItemText — children dirender langsung di
  // dalam Item (textContent dipakai untuk typeahead via resolveItemLabel).
  import { getContext } from 'svelte';
  import { Select as BitsSelect } from 'bits-ui';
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

  // Root context: registrasi value→key untuk object-value bridge.
  const rootCtx = getContext('kumo-select') ?? null;
  const itemKey = rootCtx?.registerValue
    ? rootCtx.registerValue(value)
    : value != null && typeof value !== 'object'
      ? 's:' + String(value)
      : '';

  const classes = $derived(
    cn(
      'group mx-1.5 flex cursor-pointer items-center justify-between gap-2 rounded px-2 py-1.5 text-base outline-none',
      'focus-visible:z-50 focus-visible:ring-2 focus-visible:ring-kumo-brand focus-visible:ring-inset',
      'data-highlighted:bg-kumo-tint',
      'data-[disabled]:pointer-events-none data-[disabled]:cursor-not-allowed data-[disabled]:opacity-50',
      klass,
      className,
    ),
  );
</script>

<BitsSelect.Item
  value={itemKey}
  {label}
  {disabled}
  class={classes}
  data-kumo-component="Select"
  data-kumo-part="option"
  aria-disabled={disabled ? 'true' : undefined}
  {...rest}
>
  {#snippet children({ selected: itemSelected })}
    <!-- parity upstream select.tsx:629-635:
         <div>{value}</div>
         <span data-selected aria-hidden="true">
           <CheckIcon size="1em" fill="currentColor" />
         </span>
         Icon selalu dirender; CSS [data-selected] atau sibling selector
         menentukan visibilitas agar tidak ada layout shift saat pilih. -->
    <div>{@render children?.()}</div>
    <!-- Check indicator: selalu di-DOM (parity live), tampil saat selected. -->
    <span data-selected aria-hidden="true">
      <Icon name="check" size="1em" class="fill-current" />
    </span>
  {/snippet}
</BitsSelect.Item>
