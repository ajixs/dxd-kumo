<script>
  import { tick } from 'svelte';
  import { Tabs as BitsTabs } from 'bits-ui';
  import { cn } from '../../utils/cn.js';
  import TabsIndicator from './TabsIndicator.svelte';
  import TabsContent from './TabsContent.svelte';
  import { tabsVariants, KUMO_TABS_DEFAULT_VARIANTS } from './tabs-variants.js';

  /**
   * Tabs component — 1:1 port of the upstream single-component `Tabs`.
   * Built on bits-ui Tabs primitives with an animated active indicator,
   * horizontal overflow scroll-fade + drag-to-scroll + edge scroll buttons.
   *
   * The bits-ui compound parts stay exposed through `Tabs.List` /
   * `Tabs.Trigger` / `Tabs.Content` for advanced composition.
   */
  let {
    tabs = undefined,
    children,
    value = $bindable(undefined),
    selectedValue = undefined,
    onValueChange = undefined,
    activateOnFocus = undefined,
    className = undefined,
    class: klass = undefined,
    listClassName = undefined,
    indicatorClassName = undefined,
    labels = undefined,
    variant = KUMO_TABS_DEFAULT_VARIANTS.variant,
    size = KUMO_TABS_DEFAULT_VARIANTS.size,
    ...rest
  } = $props();

  const labelsResolved = $derived({
    scrollStart: 'Scroll tabs left',
    scrollEnd: 'Scroll tabs right',
    ...labels,
  });

  const v = $derived(variant);
  const s = $derived(size);
  const isSegmented = $derived(v === 'segmented');
  const isUnderline = $derived(v === 'underline');
  const isSm = $derived(s === 'sm');

  const items = $derived(tabs ?? []);
  // Controlled iff the parent supplied `value` up front — snapshot it, do not
  // derive it. Uncontrolled selection assigns the bindable, so a derived check
  // would flip to "controlled" and could fight the bits-ui internal write.
  // svelte-ignore state_referenced_locally
  const isControlled = value !== undefined;
  // Same controlled contract as Collapsible: the callback requests a change,
  // but the rendered state stays owned by the parent until it sends a new
  // `value`. Bits UI writes optimistically into the bindable, so reconcile
  // through a writable derived after tick().
  let innerValue = $state(selectedValue ?? items[0]?.value ?? '');
  const rootValue = $derived(isControlled ? value : innerValue);
  // Writable state for the bits-ui bind. The $effect below keeps it in sync
  // with rootValue so a controlled parent can force the rendered value.
  let primitiveValue = $state(rootValue);

  $effect(() => {
    primitiveValue = rootValue;
  });

  const vClasses = $derived(tabsVariants({ variant: v, size: s }));

  // ─── Overflow detection ──────────────────────────────────────────
  let listNode = $state(null);
  let overflowState = $state({ isOverflowing: false, canScrollStart: false, canScrollEnd: false });
  const overflowWatchKey = $derived(items.map((item) => item.value).join('|'));

  function measureOverflow() {
    const el = listNode;
    if (!el) return;
    const maxScrollLeft = Math.max(0, el.scrollWidth - el.clientWidth);
    const scrollLeft = Math.min(Math.max(0, el.scrollLeft), maxScrollLeft);
    const next = {
      isOverflowing: maxScrollLeft > 1,
      canScrollStart: scrollLeft > 1,
      canScrollEnd: maxScrollLeft - scrollLeft > 1,
    };
    if (
      overflowState.isOverflowing !== next.isOverflowing ||
      overflowState.canScrollStart !== next.canScrollStart ||
      overflowState.canScrollEnd !== next.canScrollEnd
    ) {
      overflowState = next;
    }
  }

  $effect(() => {
    // re-check whenever the tab set changes
    overflowWatchKey;
    const el = listNode;
    if (!el) return;
    measureOverflow();
    const ro = new ResizeObserver(measureOverflow);
    ro.observe(el);
    const mo = new MutationObserver(measureOverflow);
    mo.observe(el, { childList: true, characterData: true, subtree: true });
    el.addEventListener('scroll', measureOverflow, { passive: true });
    return () => {
      ro.disconnect();
      mo.disconnect();
      el.removeEventListener('scroll', measureOverflow);
    };
  });

  // ─── Horizontal drag-to-scroll ───────────────────────────────────
  let dragState = $state(null);
  let shouldSuppressClick = false;

  function onPointerDownCapture(event) {
    const el = listNode;
    if (!el || !overflowState.isOverflowing) return;
    if (event.pointerType !== 'mouse' || event.button !== 0) return;
    dragState = {
      pointerId: event.pointerId,
      startX: event.clientX,
      scrollLeft: el.scrollLeft,
      dragging: false,
    };
    shouldSuppressClick = false;
  }

  function onPointerMoveCapture(event) {
    const el = listNode;
    const state = dragState;
    if (!el || !state || state.pointerId !== event.pointerId) return;
    const movementX = event.clientX - state.startX;
    if (!state.dragging) {
      if (Math.abs(movementX) <= 3) return;
      dragState = { ...state, dragging: true };
      shouldSuppressClick = true;
      el.setPointerCapture(event.pointerId);
    }
    event.preventDefault();
    el.scrollLeft = state.scrollLeft - movementX;
  }

  function onPointerUpCapture(event) {
    const el = listNode;
    const state = dragState;
    if (!el || !state || state.pointerId !== event.pointerId) return;
    dragState = null;
    if (el.hasPointerCapture(event.pointerId)) {
      el.releasePointerCapture(event.pointerId);
    }
    if (shouldSuppressClick) {
      window.setTimeout(() => {
        shouldSuppressClick = false;
      }, 0);
    }
  }

  function onPointerCancelCapture(event) {
    const el = listNode;
    const state = dragState;
    if (!el || !state || state.pointerId !== event.pointerId) return;
    dragState = null;
    if (el.hasPointerCapture(event.pointerId)) {
      el.releasePointerCapture(event.pointerId);
    }
  }

  function onClickCapture(event) {
    if (!shouldSuppressClick) return;
    event.preventDefault();
    event.stopPropagation();
    shouldSuppressClick = false;
  }

  // ─── Scroll buttons ──────────────────────────────────────────────
  function getTabsScrollSize(containerWidth, tabEls) {
    let totalWidth = 0;
    for (const tab of tabEls) {
      const tabWidth = tab.offsetWidth;
      if (totalWidth + tabWidth > containerWidth) {
        return totalWidth || containerWidth;
      }
      totalWidth += tabWidth;
    }
    return Math.max(80, Math.floor(containerWidth * 0.8));
  }

  function scrollTabs(direction) {
    const el = listNode;
    if (!el) return;
    const tabEls = Array.from(el.querySelectorAll('[data-kumo-part="tab"]'));
    const distance = getTabsScrollSize(el.clientWidth, tabEls);
    el.scrollBy({
      left: direction === 'start' ? -distance : distance,
      behavior: 'smooth',
    });
  }
</script>

<BitsTabs.Root
  bind:value={primitiveValue}
  onValueChange={(nextValue) => {
    if (isControlled && onValueChange) {
      onValueChange(String(nextValue));
      void tick().then(() => {
        primitiveValue = value;
      });
      return;
    }
    // Uncontrolled/Bound: Update both inner state and the bindable prop
    // so the binding propagates to the parent (Svelte 5)
    value = nextValue;
    innerValue = nextValue;
    onValueChange?.(String(nextValue));
  }}
  activateOnFocus={activateOnFocus}
  data-kumo-component="Tabs"
  data-kumo-part="root"
  class={cn(vClasses.root, className, klass)}
  {...rest}
>
  {#if children}
    {@render children()}
  {:else}
    {#if isSegmented}
      <div class={vClasses.bg} aria-hidden="true"></div>
    {/if}
    <BitsTabs.List
      bind:ref={listNode}
      data-overflowing={overflowState.isOverflowing ? '' : undefined}
      data-overflow-start={overflowState.canScrollStart ? '' : undefined}
      data-overflow-end={overflowState.canScrollEnd ? '' : undefined}
      onpointerdowncapture={onPointerDownCapture}
      onpointermovecapture={onPointerMoveCapture}
      onpointerupcapture={onPointerUpCapture}
      onpointercancelcapture={onPointerCancelCapture}
      onclickcapture={onClickCapture}
      data-kumo-component="Tabs"
      data-kumo-part="list"
      class={cn(
        vClasses.list,
        overflowState.isOverflowing && 'cursor-grab active:cursor-grabbing',
        listClassName,
      )}
    >
      {#snippet children()}
        {#each items as tab (tab.value)}
          <BitsTabs.Trigger
            value={tab.value}
            nativeButton={tab.nativeButton}
            onclick={(e) => {
              // smooth-scroll the clicked tab into view (1:1 upstream);
              // guarded because jsdom lacks Element.scrollIntoView.
              const el = e.currentTarget;
              if (typeof el?.scrollIntoView === 'function') {
                el.scrollIntoView({
                  behavior: 'smooth',
                  block: 'nearest',
                  inline: 'nearest',
                });
              }
            }}
            data-kumo-component="Tabs"
            data-kumo-part="tab"
            class={cn(
              vClasses.tab,
              overflowState.isOverflowing
                ? 'cursor-grab active:cursor-grabbing'
                : 'cursor-pointer',
              tab.className,
            )}
          >
            {tab.label}
          </BitsTabs.Trigger>
        {/each}
        <TabsIndicator
          bind:listNode
          variant={v}
          size={s}
          class={indicatorClassName}
        />
      {/snippet}
    </BitsTabs.List>
    {#if isSegmented}
      {#each [['start', overflowState.canScrollStart], ['end', overflowState.canScrollEnd]] as [side, visible] (side)}
        <button
          type="button"
          data-kumo-component="Tabs"
          data-kumo-part="overflow-control"
          data-side={side}
          aria-label={side === 'start' ? labelsResolved.scrollStart : labelsResolved.scrollEnd}
          aria-hidden={!visible}
          tabindex={visible ? 0 : -1}
          onclick={() => scrollTabs(side)}
          class={cn(
            'absolute inset-y-0 z-3 flex items-center border-0 bg-transparent p-0 transition-opacity duration-150 focus:outline-hidden focus-visible:[&>span]:ring-2 focus-visible:[&>span]:ring-kumo-brand',
            side === 'start'
              ? 'left-0 justify-start bg-linear-to-r'
              : 'right-0 justify-end bg-linear-to-l',
            visible
              ? 'pointer-events-auto opacity-100'
              : 'pointer-events-none opacity-0',
            isSegmented
              ? 'from-kumo-recessed via-kumo-recessed/95 to-transparent'
              : 'from-kumo-base via-kumo-base/95 to-transparent',
            isSegmented ? (isSm ? 'w-8 rounded-md' : 'w-10 rounded-lg') : 'w-8',
          )}
        >
          <span
            class={cn(
              'flex items-center justify-center text-kumo-subtle transition-colors hover:text-kumo-default',
              isSm ? 'size-5' : 'size-6',
              isSegmented ? (isSm ? 'rounded-sm' : 'rounded-md') : 'rounded',
              side === 'start' ? 'ml-1' : 'mr-1',
            )}
          >
            <svg viewBox="0 0 16 16" fill="none" class="size-3.5" aria-hidden="true">
              <path
                d={side === 'start' ? 'M9.25 4.25L5.75 8L9.25 11.75' : 'M6.75 4.25L10.25 8L6.75 11.75'}
                stroke="currentColor"
                stroke-linecap="round"
                stroke-linejoin="round"
                stroke-width="2"
              />
            </svg>
          </span>
        </button>
      {/each}
    {/if}
  {/if}
  {#if !children}
    {#each items as tab (tab.value)}
      <TabsContent value={tab.value}>
        {#if tab.render}
          {@render tab.render()}
        {:else if typeof tab.label === 'function'}
          {@render tab.label()}
        {:else}
          {tab.label}
        {/if}
      </TabsContent>
    {/each}
  {/if}
</BitsTabs.Root>
