<script>
  // ComboboxTriggerInput — 1:1 port of upstream Combobox.TriggerInput
  // (combobox.tsx:353-420). Single-select input with clear + caret trigger.
  //
  // Live parity: input [role=combobox] aria-haspopup=listbox; wrapper div
  // relative inline-block w-full; clear button absolute (XIcon) + trigger
  // button absolute (CaretUpDownIcon) with aria-label "Show options".
  //
  // Divergence: bits-ui doesn't open the popup on input click; the wrapper button
  // (show-options) opens the popup via the bits-ui ComboboxBase.Trigger.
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
    id = undefined,
    class: klass = '',
    className = '',
    ...rest
  } = $props();

  const ctx = getContext('kumo-combobox') ?? { size: 'base', hasError: false };
  const field = getContext('field') ?? null;
  const iconStyles = $derived(KUMO_COMBOBOX_TRIGGER_INPUT_ICONS[ctx.size] ?? KUMO_COMBOBOX_TRIGGER_INPUT_ICONS.base);
  // The caret trigger is also registered as a fallback anchor (see
  // ComboboxTriggerValue — bits-ui Trigger doesn't set triggerNode itself).
  // Main popup anchor = the full-width wrapper div (data-kumo-cb-root),
  // not the caret attached at the right edge.
  let caretEl = $state(null);
  $effect(() => {
    if (caretEl) ctx.registerAnchor?.(caretEl);
  });

  // Keep the closed input showing an externally-provided/initial value. The
  // bits-ui input only fills itself after an in-popup selection, so an initial
  // `value` (e.g. the disabled demo) otherwise leaves the placeholder visible.
  let inputEl = $state(null);
  $effect(() => {
    const selected = ctx.selectedValues;
    const el = inputEl;
    if (!el || ctx.multiple || document.activeElement === el) return;
    const text = selected == null || selected === '' ? '' : (ctx.valueTextFor?.(selected) ?? '');
    if (el.value !== text) {
      const setter = Object.getOwnPropertyDescriptor(HTMLInputElement.prototype, 'value').set;
      setter.call(el, text);
    }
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
  const hasClearable = $derived.by(() => {
    const selected = ctx.selectedValues;
    const hasValue = Array.isArray(selected) ? selected.length > 0 : selected != null && selected !== '';
    return hasValue || Boolean(ctx.inputValue);
  });
  const clearDisabled = $derived(Boolean(ctx.disabled) || !hasClearable);

  const triggerClasses = $derived(
    cn(
      'absolute top-1/2 flex -translate-y-1/2 cursor-pointer items-center justify-center text-kumo-subtle',
      'm-0 bg-transparent p-0', // Reset Stratus global button styles
      iconStyles.caretRight,
    ),
  );

  // Clear: native button, calls the root context to clear the value.
  function handleClear() {
    ctx.clearValue?.();
  }

  // Clicking the input opens the popup — Base UI live behavior parity.
  function handleInputClick() {
    if (!ctx.open) ctx.setOpen?.(true);
  }

  // Track the filter query in the port layer (the bits-ui inputValue binding doesn't
  // propagate to consumers — verified in the browser 7 Nov).
  function handleInput(event) {
    ctx.setInputValue?.(event.currentTarget.value);
  }
</script>

<div class={wrapperClasses} data-kumo-component="Combobox" data-kumo-part="trigger-input" data-kumo-cb-root={ctx.id ?? ''}>
  <BitsCombobox.Input
    bind:ref={inputEl}
    id={id ?? field?.id}
    aria-describedby={rest['aria-describedby'] ?? field?.describedBy}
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
    data-disabled={clearDisabled ? '' : undefined}
    disabled={clearDisabled}
    class={clearClasses}
    onclick={handleClear}
  >
    <Icon name="x" size={iconStyles.iconSize} />
  </button>

  <BitsCombobox.Trigger
    bind:ref={caretEl}
    aria-label={showOptionsLabel}
    class={triggerClasses}
    data-kumo-component="Combobox"
    data-kumo-part="trigger"
  >
    <Icon name="caret-up-down" size={iconStyles.iconSize} class="fill-current" />
  </BitsCombobox.Trigger>
</div>
