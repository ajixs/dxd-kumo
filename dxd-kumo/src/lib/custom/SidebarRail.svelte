<script>
  import { cn } from '../../utils/cn.js';
  import { useSidebar } from './sidebar-context.svelte.js';

  /**
   * Invisible interaction strip at the sidebar edge for click-to-toggle.
   * Renders a thin hover-sensitive area between the sidebar and main content.
   */
  let { class: klass = undefined, className = undefined, ...rest } = $props();

  const sidebar = useSidebar();
</script>

<button
  {...rest}
  type="button"
  data-sidebar="rail"
  data-kumo-component="Sidebar"
  data-kumo-part="rail"
  aria-label="Toggle sidebar"
  tabindex="-1"
  class={cn(
    'absolute inset-y-0 z-1 hidden w-4 -translate-x-1/2 cursor-pointer transition-all',
    'after:absolute after:inset-y-0 after:left-1/2 after:w-0.5',
    'hover:after:bg-kumo-brand/20',
    'group-data-[side=left]/sidebar-wrapper:right-0',
    'group-data-[side=right]/sidebar-wrapper:left-0',
    'sm:flex',
    klass,
    className
  )}
  onclick={() => sidebar.toggleSidebar()}
></button>
