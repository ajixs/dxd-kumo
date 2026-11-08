<script>
  // ComboboxContent — 1:1 port of upstream Combobox.Content
  // (combobox.tsx:202-270). Portal + Positioner + Popup are merged because
  // bits-ui Content already covers both (PopperLayer).
  //
  // POSITIONING WORKAROUND (bits-ui 2.20.3): Combobox.Trigger does not register
  // a triggerNode with FloatingRoot, so isPositioned stays false and the wrapper sits
  // at translate(0,-200%). We compute the position from the registered anchor and write it
  // to the floating wrapper. The library rewrites the style attribute reactively, so
  // the correction is kept alive via MutationObserver (not rAF — rAF dies when the tab
  // is not visible), plus a periodic setTimeout for scroll/resize.
  import { Combobox as BitsCombobox } from 'bits-ui';
  import { getContext } from 'svelte';
  import { cn } from '../../utils/cn.js';

  let {
    children,
    class: klass = '',
    className = '',
    align = 'start',
    side = 'bottom',
    sideOffset = 4,
    alignOffset = undefined,
    container = undefined,
    anchor = undefined,
    avoidCollisions = undefined,
    collisionBoundary = undefined,
    collisionPadding = undefined,
    sticky = undefined,
    hideWhenDetached = undefined,
    strategy = undefined,
    updatePositionStrategy = undefined,
    ...rest
  } = $props();

  const ctxRoot = getContext('kumo-combobox') ?? {};
  const resolvedAnchor = $derived(anchor ?? ctxRoot.anchorEl ?? undefined);

  // Global re-placer registry: one module-level interval that calls every
  // open popup's place(). Robust against Svelte effect cleanup/restart.
  const placers = new Set();
  let keepalive = 0;
  const registerPlacer = (fn) => {
    placers.add(fn);
    if (!keepalive) keepalive = window.setInterval(() => placers.forEach((f) => f()), 200);
  };
  const unregisterPlacer = (fn) => {
    placers.delete(fn);
    if (!placers.size && keepalive) {
      window.clearInterval(keepalive);
      keepalive = 0;
    }
  };

  // The anchor is looked up again every time: the trigger element can be replaced on re-render,
  // so a stored element reference can go stale (isConnected=false) OR
  // point to an old element that is still connected. The current-root DOM marker always
  // wins; the stored anchor is only a fallback.
  const findAnchor = () => {
    const rootId = ctxRoot.id;
    if (rootId) {
      const el =
        // trigger-input wrapper (full-width input, not the caret button)
        document.querySelector(`[data-kumo-cb-root="${rootId}"][data-kumo-part="trigger-input"]`) ??
        // multiple-with-input container (chips + inline input)
        document.querySelector(`[data-kumo-cb-root="${rootId}"][data-kumo-part="trigger-multiple"]`) ??
        // generic trigger button
        document.querySelector(`[data-kumo-cb-root="${rootId}"][data-kumo-part="trigger"]`) ??
        // caret/fallback anchor element
        document.querySelector(`[data-kumo-cb-root="${rootId}"]`);
      if (el?.isConnected) return el;
    }
    return resolvedAnchor?.isConnected ? resolvedAnchor : undefined;
  };

  const classes = $derived(
    cn(
      'flex flex-col',
      'max-h-[min(var(--bits-floating-available-height),24rem)] max-w-(--bits-floating-available-width) py-1.5',
      'bg-kumo-base text-kumo-default',
      'rounded-lg shadow-lg ring ring-kumo-line',
      klass,
      className,
    ),
  );

  let contentEl = $state(null);

  $effect(() => {
    const el = contentEl;
    if (!el) return;

    let applying = false;
    let timer = 0;
    let observer = null;

    const place = () => {
      const anchorEl = findAnchor();
      const wrap = el.closest('[data-bits-floating-content-wrapper]');
      if (!wrap || !anchorEl || !anchorEl.isConnected) return;
      const r = anchorEl.getBoundingClientRect();
      if (!r.width && !r.height) return;
      applying = true;
      const x = Math.round(align === 'end' ? r.right - wrap.offsetWidth : r.left);
      const h = wrap.offsetHeight;
      const vh = window.innerHeight;
      let y = Math.round(r.bottom + (sideOffset ?? 0));
      let placedAbove = false;
      const above = Math.round(r.top - h - (sideOffset ?? 0));
      if (y + h > vh - 8 && above > 8) {
        y = above;
        placedAbove = true;
      }
      const s = wrap.style;
      s.setProperty('position', 'fixed', 'important');
      s.setProperty('left', '0px', 'important');
      s.setProperty('top', '0px', 'important');
      s.setProperty('transform', `translate(${x}px, ${y}px)`, 'important');
      s.setProperty('--bits-floating-anchor-width', `${r.width}px`, 'important');
      s.setProperty('--bits-floating-available-width', `${Math.max(0, window.innerWidth - x - 8)}px`, 'important');
      // Popup vertical space follows the active side: bottom = vh - y, top = y.
      s.setProperty(
        '--bits-floating-available-height',
        `${placedAbove ? Math.max(120, y - 8) : Math.max(120, vh - y - 8)}px`,
        'important',
      );
      applying = false;
      el.dataset.kumoCbPlace = String(Date.now());
    };

    const attach = () => {
      const wrap = el.closest('[data-bits-floating-content-wrapper]');
      if (!wrap) return false;
      place();
      observer?.disconnect();
      observer = new MutationObserver(() => {
        if (!applying) place();
      });
      observer.observe(wrap, { attributes: true, attributeFilter: ['style', 'class', 'data-state'] });
      // keepalive: the anchor rect changes (scroll/layout) without a style mutation —
      // re-place periodically while the popup is open (rAF dies when the tab is hidden).
      if (timer) window.clearInterval(timer);
      timer = window.setInterval(place, 200);
      return true;
    };

    // frame-step until the portal wrapper is available (without rAF)
    let tries = 0;
    const step = () => {
      if (attach() || ++tries > 40) return;
      timer = window.setTimeout(step, 16);
    };
    step();

    // Keepalive must not hang off the effect lifecycle: Svelte may call
    // cleanup when another dependency reruns and the interval never restarts
    // (step() is finished). Register the re-placer into the module's global registry;
    // the popup registers on mount and unregisters on unmount.
    registerPlacer(place);
    observer = new MutationObserver(() => {
      if (!applying) place();
    });
    observer.observe(document.documentElement, { attributes: true, attributeFilter: ['style', 'class'] });

    return () => {
      unregisterPlacer(place);
      window.clearInterval(timer);
      observer?.disconnect();
    };
  });
</script>

<BitsCombobox.Portal to={container}>
  <BitsCombobox.Content
    bind:ref={contentEl}
    {align}
    {sideOffset}
    {alignOffset}
    {side}
    {avoidCollisions}
    {collisionBoundary}
    {collisionPadding}
    {sticky}
    {hideWhenDetached}
    {strategy}
    {updatePositionStrategy}
    customAnchor={resolvedAnchor}
    class={classes}
    data-kumo-component="Combobox"
    data-kumo-part="popup"
    style="min-width: var(--bits-floating-anchor-width);"
    {...rest}
  >
    {#if children}
      {@render children()}
    {/if}
  </BitsCombobox.Content>
</BitsCombobox.Portal>
