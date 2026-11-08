<script>
  // CommandPaletteInput — port of upstream CommandPalette.Input.
  // InputHeader (leading magnifying glass) + BitsCombobox.Input.
  // - Escape → onClose() from the DialogContext.
  // - Enter / Cmd+Enter → panelCtx.onInputKeyDown() (keyboard select bridge).
  // - Typing → sync to the filter layer via ctx.setInputValue.
  import { getContext } from 'svelte';
  import { Combobox as BitsCombobox } from 'bits-ui';
  import { cn } from '../../utils/cn.js';
  import Icon from './Icon.svelte';

  let {
    placeholder = undefined,
    autoFocus = true,
    className = '',
    class: klass = '',
    onKeyDown = undefined,
    leading = undefined,
    trailing = undefined,
    ...rest
  } = $props();

  const dialogCtx = getContext('kumo-command-palette-dialog') ?? null;
  const panelCtx = getContext('kumo-command-palette-panel') ?? null;
  const acCtx = getContext('kumo-autocomplete') ?? null;

  let inputEl = $state(null);

  $effect(() => {
    if (autoFocus && inputEl) inputEl.focus();
  });

  // Sync the controlled value to the DOM input (the bits-ui Combobox.Input
  // maintains its own DOM value; the kumo layer has separate state).
  $effect(() => {
    if (!inputEl || !acCtx) return;
    const v = acCtx.inputValue ?? '';
    if (inputEl.value !== v) inputEl.value = v;
  });

  function handleKeyDown(e) {
    // Consumer handler first (e.g. custom Escape/Backspace behavior).
    onKeyDown?.(e);
    // Note: bits-ui calls preventDefault() for Enter itself,
    // so the defaultPrevented check only matters for other keys (Escape).
    if (e.defaultPrevented && e.key !== 'Enter') return;

    // Escape → close the dialog.
    if (e.key === 'Escape' && dialogCtx?.onClose) {
      e.preventDefault();
      e.stopPropagation?.();
      dialogCtx.onClose();
      return;
    }
    // Enter / Cmd+Enter → bridge panel.
    panelCtx?.onInputKeyDown?.(e);
  }

  function handleInput(e) {
    acCtx?.setInputValue?.(e.currentTarget.value);
  }

  // Action (not onkeydown on the div) so it doesn't trigger
  // svelte-check a11y warnings; keydown bubbling from the input is still captured.
  function keydownTrap(node) {
    const listener = (e) => handleKeyDown(e);
    node.addEventListener('keydown', listener);
    return {
      destroy() {
        node.removeEventListener('keydown', listener);
      },
    };
  }
</script>

<div
  class="flex items-center gap-3 bg-kumo-base px-4 py-3 focus-within:ring-2 focus-within:ring-kumo-brand"
  data-kumo-component="CommandPalette"
  data-kumo-part="input-header"
  use:keydownTrap
>
  {#if leading !== undefined}
    {@render leading()}
  {:else}
    <Icon name="magnifying-glass" size={16} class="h-4 w-4 text-kumo-subtle" />
  {/if}
  <BitsCombobox.Input
    {placeholder}
    bind:ref={inputEl}
    class={cn(
      'kumo-input-placeholder flex-1 border-none bg-transparent text-base outline-none',
      className,
      klass,
    )}
    oninput={handleInput}
    autofocus={autoFocus}
    {...rest}
  />
  {#if trailing !== undefined}
    {@render trailing()}
  {/if}
</div>
