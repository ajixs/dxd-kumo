<script>
  // ComboboxChip — port dari upstream Combobox.Chip + ChipRemove
  // (combobox.tsx:511-545). Chip terpilih di mode multiple dengan tombol hapus.
  //
  // Live parity: flex items-center gap-2.5 h-6 pr-[3px] pl-2 rounded-sm
  // ring-1 ring-kumo-hairline bg-kumo-overlay text-sm;
  // remove: cursor-pointer rounded-md p-1 hover:bg-kumo-fill-hover.
  //
  // Divergensi: bits-ui tidak punya Combobox.Chip — chip dirender native,
  // tombol hapus memanggil removeChipValue dari context root.
  import { getContext } from 'svelte';
  import { cn } from '../../utils/cn.js';
  import { KUMO_COMBOBOX_CHIP } from './combobox-variants.js';
  import Icon from './Icon.svelte';

  let {
    children,
    value,
    removeLabel = 'Remove',
    class: klass = '',
    className = '',
    ...rest
  } = $props();

  const ctx = getContext('kumo-combobox') ?? {};

  const classes = $derived(cn(KUMO_COMBOBOX_CHIP.base, klass, className));
</script>

<span class={classes} data-kumo-component="Combobox" data-kumo-part="chip" {...rest}>
  {#if children}
    {@render children()}
  {:else}
    {value?.label ?? value}
  {/if}
  <button
    type="button"
    aria-label={removeLabel}
    data-kumo-component="Combobox"
    data-kumo-part="chip-remove"
    class={KUMO_COMBOBOX_CHIP.remove}
    onclick={() => ctx.removeChipValue?.(value)}
  >
    <Icon name="x" size={10} />
  </button>
</span>
