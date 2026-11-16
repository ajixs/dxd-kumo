<script>
  import { untrack } from 'svelte';
  import { cn } from '../../utils/cn.js';
  import { setSlidingViewsContext } from './sidebar-context.svelte.js';

  /**
   * Container for animated horizontal transitions between navigation surfaces
   * (e.g. account ↔ zone). Inactive views are marked `aria-hidden` and `inert`.
   * Animation respects `prefers-reduced-motion`.
   *
   * Upstream finds the active index with `React.Children.toArray`. A Svelte
   * snippet cannot be introspected, so each `SlidingView` registers its `value`
   * on mount and the index comes from registration order (which is DOM order).
   */
  let {
    /** Key of the currently active view. Must match a child `SlidingView` value. */
    activeKey,
    /** `"left"`: new view slides in from the right. `"right"`: from the left. */
    direction = 'left',
    class: klass = undefined,
    className = undefined,
    children,
    ...rest
  } = $props();

  // Plain array + a version counter instead of a `$state` array: children call
  // `register()` from their own `$effect`, and mutating reactive state there
  // would make the registration effect depend on its own write (infinite
  // update loop). `untrack` around the mutation breaks that cycle while the
  // version counter still drives the offset recomputation.
  const values = [];
  let version = $state(0);

  function register(value) {
    untrack(() => {
      if (!values.includes(value)) values.push(value);
      version++;
    });
    return () =>
      untrack(() => {
        const index = values.indexOf(value);
        if (index >= 0) values.splice(index, 1);
        version++;
      });
  }

  // Provided to `SlidingView` children through module-level context helpers.
  setSlidingViewsContext({ activeKey: () => activeKey, register });

  const activeIndex = $derived.by(() => {
    version; // track registrations
    return values.indexOf(activeKey);
  });
  const translateX = $derived(activeIndex > 0 ? `-${activeIndex * 100}%` : '0%');

  const prefersReducedMotion = $derived(
    typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches
  );

  const rowStyle = $derived(
    `transform: translateX(${translateX}); transition: ${
      prefersReducedMotion
        ? 'none'
        : 'transform var(--sidebar-animation-duration) var(--sidebar-easing)'
    };`
  );

  // `direction` is accepted for API parity; upstream ignores it too (the sign of
  // the translation is derived from the active index, not from this prop).
  void direction;
</script>

<div
  {...rest}
  data-sidebar="sliding-views"
  class={cn(
    'flex min-h-0 max-w-(--sidebar-width) flex-1 overflow-hidden',
    klass,
    className
  )}
>
  <div class="flex min-h-0 w-full shrink-0" style={rowStyle}>
    {@render children?.()}
  </div>
</div>
