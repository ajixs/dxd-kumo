<script>
  // AutocompleteInputGroup — 1:1 port dari upstream Autocomplete.InputGroup.
  // Input text free-form; klik/fokus membuka popup; typing mem-filter list.
  import { getContext } from 'svelte';
  import { Combobox as BitsCombobox } from 'bits-ui';
  import { cn } from '../../utils/cn.js';
  import { inputVariants } from './input-variants.js';

  let {
    placeholder = undefined,
    class: klass = '',
    className = '',
    ...rest
  } = $props();

  const ctx = getContext('kumo-autocomplete') ?? { size: 'base', hasError: false };

  // Anchor untuk popup — elemen full-width, dipakai customAnchor di Content.
  let anchorEl = $state(null);
  $effect(() => {
    if (anchorEl) ctx.registerAnchor?.(anchorEl);
  });

  const inputClasses = $derived(
    cn(
      inputVariants({ size: ctx.size, variant: ctx.hasError ? 'error' : 'default', focusIndicator: true }),
      'w-full',
      'disabled:cursor-not-allowed',
      klass,
      className,
    ),
  );

  // Klik input membuka popup — parity Base UI live behavior.
  function handleInputClick() {
    if (!ctx.open) ctx.setOpen?.(true);
  }

  // Ketik → sinkronkan ke layer filter + public value (free-form).
  function handleInput(event) {
    ctx.setInputValue?.(event.currentTarget.value);
  }
</script>

<div
  bind:this={anchorEl}
  class="relative inline-block w-full has-[:disabled]:cursor-not-allowed has-[:disabled]:opacity-50"
  data-kumo-component="Autocomplete"
  data-kumo-part="trigger-input"
  data-kumo-ac-root={ctx.id ?? ''}
>
  <BitsCombobox.Input
    {placeholder}
    class={inputClasses}
    onclick={handleInputClick}
    oninput={handleInput}
    {...rest}
  />
</div>
