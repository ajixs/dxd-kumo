<script>
  import { cn } from '../../utils/cn.js';

  /**
   * Column resize handle — 1:1 port of upstream `TableResizeHandle`.
   * Invisible until the surrounding cell is hovered; used by resizable tables.
   */
  let { class: klass = undefined, children, ...rest } = $props();

  const className = $derived(
    cn(
      'invisible h-full group-hover:visible', // Make the handle invisible by default
      'w-[10px]', // Hitting area
      'flex items-center justify-center', // Center the handle
      'cursor-col-resize touch-none select-none', // Prevent selection and touch events
      'absolute top-0 right-0', // Position the handle
      'm-0 bg-kumo-base p-0', // Override the stratus button styles
      'focus-visible:ring-2 focus-visible:ring-kumo-brand', // Consistent keyboard focus styling
      klass,
    ),
  );
</script>

<button type="button" aria-label="Resize column" class={className} {...rest}>
  {@render children?.()}
  <span class="h-5 w-[2px] rounded bg-kumo-hairline"></span>
</button>
