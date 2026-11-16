<script>
  import { cn } from '../../utils/cn.js';
  import { useSidebar } from './sidebar-context.svelte.js';
  import Button from './Button.svelte';

  /**
   * Close button for the mobile sidebar sheet. Most useful inside
   * `Sidebar.Header` when `fullScreenOnMobile` is true, where the backdrop is
   * hidden and there is no adjacent page content to click.
   *
   * On desktop this is a no-op (the sidebar is not a sheet), so it can be
   * rendered unconditionally without conditional checks.
   */
  let {
    class: klass = undefined,
    className = undefined,
    onclick = undefined,
    ...rest
  } = $props();

  const sidebar = useSidebar();

  function handleClick(event) {
    onclick?.(event);
    sidebar.setOpenMobile(false);
  }
</script>

<Button
  {...rest}
  variant="ghost"
  shape="square"
  size="sm"
  data-sidebar="close"
  data-kumo-component="Sidebar"
  data-kumo-part="close"
  aria-label="Close navigation"
  class={cn('shrink-0', klass, className)}
  onclick={handleClick}
>
  {#snippet icon()}
    <svg width="18" height="18" viewBox="0 0 256 256" fill="currentColor" aria-hidden="true">
      <!-- Phosphor X regular -->
      <path
        d="M205.66,194.34a8,8,0,0,1-11.32,11.32L128,139.31,61.66,205.66a8,8,0,0,1-11.32-11.32L116.69,128,50.34,61.66A8,8,0,0,1,61.66,50.34L128,116.69l66.34-66.35a8,8,0,0,1,11.32,11.32L139.31,128Z"
      />
    </svg>
  {/snippet}
</Button>
