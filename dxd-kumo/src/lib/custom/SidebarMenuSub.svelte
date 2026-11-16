<script>
  import { cn } from '../../utils/cn.js';

  /**
   * Indented sub-menu container for child navigation items. Renders as `<ul>`
   * with a left border accent for visual hierarchy.
   *
   * `MenuSubButton` auto-wraps in `<li>` so `MenuSubItem` is optional.
   */
  let { class: klass = undefined, className = undefined, children, ...rest } = $props();
</script>

<ul
  {...rest}
  data-sidebar="menu-sub"
  class={cn(
    'relative m-0 flex min-w-0 list-none flex-col gap-y-px overflow-hidden p-0 pr-0 pl-7',
    klass,
    className
  )}
>
  <li
    aria-hidden="true"
    class="pointer-events-none absolute inset-y-px left-[19px] z-10 block w-px bg-kumo-line"
  ></li>
  {@render children?.()}
</ul>
