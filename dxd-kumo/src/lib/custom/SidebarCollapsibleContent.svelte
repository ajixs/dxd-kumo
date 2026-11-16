<script>
  import { cn } from '../../utils/cn.js';
  import {
    getSidebarCollapse,
    isCollapsibleContentShown,
  } from './sidebar-collapse-context.svelte.js';
  import { useSidebar } from './sidebar-context.svelte.js';
  import { prefersReducedMotion } from '../../utils/media-query.js';

  /**
   * Animated collapsible content panel. Uses CSS grid-rows for smooth height
   * transitions without measuring the DOM. Always mounted (no unmount on close)
   * so exit animations can play.
   */
  let {
    class: klass = undefined,
    className = undefined,
    children,
    ontransitionend = undefined,
    ...rest
  } = $props();

  const collapse = getSidebarCollapse();
  const sidebar = useSidebar();

  const isContentShown = $derived(
    isCollapsibleContentShown(collapse.isOpen, sidebar)
  );
  const animationDuration = $derived(sidebar.animationDuration ?? 250);

  let contentEl = $state(null);

  // `inert` must be set imperatively: it is not reliably applied as an
  // attribute on first mount, and a stale value traps focus.
  $effect(() => {
    if (!contentEl) return;
    if (!isContentShown) contentEl.setAttribute('inert', '');
    else contentEl.removeAttribute('inert');
  });

  // Optional: scroll the expanded content into view once the animation ends.
  $effect(() => {
    if (!isContentShown || !collapse.autoScrollOnOpen) return;
    const timeout = window.setTimeout(() => {
      const reduced = prefersReducedMotion();
      contentEl?.scrollIntoView({
        block: 'nearest',
        behavior: reduced ? 'auto' : 'smooth',
      });
    }, animationDuration);
    return () => window.clearTimeout(timeout);
  });

  function handleTransitionEnd(event) {
    ontransitionend?.(event);
    if (
      event.target === event.currentTarget &&
      event.propertyName === 'grid-template-rows'
    ) {
      collapse.completeOpenChange();
    }
  }
</script>

<div
  {...rest}
  bind:this={contentEl}
  id={collapse.contentId}
  role="region"
  aria-hidden={!isContentShown}
  ontransitionend={handleTransitionEnd}
  class={cn(
    'grid',
    'transition-[grid-template-rows] duration-(--sidebar-animation-duration) ease-(--sidebar-easing)',
    'motion-reduce:transition-none',
    isContentShown ? 'grid-rows-[1fr]' : 'grid-rows-[0fr]',
    klass,
    className
  )}
>
  <div class="overflow-hidden">{@render children?.()}</div>
</div>
