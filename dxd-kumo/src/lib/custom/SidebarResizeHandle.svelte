<script>
  import { onDestroy } from 'svelte';
  import { cn } from '../../utils/cn.js';
  import { useSidebar } from './sidebar-context.svelte.js';

  /**
   * Drag handle for resizing the sidebar. Renders only when `resizable` is true,
   * in both expanded and collapsed states.
   *
   * - **Expanded → drag inward past `minWidth`**: auto-collapses to icon-only.
   * - **Collapsed → drag outward past `minWidth`**: auto-expands and tracks
   *   width from `minWidth`.
   *
   * Keyboard: arrows resize by 10px, Home collapses, End expands to `maxWidth`.
   */
  let {
    class: klass = undefined,
    className = undefined,
    onpointerdown = undefined,
    onkeydown = undefined,
    ...rest
  } = $props();

  const sidebar = useSidebar();

  const side = $derived(sidebar.side);
  const resizable = $derived(sidebar.resizable);
  const open = $derived(sidebar.open);
  const minWidth = $derived(sidebar.minWidth);
  const maxWidth = $derived(sidebar.maxWidth);
  const currentWidth = $derived(sidebar.width);

  const KEYBOARD_STEP = 10;

  let startX = 0;
  let startWidth = 0;
  let wasCollapsed = false;
  let cleanupFns = [];

  function removeListeners() {
    for (const fn of cleanupFns) fn();
    cleanupFns = [];
  }

  function handlePointerDown(event) {
    onpointerdown?.(event);
    if (event.defaultPrevented) return;
    event.preventDefault();

    sidebar.setIsResizing(true);
    startX = event.clientX;
    wasCollapsed = !open;

    const wrapper = event.currentTarget.closest('[data-sidebar-wrapper]');
    const sidebarEl = wrapper?.querySelector('[data-sidebar="sidebar"]');
    startWidth = sidebarEl?.getBoundingClientRect().width ?? 0;

    function handlePointerMove(moveEvent) {
      const delta =
        side === 'left' ? moveEvent.clientX - startX : startX - moveEvent.clientX;
      const rawWidth = startWidth + delta;

      if (wasCollapsed) {
        // Dragging outward from collapsed — expand once past minWidth.
        if (rawWidth >= minWidth) {
          wasCollapsed = false;
          sidebar.setOpen(true);
          sidebar.setWidth(rawWidth);
        }
        return;
      }

      // Dragging inward while expanded — collapse when below minWidth.
      if (rawWidth < minWidth) {
        sidebar.setOpen(false);
        wasCollapsed = true;
        return;
      }

      sidebar.setWidth(rawWidth);
    }

    function handlePointerUp() {
      sidebar.setIsResizing(false);
      removeListeners();
    }

    document.addEventListener('pointermove', handlePointerMove);
    document.addEventListener('pointerup', handlePointerUp);
    cleanupFns.push(() => {
      document.removeEventListener('pointermove', handlePointerMove);
      document.removeEventListener('pointerup', handlePointerUp);
    });
  }

  function handleKeyDown(event) {
    onkeydown?.(event);
    if (event.defaultPrevented) return;

    const grow = side === 'left' ? 'ArrowRight' : 'ArrowLeft';
    const shrink = side === 'left' ? 'ArrowLeft' : 'ArrowRight';

    if (event.key === grow) {
      event.preventDefault();
      if (!open) {
        sidebar.setOpen(true);
        sidebar.setWidth(minWidth);
      } else {
        sidebar.setWidth(Math.min(currentWidth + KEYBOARD_STEP, maxWidth));
      }
    } else if (event.key === shrink) {
      event.preventDefault();
      const next = currentWidth - KEYBOARD_STEP;
      if (next < minWidth) sidebar.setOpen(false);
      else sidebar.setWidth(next);
    } else if (event.key === 'Home') {
      event.preventDefault();
      sidebar.setOpen(false);
    } else if (event.key === 'End') {
      event.preventDefault();
      sidebar.setOpen(true);
      sidebar.setWidth(maxWidth);
    }
  }

  onDestroy(removeListeners);
</script>

{#if resizable}
  <button
    {...rest}
    type="button"
    aria-label="Resize sidebar"
    tabindex="0"
    data-sidebar="resize-handle"
    class={cn(
      // Hit area inside the sidebar edge; thin visual line pinned via ::after.
      'absolute inset-y-0 z-2 hidden w-3 cursor-col-resize sm:block',
      'after:absolute after:inset-y-0 after:w-0.5',
      'after:bg-transparent after:transition-colors',
      'hover:after:bg-kumo-hairline focus-visible:after:bg-kumo-hairline active:after:bg-kumo-hairline',
      'focus:outline-none',
      side === 'left' && 'right-0 after:right-0',
      side === 'right' && 'left-0 after:left-0',
      klass,
      className
    )}
    onpointerdown={handlePointerDown}
    onkeydown={handleKeyDown}
  ></button>
{/if}
