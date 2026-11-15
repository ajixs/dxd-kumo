<script context="module">
  // Port of kumo/src/components/chart/TimeseriesChart.tsx — pure helpers live in
  // the module scope so they are not recreated per component instance.

  /** Binary search for the value in `data` whose timestamp is closest to `ts`. */
  function findNearest(data, ts) {
    if (data.length === 0) return null;
    let lo = 0,
      hi = data.length - 1;
    while (lo < hi) {
      const mid = (lo + hi) >> 1;
      if (data[mid][0] < ts) lo = mid + 1;
      else hi = mid;
    }
    // Check both neighbours and return the closer one
    if (lo > 0 && Math.abs(data[lo - 1][0] - ts) < Math.abs(data[lo][0] - ts))
      lo--;
    return data[lo][1];
  }

  function* getTimestamps(data, markers) {
    for (const series of data) {
      for (const [timestamp] of series.data) yield timestamp;
    }
    for (const marker of markers) yield marker.timestamp;
  }

  function getAllTooltipRowsAtTimestamp(data, ts, legendSelected) {
    const seenNames = new Set();
    const rows = [];

    for (const s of data) {
      if (seenNames.has(s.name)) continue;
      if (legendSelected && legendSelected[s.name] === false) continue;
      seenNames.add(s.name);
      const value = findNearest(s.data, ts);
      if (value != null) rows.push({ name: s.name, value, color: s.color });
    }

    return rows.sort((a, b) => b.value - a.value);
  }

  function limitTooltipRows(rows, max) {
    return {
      rows: rows.slice(0, max),
      hiddenCount: Math.max(0, rows.length - max),
    };
  }

  function getTooltipRowsAtTimestamp(data, ts, legendSelected, max) {
    return limitTooltipRows(getAllTooltipRowsAtTimestamp(data, ts, legendSelected), max);
  }

  function isSameMarkerTooltipState(a, b) {
    return (
      a.ts === b.ts &&
      a.color === b.color &&
      a.hiddenCount === b.hiddenCount &&
      a.rows.length === b.rows.length &&
      isSameTooltipRows(a.rows, b.rows) &&
      a.markers.length === b.markers.length &&
      a.markers.every((marker, i) => {
        const next = b.markers[i];
        return (
          marker.timestamp === next.timestamp &&
          marker.label === next.label &&
          marker.description === next.description &&
          marker.color === next.color &&
          marker.lineStyle === next.lineStyle
        );
      })
    );
  }

  /** Shallow-compare two tooltip states so the popup can skip updates when nothing changed. */
  function isSameTooltipState(a, b) {
    if (!a || a.type !== b.type) return false;

    if (a.type === 'marker' && b.type === 'marker') {
      return isSameMarkerTooltipState(a, b);
    }
    if (a.type !== 'series' || b.type !== 'series') return false;

    if (
      a.ts !== b.ts ||
      a.hiddenCount !== b.hiddenCount ||
      a.rows.length !== b.rows.length
    ) {
      return false;
    }
    return isSameTooltipRows(a.rows, b.rows);
  }

  function isSameTooltipRows(a, b) {
    return a.every((row, i) => {
      const next = b[i];
      return (
        row.name === next.name &&
        row.value === next.value &&
        row.color === next.color
      );
    });
  }

  /** Line/area or bar chart skeleton with a reduced-motion-aware shimmer. */
  const CHART_LOADER_WIDTH = 400;
  const CHART_LOADER_SAMPLES = 80;
  const CHART_LOADER_BARS = 24;
  const CHART_LOADER_BAR_GAP_RATIO = 0.35;

  /**
   * Sum of harmonics used to shape both the area line and the bar heights, so the
   * two skeleton variants share the same calm, organic silhouette.
   * Returns a value roughly in the range `[-1, 1]`.
   */
  function chartLoaderWave(theta) {
    return (
      0.45 * Math.sin(3 * theta) +
      0.3 * Math.sin(5 * theta + 0.9) +
      0.25 * Math.sin(7 * theta + 2.1)
    );
  }

  /**
   * Returns an `rgba(r, g, b, alpha)` string for any hex or rgb(a) color input,
   * replacing whatever opacity was already present with the given `alpha` (0–1).
   *
   * Handles:
   * - 6-digit hex:  `#RRGGBB`
   * - 8-digit hex:  `#RRGGBBAA`  ← strips existing alpha
   * - 3-digit hex:  `#RGB`
   * - `rgb(r, g, b)`
   * - `rgba(r, g, b, a)`  ← replaces existing alpha
   */
  function colorWithOpacity(color, alpha) {
    const a = Math.max(0, Math.min(1, alpha));

    // rgb / rgba
    const rgbMatch = color.match(
      /rgba?\(\s*([\d.]+)\s*,\s*([\d.]+)\s*,\s*([\d.]+)/i,
    );
    if (rgbMatch) {
      return `rgba(${rgbMatch[1]}, ${rgbMatch[2]}, ${rgbMatch[3]}, ${a})`;
    }

    // hex — strip leading #
    let hex = color.replace(/^#/, '');

    // expand 3-digit → 6-digit
    if (hex.length === 3) {
      hex = hex[0] + hex[0] + hex[1] + hex[1] + hex[2] + hex[2];
    }

    // strip 8-digit alpha → keep only 6
    if (hex.length === 8) {
      hex = hex.slice(0, 6);
    }

    const r = parseInt(hex.slice(0, 2), 16);
    const g = parseInt(hex.slice(2, 4), 16);
    const b = parseInt(hex.slice(4, 6), 16);

    return `rgba(${r}, ${g}, ${b}, ${a})`;
  }

  const tooltipDateFormat = new Intl.DateTimeFormat(undefined, {
    month: 'short',
    day: 'numeric',
    hour: '2-digit',
    minute: '2-digit',
    second: '2-digit',
    hour12: false,
  });

  /** Formats a Unix timestamp in milliseconds using the browser's locale and time zone. */
  function formatDefaultTimestamp(timestamp) {
    return tooltipDateFormat.format(timestamp);
  }

  // Stable unique ids for the skeleton's SVG defs.
  let chartLoaderIdCounter = 0;
</script>

<script>
  import Chart from './EChart.svelte';
  import { ChartPalette } from './Color.js';
  import {
    buildTimeseriesMarkerAnnotations,
    clusterTimeseriesMarkers,
    getApproximateMarkerClusterInterval,
    getTimeseriesMarkerFromEvent,
  } from './timeseries-markers.js';
  import {
    buildTimeseriesThresholdAnnotations,
    getThresholdValueExtent,
  } from './timeseries-thresholds.js';
  import TooltipContent from './TimeseriesTooltip.svelte';

  const DEFAULT_X_AXIS_TICK_COUNT = 5;

  let {
    /**
     * The ECharts core instance imported by the consumer.
     * Passed in rather than imported directly so the consumer controls which
     * ECharts modules are bundled (tree-shaking).
     */
    echarts,
    /** Visual style of each series. Defaults to `"line"`. */
    type = 'line',
    /** Array of time series data to display on the chart */
    data,
    /** Vertical reference markers rendered on the time axis. */
    markers = undefined,
    /** Horizontal threshold lines rendered on the value axis. */
    thresholds = undefined,
    /** Label for the x-axis (time axis) */
    xAxisName = undefined,
    /** Number of ticks to display on the x-axis */
    xAxisTickCount = undefined,
    /** Whether overlapping x-axis labels are automatically hidden. Defaults to `true`. */
    xAxisHideLabelOverlap = true,
    /** Custom formatter for x-axis tick labels (raw timestamp in ms). */
    xAxisTickFormat = undefined,
    /** Custom formatter for y-axis tick labels. */
    yAxisTickFormat = undefined,
    /** @deprecated Use `tooltipValueFormat` instead. */
    yAxisTickLabelFormat = undefined,
    /** Label for the y-axis (value axis) */
    yAxisName = undefined,
    /** Number of ticks to display on the y-axis */
    yAxisTickCount = undefined,
    /** Minimum interval between y-axis ticks. Set to `1` for discrete count data. */
    yAxisMinInterval = undefined,
    /** Custom formatter for tooltip values. Takes precedence over the deprecated `yAxisTickLabelFormat` prop. */
    tooltipValueFormat = undefined,
    /** Custom formatter for tooltip timestamps (ms). */
    tooltipTimestampFormat = undefined,
    /** Footer text rendered below the series rows in the tooltip. */
    tooltipFooter = undefined,
    /** Controls which series are shown in the tooltip: `"all"` (default) or `"single"`. */
    tooltipMode = 'all',
    /** Maximum number of series rows shown in the tooltip when `tooltipMode` is `"all"`. Defaults to `10`. */
    tooltipMaxItems = 10,
    /** Constrains the tooltip to stay within a specific element or region. Defaults to `"clipping-ancestors"`. */
    tooltipBoundary = undefined,
    /**
     * Which axis the tooltip follows the cursor on: `"both"` (default, tracks the
     * pointer freely) or `"x"` (locked to a fixed vertical position relative to
     * the chart, Recharts-style).
     */
    tooltipFollowCursor = 'both',
    /** Indicates incomplete data periods with optional before/after timestamps in ms */
    incomplete = undefined,
    /**
     * When `true`, adds a hidden ECharts legend so consumers can drive series
     * visibility imperatively via the `legendSelect` / `legendUnSelect` /
     * `legendToggleSelect` actions. Toggled-off series are also excluded from
     * the tooltip. Defaults to `false`.
     */
    enableLegendSelection = false,
    /** Height of the chart in pixels. Defaults to `350`. */
    height = 350,
    /** Callback fired when user selects a time range via brush selection */
    onTimeRangeChange = undefined,
    /** When `true`, switches the chart to ECharts' built-in dark theme */
    isDarkMode = undefined,
    /** When `true`, renders a vertical gradient fill beneath each line series. */
    gradient = undefined,
    /** When `true`, hides the chart and displays a skeleton matching the chart type. */
    loading = undefined,
    /** Accessible description for screen readers, passed to ECharts `aria.label.description`. */
    ariaDescription = undefined,
    /**
     * Additional options passed as the second argument to `chart.setOption()`.
     * Defaults to `{ notMerge: false, lazyUpdate: true }`.
     */
    optionUpdateBehavior = undefined,
  } = $props();

  let container = $state(null); // the trigger container element
  let chartComp = $state(null); // <Chart> component instance
  let popup = $state(null); // tooltip popup element (for collision measurement)

  // Keep latest props accessible inside event handlers without stale closures.
  // A single $effect re-copies them on every reactive change so the handlers
  // always read current values (the plain object is not itself reactive).
  const latest = {
    data,
    tooltipMode,
    tooltipMaxItems,
    onTimeRangeChange,
    markerColor: undefined,
    legendSelected: null,
  };

  // Clear stale legend selection so it can't keep filtering the tooltip when:
  // - legend selection is disabled (hidden legend removed), or
  // - the theme toggles (`isDarkMode` change re-inits the ECharts instance,
  //   which resets legend selection to all-visible).
  $effect(() => {
    void enableLegendSelection;
    void isDarkMode;
    latest.legendSelected = null;
  });

  // Re-copy the latest-props mirror whenever any tracked prop changes so
  // event handlers (tooltip, brush, markers) always see current values.
  $effect(() => {
    latest.data = data;
    latest.tooltipMode = tooltipMode;
    latest.tooltipMaxItems = tooltipMaxItems;
    latest.onTimeRangeChange = onTimeRangeChange;
    latest.markerColor = markerColor;
  });

  let markerHover = false;
  let activeMarkerKey = null;

  let tooltipState = $state(null);
  const tooltipOpen = $derived(tooltipState !== null);

  function closeTooltip() {
    activeMarkerKey = null;
    markerHover = false;
    tooltipState = null;
  }

  // Fallback close: after a native context menu (right-click "Save image as…")
  // the browser can drop the mouse events ECharts needs to fire `globalout`,
  // leaving the tooltip stuck open. Closing on any mousemove outside the chart
  // recovers from that.
  $effect(() => {
    if (!tooltipOpen) return;
    if (typeof window === 'undefined') return;

    const closeWhenOutsideChart = (event) => {
      const el = container;
      if (!el) return;

      const rect = el.getBoundingClientRect();
      if (
        event.clientX < rect.left ||
        event.clientX > rect.right ||
        event.clientY < rect.top ||
        event.clientY > rect.bottom
      ) {
        closeTooltip();
      }
    };

    window.addEventListener('mousemove', closeWhenOutsideChart);
    return () => window.removeEventListener('mousemove', closeWhenOutsideChart);
  });

  // Track cursor position for single-mode y lookup (convertFromPixel needs
  // relative coords) and for tooltip positioning.
  const mousePos = { x: 0, y: 0 };
  let tooltipPos = $state({ x: 0, y: null });

  function handleMouseMove(e) {
    const el = container;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    mousePos.x = e.clientX - rect.left;
    mousePos.y = e.clientY - rect.top;
    if (tooltipOpen) {
      tooltipPos = { x: mousePos.x, y: tooltipFollowCursor === 'x' ? null : mousePos.y };
    }
  }

  const incompleteBefore = $derived(incomplete?.before);
  const incompleteAfter = $derived(incomplete?.after);

  const markerColor = $derived(ChartPalette.text('primary', isDarkMode));
  const axisTextColor = $derived(ChartPalette.text('primary', isDarkMode));
  const gridLineColor = $derived(colorWithOpacity(axisTextColor, 0.2));
  const markerLabelBackgroundColor = $derived(
    isDarkMode ? 'rgba(0, 0, 0, 0.5)' : 'rgba(255, 255, 255, 0.5)',
  );

  const options = $derived.by(() => {
    const transformSeries = [];

    const seriesType =
      type === 'bar'
        ? { type: 'bar', stack: 'total' }
        : { type: 'line', showSymbol: false };

    const thresholdAnnotations = buildTimeseriesThresholdAnnotations(thresholds);
    const thresholdExtent = getThresholdValueExtent(thresholds);

    const markerClusters = markers?.length
      ? clusterTimeseriesMarkers(
          markers,
          getApproximateMarkerClusterInterval(
            getTimestamps(data, markers),
            xAxisTickCount ?? DEFAULT_X_AXIS_TICK_COUNT,
          ),
        )
      : [];
    const markerAnnotations = buildTimeseriesMarkerAnnotations(markerClusters, {
      color: markerColor,
      labelBackgroundColor: markerLabelBackgroundColor,
    });

    for (const s of data) {
      const incompleteBeforePoints =
        incompleteBefore && type === 'line'
          ? s.data.filter((point) => point[0] <= incompleteBefore)
          : [];

      const incompleteAfterPoints =
        incompleteAfter && type === 'line'
          ? s.data.filter((point) => point[0] >= incompleteAfter)
          : [];

      const completePoints =
        incompleteBeforePoints.length > 0 || incompleteAfterPoints.length > 0
          ? s.data.slice(
              Math.max(0, incompleteBeforePoints.length - 1),
              Math.max(0, s.data.length - incompleteAfterPoints.length + 1),
            )
          : s.data;

      // Main complete data series
      const areaStyle =
        gradient && type === 'line'
          ? {
              color: new echarts.graphic.LinearGradient(0, 0, 0, 1, [
                { offset: 0, color: colorWithOpacity(s.color, 0.4) },
                { offset: 1, color: colorWithOpacity(s.color, 0) },
              ]),
            }
          : undefined;

      transformSeries.push({
        data: completePoints,
        color: s.color,
        name: s.name,
        emphasis: { focus: 'series' },
        ...(areaStyle ? { areaStyle } : {}),
        ...seriesType,
      });

      // Incomplete data series with dashed lines
      const incompleteSeriesConfig = {
        color: s.color,
        name: s.name,
        type: 'line',
        lineStyle: { type: 'dashed' },
        showSymbol: false,
        emphasis: { focus: 'series' },
      };

      if (incompleteBeforePoints.length > 0) {
        transformSeries.push({
          ...incompleteSeriesConfig,
          data: incompleteBeforePoints,
        });
      }

      if (incompleteAfterPoints.length > 0) {
        transformSeries.push({
          ...incompleteSeriesConfig,
          data: incompleteAfterPoints,
        });
      }
    }

    if (markerAnnotations) {
      transformSeries.push({
        data: [],
        name: 'Markers',
        type: type === 'bar' ? 'bar' : 'line',
        animation: false,
        markLine: markerAnnotations.markLine,
      });
    }

    if (thresholdAnnotations) {
      transformSeries.push({
        data: [],
        name: 'Thresholds',
        type: type === 'bar' ? 'bar' : 'line',
        animation: false,
        markLine: thresholdAnnotations.markLine,
      });
    }

    return {
      aria: {
        enabled: true,
        ...(ariaDescription && { label: { description: ariaDescription } }),
      },
      brush: {
        xAxisIndex: 'all',
        brushType: 'lineX',
        brushMode: 'single',
        outOfBrush: {
          colorAlpha: 0.3,
        },
        brushStyle: {
          borderWidth: 1,
          color: 'rgba(120,140,180,0.3)',
          borderColor: 'rgba(120,140,180,0.8)',
        },
      },
      tooltip: {
        trigger: 'axis',
        showContent: false,
        axisPointer: { type: 'shadow' },
      },
      backgroundColor: 'transparent',
      toolbox: { show: false },
      ...(enableLegendSelection ? { legend: { show: false } } : {}),
      xAxis: {
        name: xAxisName,
        nameLocation: 'middle',
        nameGap: 30,
        nameTextStyle: { color: axisTextColor },
        type: 'time',
        splitLine: {
          show: false,
        },
        axisLine: { show: false },
        splitNumber: xAxisTickCount ?? DEFAULT_X_AXIS_TICK_COUNT,
        axisLabel: {
          color: axisTextColor,
          hideOverlap: xAxisHideLabelOverlap,
          ...(xAxisTickFormat && {
            formatter: (value) => xAxisTickFormat(value),
          }),
        },
      },
      yAxis: {
        name: yAxisName,
        nameLocation: 'middle',
        nameGap: 40,
        nameTextStyle: { color: axisTextColor },
        type: 'value',
        axisTick: { show: true },
        axisLabel: {
          margin: 15,
          color: axisTextColor,
          ...(yAxisTickFormat && {
            formatter: (value) => yAxisTickFormat(value),
          }),
        },
        splitLine: {
          show: true,
          lineStyle: {
            type: 'dashed',
            width: 1,
            color: gridLineColor,
          },
        },
        splitNumber: yAxisTickCount,
        ...(yAxisMinInterval !== undefined && {
          minInterval: yAxisMinInterval,
        }),
        ...(thresholdExtent && {
          min: (value) => Math.min(value.min, thresholdExtent.min),
          max: (value) => Math.max(value.max, thresholdExtent.max),
        }),
      },
      grid: {
        left: yAxisName ? 30 : 24,
        right: 24,
        top: 24,
        bottom: xAxisName ? 30 : 24,
      },
      series: transformSeries,
    };
  });

  /** Live ECharts instance, or `null` before mount. Exported so consumers can
      `bind:this` the chart and dispatch actions (legend isolation, highlight,
      brush reset) exactly like upstream's `ref` + `chartRef.current`. */
  export function getChart() {
    return chartComp?.getChart() ?? null;
  }

  // ECharts event handlers. Built once with a stable object identity; handlers
  // read the latest props through `latest`.
  const events = {
    updateaxispointer: (params) => {
      if (markerHover) return;

      const ts = params?.axesInfo?.[0]?.value;
      if (ts == null) return;

      const allRows = getAllTooltipRowsAtTimestamp(
        latest.data,
        ts,
        latest.legendSelected,
      );

      let rows;
      let hiddenCount = 0;

      if (latest.tooltipMode === 'single') {
        // Find the series whose value is closest to the cursor's y position
        const chart = getChart();
        const cursorValue = chart
          ? chart.convertFromPixel('grid', [0, mousePos.y])?.[1]
          : null;
        if (cursorValue != null && allRows.length > 0) {
          const nearest = allRows.reduce((best, row) =>
            Math.abs(row.value - cursorValue) < Math.abs(best.value - cursorValue)
              ? row
              : best,
          );
          rows = [nearest];
        } else {
          rows = allRows.slice(0, 1);
        }
      } else {
        ({ rows, hiddenCount } = limitTooltipRows(allRows, latest.tooltipMaxItems));
      }

      const nextState = {
        type: 'series',
        ts,
        rows,
        hiddenCount,
      };
      if (!isSameTooltipState(tooltipState, nextState)) {
        tooltipState = nextState;
      }
    },
    mouseover: (params) => {
      const marker = getTimeseriesMarkerFromEvent(params);
      if (!marker) return;

      const markerKey = `${marker.timestamp}-${marker.label ?? ''}`;
      if (activeMarkerKey === markerKey) return;

      activeMarkerKey = markerKey;
      markerHover = true;
      getChart()?.dispatchAction({ type: 'hideTip' });
      getChart()?.dispatchAction({
        type: 'updateAxisPointer',
        currTrigger: 'leave',
      });

      const { rows, hiddenCount } = getTooltipRowsAtTimestamp(
        latest.data,
        marker.timestamp,
        latest.legendSelected,
        latest.tooltipMaxItems,
      );

      tooltipState = {
        type: 'marker',
        ts: marker.timestamp,
        color: marker.color ?? latest.markerColor,
        markers: marker.markers,
        rows,
        hiddenCount,
      };
    },
    mouseout: (params) => {
      if (!getTimeseriesMarkerFromEvent(params)) return;
      closeTooltip();
    },
    globalout: closeTooltip,
    // Keep the tooltip in sync with legend selection. Each action fires a
    // different event — `legendToggleSelect` → `legendselectchanged`,
    // `legendSelect` → `legendselected`, `legendUnSelect` → `legendunselected`
    // — and all three carry the full `selected` map, so we listen to all of them.
    legendselectchanged: (params) => {
      latest.legendSelected = params.selected;
    },
    legendselected: (params) => {
      latest.legendSelected = params.selected;
    },
    legendunselected: (params) => {
      latest.legendSelected = params.selected;
    },
    brushend: (params) => {
      const cb = latest.onTimeRangeChange;
      if (!cb) return;
      const range = params.areas[0].coordRange;
      cb(range[0], range[1]);
      getChart()?.dispatchAction({ type: 'brush', areas: [] });
    },
  };

  // Activate the lineX brush cursor when a time-range callback is provided,
  // and reactivate it after options are replaced. ECharts clears the active
  // global cursor when setOption runs with notMerge, so data updates would
  // otherwise leave brush-to-zoom disabled.
  const hasTimeRangeCallback = $derived(!!onTimeRangeChange);
  const brushResetKey = $derived(optionUpdateBehavior?.notMerge ? options : undefined);
  $effect(() => {
    void brushResetKey;
    void loading;
    const chart = getChart();
    if (chart && hasTimeRangeCallback) {
      chart.dispatchAction({
        type: 'takeGlobalCursor',
        key: 'brush',
        brushOption: {
          brushType: 'lineX',
          brushMode: 'single',
        },
      });

      return () => {
        chart.dispatchAction({
          type: 'takeGlobalCursor',
          key: 'brush',
          brushOption: {
            brushType: false,
          },
        });
      };
    }
  });

  const formatFn = $derived(tooltipValueFormat ?? yAxisTickLabelFormat);

  // Tooltip positioning: side "right" with align "start", a 12px side offset,
  // side flip + align shift collision avoidance against the chart container
  // (or the `tooltipBoundary` element(s) when provided), with 8px padding.
  const SIDE_OFFSET = 12;
  const COLLISION_PADDING = 8;

  const tooltipStyle = $derived.by(() => {
    const el = container;
    if (!el) return '';
    const rect = el.getBoundingClientRect();
    const popWidth = popup?.offsetWidth ?? 200;
    const popHeight = popup?.offsetHeight ?? 120;

    let boundaryLeft = 0;
    let boundaryWidth = rect.width;
    if (tooltipBoundary && tooltipBoundary !== 'clipping-ancestors') {
      if (Array.isArray(tooltipBoundary)) {
        // Multiple boundaries constrain to their intersection, like Base UI.
        let left = -Infinity;
        let right = Infinity;
        for (const bEl of tooltipBoundary) {
          if (!bEl) continue;
          const b = bEl.getBoundingClientRect();
          left = Math.max(left, b.left - rect.left);
          right = Math.min(right, b.left - rect.left + b.width);
        }
        if (right > left) {
          boundaryLeft = left;
          boundaryWidth = right - left;
        }
      } else {
        const b = tooltipBoundary.getBoundingClientRect();
        boundaryLeft = b.left - rect.left;
        boundaryWidth = b.width;
      }
    }

    const rightSpace = boundaryLeft + boundaryWidth - COLLISION_PADDING - tooltipPos.x;
    // side: "right", flipped to "left" when it would overflow the boundary.
    const side = rightSpace >= popWidth + SIDE_OFFSET ? 'right' : 'left';
    let left =
      side === 'right'
        ? tooltipPos.x + SIDE_OFFSET
        : tooltipPos.x - popWidth - SIDE_OFFSET;

    // If flipping would overflow the boundary too, keep the "right" side.
    if (side === 'left' && left < boundaryLeft + COLLISION_PADDING) {
      left = tooltipPos.x + SIDE_OFFSET;
    }

    // align: "start" (top follows cursor), shifted up when it would overflow.
    let top = tooltipPos.y == null ? SIDE_OFFSET : tooltipPos.y + SIDE_OFFSET;
    const bottomSpace = rect.height - COLLISION_PADDING - top;
    if (bottomSpace < popHeight) {
      top = Math.max(COLLISION_PADDING, tooltipPos.y == null ? SIDE_OFFSET : tooltipPos.y - popHeight - SIDE_OFFSET);
    }

    // Svelte does not apply a plain object bound to `style={...}` here, so the
    // value is serialized into a string up front.
    return `position: absolute; left: ${left}px; top: ${top}px;`;
  });

  // Skeleton geometry (mirrors upstream ChartSkeletonLoader).
  const skeleton = $derived.by(() => {
    const id = `kumo-chart-loader-${chartLoaderIdCounter++}`;
    const fillId = `${id}-fill`;
    const shineId = `${id}-shine`;
    const clipId = `${id}-clip`;
    const color = ChartPalette.semantic('Skeleton', isDarkMode);

    const strokeOpacity = isDarkMode ? 0.36 : 0.6;
    const fillOpacity = isDarkMode ? 0.07 : 0.1;
    const shineOpacity = isDarkMode ? 0.16 : 0.24;

    const barFillOpacity = isDarkMode ? 0.12 : 0.16;

    // Bars: harmonic-driven heights so the silhouette matches the line variant.
    const slot = CHART_LOADER_WIDTH / CHART_LOADER_BARS;
    const barW = slot * (1 - CHART_LOADER_BAR_GAP_RATIO);
    const minBarH = height * 0.15;
    const maxBarH = height * 0.85;
    const bars = Array.from({ length: CHART_LOADER_BARS }, (_, i) => {
      const theta = ((i + 0.5) / CHART_LOADER_BARS) * 2 * Math.PI;
      const norm = (chartLoaderWave(theta) + 1) / 2;
      const barH = minBarH + norm * (maxBarH - minBarH);
      const x = i * slot + (slot - barW) / 2;
      return { x, y: height - barH, w: barW, h: barH };
    });

    // Area: sampled wave line with a filled area beneath it.
    const mid = height / 2;
    const amp = Math.min(height * 0.18, 40);
    const lineD = Array.from({ length: CHART_LOADER_SAMPLES + 1 }, (_, i) => {
      const x = (i / CHART_LOADER_SAMPLES) * CHART_LOADER_WIDTH;
      const theta = (x / CHART_LOADER_WIDTH) * 2 * Math.PI;
      const y = mid - chartLoaderWave(theta) * amp;
      return `${i === 0 ? 'M' : 'L'}${x.toFixed(2)},${y.toFixed(2)}`;
    }).join(' ');
    const areaD = `${lineD} L${CHART_LOADER_WIDTH},${height} L0,${height} Z`;

    return { id, fillId, shineId, clipId, color, strokeOpacity, fillOpacity, shineOpacity, barFillOpacity, bars, lineD, areaD };
  });
</script>

<div
  bind:this={container}
  class="relative w-full"
  style="height: {height}px"
  aria-busy={loading || undefined}
  onmousemove={handleMouseMove}
>
  {#if loading}
    {@render chartSkeletonLoader(height, type, skeleton)}
  {:else}
    <Chart
      bind:this={chartComp}
      {echarts}
      options={options}
      {height}
      {isDarkMode}
      onEvents={events}
      {optionUpdateBehavior}
    />
  {/if}

  {#if tooltipOpen}
    <!-- svelte-ignore a11y_no_static_element_interactions -->
    <div
      bind:this={popup}
      role="tooltip"
      data-mode={isDarkMode ? 'dark' : 'light'}
      class="pointer-events-none absolute z-50 max-w-xs min-w-[150px] rounded-lg bg-kumo-base p-2 shadow-md outline-1 outline-kumo-line"
      style={tooltipStyle}
    >
      <TooltipContent
        state={tooltipState}
        formatValue={formatFn}
        formatTimestamp={tooltipTimestampFormat ?? formatDefaultTimestamp}
        footer={tooltipFooter}
      />
    </div>
  {/if}
</div>

{#snippet chartSkeletonLoader(height, type, skeleton)}
  <div role="status" aria-label="Loading chart" class="absolute inset-0 overflow-hidden" style="height: {height}px">
    <svg
      aria-hidden="true"
      width="100%"
      height={height}
      viewBox="0 0 {CHART_LOADER_WIDTH} {height}"
      preserveAspectRatio="none"
      class="block w-full"
    >
      <defs>
        <linearGradient id={skeleton.fillId} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stop-color={skeleton.color} stop-opacity={skeleton.fillOpacity} />
          <stop offset="100%" stop-color={skeleton.color} stop-opacity="0" />
        </linearGradient>
        <linearGradient id={skeleton.shineId} x1="0" y1="0" x2="1" y2="0">
          <stop offset="0%" stop-color={skeleton.color} stop-opacity="0" />
          <stop offset="50%" stop-color={skeleton.color} stop-opacity={skeleton.shineOpacity} />
          <stop offset="100%" stop-color={skeleton.color} stop-opacity="0" />
        </linearGradient>
        <clipPath id={skeleton.clipId}>
          {#if type === 'bar'}
            {#each skeleton.bars as b, i (i)}
              <rect x={b.x} y={b.y} width={b.w} height={b.h} />
            {/each}
          {:else}
            <path d={skeleton.areaD} />
          {/if}
        </clipPath>
      </defs>

      {#if type === 'bar'}
        {#each skeleton.bars as b, i (i)}
          <rect
            x={b.x}
            y={b.y}
            width={b.w}
            height={b.h}
            fill={skeleton.color}
            fill-opacity={skeleton.barFillOpacity}
            stroke="none"
          />
        {/each}
      {:else}
        <path d={skeleton.areaD} fill="url(#{skeleton.fillId})" stroke="none" />
        <path
          d={skeleton.lineD}
          fill="none"
          stroke={skeleton.color}
          stroke-opacity={skeleton.strokeOpacity}
          stroke-width="1"
          vector-effect="non-scaling-stroke"
        />
      {/if}

      <g clip-path="url(#{skeleton.clipId})">
        <rect
          class="kumo-chart-shimmer"
          x="0"
          y="0"
          width={CHART_LOADER_WIDTH}
          height={height}
          fill="url(#{skeleton.shineId})"
        />
      </g>
    </svg>
  </div>
{/snippet}

<style>
  /* Chart loading skeleton: the wave stays static while the shimmer moves. */
  :global(.kumo-chart-shimmer) {
    animation: kumo-chart-shimmer-keyframes 1.8s ease-in-out infinite;
    transform-box: fill-box;
  }

  @keyframes kumo-chart-shimmer-keyframes {
    0% {
      transform: translateX(-100%);
    }

    100% {
      transform: translateX(100%);
    }
  }

  @media (prefers-reduced-motion: reduce) {
    :global(.kumo-chart-shimmer) {
      animation: none;
      transform: none;
    }
  }
</style>
