<script>
  import { cn } from '../../utils/cn.js';

  /**
   * Badge pill displayed inside a menu button (e.g. "Beta", "New").
   * Uses dashed border styling matching the Cloudflare design system.
   */
  let { class: klass = undefined, className = undefined, children, ...rest } = $props();
</script>

<span
  {...rest}
  data-sidebar="menu-badge"
  class={cn(
    'inline-flex shrink-0 items-center rounded-full border border-dashed border-kumo-line',
    'px-1.5 py-0.5 text-[11px]/none font-medium text-kumo-strong select-none',
    // Hidden when collapsed.
    'group-data-[state=collapsed]/sidebar:hidden',
    klass,
    className
  )}
>
  {@render children?.()}
</span>
