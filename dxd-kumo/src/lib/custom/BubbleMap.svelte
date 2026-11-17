<script>
  // BubbleMap — 1:1 port of upstream packages/kumo/src/components/chart/Maps.tsx
  // (BubbleMap component). Proportional bubbles plotted by coordinate over a
  // blank GeoJSON base: land is rendered seamlessly (no internal borders) so
  // the bubbles read clearly; bubble area is proportional to value.
  //
  // React -> Svelte mapping:
  //   forwardRef(ref)                          -> `export function getChart()`
  //   useRegisterMap (useLayoutEffect)         -> $effect.pre (runs before the
  //                                              child EChart's setOption $effect)
  //   useMemo(mapName/palette/geo/options)     -> $derived
  //   appliedGeoRef + shouldIncludeGeo         -> plain var read at option-build
  //                                              time + post-commit $effect
  //                                              (child setOption effect runs
  //                                              before parent effects, matching
  //                                              React child-before-parent)
  //   hoverRef (latest hover callback)         -> plain var assigned in $effect
  import EChart from './EChart.svelte';
  import { cn } from '../../utils/cn.js';
  import { ChartPalette, defaultValueFormat, escapeHtml } from './Color.js';
  import {
    resolve,
    resolveStyle,
    resolveProjection,
    projectedAspect,
    getMapName,
    buildGeo,
    DEFAULT_BOUNDING_COORDS,
  } from './maps-utils.js';

  let {
    echarts,
    geoJson,
    mapName: mapNameProp,
    data,
    lng,
    lat,
    value,
    name,
    minRadius = 6,
    maxRadius = 26,
    bubbleSize,
    bubbleColor,
    bubbleBorderColor = 'transparent',
    bubbleBorderWidth = 0,
    center,
    zoom = 1.25,
    roam = false,
    projection,
    showTooltip = true,
    valueFormat = defaultValueFormat,
    tooltipFormatter,
    onBubbleHover,
    onBubbleClick,
    aspectRatio,
    height,
    className = '',
    class: klass = '',
    isDarkMode = false,
    // Default accessible name. Without one the ECharts canvas is an anonymous
    // <div>: the chart simply does not exist for assistive tech. Measured before
    // this change — a caller-supplied aria-label reached the DOM but was ignored,
    // because a generic div has no role. EChart now sets role="img" whenever a
    // label is present, and this default makes sure one always is.
    'aria-label': ariaLabel = 'Bubble map chart',
    ...rest
  } = $props();

  // ECharts has no public unregisterMap API, so reuse a deterministic
  // registration name for equivalent GeoJSON instead of creating one per mount.
  const mapName = $derived(getMapName(geoJson, mapNameProp));
  const palette = $derived(ChartPalette.mapColors(isDarkMode));

  // Register the GeoJSON with ECharts before the child Chart's setOption runs.
  // $effect.pre runs before the child EChart's regular $effect (init/setOption).
  $effect.pre(() => {
    const currentMapName = mapName;
    const currentGeoJson = geoJson;
    echarts.registerMap(currentMapName, currentGeoJson);
  });

  // Rebuild `geo` only when the map data or view changes. Depend on `center`'s
  // components, not the array ref, so an inline `center={[x, y]}` doesn't rebuild
  // `geo` (and reset the view) every update.
  const centerX = $derived(center?.[0]);
  const centerY = $derived(center?.[1]);

  const geo = $derived(
    buildGeo({
      mapName,
      areaColor: palette.area,
      center:
        centerX !== undefined && centerY !== undefined
          ? [centerX, centerY]
          : undefined,
      zoom,
      roam,
      projection: resolveProjection(projection),
    }),
  );

  // Apply `geo` only when its identity changes, so refetches don't reset a
  // roamed/zoomed view. The plain (non-reactive) `appliedGeo` var mirrors
  // upstream's appliedGeoRef: it is read while building `options` and updated
  // post-commit, never tracked, so marking `geo` applied cannot itself
  // invalidate `options`.
  let appliedGeo = undefined;
  $effect(() => {
    appliedGeo = geo;
  });

  // Size the container to the projected window's aspect so the map fills the
  // frame (no letterboxing). An explicit `height` opts out of aspect sizing.
  const resolvedAspect = $derived(
    height !== undefined
      ? undefined
      : aspectRatio ??
          projectedAspect(
            resolveProjection(projection),
            DEFAULT_BOUNDING_COORDS,
          ),
  );

  // Handlers read the `onBubbleHover` prop directly at call time — Svelte's
  // props proxy is live, which replaces upstream's hoverRef indirection (the
  // latest callback is always invoked without re-binding chart events).

  const options = $derived.by(() => {

    const values = data.map((row) => resolve(row, value));
    const vmax = values.length ? Math.max(...values) : 1;

    const radiusFor = (v) => {
      if (bubbleSize) return bubbleSize(v);
      if (vmax <= 0) return minRadius;
      const t = Math.sqrt(Math.max(0, v) / vmax);
      return minRadius + t * (maxRadius - minRadius);
    };

    const points = data.map((row) => {
      const v = resolve(row, value);
      return {
        name: name ? resolve(row, name) : undefined,
        value: [resolve(row, lng), resolve(row, lat), v],
        symbolSize: radiusFor(v),
        itemStyle: {
          color: bubbleColor ? resolveStyle(row, bubbleColor) : palette.bubble,
          borderColor: resolveStyle(row, bubbleBorderColor),
          borderWidth: resolveStyle(row, bubbleBorderWidth),
        },
        datum: row,
      };
    });

    return {
      backgroundColor: 'transparent',
      animation: true,
      animationDuration: 500,
      animationDurationUpdate: 0,
      ...(appliedGeo !== geo ? { geo } : {}),
      tooltip: showTooltip
        ? {
            trigger: 'item',
            triggerOn: 'mousemove',
            backgroundColor: 'var(--color-kumo-base)',
            borderColor: 'var(--color-kumo-line)',
            borderWidth: 1,
            padding: 8,
            textStyle: {
              color: 'var(--text-color-kumo-default)',
              fontSize: 13,
            },
            extraCssText: 'border-radius: 0.5rem;',
            dangerousHtmlFormatter: (params) => {
              const p = params;
              const row = p.data?.datum;
              if (tooltipFormatter && row !== undefined) {
                return tooltipFormatter(row);
              }
              const v = p.value?.[2];
              // Two-line layout: name on top, value muted below (use
              // `valueFormat` to add a unit, e.g. "1.2k requests").
              const nameStr = p.name
                ? `<strong>${escapeHtml(p.name)}</strong>`
                : '';
              const valueStr =
                v !== undefined
                  ? `<span style="color:var(--text-color-kumo-subtle)">${escapeHtml(valueFormat(v))}</span>`
                  : '';
              return `<div style="display:flex;flex-direction:column;gap:2px;">${nameStr}${valueStr}</div>`;
            },
          }
        : undefined,
      series: [
        {
          id: 'bubbles',
          type: 'scatter',
          coordinateSystem: 'geo',
          data: points,
          itemStyle: { opacity: 0.8 },
          emphasis: { scale: 1.2, itemStyle: { opacity: 1 } },
          z: 3,
        },
      ],
    };
  });

  const handleMouseOver = (params) => {
    const datum = params.data?.datum;
    if (datum !== undefined) onBubbleHover?.(datum);
  };

  const handleMouseOut = () => {
    onBubbleHover?.(undefined);
  };

  const handleClick = (params) => {
    const datum = params.data?.datum;
    if (datum !== undefined) onBubbleClick?.(datum);
  };

  const onEvents = $derived({
    ...(onBubbleHover
      ? {
          mouseover: handleMouseOver,
          mouseout: handleMouseOut,
          globalout: handleMouseOut,
        }
      : {}),
    ...(onBubbleClick ? { click: handleClick } : {}),
  });

  // Reference to the underlying EChart component (upstream forwardRef target).
  let chartComponent;

  // Equivalent of upstream's forwarded ref: returns the live echarts instance
  // (null while unmounted/disposed).
  export function getChart() {
    return chartComponent?.getChart() ?? null;
  }
</script>

<EChart
  {echarts}
  {options}
  className={cn(className, klass)}
  {isDarkMode}
  {height}
  aspectRatio={resolvedAspect}
  {onEvents}
  aria-label={ariaLabel}
  {...rest}
  bind:this={chartComponent}
/>
