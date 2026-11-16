<script>
  import { cn } from '../../utils/cn.js';
  import { setInsideMenuItem } from './sidebar-item-context.svelte.js';
  import { useSidebar } from './sidebar-context.svelte.js';

  /**
   * Individual menu list item. Renders as `<li>`.
   *
   * **Optional when using `MenuButton` directly** — `MenuButton` auto-wraps
   * itself in a `<li>` when not already inside a `MenuItem`. Use `MenuItem`
   * explicitly when wrapping a `Collapsible`.
   */
  let {
    /** Anchor id for `useSidebar().scrollToItem(id)`. */
    itemId = undefined,
    class: klass = undefined,
    className = undefined,
    children,
    ...rest
  } = $props();

  const sidebar = useSidebar();

  // Tell a nested `MenuButton` that it must not auto-wrap.
  setInsideMenuItem(true);

  let el = $state(null);

  $effect(() => {
    if (!itemId) return;
    sidebar.registerItem(itemId, el);
    return () => sidebar.registerItem(itemId, null);
  });
</script>

<li
  {...rest}
  bind:this={el}
  data-sidebar="menu-item"
  data-sidebar-item-id={itemId}
  class={cn(
    'relative group-data-[state=collapsed]/sidebar:overflow-hidden',
    klass,
    className
  )}
>
  {@render children?.()}
</li>
