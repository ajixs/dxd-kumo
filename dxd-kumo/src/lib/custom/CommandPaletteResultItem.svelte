<script>
  // CommandPaletteResultItem — rich item: breadcrumbs, icon, highlight,
  // external indicator, arrow. Port of upstream CommandPalette.ResultItem.
  import { getContext } from 'svelte';
  import { Combobox as BitsCombobox } from 'bits-ui';
  import { cn } from '../../utils/cn.js';
  import { mergeProps } from 'svelte-toolbelt';
  import CommandPaletteHighlightedText from './CommandPaletteHighlightedText.svelte';
  import Icon from './Icon.svelte';

  let {
    title,
    breadcrumbs = undefined,
    titleHighlights = undefined,
    breadcrumbHighlights = undefined,
    description = undefined,
    icon = undefined,
    value,
    onClick = undefined,
    showArrow = true,
    external = false,
    nonInteractive = false,
    label = undefined,
    disabled = false,
    class: klass = '',
    className = '',
    children,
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
      'group flex w-full items-center gap-3 rounded-lg px-2 py-1.5 text-left transition-colors',
      nonInteractive
        ? 'cursor-default'
        : 'cursor-pointer data-highlighted:bg-kumo-overlay',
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

{#snippet body()}
  {#if icon}
    <div class="flex flex-shrink-0 items-center text-kumo-subtle">
      {@render icon()}
    </div>
  {/if}
  <div class="min-w-0 flex-1">
    <div class="flex items-center gap-2 truncate">
      {#each breadcrumbs ?? [] as crumb, index (index)}
        <span class="flex items-center gap-2">
          <CommandPaletteHighlightedText
            text={crumb}
            highlights={breadcrumbHighlights?.[index]}
            className="text-base text-kumo-default"
          />
          <Icon name="caret-right" size={12} class="h-3 w-3 flex-shrink-0 text-kumo-subtle" />
        </span>
      {/each}
      <CommandPaletteHighlightedText
        text={title}
        highlights={titleHighlights}
        className="text-base text-kumo-default"
      />
      {#if external}
        <Icon name="arrow-square-out" size={14} class="h-3.5 w-3.5 flex-shrink-0 text-kumo-subtle" />
      {/if}
      {#if description}
        <span class="text-kumo-subtle">—</span>
        <span class="truncate text-sm text-kumo-subtle">{description}</span>
      {/if}
    </div>
  </div>
  {#if showArrow && !external && !nonInteractive}
    <Icon
      name="arrow-right"
      size={16}
      class="h-4 w-4 flex-shrink-0 text-kumo-subtle opacity-0 transition-opacity group-data-highlighted:opacity-100"
    />
  {/if}
  {@render children?.()}
{/snippet}

{#snippet itemChild(iProps)}
  <div
    {...mergeProps(rest, iProps.props)}
    class={cn(classes, iProps.props?.class)}
    data-kumo-component="CommandPalette"
    data-kumo-part="result-item"
    aria-disabled={disabled ? 'true' : undefined}
    use:activationBridge
  >
    {@render body()}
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
