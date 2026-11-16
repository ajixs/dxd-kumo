<script>
  import { cn } from '../../utils/cn.js';
  import { useSidebar } from './sidebar-context.svelte.js';
  import {
    setSidebarCollapse,
    isCollapsibleContentShown,
  } from './sidebar-collapse-context.svelte.js';
  import {
    SIDEBAR_ANIMATION_DURATION_MS,
    TRANSITION_FALLBACK_GRACE_MS,
  } from './sidebar-variants.js';

  /**
   * Collapsible wrapper for sidebar sub-menu expand/collapse. Manages open state
   * and provides context to Trigger and Content children.
   *
   * Keyboard behaviour: when a child receives keyboard focus (`focus-visible`)
   * while collapsed, the section auto-expands. It collapses again on blur
   * unless it was explicitly opened via click or a child has `data-active`.
   */
  let {
    /** Initial open state (uncontrolled). */
    defaultOpen = false,
    /** Controlled open state. */
    open = undefined,
    /** Callback when open state changes. */
    onOpenChange = undefined,
    /** Callback after the content finishes showing or hiding. */
    onOpenChangeComplete = undefined,
    /** Scroll the expanded content into view after opening. */
    autoScrollOnOpen = false,
    class: klass = undefined,
    className = undefined,
    children,
    ...rest
  } = $props();

  const sidebar = useSidebar();
  const animationDuration = $derived(
    sidebar.animationDuration ?? SIDEBAR_ANIMATION_DURATION_MS
  );

  let internalOpen = $state(defaultOpen);
  const isOpen = $derived(open !== undefined ? open : internalOpen);

  const isContentShown = $derived(isCollapsibleContentShown(isOpen, sidebar));

  // Svelte equivalent of React `useId()` — a module-scoped counter.
  let idCounter = 0;
  const contentId = `kumo-sidebar-collapsible-${++idCounter}-${Math.random().toString(36).slice(2, 8)}`;

  let keyboardExpanded = false;

  function setOpen(next) {
    internalOpen = next;
    onOpenChange?.(next);
  }

  function toggle() {
    const next = !isOpen;
    setOpen(next);
    // An explicit click clears the keyboard-expanded flag.
    keyboardExpanded = false;
  }

  // -------------------------------------------------- transition completion ---
  let pendingOpen;
  let completeTimer = null;
  let prevShown = isContentShown;
  let prevActive = false;

  function clearTimer() {
    if (completeTimer !== null) {
      clearTimeout(completeTimer);
      completeTimer = null;
    }
  }

  function complete() {
    if (pendingOpen === undefined) return;
    const value = pendingOpen;
    pendingOpen = undefined;
    clearTimer();
    onOpenChangeComplete?.(value);
  }

  $effect(() => {
    const shown = isContentShown;
    const active = Boolean(onOpenChangeComplete);
    const wasActive = prevActive;
    const changed = prevShown !== shown;
    prevShown = shown;
    prevActive = active;

    if (!active) {
      pendingOpen = undefined;
      clearTimer();
      return;
    }
    if (!wasActive || !changed) return;

    pendingOpen = shown;
    const reduced =
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (animationDuration === 0 || reduced) {
      complete();
      return;
    }
    clearTimer();
    completeTimer = setTimeout(
      complete,
      animationDuration + TRANSITION_FALLBACK_GRACE_MS
    );
  });

  // -------------------------------------------------------- keyboard expand ---
  function handleFocusIn(event) {
    if (!isOpen && event.target instanceof HTMLElement && event.target.matches(':focus-visible')) {
      keyboardExpanded = true;
      setOpen(true);
    }
  }

  function handleFocusOut(event) {
    if (
      keyboardExpanded &&
      !event.currentTarget.contains(event.relatedTarget) &&
      !event.currentTarget.querySelector('[data-active]')
    ) {
      keyboardExpanded = false;
      setOpen(false);
    }
  }

  const context = {
    get contentId() {
      return contentId;
    },
    get isOpen() {
      return isOpen;
    },
    get isCollapsible() {
      return true;
    },
    get autoScrollOnOpen() {
      return autoScrollOnOpen;
    },
    toggle,
    completeOpenChange: complete,
  };

  setSidebarCollapse(context);
</script>

<div
  {...rest}
  data-open={isOpen || undefined}
  class={cn('min-w-0', klass, className)}
  onfocusin={handleFocusIn}
  onfocusout={handleFocusOut}
>
  {@render children?.()}
</div>
