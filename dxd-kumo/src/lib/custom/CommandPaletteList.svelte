<script>
  // CommandPaletteList — scrollable results container (plain styled div).
  import { cn } from '../../utils/cn.js';

  let { children, class: klass = '', className = '', ...rest } = $props();

  const classes = $derived(
    cn(
      'relative min-h-0 flex-1 scroll-py-2 overflow-y-auto rounded-b-lg bg-kumo-base px-2 py-2 ring-1 ring-kumo-hairline',
      klass,
      className,
    ),
  );
</script>

<div
  class={classes}
  data-kumo-component="CommandPalette"
  data-kumo-part="list"
  {...rest}
>
  {@render children?.()}
</div>
