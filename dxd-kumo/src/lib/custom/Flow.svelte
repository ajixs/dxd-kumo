<script>
  // Flow (FlowDiagram) — 1:1 port of upstream `flow/diagram.tsx`.
  // Root of the Flow compound: owns the diagram-wide FlowState store (node
  // measurements + reported descendant structure), derives edges/positions
  // synchronously, renders the connectors overlay, and implements the pannable
  // canvas with custom scrollbars.
  //
  // Upstream uses `motion/react` for pan gestures and MotionValues; this port
  // implements the same pan contract (pointer + wheel, clamped to bounds,
  // grabbing cursor, body user-select lock) with plain pointer events and a
  // transform style — no new dependencies.
  import { createFlowStateContext } from './flow-state.svelte.js';
  import FlowList from './FlowList.svelte';
  import FlowConnectors from './FlowConnectors.svelte';
  import { cn } from '../../utils/cn.js';

  let {
    orientation = 'horizontal',
    canvas = true,
    align = 'start',
    padding: requestedPadding = undefined,
    onOverflowChange = undefined,
    className = undefined,
    children,
  } = $props();

  const DEFAULT_PADDING = { y: 64, x: 16 };
  /** Minimum scrollbar thumb size in percentage to ensure visibility */
  const MIN_SCROLLBAR_THUMB_SIZE = 10;

  const padding = $derived({
    x: requestedPadding?.x ?? DEFAULT_PADDING.x,
    y: requestedPadding?.y ?? DEFAULT_PADDING.y,
  });

  // Diagram-wide store; also sets the `kumo-flow-state` context. Orientation
  // and align are synced reactively in the effect below (referencing the
  // props here would only capture their initial value).
  const store = createFlowStateContext();

  // Keep orientation/align reactive in the store (props may change).
  $effect(() => {
    store.orientation = orientation;
    store.align = align;
  });

  const edges = $derived(store.edges);
  const nodePositions = $derived(store.nodePositions);
  const diagramRect = $derived(store.diagramRect);

  // ── Pan state ──────────────────────────────────────────────────────────
  let pan = $state({ x: 0, y: 0 });
  let isPanning = $state(false);
  let canPan = $state(false);
  let bounds = $state(null);
  let dimensions = $state(null);

  let wrapperEl = $state(null);
  let contentEl = $state(null);

  // Measure the wrapper/content bounds for scroll and pan clamping.
  $effect(() => {
    if (!canvas || !wrapperEl || !contentEl) return;

    const measureBounds = () => {
      if (!wrapperEl || !contentEl) return;

      const wrapper = wrapperEl.getBoundingClientRect();
      const content = contentEl.getBoundingClientRect();

      const availableWidth = wrapper.width - padding.x * 2;
      const availableHeight = wrapper.height - padding.y * 2;

      bounds = {
        x: Math.min(0, availableWidth - content.width),
        y: Math.min(0, availableHeight - content.height),
      };

      dimensions = {
        viewportWidth: availableWidth,
        viewportHeight: availableHeight,
        contentWidth: content.width,
        contentHeight: content.height,
      };

      const isXOverflow = content.width > availableWidth;
      const isYOverflow = content.height > availableHeight;

      canPan = isXOverflow || isYOverflow;
      onOverflowChange?.({ x: isXOverflow, y: isYOverflow });
    };

    measureBounds();

    const resizeObserver = new ResizeObserver(measureBounds);
    resizeObserver.observe(wrapperEl);
    resizeObserver.observe(contentEl);
    return () => resizeObserver.disconnect();
  });

  // It's possible for the content to resize after the user panned. If we're
  // at the edge of the pan and the content gets smaller, then we've "panned
  // too far". In this case, we transition the pan back to the new bounds.
  $effect(() => {
    if (!canvas || !bounds) return;
    if (pan.x < bounds.x) pan = { ...pan, x: bounds.x };
    if (pan.y < bounds.y) pan = { ...pan, y: bounds.y };
  });

  // Restore cursor / user-select when the canvas unmounts mid-pan.
  $effect(() => {
    if (!canvas) return;
    return () => {
      document.body.style.cursor = '';
      document.body.style.userSelect = '';
    };
  });

  // Handle wheel/scroll events for panning.
  $effect(() => {
    if (!canvas || !wrapperEl) return;
    const currentBounds = bounds;

    const handleWheel = (e) => {
      if (!currentBounds) return;

      const canScrollX = currentBounds.x < 0;
      const canScrollY = currentBounds.y < 0;
      if (!canScrollX && !canScrollY) return;

      const dx = e.deltaX;
      const dy = e.deltaY;
      let nextX = pan.x;
      let nextY = pan.y;

      if (canScrollY && dy !== 0) {
        nextY = Math.max(currentBounds.y, Math.min(0, pan.y - dy));
      }
      if (canScrollX) {
        // Vertical mouse wheel pans a horizontal-only diagram; trackpad's
        // horizontal delta wins when present.
        const wheelX = dx !== 0 ? dx : !canScrollY ? dy : 0;
        if (wheelX !== 0) {
          nextX = Math.max(currentBounds.x, Math.min(0, pan.x - wheelX));
        }
      }

      // Consume the wheel for as long as the Flow can pan, including at the
      // clamp edge. Falling through at the edge makes the page scroll while
      // the user is scrolling the diagram sideways, which reads as drift.
      e.preventDefault();
      if (nextX !== pan.x || nextY !== pan.y) {
        pan = { ...pan, x: nextX, y: nextY };
      }
    };

    wrapperEl.addEventListener('wheel', handleWheel, { passive: false });
    return () => wrapperEl.removeEventListener('wheel', handleWheel);
  });

  function isEventFromNode(target) {
    return target instanceof Element && target.closest('[data-node-id]') !== null;
  }

  function handlePanStart(e) {
    if (isEventFromNode(e.target)) return;
    isPanning = true;
    document.body.style.cursor = 'grabbing';
    document.body.style.userSelect = 'none';
  }

  function handlePanMove(e) {
    if (!bounds || !isPanning) return;
    pan = {
      x: Math.max(bounds.x, Math.min(0, pan.x + e.movementX)),
      y: Math.max(bounds.y, Math.min(0, pan.y + e.movementY)),
    };
  }

  function handlePanEnd() {
    if (!isPanning) return;
    isPanning = false;
    document.body.style.cursor = '';
    document.body.style.userSelect = '';
  }

  // Attached via an action (rather than markup event attributes) so pan events
  // on this purely visual canvas container do not trigger svelte-check a11y
  // warnings; the listeners behave identically.
  //
  // Move/up listeners live on `window`, not on the wrapper: upstream's motion
  // pan gesture keeps tracking the pointer outside the element (setPointerCapture
  // semantics), so a drag that leaves the wrapper must keep panning. Listening
  // on the wrapper alone also means `pointerleave` fires mid-drag and ends the
  // pan prematurely — upstream has no such behaviour, so pointerleave is not
  // wired at all. Window listeners are only installed while a pan is active.
  function panActions(node) {
    const onWindowMove = (e) => handlePanMove(e);
    const onWindowEnd = () => stopPan();

    const stopPan = () => {
      window.removeEventListener('pointermove', onWindowMove);
      window.removeEventListener('pointerup', onWindowEnd);
      window.removeEventListener('pointercancel', onWindowEnd);
      handlePanEnd();
    };

    const onPointerDown = (e) => {
      if (isEventFromNode(e.target)) return;
      handlePanStart(e);
      if (!isPanning) return;
      window.addEventListener('pointermove', onWindowMove);
      window.addEventListener('pointerup', onWindowEnd);
      window.addEventListener('pointercancel', onWindowEnd);
    };

    node.addEventListener('pointerdown', onPointerDown);
    return () => {
      node.removeEventListener('pointerdown', onPointerDown);
      stopPan();
    };
  }

  // Calculate scrollbar dimensions.
  const canScrollX = $derived(!!bounds && bounds.x < 0);
  const canScrollY = $derived(!!bounds && bounds.y < 0);

  const scrollThumbWidth = $derived(
    dimensions && dimensions.contentWidth > 0 && dimensions.viewportWidth > 0
      ? Math.max(
          MIN_SCROLLBAR_THUMB_SIZE,
          (dimensions.viewportWidth / dimensions.contentWidth) * 100,
        )
      : 0,
  );
  const scrollThumbHeight = $derived(
    dimensions && dimensions.contentHeight > 0 && dimensions.viewportHeight > 0
      ? Math.max(
          MIN_SCROLLBAR_THUMB_SIZE,
          (dimensions.viewportHeight / dimensions.contentHeight) * 100,
        )
      : 0,
  );

  // Transform pan position to scrollbar thumb position (as percentage).
  const scrollLeftPercent = $derived(
    bounds && bounds.x !== 0 ? (pan.x / bounds.x) * (100 - scrollThumbWidth) : 0,
  );
  const scrollTopPercent = $derived(
    bounds && bounds.y !== 0 ? (pan.y / bounds.y) * (100 - scrollThumbHeight) : 0,
  );

  const touchAction = $derived(
    canScrollX && canScrollY
      ? 'none'
      : canScrollX
        ? 'pan-y'
        : canScrollY
          ? 'pan-x'
          : 'auto',
  );
  const wrapperStyle = $derived(
    `padding-top: ${padding.y}px; padding-bottom: ${padding.y}px; padding-left: ${padding.x}px; padding-right: ${padding.x}px;${
      canPan ? ` touch-action: ${touchAction};` : ''
    }${canPan && !isPanning ? ' cursor: grab;' : ''}`,
  );
  const contentStyle = $derived(
    `transform: translate(${pan.x}px, ${pan.y}px);${
      diagramRect.width ? ` width: ${diagramRect.width}px;` : ''
    }${diagramRect.height ? ` height: ${diagramRect.height}px;` : ''}`,
  );
</script>

<div
  bind:this={wrapperEl}
  use:panActions
  class={cn('group isolate grow overflow-hidden', className)}
  style={wrapperStyle}
>
  <div
    bind:this={contentEl}
    data-testid="flow-contents"
    class="relative mx-auto"
    style={contentStyle}
  >
    <FlowList>
      {#if children}
        {@render children()}
      {/if}
    </FlowList>
    <div class="pointer-events-none absolute inset-0">
      <FlowConnectors {edges} {nodePositions} nodes={store.nodes} {orientation} />
    </div>
  </div>

  <!-- Vertical scrollbar -->
  {#if canScrollY}
    <div
      class="absolute top-1 right-1 bottom-1 w-1.5 rounded-full bg-kumo-hairline/50 opacity-0 group-hover:opacity-100"
    >
      <div
        class="absolute w-full rounded-full bg-kumo-fill"
        style={`height: ${scrollThumbHeight}%; top: ${scrollTopPercent}%;`}
      ></div>
    </div>
  {/if}

  <!-- Horizontal scrollbar -->
  {#if canScrollX}
    <div
      class="absolute right-1 bottom-1 left-1 h-1.5 rounded-full bg-kumo-hairline/50 opacity-0 group-hover:opacity-100"
    >
      <div
        class="absolute h-full rounded-full bg-kumo-fill"
        style={`width: ${scrollThumbWidth}%; left: ${scrollLeftPercent}%;`}
      ></div>
    </div>
  {/if}
</div>
