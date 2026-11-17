<script>
  // EChart — 1:1 port of upstream
  // packages/kumo/src/components/chart/EChart.tsx (base `Chart` component).
  //
  // React -> Svelte mapping:
  //   useRef(el) / chartRef        -> bind:this + $state.raw instance holder
  //   init/cleanup useEffect        -> $effect keyed on isDarkMode (disposes on change/unmount)
  //   setOption useEffect           -> $effect keyed on [options, isDarkMode, optionUpdateBehavior]
  //   onEvents useEffect            -> $effect keyed on [onEvents, isDarkMode]
  //   ResizeObserver useEffect      -> onMount (observes the container, skips first trigger)
  //   forwardRef                    -> `bind:this` + exported getChart() instance method
  import { onMount } from 'svelte';
  import { cn } from '../../utils/cn.js';
  import { CHART_DARK_COLORS, CHART_LIGHT_COLORS } from './Color.js';

  let {
    echarts,
    options,
    optionUpdateBehavior = undefined,
    className = '',
    class: klass = '',
    isDarkMode = false,
    height = 350,
    aspectRatio = undefined,
    onEvents = {},
    ...rest
  } = $props();

  const resolvedClassName = $derived(cn(className, klass));

  // Container DOM node that ECharts renders into.
  let el = $state(null);
  // Active ECharts instance (null while disposed).
  let chart = $state.raw(null);

  // Mirrors upstream handlersRef / wrappersRef: stable wrapper functions per
  // event name so the same reference is passed to both chart.on() and chart.off(),
  // which ECharts requires. Wrappers always call the latest onEvents handler.
  let handlers = {};
  let wrappers = {};
  // Tracks which event names are currently bound to the chart instance.
  // Plain Set on purpose: it must not be reactive (mirrors upstream refs).
  let boundEvents = new Set();

  // Re-init on isDarkMode change: upstream re-runs the init effect (deps
  // [elRef, isDarkMode]), destroying and re-creating the instance.
  $effect(() => {
    void isDarkMode;
    const node = el;
    if (!node) return;

    const instance = echarts.init(node, isDarkMode ? 'dark' : undefined);
    chart = instance;

    return () => {
      for (const event of boundEvents) {
        const wrapper = wrappers[event];
        if (wrapper) instance.off(event, wrapper);
      }
      boundEvents = new Set();
      chart = null;
      instance.dispose();
    };
  });

  // Update options (upstream effect deps: [isDarkMode, optionUpdateBehavior, options]).
  $effect(() => {
    void isDarkMode;
    void optionUpdateBehavior;
    const opts = options;
    void opts;
    if (!chart) return;

    chart.setOption(prepareChartOptions({ options: opts, isDarkMode }), {
      notMerge: false,
      lazyUpdate: true,
      ...optionUpdateBehavior,
    });
  });

  // Keep the latest handlers without re-binding listeners on every update.
  $effect(() => {
    handlers = onEvents ?? {};
  });

  // Reactively bind and unbind event listeners when onEvents changes.
  $effect(() => {
    void isDarkMode;
    const events = onEvents ?? {};
    void events;
    if (!chart) return;

    // Plain Set on purpose: must not be reactive (mirrors upstream refs).
    // eslint-disable-next-line svelte/prefer-svelte-reactivity
    const nextBound = new Set();

    for (const [event, handler] of Object.entries(onEvents ?? {})) {
      if (typeof handler !== 'function') continue;
      nextBound.add(event);

      if (!wrappers[event]) {
        wrappers[event] = (params) => {
          handlers[event]?.(params);
        };
      }

      if (!boundEvents.has(event)) {
        chart.on(event, wrappers[event]);
      }
    }

    for (const event of boundEvents) {
      if (nextBound.has(event)) continue;
      const wrapper = wrappers[event];
      if (wrapper) chart.off(event, wrapper);
    }

    boundEvents = nextBound;
  });

  onMount(() => {
    // Flag to skip the very first trigger
    let isInitial = true;

    const ro = new ResizeObserver(() => {
      if (isInitial) {
        isInitial = false;
        return; // Skip the first resize to let the animation play
      }
      chart?.resize();
    });

    if (el) ro.observe(el);
    return () => ro.disconnect();
  });

  // Equivalent of upstream's forwardRef: returns the live echarts instance.
  export function getChart() {
    return chart;
  }

  const transformTooltip = (tooltipObj) => {
    const { dangerousHtmlFormatter, ...restOfTooltip } = tooltipObj;
    return {
      ...restOfTooltip,
      formatter: dangerousHtmlFormatter,
    };
  };

  const prepareChartOptions = ({ options: userOptions, isDarkMode: dark }) => {
    const withDefaults = {
      backgroundColor: 'transparent',
      color: dark ? CHART_DARK_COLORS : CHART_LIGHT_COLORS,
      ...userOptions,
    };

    if (!withDefaults.tooltip) return withDefaults;

    return {
      ...withDefaults,
      tooltip: Array.isArray(withDefaults.tooltip)
        ? withDefaults.tooltip.map(transformTooltip)
        : transformTooltip(withDefaults.tooltip),
    };
  };

  const ariaEnabled = $derived(Boolean(options?.aria?.enabled));

  // A bare `aria-label` on a <div> is IGNORED by assistive tech — a generic
  // container has no role, so the label is not exposed. Measured before this
  // change: passing aria-label to BubbleMap put the attribute on the div, and the
  // accessibility tree still had no node for the chart at all.
  //
  // `options.aria.enabled` already turns on role="img"; a caller-supplied label
  // must do the same, otherwise the attribute is decorative.
  const hasAriaLabel = $derived(
    rest['aria-label'] !== undefined || rest['aria-labelledby'] !== undefined,
  );
  const isImageRole = $derived(ariaEnabled || hasAriaLabel);
  // Svelte 5 has no object-form style attribute; build the string manually.
  const style = $derived(
    aspectRatio !== undefined
      ? `aspect-ratio: ${String(aspectRatio)};`
      : `height: ${String(height)}px;`,
  );
</script>

<div
  bind:this={el}
  {...rest}
  class={cn('w-full', resolvedClassName)}
  style={style}
  tabindex={ariaEnabled ? 0 : undefined}
  role={isImageRole ? 'img' : undefined}
></div>
