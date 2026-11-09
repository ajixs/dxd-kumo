<script>
  // Toolbar.Link — 1:1 port of upstream toolbar.tsx (Link component).
  // A LinkButton with quiet toolbar styling that participates in the
  // toolbar's roving focus order.
  import { getContext } from 'svelte';
  import { cn } from '../../utils/cn.js';
  import LinkButton from './LinkButton.svelte';
  import { TOOLBAR_CONTROL_STYLES } from './toolbar-variants.js';

  let {
    children,
    class: className = '',
    shape = undefined,
    icon = null,
    ...rest
  } = $props();

  const toolbar = getContext('toolbar');
  const size = $derived(toolbar?.size ?? 'base');
  // Icon-only controls collapse to a square shape (upstream parity).
  const resolvedShape = $derived(
    shape ?? (children == null && icon ? 'square' : 'base'),
  );
</script>

<LinkButton
  {...rest}
  data-kumo-component="Toolbar.Link"
  shape={resolvedShape}
  {icon}
  variant="ghost"
  {size}
  class={cn(className, TOOLBAR_CONTROL_STYLES)}
>
  {@render children?.()}
</LinkButton>
