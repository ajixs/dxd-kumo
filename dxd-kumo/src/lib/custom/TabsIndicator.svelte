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
    ...rest
  } = $props();

  const classes = $derived(cn(tabsVariants({ variant, size }).indicator, klass, className));

  let activeTabWidth = $state('0px');
  let activeTabLeft = $state('0px');
  let activeTabTop = $state('0px');
  let activeTabHeight = $state('0px');

  let listNode = $state(null);

  function measure() {
    const list = listNode;
    if (!list) return;
    const active = list.querySelector('[role="tab"][aria-selected="true"], [data-kumo-part="tab"][data-state="active"]');
    if (!active) return;
    const listRect = list.getBoundingClientRect();
    const rect = active.getBoundingClientRect();
    activeTabWidth = `${rect.width}px`;
    activeTabLeft = `${rect.left - listRect.left + list.scrollLeft}px`;
    activeTabTop = `${rect.top - listRect.top}px`;
    activeTabHeight = `${rect.height}px`;
  }

  $effect(() => {
    measure();
    const list = listNode;
    if (!list) return;
    const ro = new ResizeObserver(measure);
    ro.observe(list);
    const mo = new MutationObserver(measure);
    mo.observe(list, { attributes: true, subtree: true, attributeFilter: ['aria-selected', 'data-state'] });
    return () => {
      ro.disconnect();
      mo.disconnect();
    };
  });
</script>

<div
  bind:this={listNode}
  data-kumo-component="Tabs"
  data-kumo-part="indicator"
  style="--active-tab-width:{activeTabWidth}; --active-tab-left:{activeTabLeft}; --active-tab-top:{activeTabTop}; --active-tab-height:{activeTabHeight};"
  class={classes}
  {...rest}
>
</div>
