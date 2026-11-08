<script>
  // CommandPaletteItem — port dari upstream CommandPalette.Item.
  // Render BitsCombobox.Item langsung (bukan AutocompleteItem) agar class
  // default AutocompleteItem (grid + check icon) tidak ikut.
  // Highlight + click consumer dilaporkan ke PanelContext (bridge Enter/Cmd+Enter).
  import { getContext } from 'svelte';
  import { Combobox as BitsCombobox } from 'bits-ui';
  import { cn } from '../../utils/cn.js';

  let {
    value,
    disabled = false,
    label = undefined,
    onClick = undefined,
    children,
    class: klass = '',
    className = '',
    ...rest
  } = $props();

  const acCtx = getContext('kumo-autocomplete') ?? null;
  const panelCtx = getContext('kumo-command-palette-panel') ?? null;

  const itemKey = $derived(
    panelCtx?.keyFor
      ? panelCtx.keyFor(value)
      : (acCtx?.labelFor ? acCtx.labelFor(value) : value != null && typeof value !== 'object' ? String(value) : ''),
  );
  const labelText = $derived(
    label != null ? label : (acCtx?.labelFor ? acCtx.labelFor(value) : itemKey),
  );

  const classes = $derived(
    cn(
      'group flex w-full items-center gap-3 px-2 py-1.5 text-left text-base transition-colors',
      'cursor-pointer data-highlighted:bg-kumo-overlay',
      'rounded-lg',
      disabled && 'cursor-default opacity-50',
      klass,
      className,
    ),
  );

  $effect(() => {
    const entry = { onClick: (e) => onClick?.(e) };
    panelCtx?.registerItem?.(value, entry);
    return () => panelCtx?.unregisterItem?.(value);
  });
</script>

{#snippet body()}
  {@render children?.()}
{/snippet}

<BitsCombobox.Item
  value={itemKey}
  label={labelText}
  {disabled}
  class={classes}
  data-kumo-component="CommandPalette"
  data-kumo-part="item"
  aria-disabled={disabled ? 'true' : undefined}
  onclick={(e) => onClick?.(e)}
  onHighlight={() => panelCtx?.onHighlight?.(value)}
  onUnhighlight={() => panelCtx?.onUnhighlight?.(value)}
  {...rest}
>
  {@render body()}
</BitsCombobox.Item>
