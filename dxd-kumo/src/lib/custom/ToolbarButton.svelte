<script>
  // Toolbar.Button — 1:1 port of upstream toolbar.tsx (Button component).
  // Upstream composes base-ui Toolbar.Button with a ghost KumoButton. Base UI
  // keeps disabled controls in the roving focus order by default
  // (focusableWhenDisabled) and exposes the state via aria-disabled; this port
  // mirrors that without activating the native disabled attribute, so the
  // control stays focusable while clicks stay inert.
  import { getContext } from 'svelte';
  import { cn } from '../../utils/cn.js';
  import Button from './Button.svelte';
  import { TOOLBAR_CONTROL_STYLES } from './toolbar-variants.js';

  let {
    children,
    class: className = '',
    disabled = false,
    loading = false,
    shape = undefined,
    icon = null,
    type = 'button',
    focusableWhenDisabled = true,
    onclick = undefined,
    ...rest
  } = $props();

  const toolbar = getContext('toolbar');
  const size = $derived(toolbar?.size ?? 'base');
  // Icon-only controls collapse to a square shape (upstream parity).
  const resolvedShape = $derived(
    shape ?? (children == null && icon ? 'square' : 'base'),
  );
  const isDisabled = $derived(Boolean(loading || disabled));

  function handleClick(event) {
    if (isDisabled && focusableWhenDisabled) {
      event.preventDefault();
      return;
    }
    onclick?.(event);
  }
</script>

<Button
  {...rest}
  data-kumo-component="Toolbar.Button"
  shape={resolvedShape}
  {icon}
  {type}
  variant="ghost"
  {size}
  disabled={isDisabled && !focusableWhenDisabled}
  class={cn(
    className,
    TOOLBAR_CONTROL_STYLES,
    isDisabled && focusableWhenDisabled && 'cursor-not-allowed opacity-50',
  )}
  aria-disabled={isDisabled && focusableWhenDisabled ? 'true' : undefined}
  onclick={handleClick}
>
  {@render children?.()}
</Button>
