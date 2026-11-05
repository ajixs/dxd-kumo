<script>
  import { cn } from '../../utils/cn.js';
  import { tabsVariants } from './tabs-variants.js';

  /**
   * Animated active-tab indicator rendered inside `Tabs.List`.
   *
   * Bits UI has no Tabs.Indicator primitive, so this replicates the Base UI
   * indicator contract with the same CSS custom properties:
   *   --active-tab-width / --active-tab-left / --active-tab-top / --active-tab-height
   * measured from the currently selected `[role=tab]` sibling inside the list.
   */
  let {
    class: klass = '',
    className = undefined,
    variant = 'segmented',
    size = 'base',
    listNode = $bindable(null),
    ...rest
  } = $props();

  const classes = $derived(cn(tabsVariants({ variant, size }).indicator, klass, className));

  let activeTabWidth = $state('0px');
  let activeTabLeft = $state('0px');
  let activeTabTop = $state('0px');
  let activeTabHeight = $state('0px');
  // Upstream keeps the indicator `hidden` until it has been measured, so the
  // first paint cannot flash a zero-sized pill that then animates outward.
  let isMeasured = $state(false);

  function measure() {
    const list = listNode;
    if (!list) return;
    const active = list.querySelector('[role="tab"][aria-selected="true"], [data-kumo-part="tab"][data-state="active"]');
    if (!active) return;
    const listRect = list.getBoundingClientRect();
    const rect = active.getBoundingClientRect();
    if (rect.width <= 0) return;
    activeTabWidth = `${rect.width}px`;
    activeTabLeft = `${rect.left - listRect.left + list.scrollLeft}px`;
    activeTabTop = `${rect.top - listRect.top}px`;
    activeTabHeight = `${rect.height}px`;
    isMeasured = true;
  }

  let rafId = 0;
  function scheduleMeasure() {
    // Always measure synchronously so state updates land even when rAF is
    // paused (background tab / headless). rAF only refines afterwards.
    measure();
    if (typeof requestAnimationFrame !== 'function') return;
    cancelAnimationFrame(rafId);
    rafId = requestAnimationFrame(() => {
      measure();
      rafId = requestAnimationFrame(measure);
    });
  }

  $effect(() => {
    // Measure synchronously first: requestAnimationFrame can be throttled or
    // paused (background tab, headless shell), which would leave the indicator
    // hidden forever. rAF then refines for late layout/fonts.
    measure();
    scheduleMeasure();
    const list = listNode;
    if (!list) return;
    const ro = new ResizeObserver(scheduleMeasure);
    ro.observe(list);
    const mo = new MutationObserver(scheduleMeasure);
    mo.observe(list, { attributes: true, subtree: true, attributeFilter: ['aria-selected', 'data-state'] });
    return () => {
      cancelAnimationFrame(rafId);
      ro.disconnect();
      mo.disconnect();
    };
  });
</script>

<div
  data-kumo-component="Tabs"
  data-kumo-part="indicator"
  role="presentation"
  hidden={!isMeasured}
  style:width={activeTabWidth}
  style:left={activeTabLeft}
  style:top={variant === 'segmented' ? activeTabTop : undefined}
  style:height={variant === 'segmented' ? activeTabHeight : undefined}
  class={classes}
  {...rest}
>
</div>
