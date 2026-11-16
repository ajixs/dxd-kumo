<script>
  import { cn } from '../../utils/cn.js';

  /**
   * Top section of the sidebar. Typically contains a logo, title, and action.
   *
   * @example
   * ```svelte
   * <Sidebar.Header>
   *   <CloudflareLogo />
   *   <span>Design Engineering</span>
   * </Sidebar.Header>
   * ```
   */
  let { class: klass = undefined, className = undefined, children, ...rest } = $props();
</script>

<div
  {...rest}
  data-sidebar="header"
  class={cn(
    'flex h-[58px] shrink-0 items-center gap-1 border-b border-kumo-line',
    'overflow-hidden px-3',
    klass,
    className
  )}
>
  {@render children?.()}
</div>
