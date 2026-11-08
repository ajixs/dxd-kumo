<script>
  // ComboboxIcon — port dari upstream Combobox.Icon (ComboboxBase.Icon).
  // Ikon caret untuk custom trigger (<Combobox.Trigger>): dijamin terhitung
  // hanya saat custom trigger dipakai (tanpa TriggerValue/TriggerInput).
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
