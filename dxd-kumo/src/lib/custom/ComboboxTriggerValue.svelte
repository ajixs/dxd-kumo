<script>
  // ComboboxTriggerValue — 1:1 port dari upstream Combobox.TriggerValue
  // (combobox.tsx:283-320). Trigger button yang menampilkan value terpilih,
  // dipakai untuk mode "searchable inside" (popup punya Input sendiri).
  //
  // Live parity: button [role=combobox] dengan kelas input (h-9 bg-kumo-control
  // ring ring-kumo-line) + caret icon absolute kanan; placeholder muncul saat
  // belum ada value dengan warna text-kumo-placeholder.
  //
  // Divergensi: bits-ui tidak punya part yang mengekspos selectedLabel ke
  // consumers; label diambil dari children (renderValue) atau placeholder.
  // Selain itu bits-ui 2.20.3 Trigger tidak mendaftarkan triggerNode ke
  // floating root — element ini mendaftarkan dirinya sebagai anchor via
  // context agar Content terposisi benar.
  import { getContext } from 'svelte';
  import { Combobox as BitsCombobox } from 'bits-ui';
  import { cn } from '../../utils/cn.js';
  import { KUMO_COMBOBOX_TRIGGER_VALUE_ICONS } from './combobox-variants.js';
  import { inputVariants } from './input-variants.js';
  import Icon from './Icon.svelte';

  let {
    placeholder = undefined,
    class: klass = '',
    className = '',
    children,
    ...rest
  } = $props();

  const ctx = getContext('kumo-combobox') ?? { size: 'base', hasError: false };
  let triggerEl = $state(null);
  // Daftarkan element ini sebagai anchor popup (lihat catatan di atas).
  $effect(() => {
    if (triggerEl) ctx.registerAnchor?.(triggerEl);
  });
  const iconStyles = $derived(KUMO_COMBOBOX_TRIGGER_VALUE_ICONS[ctx.size] ?? KUMO_COMBOBOX_TRIGGER_VALUE_ICONS.base);
  const hasPlaceholder = $derived(placeholder !== undefined && placeholder !== null);
  const showPlaceholder = $derived(hasPlaceholder && !ctx.selectedLabel);

  const classes = $derived(
    cn(
      inputVariants({ size: ctx.size, variant: ctx.hasError ? 'error' : 'default' }),
      'relative flex items-center',
      'data-[disabled]:cursor-not-allowed data-[disabled]:opacity-50',
      iconStyles.padding,
      klass,
      className,
      hasPlaceholder
        ? 'data-[placeholder]:text-kumo-placeholder'
        : '',
    ),
  );
</script>

<BitsCombobox.Trigger
  bind:this={triggerEl}
  class={classes}
  data-kumo-component="Combobox"
  data-kumo-part="trigger"
  data-kumo-cb-root={ctx.id ?? ''}
  {...rest}
>
  {#snippet children()}
    <span class="min-w-0 truncate">
      {#if children}
        {@render children()}
      {:else if showPlaceholder}
        <span data-placeholder>{placeholder}</span>
      {:else}
        {ctx.selectedLabel}
      {/if}
    </span>
    <span class={`pointer-events-none absolute top-1/2 flex -translate-y-1/2 items-center text-kumo-subtle ${iconStyles.iconRight}`}>
      <Icon name="caret-up-down" size={iconStyles.iconSize} class="fill-current" />
    </span>
  {/snippet}
</BitsCombobox.Trigger>
