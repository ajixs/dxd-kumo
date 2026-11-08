<script>
  // ComboboxIcon — port of upstream Combobox.Icon (ComboboxBase.Icon).
  // Caret icon for the custom trigger (<Combobox.Trigger>): guaranteed to be counted
  // only when the custom trigger is used (without TriggerValue/TriggerInput).
  import { getContext } from 'svelte';
  import { cn } from '../../utils/cn.js';
  import { KUMO_COMBOBOX_TRIGGER_VALUE_ICONS } from './combobox-variants.js';
  import Icon from './Icon.svelte';

  let {
    size,
    class: klass = '',
    className = '',
    ...rest
  } = $props();

  const ctx = getContext('kumo-combobox') ?? { size: 'base' };
  const iconStyles = $derived(KUMO_COMBOBOX_TRIGGER_VALUE_ICONS[size] ?? KUMO_COMBOBOX_TRIGGER_VALUE_ICONS[ctx.size ?? 'base']);
</script>

<span class={cn('pointer-events-none flex items-center text-kumo-subtle', iconStyles.iconRight, klass, className)} data-kumo-component="Combobox" data-kumo-part="icon" {...rest}>
  <Icon name="caret-up-down" size={iconStyles.iconSize} class="fill-current" />
</span>
