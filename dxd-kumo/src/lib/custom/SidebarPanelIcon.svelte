<script>
  import { cn } from '../../utils/cn.js';
  import { useSidebar } from './sidebar-context.svelte.js';

  /**
   * Animated sidebar panel icon. The vertical divider line slides based on the
   * sidebar's open/closed state.
   */
  let { class: klass = undefined, className = undefined } = $props();

  const sidebar = useSidebar();
  const open = $derived(sidebar.open);
</script>

<svg
  width="18"
  height="18"
  viewBox="0 0 24 24"
  fill="none"
  aria-hidden="true"
  focusable="false"
  stroke="currentColor"
  stroke-width="1.5"
  stroke-linecap="round"
  class={cn('shrink-0', klass, className)}
>
  <path
    d="M21.25 6.72v10.56a2.97 2.97 0 0 1-2.97 2.97H5.72a2.97 2.97 0 0 1-2.97-2.97V6.72a2.97 2.97 0 0 1 2.97-2.97h12.56a2.97 2.97 0 0 1 2.97 2.97"
  />
  <path
    d="M6.25 7.25v9.5"
    class={cn(
      'transition-transform duration-(--sidebar-animation-duration) ease-(--sidebar-easing)',
      open ? 'translate-x-px' : 'translate-x-[10.5px]'
    )}
  />
</svg>
