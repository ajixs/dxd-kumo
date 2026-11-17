<script>
  // ChoroplethMap — 1:1 port of upstream packages/kumo/src/components/chart/Maps.tsx
  // (ChoroplethMap component). Shades GeoJSON regions by value, joining data
  // rows to features by `name`/`nameProperty`. A continuous `visualMap` legend
  // maps value → colour. Regions without a matching row render in `noDataColor`.
  //
  // React -> Svelte mapping: see BubbleMap.svelte (same conventions).
  import EChart from './EChart.svelte';
  import { cn } from '../../utils/cn.js';
  import { ChartPalette, defaultValueFormat, escapeHtml } from './Color.js';
  import {
    resolve,
    resolveProjection,
    projectedAspect,
    getMapName,
    DEFAULT_BOUNDING_COORDS,
    MAX_ZOOM_FACTOR,
  } from './maps-utils.js';

  let {
    echarts,
    geoJson,
    mapName: mapNameProp,
    data,
    name,
    value,
    nameProperty = 'name',
    colorRange,
    min,
    max,
    noDataColor,
    showLegend = false,
    showTooltip = true,
    valueFormat = defaultValueFormat,
    tooltipFormatter,
    onRegionHover,
    onRegionClick,
    center,
    zoom = 1.25,
    roam = false,
    projection,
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
    'aria-label': ariaLabel = 'Choropleth map chart',
    ...rest
  } = $props();

  // ECharts has no public unregisterMap API, so reuse a deterministic
  // registration name for equivalent GeoJSON instead of creating one per mount.
  const mapName = $derived(getMapName(geoJson, mapNameProp));
  const palette = $derived(ChartPalette.mapColors(isDarkMode));

  // Register the GeoJSON with ECharts before the child Chart's setOption runs.
  $effect.pre(() => {
    const currentMapName = mapName;
    const currentGeoJson = geoJson;
    echarts.registerMap(currentMapName, currentGeoJson);
  });

  // The view fields (roam/zoom/center) reset the map when re-sent, so memoise
  // them on their primitive components and only re-apply on change — a data
  // refetch must not snap a roamed/zoomed map back to its initial view.
  // `isDarkMode` is a dependency because toggling the theme destroys and
  // recreates the ECharts instance (see EChart init effect); the fresh instance
  // needs the view re-applied or it resets aspectScale/zoom/center to defaults.
  const centerX = $derived(center?.[0]);
  const centerY = $derived(center?.[1]);
  const view = $derived.by(() => {
    void isDarkMode;
    return {
      roam,
      ...(roam
        ? {
            scaleLimit: {
              min: Math.min(1, zoom),
              max: zoom * MAX_ZOOM_FACTOR,
            },
          }
        : {}),
      center:
        centerX !== undefined && centerY !== undefined
          ? [centerX, centerY]
          : undefined,
      zoom,
      // Crop empty poles / Antarctica so land fills the container.
      boundingCoords: DEFAULT_BOUNDING_COORDS,
      ...(resolveProjection(projection)
        ? { projection: resolveProjection(projection) }
        : { aspectScale: 1 }),
    };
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

  // Update the applied-view ref post-commit (not during derived evaluation) so
  // the view is only embedded in `options` when its identity actually changed.
  // Plain (non-reactive) var mirrors upstream's appliedViewRef.
  let appliedView = undefined;
  $effect(() => {
    appliedView = view;
  });

  const options = $derived.by(() => {
    const colors = colorRange ?? palette.scale;
    const noData = noDataColor ?? palette.area;

    const regions = data.map((row) => ({
      name: resolve(row, name),
      value: resolve(row, value),
      datum: row,
    }));

    const values = regions.map((r) => r.value);
    const vmin = values.length ? Math.min(...values) : 0;
    const vmax = values.length ? Math.max(...values) : 1;
    const resolvedMin = min ?? vmin;
    const resolvedMax = max ?? (vmax > vmin ? vmax : vmin + 1);

    const visualMap = {
      type: 'continuous',
      show: showLegend,
      min: resolvedMin,
      max: resolvedMax,
      calculable: false,
      hoverLink: false,
      inRange: { color: colors },
      orient: 'horizontal',
      text: ['High', 'Low'],
      left: 0,
      bottom: 8,
      textStyle: {
        color: ChartPalette.text('primary', isDarkMode),
        fontSize: 11,
      },
    };

    return {
      backgroundColor: 'transparent',
      animation: true,
      animationDuration: 500,
      animationDurationUpdate: 0,
      visualMap,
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
              // Suppress the tooltip for regions with no matching data row.
              if (row === undefined) return '';
              if (tooltipFormatter) return tooltipFormatter(row);
              const v =
                typeof p.value === 'number' && !Number.isNaN(p.value)
                  ? p.value
                  : undefined;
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
          id: 'regions',
          type: 'map',
          map: mapName,
          nameProperty,
          ...(appliedView !== view ? view : {}),
          data: regions,
          itemStyle: {
            areaColor: noData,
            borderColor: 'transparent',
            borderWidth: 0,
          },
          label: { show: false },
          emphasis: {
            focus: 'self',
            label: { show: false },
            itemStyle: {
              areaColor: 'inherit',
            },
          },
          blur: {
            label: { show: false },
            itemStyle: { opacity: 0.45 },
          },
          select: { disabled: true },
          z: 1,
        },
      ],
    };
  });

  const handleMouseOver = (params) => {
    const datum = params.data?.datum;
    if (datum !== undefined) onRegionHover?.(datum);
  };

  const handleMouseOut = () => {
    onRegionHover?.(undefined);
  };

  const handleClick = (params) => {
    const datum = params.data?.datum;
    if (datum !== undefined) onRegionClick?.(datum);
  };

  const onEvents = $derived({
    ...(onRegionHover
      ? {
          mouseover: handleMouseOver,
          mouseout: handleMouseOut,
          globalout: handleMouseOut,
        }
      : {}),
    ...(onRegionClick ? { click: handleClick } : {}),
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
