<script>
  import { cn } from '../../utils/cn.js';
  import { useSidebar } from './sidebar-context.svelte.js';
  import SidebarPanelIcon from './SidebarPanelIcon.svelte';

  /**
   * Button that toggles the sidebar open/collapsed. Uses `toggleSidebar()` from
   * context. Defaults to an animated `SidebarPanelIcon`.
   *
   * @example
   * ```svelte
   * <Sidebar.Trigger />
   * ```
   */
  let {
    class: klass = undefined,
    className = undefined,
    children,
    onclick = undefined,
    ...rest
  } = $props();

  const sidebar = useSidebar();
  const isMobile = $derived(sidebar.isMobile);
  // On mobile the sheet has its own state; `open` is the desktop state and is
  // usually still true, which made the button announce "Collapse sidebar" while
  // the sheet was closed.
  const open = $derived(isMobile ? sidebar.openMobile : sidebar.open);

  function handleClick(event) {
    onclick?.(event);
    sidebar.toggleSidebar();
  }
</script>

<button
  {...rest}
  type="button"
  data-sidebar="trigger"
  data-kumo-component="Sidebar"
  data-kumo-part="trigger"
  aria-expanded={open}
  aria-label={open ? 'Collapse sidebar' : 'Expand sidebar'}
  class={cn(
    'flex size-8.5 shrink-0 cursor-pointer items-center justify-center rounded-lg',
    'text-kumo-subtle hover:bg-(--sidebar-active-bg) hover:text-kumo-default',
    'focus:outline-none focus-visible:ring-2 focus-visible:ring-kumo-brand focus-visible:ring-inset',
    klass,
    className
  )}
  onclick={handleClick}
>
  {#if children}
    {@render children()}
  {:else}
    <SidebarPanelIcon />
  {/if}
</button>
