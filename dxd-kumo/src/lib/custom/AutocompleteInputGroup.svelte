<script>
  // AutocompleteInputGroup — input teks dengan styling Input Kumo.
  import { getContext } from 'svelte';
  import { inputVariants } from './input-variants.js';
  import { cn } from '../../utils/cn.js';

  const ctx = getContext('kumo-autocomplete') ?? {};

  let {
    size = 'base',
    disabled = false,
    placeholder = 'Search...',
    className = '',
    onInputChange,
    onFocus,
    onKeyDown,
  } = $props();

  function handleInput(event) {
    onInputChange?.(event.currentTarget.value);
  }

  function handleFocus(event) {
    onFocus?.(event);
  }

  function handleKeyDown(event) {
    if (event.key === 'ArrowDown') {
      event.preventDefault();
    }
    onKeyDown?.(event);
  }
</script>

<input
  type="text"
  role="combobox"
  aria-expanded={ctx.isOpen ? 'true' : 'false'}
  aria-autocomplete="list"
  aria-disabled={disabled ? 'true' : 'false'}
  value={ctx.inputValue ?? ''}
  oninput={handleInput}
  onfocus={handleFocus}
  onkeydown={handleKeyDown}
  {disabled}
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
/>
