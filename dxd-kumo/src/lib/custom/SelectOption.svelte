<script>
  // SelectOption — 1:1 port of upstream Select.Option
  // (select.tsx:625-658).
  //
  // Object-value bridge: bits-ui only accepts string values, so an option
  // registers its value with the root registry and uses the bridged key as
  // the item value. Primitive → deterministic key 's:<v>'; object →
  // 'o:<n>' unique per mount (parity with upstream `option-${index}`).
  //
  // bits-ui v2 has no Select.ItemText — children are rendered directly
  // inside Item (textContent is used for typeahead via resolveItemLabel).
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

  // Root context: value→key registration for the object-value bridge.
  const rootCtx = getContext('kumo-select') ?? null;
  const itemKey = rootCtx?.registerValue
    ? rootCtx.registerValue(value)
    : value != null && typeof value !== 'object'
      ? 's:' + String(value)
      : '';

  const classes = $derived(
    cn(
      'group mx-1.5 flex cursor-pointer items-center justify-between gap-2 rounded px-2 py-1.5 text-base outline-none focus-visible:outline-hidden',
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
         The icon is always rendered; CSS [data-selected] or a sibling
         selector controls visibility so selecting causes no layout shift. -->
    <div>{@render children?.()}</div>
    <!-- Check indicator: always in the DOM (live parity), shown when selected. -->
    <span data-selected aria-hidden="true">
      <Icon name="check" size="1em" class="fill-current" />
    </span>
  {/snippet}
</BitsSelect.Item>
