<script>
  // AutocompleteInputGroup — input teks dengan styling Input Kumo.
  // Parity upstream: inputVariants + w-full, error dari context.
  import { getContext } from 'svelte';
  import { inputVariants } from './input-variants.js';
  import { cn } from '../../utils/cn.js';

  // Context opsional: part bisa dirender tanpa Root (fixture test).
  const ctx = getContext('kumo-autocomplete') ?? {};

  let { size = 'base', placeholder, className = '', ...rest } = $props();

  function handleInput(event) {
    ctx.handleValueChange?.(event.currentTarget.value);
    ctx.handleOpenChange?.(true);
  }

  function handleKeyDown(event) {
    if (event.key === 'ArrowDown') {
      event.preventDefault();
      ctx.handleOpenChange?.(true);
    }
  }
</script>

<input
  type="text"
  role="combobox"
  aria-expanded={ctx.isOpen ? 'true' : 'false'}
  aria-autocomplete="list"
  value={ctx.inputValue?.current ?? ''}
  oninput={handleInput}
  onkeydown={handleKeyDown}
  {placeholder}
  class={cn(
    inputVariants({
      size,
      variant: ctx.hasError ? 'error' : 'default',
      focusIndicator: true,
    }),
    'w-full',
    className,
  )}
  data-kumo-component="Autocomplete"
  data-kumo-part="input"
  {...rest}
/>
