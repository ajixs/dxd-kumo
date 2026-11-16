<script>
  import { cn } from '../../utils/cn.js';

  /**
   * Section label for a sidebar group (e.g. "Build", "Protect & Connect").
   * When the sidebar is collapsed it renders as a thin horizontal divider.
   * When it is the first group, the divider is hidden (nothing above to
   * separate from).
   *
   * @example
   * ```svelte
   * <Sidebar.GroupLabel>Build</Sidebar.GroupLabel>
   * ```
   */
  let { class: klass = undefined, className = undefined, children, ...rest } = $props();
</script>

<div
  {...rest}
  data-sidebar="group-label"
  class={cn(
    // Grid rows for a smooth collapse animation.
    'grid overflow-hidden',
    'transition-[grid-template-rows,margin,border-color] duration-(--sidebar-animation-duration) ease-(--sidebar-easing)',
    // Mobile: no collapse animation — the sidebar is always expanded.
    'group-data-[mobile=true]/sidebar:transition-none',
    // Collapsed: spacer with a divider line between icon groups.
    'my-3 grid-rows-[0fr] border-b border-kumo-line',
    // First group: no spacer or divider needed.
    '[[data-sidebar=group]:first-child_&]:my-0 [[data-sidebar=group]:first-child_&]:border-transparent',
    // Expanded: reveal the label text.
    'group-not-data-[state=collapsed]/sidebar:my-0 group-not-data-[state=collapsed]/sidebar:grid-rows-[1fr] group-not-data-[state=collapsed]/sidebar:border-transparent',
    // Mobile: always show labels.
    'group-data-[mobile=true]/sidebar:my-0 group-data-[mobile=true]/sidebar:grid-rows-[1fr] group-data-[mobile=true]/sidebar:border-transparent',
    klass,
    className
  )}
>
  <div class="min-h-0 min-w-0">
    <div
      class={cn(
        'mt-4 mb-2 truncate px-3 text-sm font-medium text-kumo-subtle',
        '[[data-sidebar=group]:first-child_&]:mt-2'
      )}
    >
      {@render children?.()}
    </div>
  </div>
</div>
