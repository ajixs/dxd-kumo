<script>
  import { cn } from '../../utils/cn.js';
  import { getSidebarCollapse } from './sidebar-collapse-context.svelte.js';

  /**
   * Auto-rotating chevron for collapsible menu items. Reads the open state from
   * the nearest sidebar Collapsible context and rotates accordingly.
   */
  let { class: klass = undefined, className = undefined } = $props();

  const collapse = getSidebarCollapse();
</script>

<svg
  width="12"
  height="12"
  viewBox="0 0 256 256"
  fill="currentColor"
  aria-hidden="true"
  focusable="false"
  class={cn(
    'ml-auto shrink-0 opacity-40 transition-[transform,rotate,opacity] duration-200 group-hover/menu-button:opacity-100',
    collapse.isCollapsible && collapse.isOpen && 'rotate-90',
    // Hidden when the sidebar is collapsed.
    'group-data-[state=collapsed]/sidebar:hidden',
    klass,
    className
  )}
>
  <!-- Phosphor CaretRight, weight="bold" -->
  <path
    d="M181.66,133.66l-80,80A8,8,0,0,1,88,208V48a8,8,0,0,1,13.66-5.66l80,80A8,8,0,0,1,181.66,133.66Z"
  />
</svg>
