<script>
  // AutocompleteInputGroup — 1:1 port of upstream Autocomplete.InputGroup.
  // Free-form text input; click/focus opens the popup; typing filters the list.
  import { getContext } from 'svelte';
  import { Combobox as BitsCombobox } from 'bits-ui';
  import { cn } from '../../utils/cn.js';
  import { inputVariants } from './input-variants.js';

  let {
    placeholder = undefined,
    // Upstream `InputGroup` takes `size` as a DIRECT prop (it does not read it
    // from the root). Root-level `size` is kept as the fallback so existing
    // port code keeps working, but the explicit prop always wins.
    size = undefined,
    class: klass = '',
    className = '',
    ...rest
  } = $props();

  const ctx = getContext('kumo-autocomplete') ?? { size: 'base', hasError: false };

  // The label association bug: <Autocomplete label="Language"> wraps everything in
  // <Field>, and Field renders <Label for="field-xxxx">. But bits-ui's Combobox.Input
  // generates its OWN id (bits-N), so the label pointed at nothing. Measured in the
  // browser before this fix: clicking the label focused <body>, and the combobox's
  // accessible name was the PLACEHOLDER ("Search a language…"), not "Language".
  //
  // Input.svelte already solves this the same way — getContext('field') and use the
  // Field id for the control. Autocomplete simply never did. Upstream works because
  // Base UI's Field.Label reads the control id from Field context automatically;
  // bits-ui has no such bridge, so it has to be wired by hand.
  const fieldCtx = getContext('field') ?? null;

  // Anchor for the popup — full-width element, used as customAnchor in Content.
  let anchorEl = $state(null);
  $effect(() => {
    if (anchorEl) ctx.registerAnchor?.(anchorEl);
  });

  const inputClasses = $derived(
    cn(
      inputVariants({ size: size ?? ctx.size, variant: ctx.hasError ? 'error' : 'default', focusIndicator: true }),
      'w-full',
      'disabled:cursor-not-allowed',
      klass,
      className,
    ),
  );

  // Clicking the input opens the popup — Base UI live behavior parity.
  function handleInputClick() {
    if (!ctx.open) ctx.setOpen?.(true);
  }

  // Typing → sync to the filter layer + public value (free-form).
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
    id={fieldCtx?.id ?? undefined}
    aria-describedby={fieldCtx?.describedBy ?? undefined}
    class={inputClasses}
    onclick={handleInputClick}
    oninput={handleInput}
    {...rest}
  />
</div>
