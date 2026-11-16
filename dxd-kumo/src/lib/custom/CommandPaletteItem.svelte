<script>
  // CommandPaletteItem — port of upstream CommandPalette.Item.
  // Render BitsCombobox.Item directly (not AutocompleteItem) so the
  // AutocompleteItem defaults (grid + check icon) don't apply.
  // Highlight + click consumer dilaporkan ke PanelContext (bridge Enter/Cmd+Enter).
  import { getContext } from 'svelte';
  import { Combobox as BitsCombobox } from 'bits-ui';
  import { cn } from '../../utils/cn.js';
  import { mergeProps } from 'svelte-toolbelt';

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

  /**
   * bits-ui's Select/Combobox.Item calls `preventDefault()` on `pointerdown`, which
   * suppresses the compatibility mouse events — including `click`. So a plain
   * `onclick` prop never fires for a real mouse press, and passing `onpointerup`
   * does not help either: bits-ui merges its own `onpointerup` last and wins.
   *
   * Add a native listener instead; native listeners are additive, so bits-ui's
   * selection still runs and ours runs too. `click` is kept only for
   * `detail === 0`, which is how assistive tech activates an option — a real
   * pointer click has `detail >= 1` and is already covered by `pointerup`.
   */
  function activationBridge(node) {
    const viaPointer = (e) => {
      if (disabled) return;
      if (e.button !== 0) return;
      onClick?.(e);
    };
    const viaAssistive = (e) => {
      if (disabled) return;
      if (e.detail !== 0) return;
      onClick?.(e);
    };
    node.addEventListener('pointerup', viaPointer);
    node.addEventListener('click', viaAssistive);
    return {
      destroy() {
        node.removeEventListener('pointerup', viaPointer);
        node.removeEventListener('click', viaAssistive);
      },
    };
  }
</script>

{#snippet itemChild(iProps)}
  <div
    {...mergeProps(rest, iProps.props)}
    class={cn(classes, iProps.props?.class)}
    data-kumo-component="CommandPalette"
    data-kumo-part="item"
    aria-disabled={disabled ? 'true' : undefined}
    use:activationBridge
  >
    {@render children?.()}
  </div>
{/snippet}

<BitsCombobox.Item
  value={itemKey}
  label={labelText}
  {disabled}
  child={itemChild}
  onHighlight={() => panelCtx?.onHighlight?.(value)}
  onUnhighlight={() => panelCtx?.onUnhighlight?.(value)}
/>
