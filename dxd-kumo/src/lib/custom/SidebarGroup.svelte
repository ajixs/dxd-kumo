<script>
  import { cn } from '../../utils/cn.js';

  /**
   * Groups related menu items with an optional label.
   *
   * @example
   * ```svelte
   * <Sidebar.Group>
   *   <Sidebar.GroupLabel>Build</Sidebar.GroupLabel>
   *   <Sidebar.Menu>…</Sidebar.Menu>
   * </Sidebar.Group>
   * ```
   */
  let { class: klass = undefined, className = undefined, children, ...rest } = $props();
</script>

<div
  {...rest}
  data-sidebar="group"
  class={cn('flex min-w-0 flex-col gap-y-px', klass, className)}
>
  {@render children?.()}
</div>
