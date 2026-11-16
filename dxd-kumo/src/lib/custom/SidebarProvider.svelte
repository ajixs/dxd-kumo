<script>
  import { setContext, onDestroy } from 'svelte';
  import { cn } from '../../utils/cn.js';
  import {
    KUMO_SIDEBAR_DEFAULT_VARIANTS,
    SIDEBAR_WIDTH,
    SIDEBAR_WIDTH_ICON,
    SIDEBAR_EASING,
    SIDEBAR_ANIMATION_DURATION_MS,
    TRANSITION_FALLBACK_GRACE_MS,
    MOBILE_BREAKPOINT,
    DEFAULT_WIDTH_PX,
    MIN_WIDTH_PX,
    MAX_WIDTH_PX,
  } from './sidebar-variants.js';
  import { SIDEBAR_CONTEXT_KEY } from './sidebar-context.svelte.js';

  /**
   * Sidebar context provider. Manages expand/collapse state and mobile
   * detection. Renders a flex wrapper div with CSS custom properties for the
   * sidebar width.
   *
   * @example
   * ```svelte
   * <Sidebar.Provider defaultOpen>
   *   <Sidebar>{...}</Sidebar>
   *   <main class="flex-1">{...}</main>
   * </Sidebar.Provider>
   * ```
   */
  let {
    /** Initial open state when uncontrolled. */
    defaultOpen = true,
    /** Controlled open state. */
    open = undefined,
    /** Callback when open state changes (controlled mode). */
    onOpenChange = undefined,
    /** Callback after the sidebar finishes its open or close transition. */
    onOpenChangeComplete = undefined,
    /** Sidebar layout variant. */
    variant = KUMO_SIDEBAR_DEFAULT_VARIANTS.variant,
    /** Which side the sidebar is on. */
    side = KUMO_SIDEBAR_DEFAULT_VARIANTS.side,
    /** Collapse behaviour. */
    collapsible = KUMO_SIDEBAR_DEFAULT_VARIANTS.collapsible,
    /** Enable drag-to-resize on the sidebar edge. */
    resizable = false,
    /** Initial width in pixels when resizable. */
    defaultWidth = DEFAULT_WIDTH_PX,
    /** Minimum width in pixels when resizing. */
    minWidth = MIN_WIDTH_PX,
    /** Maximum width in pixels when resizing. */
    maxWidth = MAX_WIDTH_PX,
    /** Callback when width changes during resize. */
    onWidthChange = undefined,
    /** Keep the collapsed sidebar absolutely positioned inside a bounded parent. */
    contained = false,
    /** Hover/focus on a collapsed sidebar temporarily expands it. */
    peekable = false,
    /** Duration of the expand/collapse animation in ms. */
    animationDuration = SIDEBAR_ANIMATION_DURATION_MS,
    /** Viewport width below which the sidebar renders as a mobile sheet. */
    mobileBreakpoint = MOBILE_BREAKPOINT,
    /** Content — typically `<Sidebar>` plus main content. */
    children,
    /** Additional CSS classes for the wrapper div. */
    class: klass = undefined,
    className = undefined,
    /** Inline styles for the wrapper div. */
    style = undefined,
    ...rest
  } = $props();

  // ---------------------------------------------------------------- mobile ---
  // Upstream uses `useSyncExternalStore` over `matchMedia`. In Svelte the
  // idiomatic equivalent is a `$state` snapshot kept in sync by an effect.
  let isMobile = $state(false);

  $effect(() => {
    if (typeof window === 'undefined' || !window.matchMedia) return;
    const mql = window.matchMedia(`(max-width: ${mobileBreakpoint - 1}px)`);
    const update = () => {
      isMobile = mql.matches;
    };
    update();
    mql.addEventListener('change', update);
    return () => mql.removeEventListener('change', update);
  });

  // ----------------------------------------------------------------- state ---
  let innerOpen = $state(defaultOpen);
  let openMobileState = $state(false);
  let widthState = $state(defaultWidth);
  let isResizing = $state(false);
  let isPeeking = $state(false);

  // Controlled mode: when `open` is provided, it wins.
  const open$ = $derived(open !== undefined ? open : innerOpen);

  // When controlled, mobile mirrors the same prop (upstream behaviour).
  const openMobile = $derived(
    isMobile && open !== undefined ? open : openMobileState
  );

  function setOpen(next) {
    const value = typeof next === 'function' ? next(open$) : next;
    onOpenChange?.(value);
    innerOpen = value;
  }

  function setOpenMobile(next) {
    openMobileState = next;
    // In controlled mode on mobile, notify the consumer.
    if (isMobile && open !== undefined) {
      onOpenChange?.(next);
    }
  }

  function setWidth(newWidth) {
    const clamped = Math.min(maxWidth, Math.max(minWidth, newWidth));
    widthState = clamped;
    onWidthChange?.(clamped);
  }

  function toggleSidebar() {
    if (isMobile) {
      setOpenMobile(!openMobile);
    } else {
      isPeeking = false;
      setOpen((prev) => !prev);
    }
  }

  function startPeek() {
    if (peekable && !open$ && !isMobile) {
      isPeeking = true;
    }
  }

  function stopPeek() {
    isPeeking = false;
  }

  const state = $derived(
    isPeeking ? 'peeking' : open$ ? 'expanded' : 'collapsed'
  );

  const sidebarWidthValue = $derived(
    resizable ? `${widthState}px` : SIDEBAR_WIDTH
  );

  // ------------------------------------------------------------ item scroll ---
  // Registry of tagged nav items keyed by `itemId`. `Sidebar.SlidingViews` can
  // mount several viewports at once, so the OWNING viewport is resolved by
  // walking up from the registered element instead of querying a single one.
  const items = new Map();

  function registerItem(id, node) {
    if (node) items.set(id, node);
    else items.delete(id);
  }

  function scrollToItem(id, options = {}) {
    const { align = 'auto', behavior = 'auto' } = options;
    const target = items.get(id);
    if (!target) return;
    const viewport = target.closest('[data-sidebar="viewport"]');
    if (!viewport) return;

    // Manual scrollTop assignment avoids `scrollIntoView`, which walks the
    // ancestor chain and scrolls the document too.
    const targetRect = target.getBoundingClientRect();
    const viewportRect = viewport.getBoundingClientRect();
    const viewportScaleY =
      viewport.offsetHeight > 0 && viewportRect.height > 0
        ? viewportRect.height / viewport.offsetHeight
        : 1;
    const itemScrollOffset =
      (targetRect.top - viewportRect.top) / viewportScaleY + viewport.scrollTop;

    let desired;
    if (align === 'center') {
      desired =
        itemScrollOffset - (viewport.clientHeight - target.offsetHeight) / 2;
    } else if (align === 'end') {
      desired =
        itemScrollOffset - (viewport.clientHeight - target.offsetHeight);
    } else if (align === 'auto') {
      const itemBottom = itemScrollOffset + target.offsetHeight;
      const viewBottom = viewport.scrollTop + viewport.clientHeight;
      if (itemScrollOffset < viewport.scrollTop) {
        desired = itemScrollOffset;
      } else if (itemBottom > viewBottom) {
        desired = itemBottom - viewport.clientHeight;
      } else {
        return;
      }
    } else {
      desired = itemScrollOffset;
    }

    const clamped = Math.max(
      0,
      Math.min(desired, viewport.scrollHeight - viewport.clientHeight)
    );
    const reducedMotion =
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    viewport.scrollTo({
      top: clamped,
      behavior: reducedMotion ? 'auto' : behavior,
    });
  }

  function scrollItemIntoView(id, options = {}) {
    const target = items.get(id);
    if (!target) return;
    const viewport = target.closest('[data-sidebar="viewport"]');
    if (!viewport) return;

    const targetRect = target.getBoundingClientRect();
    const viewportRect = viewport.getBoundingClientRect();
    if (
      targetRect.top >= viewportRect.top &&
      targetRect.bottom <= viewportRect.bottom
    ) {
      return;
    }
    scrollToItem(id, options);
  }

  // ------------------------------------------------- transition completion ---
  // Upstream `useOpenChangeComplete`: fires `onOpenChangeComplete` once the
  // width/transform transition settles, with a timeout fallback.
  let pendingOpen;
  let completeTimer = null;
  let prevOpen = open$;
  let prevActive = false;

  function clearCompleteTimer() {
    if (completeTimer !== null) {
      clearTimeout(completeTimer);
      completeTimer = null;
    }
  }

  function complete() {
    if (pendingOpen === undefined) return;
    const value = pendingOpen;
    pendingOpen = undefined;
    clearCompleteTimer();
    onOpenChangeComplete?.(value);
  }

  $effect(() => {
    const current = isMobile ? openMobile : open$;
    const active = Boolean(onOpenChangeComplete);
    const wasActive = prevActive;
    const changed = prevOpen !== current;
    prevOpen = current;
    prevActive = active;

    if (!active) {
      pendingOpen = undefined;
      clearCompleteTimer();
      return;
    }
    if (!wasActive || !changed) return;

    pendingOpen = current;
    const reduced =
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (animationDuration === 0 || reduced) {
      complete();
      return;
    }
    clearCompleteTimer();
    completeTimer = setTimeout(
      complete,
      animationDuration + TRANSITION_FALLBACK_GRACE_MS
    );
  });

  onDestroy(clearCompleteTimer);

  const transitionProperty = $derived(isMobile ? 'transform' : 'width');

  function handleTransitionEnd(event) {
    const target = event.target;
    if (!(target instanceof HTMLElement)) return;
    if (
      target.closest('[data-sidebar-wrapper]') === event.currentTarget &&
      target.dataset.sidebar === 'sidebar' &&
      event.propertyName === transitionProperty
    ) {
      complete();
    }
  }

  // ---------------------------------------------------------------- context ---
  // Stable object whose members are getters, so templates stay reactive and the
  // context identity never changes (upstream `useMemo`).
  const context = {
    get state() {
      return state;
    },
    get open() {
      return open$;
    },
    setOpen,
    get openMobile() {
      return openMobile;
    },
    setOpenMobile,
    get isMobile() {
      return isMobile;
    },
    toggleSidebar,
    get variant() {
      return variant;
    },
    get side() {
      return side;
    },
    get collapsible() {
      return collapsible;
    },
    get width() {
      return widthState;
    },
    get resizable() {
      return resizable;
    },
    get minWidth() {
      return minWidth;
    },
    get maxWidth() {
      return maxWidth;
    },
    get isResizing() {
      return isResizing;
    },
    setIsResizing(value) {
      isResizing = value;
    },
    setWidth,
    get isPeeking() {
      return isPeeking;
    },
    get peekable() {
      return peekable;
    },
    startPeek,
    stopPeek,
    get contained() {
      return contained;
    },
    get animationDuration() {
      return animationDuration;
    },
    registerItem,
    scrollToItem,
    scrollItemIntoView,
  };

  setContext(SIDEBAR_CONTEXT_KEY, context);

  const wrapperStyle = $derived(
    [
      `--sidebar-width: ${sidebarWidthValue}`,
      `--sidebar-width-icon: ${SIDEBAR_WIDTH_ICON}`,
      `--sidebar-animation-duration: ${animationDuration}ms`,
      `--sidebar-easing: ${SIDEBAR_EASING}`,
      style ?? '',
    ]
      .filter(Boolean)
      .join('; ')
  );
</script>

<div
  {...rest}
  data-sidebar-wrapper=""
  data-state={state}
  data-side={side}
  ontransitionend={handleTransitionEnd}
  style={wrapperStyle}
  class={cn(
    'group/sidebar-wrapper relative isolate flex w-full [--sidebar-active-bg:var(--color-kumo-tint)] [--sidebar-bg:var(--color-kumo-base)]',
    !contained && !isMobile && 'min-h-svh',
    'has-data-[variant=inset]:bg-kumo-recessed',
    isResizing && 'select-none',
    klass,
    className
  )}
>
  {@render children?.()}
</div>
