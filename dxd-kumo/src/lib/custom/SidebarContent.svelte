<script>
  import { cn } from '../../utils/cn.js';

  /**
   * Scrollable middle section of the sidebar. Contains nav groups and menus.
   *
   * Upstream wraps this in Base UI's `ScrollArea`. The port has no ScrollArea
   * component, so the equivalent is a native scroll container that publishes
   * the same `--scroll-area-overflow-y-*` custom properties the mask reads.
   *
   * @example
   * ```svelte
   * <Sidebar.Content>
   *   <Sidebar.Group>…</Sidebar.Group>
   * </Sidebar.Content>
   * ```
   */
  let { class: klass = undefined, className = undefined, children, ...rest } = $props();

  let viewport = $state(null);

  function updateOverflowMetrics(el) {
    if (!el) return;
    const start = el.scrollTop;
    const end = Math.max(0, el.scrollHeight - el.clientHeight - el.scrollTop);
    el.style.setProperty('--scroll-area-overflow-y-start', `${start}px`);
    el.style.setProperty('--scroll-area-overflow-y-end', `${end}px`);
  }

  $effect(() => {
    if (!viewport) return;
    updateOverflowMetrics(viewport);
    const observer = new ResizeObserver(() => updateOverflowMetrics(viewport));
    observer.observe(viewport);
    if (viewport.firstElementChild) observer.observe(viewport.firstElementChild);
    return () => observer.disconnect();
  });

  function handleScroll(event) {
    updateOverflowMetrics(event.currentTarget);
  }
</script>

<div
  {...rest}
  data-sidebar="content"
  class={cn('relative min-w-0 flex-1 overflow-hidden', klass, className)}
>
  <div
    bind:this={viewport}
    tabindex="-1"
    data-sidebar="viewport"
    onscroll={handleScroll}
    class={cn(
      'h-full px-[11px] py-3 group-not-data-[state=collapsed]/sidebar:px-3.5',
      'transition-[padding] duration-(--sidebar-animation-duration)',
      'overflow-x-hidden!',
      'no-scrollbar',
      '[mask-image:linear-gradient(to_bottom,transparent_0,black_min(24px,var(--scroll-area-overflow-y-start,0px)),black_calc(100%-min(24px,var(--scroll-area-overflow-y-end,0px))),transparent_100%)]'
    )}
  >
    <div class="flex min-w-0! flex-col">
      {@render children?.()}
    </div>
  </div>
</div>
