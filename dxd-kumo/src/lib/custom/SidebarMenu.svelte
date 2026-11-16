<script>
  import { cn } from '../../utils/cn.js';

  /**
   * Navigation menu list. Renders as `<ul>`.
   *
   * `MenuButton` auto-wraps in `<li>` so `MenuItem` is optional for simple
   * items.
   */
  let { class: klass = undefined, className = undefined, children, ...rest } = $props();
</script>

<ul
  {...rest}
  data-sidebar="menu"
  class={cn(
    'm-0 flex min-w-0 list-none flex-col items-stretch gap-y-px p-0',
    klass,
    className
  )}
>
  {@render children?.()}
</ul>
