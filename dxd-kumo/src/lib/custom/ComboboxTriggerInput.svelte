<script>
  // ComboboxTriggerInput — 1:1 port dari upstream Combobox.TriggerInput
  // (combobox.tsx:353-420). Input single-select dengan clear + caret trigger.
  //
  // Live parity: input [role=combobox] aria-haspopup=listbox; wrapper div
  // relative inline-block w-full; clear button absolute (XIcon) + trigger
  // button absolute (CaretUpDownIcon) dengan aria-label "Show options".
  //
  // Divergensi: bits-ui tidak membuka popup saat click input; wrapper button
  // (show-options) membuka popup lewat ComboboxBase.Trigger dari bits-ui.
  import { getContext } from 'svelte';
  import { Combobox as BitsCombobox } from 'bits-ui';
  import { cn } from '../../utils/cn.js';
  import {
    KUMO_COMBOBOX_TRIGGER_INPUT_ICONS,
  } from './combobox-variants.js';
  import { inputVariants } from './input-variants.js';
  import Icon from './Icon.svelte';

  let {
    clearLabel = 'Clear selection',
    showOptionsLabel = 'Show options',
    placeholder = undefined,
    class: klass = '',
    className = '',
    ...rest
  } = $props();

  const ctx = getContext('kumo-combobox') ?? { size: 'base', hasError: false };
  const iconStyles = $derived(KUMO_COMBOBOX_TRIGGER_INPUT_ICONS[ctx.size] ?? KUMO_COMBOBOX_TRIGGER_INPUT_ICONS.base);
  // Trigger caret juga didaftarkan sebagai anchor fallback (lihat
  // ComboboxTriggerValue — bits-ui Trigger tidak set triggerNode sendiri).
  // Anchor utama popup = wrapper div full-width (data-kumo-cb-root),
  // bukan caret yang menempel di ujung kanan.
  let caretEl = $state(null);
  $effect(() => {
    if (caretEl) ctx.registerAnchor?.(caretEl);
  });
  const wrapperClasses = $derived(
    cn(
      'relative inline-block w-full',
      'has-[:disabled]:cursor-not-allowed has-[:disabled]:opacity-50',
      klass,
      className,
    ),
  );

  const inputClasses = $derived(
    cn(
      inputVariants({ size: ctx.size, variant: ctx.hasError ? 'error' : 'default' }),
      'w-full',
      iconStyles.padding,
      'disabled:cursor-not-allowed',
    ),
  );

  const clearClasses = $derived(
    cn(
      'absolute top-1/2 flex -translate-y-1/2 cursor-pointer bg-transparent p-0',
      'data-[disabled]:pointer-events-none data-[disabled]:opacity-0',
      iconStyles.clearRight,
    ),
  );

  const triggerClasses = $derived(
    cn(
      'absolute top-1/2 flex -translate-y-1/2 cursor-pointer items-center justify-center text-kumo-subtle',
      'm-0 bg-transparent p-0', // Reset Stratus global button styles
      iconStyles.caretRight,
    ),
  );

  // Clear: native button, memanggil context root untuk hapus value.
  function handleClear() {
    ctx.clearValue?.();
  }

  // Klik input membuka popup — parity Base UI live behavior.
  function handleInputClick() {
    if (!ctx.open) ctx.setOpen?.(true);
  }

  // Lacak query filter di layer port (binding bits-ui inputValue tidak
  // terpropagasi ke consumer — diverifikasi browser 7 Nov).
  function handleInput(event) {
    ctx.setInputValue?.(event.currentTarget.value);
  }
</script>

<div class={wrapperClasses} data-kumo-component="Combobox" data-kumo-part="trigger-input" data-kumo-cb-root={ctx.id ?? ''}>
  <BitsCombobox.Input
    {...rest}
    {placeholder}
    class={inputClasses}
    onclick={handleInputClick}
    oninput={handleInput}
  />

  <button
    type="button"
    aria-label={clearLabel}
    data-kumo-component="Combobox"
    data-kumo-part="clear"
    class={clearClasses}
    onclick={handleClear}
  >
    <Icon name="x" size={iconStyles.iconSize} />
  </button>

  <BitsCombobox.Trigger
    bind:this={caretEl}
    aria-label={showOptionsLabel}
    class={triggerClasses}
    data-kumo-component="Combobox"
    data-kumo-part="trigger"
  >
    <Icon name="caret-up-down" size={iconStyles.iconSize} class="fill-current" />
  </BitsCombobox.Trigger>
</div>
