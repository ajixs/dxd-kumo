<script>
  import { cn } from '../../utils/cn.js';
  import { getSlidingViewsContext } from './sidebar-context.svelte.js';

  /**
   * Individual panel inside `SlidingViews`. Inactive views are automatically
   * marked `aria-hidden` and `inert` so they are unreachable by keyboard and
   * screen readers.
   */
  let {
    /** Unique key matching this view. Must correspond to `activeKey` on `SlidingViews`. */
    value,
    class: klass = undefined,
    className = undefined,
    children,
    ...rest
  } = $props();

  const ctx = getSlidingViewsContext();

  // Register with the parent so it can compute the slide offset from DOM order.
  if (ctx) {
    $effect(() => ctx.register(value));
  }

  const isActive = $derived(ctx ? ctx.activeKey() === value : true);

  let el = $state(null);

  // `inert` must be set imperatively: it is not reliably applied as an
  // attribute on first mount, and a stale value leaks focus.
  $effect(() => {
    if (!el) return;
    if (!isActive) el.setAttribute('inert', '');
    else el.removeAttribute('inert');
  });
</script>

<div
  {...rest}
  bind:this={el}
  data-sidebar="sliding-view"
  data-value={value}
  aria-hidden={!isActive}
  class={cn(
    'flex min-h-0 w-full shrink-0 flex-col',
    !isActive && 'pointer-events-none',
    klass,
    className
  )}
>
  {@render children?.()}
</div>
