<script>
  // CommandPaletteFooter — keyboard hints container (children required).
  import { cn } from '../../utils/cn.js';

  let { children, class: klass = '', className = '', ...rest } = $props();

  const classes = $derived(
    cn(
      'flex items-center justify-between rounded-b-lg bg-kumo-elevated px-4 py-3 text-xs text-kumo-subtle',
      klass,
      className,
    ),
  );
</script>

<div
  class={classes}
  data-kumo-component="CommandPalette"
  data-kumo-part="footer"
  {...rest}
>
  {#if children}
    {@render children()}
  {/if}
</div>
