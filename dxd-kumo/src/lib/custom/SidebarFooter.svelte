<script>
  import { cn } from '../../utils/cn.js';

  /**
   * Bottom-pinned section of the sidebar. Upstream renders it outside the peek
   * zone so hovering the footer does not trigger a peek (the root filters
   * pointer events instead of splitting children).
   *
   * @example
   * ```svelte
   * <Sidebar.Footer>
   *   <Sidebar.Trigger />
   * </Sidebar.Footer>
   * ```
   */
  let { class: klass = undefined, className = undefined, children, ...rest } = $props();
</script>

<div
  {...rest}
  data-sidebar="footer"
  class={cn(
    'flex h-12 shrink-0 items-center gap-4 overflow-hidden border-t border-kumo-line whitespace-nowrap',
    'px-[11px] group-not-data-[state=collapsed]/sidebar:px-4',
    'bg-(--sidebar-bg)',
    'w-(--sidebar-width)',
    'transition-[width,padding] duration-(--sidebar-animation-duration) ease-(--sidebar-easing)',
    'motion-reduce:transition-none',
    'sticky bottom-0',
    'bg-clip-padding group-data-[state=collapsed]/sidebar:w-(--sidebar-width-icon)',
    'group-data-[state=collapsed]/sidebar:border-r group-data-[state=collapsed]/sidebar:border-kumo-line',
    klass,
    className
  )}
>
  {@render children?.()}
</div>
