<script>
  import { cn } from '../../utils/cn.js';
  import { setInsideMenuSubItem } from './sidebar-item-context.svelte.js';

  /**
   * Individual item inside a sub-menu. Renders as `<li>`.
   *
   * **Optional when using `MenuSubButton` directly** — `MenuSubButton`
   * auto-wraps itself in a `<li>` when not already inside a `MenuSubItem`.
   */
  let { class: klass = undefined, className = undefined, children, ...rest } = $props();

  // Tell a nested `MenuSubButton` that it must not auto-wrap.
  setInsideMenuSubItem(true);
</script>

<li
  {...rest}
  data-sidebar="menu-sub-item"
  class={cn('relative', klass, className)}
>
  {@render children?.()}
</li>
