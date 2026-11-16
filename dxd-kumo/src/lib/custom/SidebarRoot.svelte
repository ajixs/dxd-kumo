<script>
  import { cn } from '../../utils/cn.js';
  import { useSidebar } from './sidebar-context.svelte.js';
  import { FOCUSABLE_SELECTOR, SIDEBAR_WIDTH_ICON } from './sidebar-variants.js';

  /**
   * Main sidebar container. Renders as `<aside>` on desktop, modal sidebar
   * sheet on mobile. Must be used inside `Sidebar.Provider`.
   *
   * @example
   * ```svelte
   * <Sidebar.Provider>
   *   <Sidebar>
   *     <Sidebar.Header>…</Sidebar.Header>
   *     <Sidebar.Content>…</Sidebar.Content>
   *     <Sidebar.Footer>…</Sidebar.Footer>
   *   </Sidebar>
   * </Sidebar.Provider>
   * ```
   */
  let {
    /** Additional CSS classes for the inner content container. */
    contentClassName = undefined,
    children,
    /** Expand the mobile sheet to the full viewport width. */
    fullScreenOnMobile = false,
    /** Additional CSS classes for the sidebar element. */
    class: klass = undefined,
    className = undefined,
    ...rest
  } = $props();

  const sidebar = useSidebar();

  // NOTE: read the context through properties, never destructure — the context
  // object exposes getters over the provider's `$state`.
  const state = $derived(sidebar.state);
  const open = $derived(sidebar.open);
  const isMobile = $derived(sidebar.isMobile);
  const openMobile = $derived(sidebar.openMobile);
  const side = $derived(sidebar.side);
  const variant = $derived(sidebar.variant);
  const collapsible = $derived(sidebar.collapsible);
  const isResizing = $derived(sidebar.isResizing);
  const resizable = $derived(sidebar.resizable);
  const width = $derived(sidebar.width);
  const isPeeking = $derived(sidebar.isPeeking);
  const contained = $derived(sidebar.contained);

  // ------------------------------------------------------------- mobile a11y ---
  let mobileNode = $state(null);
  let triggerEl = null;
  let shouldRestoreFocus = false;
  let pointerInPeekZone = false;

  // `inert` must be set imperatively: it is not reliably applied as a JSX/attr
  // prop on first mount, and a stale value traps or leaks focus.
  $effect(() => {
    if (!mobileNode) return;
    if (!openMobile) mobileNode.setAttribute('inert', '');
    else mobileNode.removeAttribute('inert');
  });

  // Escape closes the mobile sheet.
  $effect(() => {
    if (!isMobile || !openMobile) return;
    const onKeyDown = (event) => {
      if (event.key === 'Escape') {
        shouldRestoreFocus = true;
        sidebar.setOpenMobile(false);
      }
    };
    document.addEventListener('keydown', onKeyDown);
    return () => document.removeEventListener('keydown', onKeyDown);
  });

  // Move focus into the sheet on open, return it to the opener on close.
  $effect(() => {
    if (!isMobile) return;
    if (openMobile) {
      triggerEl = document.activeElement;
      shouldRestoreFocus = false;
      const raf = requestAnimationFrame(() => {
        const first = mobileNode?.querySelector(FOCUSABLE_SELECTOR);
        (first ?? mobileNode)?.focus();
      });
      return () => cancelAnimationFrame(raf);
    } else if (shouldRestoreFocus && triggerEl instanceof HTMLElement) {
      triggerEl.focus();
      shouldRestoreFocus = false;
      triggerEl = null;
    }
  });

  // ---------------------------------------------------------------- peeking ---
  // Upstream splits `children` into Footer and non-Footer so the footer sits
  // outside the peek zone. A Svelte snippet cannot be introspected, so the same
  // result is achieved by filtering pointer events on the container instead.
  let containerEl = $state(null);

  function pointerInsideFooter(event) {
    const footer = containerEl?.querySelector('[data-sidebar="footer"]');
    return Boolean(footer && event.target instanceof Node && footer.contains(event.target));
  }

  function handlePeekOver(event) {
    if (pointerInsideFooter(event)) {
      pointerInPeekZone = false;
      sidebar.stopPeek();
      return;
    }
    pointerInPeekZone = true;
    sidebar.startPeek();
  }

  function handlePeekLeave() {
    pointerInPeekZone = false;
    sidebar.stopPeek();
  }

  function handlePeekBlur(event) {
    if (
      !event.currentTarget.contains(event.relatedTarget) &&
      !pointerInPeekZone
    ) {
      sidebar.stopPeek();
    }
  }

  // ------------------------------------------------------------- dimensions ---
  const collapsedWidth = $derived(
    collapsible === 'icon' ? SIDEBAR_WIDTH_ICON : '0px'
  );
  const expandedWidth = $derived(
    resizable ? `${width}px` : 'var(--sidebar-width)'
  );
  const railWidth = $derived(open ? expandedWidth : collapsedWidth);

  const contentExpanded = $derived(open || isPeeking);
  const contentWidth = $derived(
    contentExpanded ? expandedWidth : collapsedWidth
  );

  const borderClasses = $derived(
    variant === 'sidebar'
      ? side === 'left'
        ? 'border-r border-kumo-line'
        : 'border-l border-kumo-line'
      : variant === 'floating'
        ? 'border border-kumo-line'
        : ''
  );
</script>

{#if collapsible === 'none'}
  <aside
    {...rest}
    data-state="expanded"
    data-side={side}
    data-variant={variant}
    data-sidebar="sidebar"
    style="width: var(--sidebar-width); min-width: var(--sidebar-width); max-width: var(--sidebar-width);"
    class={cn(
      'relative flex h-full shrink-0 grow-0 flex-col overflow-hidden bg-(--sidebar-bg) text-kumo-default',
      variant === 'sidebar' &&
        (side === 'left'
          ? 'border-r border-kumo-line'
          : 'border-l border-kumo-line'),
      variant === 'floating' &&
        'm-2 rounded-lg border border-kumo-line shadow-lg',
      klass,
      className
    )}
  >
    {@render children?.()}
  </aside>
{:else if isMobile}
  <!-- Backdrop — click to close -->
  <div
    data-sidebar-backdrop=""
    class={cn(
      contained ? 'absolute inset-0 z-40 bg-kumo-recessed' : 'fixed inset-0 z-40 bg-kumo-recessed',
      'transition-opacity duration-(--sidebar-animation-duration) ease-(--sidebar-easing)',
      'motion-reduce:transition-none',
      openMobile && !fullScreenOnMobile ? 'opacity-80' : 'pointer-events-none opacity-0'
    )}
    onclick={() => {
      shouldRestoreFocus = true;
      sidebar.setOpenMobile(false);
    }}
    aria-hidden="true"
  ></div>

  <!-- Mobile sidebar — navigation landmark with focus management -->
  <nav
    {...rest}
    bind:this={mobileNode}
    tabindex="-1"
    aria-label="Navigation"
    aria-hidden={!openMobile}
    data-state={openMobile ? 'expanded' : 'collapsed'}
    data-side={side}
    data-variant={variant}
    data-collapsible={collapsible}
    data-sidebar="sidebar"
    data-mobile="true"
    class={cn(
      'group/sidebar inset-y-0 z-50 flex flex-col overflow-hidden',
      contained ? 'absolute' : 'fixed',
      fullScreenOnMobile ? 'w-full' : 'w-(--sidebar-width)',
      'bg-(--sidebar-bg) text-kumo-default',
      // No border when full-screen — there is no adjacent content to divide.
      !fullScreenOnMobile && 'border-r border-kumo-line',
      'transition-transform duration-(--sidebar-animation-duration) ease-(--sidebar-easing)',
      'motion-reduce:transition-none',
      side === 'left' && 'left-0',
      side === 'right' && 'right-0',
      side === 'left' && (openMobile ? 'translate-x-0' : '-translate-x-full'),
      side === 'right' && (openMobile ? 'translate-x-0' : 'translate-x-full'),
      klass,
      className
    )}
  >
    {@render children?.()}
  </nav>
{:else}
  <!-- Desktop two-layer architecture:
       Rail — the <aside> whose width drives layout (stays collapsed during peek).
       Content container — holds the real content, can overlay while peeking. -->
  <aside
    {...rest}
    data-state={state}
    data-side={side}
    data-variant={variant}
    data-collapsible={collapsible}
    data-sidebar="sidebar"
    style="width: {railWidth};"
    class={cn(
      'group/sidebar relative h-full shrink-0 grow-0',
      // Allow the content container to overlay while peeking.
      'overflow-visible',
      'transition-[width] duration-(--sidebar-animation-duration) ease-(--sidebar-easing)',
      'motion-reduce:transition-none',
      isResizing && 'transition-none!',
      variant === 'floating' && 'm-2 rounded-lg shadow-lg',
      klass,
      className
    )}
  >
    <div
      bind:this={containerEl}
      data-sidebar="content-container"
      style="width: {contentWidth};"
      class={cn(
        'flex h-full flex-col',
        'min-w-0 overflow-hidden whitespace-nowrap',
        'bg-(--sidebar-bg) text-kumo-default',
        borderClasses,
        'transition-[width] duration-(--sidebar-animation-duration) ease-(--sidebar-easing)',
        'motion-reduce:transition-none',
        isResizing && 'transition-none!',
        !open &&
          cn(
            contained ? 'absolute' : 'fixed',
            'inset-y-0 z-40',
            side === 'left' && 'left-0',
            side === 'right' && 'right-0'
          ),
        open && 'relative',
        contentClassName
      )}
      onmouseover={handlePeekOver}
      onmouseleave={handlePeekLeave}
      onfocusin={sidebar.startPeek}
      onfocusout={handlePeekBlur}
    >
      {@render children?.()}
    </div>
  </aside>
{/if}
