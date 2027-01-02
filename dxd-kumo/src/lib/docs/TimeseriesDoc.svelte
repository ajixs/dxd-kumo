<script>
  // Docs page for `charts/timeseries`, modeled on the upstream
  // kumo-docs-astro pages/charts/timeseries.mdx + ChartDemo.tsx demos.
  import ComponentExample from './ComponentExample.svelte';
  import TimeseriesBasic from './demos/timeseries/Basic.svelte';
  import TimeseriesDiscrete from './demos/timeseries/Discrete.svelte';
  import TimeseriesMarkers from './demos/timeseries/Markers.svelte';
  import TimeseriesThresholds from './demos/timeseries/Thresholds.svelte';
  import TimeseriesCustomFormat from './demos/timeseries/CustomFormat.svelte';
  import TimeseriesGradient from './demos/timeseries/Gradient.svelte';
  import TimeseriesIncomplete from './demos/timeseries/Incomplete.svelte';
  import TimeseriesTimeRange from './demos/timeseries/TimeRange.svelte';
  import TimeseriesTooltipFooter from './demos/timeseries/TooltipFooter.svelte';
  import TimeseriesFollowCursor from './demos/timeseries/FollowCursor.svelte';
  import TimeseriesTooltipBoundary from './demos/timeseries/TooltipBoundary.svelte';
  import TimeseriesBar from './demos/timeseries/Bar.svelte';
  import TimeseriesLegendHighlight from './demos/timeseries/LegendHighlight.svelte';
  import TimeseriesLegendClick from './demos/timeseries/LegendClick.svelte';
  import TimeseriesLoadingLine from './demos/timeseries/LoadingLine.svelte';
  import TimeseriesLoadingBar from './demos/timeseries/LoadingBar.svelte';
  import basicCode from './demos/timeseries/Basic.svelte?raw';
  import discreteCode from './demos/timeseries/Discrete.svelte?raw';
  import markersCode from './demos/timeseries/Markers.svelte?raw';
  import thresholdsCode from './demos/timeseries/Thresholds.svelte?raw';
  import customFormatCode from './demos/timeseries/CustomFormat.svelte?raw';
  import gradientCode from './demos/timeseries/Gradient.svelte?raw';
  import incompleteCode from './demos/timeseries/Incomplete.svelte?raw';
  import timeRangeCode from './demos/timeseries/TimeRange.svelte?raw';
  import footerCode from './demos/timeseries/TooltipFooter.svelte?raw';
  import followCursorCode from './demos/timeseries/FollowCursor.svelte?raw';
  import boundaryCode from './demos/timeseries/TooltipBoundary.svelte?raw';
  import barCode from './demos/timeseries/Bar.svelte?raw';
  import legendHighlightCode from './demos/timeseries/LegendHighlight.svelte?raw';
  import legendClickCode from './demos/timeseries/LegendClick.svelte?raw';
  import loadingLineCode from './demos/timeseries/LoadingLine.svelte?raw';
  import loadingBarCode from './demos/timeseries/LoadingBar.svelte?raw';
</script>

<h1>Timeseries Chart</h1>
<p>
  A specialized chart for displaying time-based data. Each data point is a tuple
  of <code>[timestamp_in_ms, value]</code>.
</p>

<h2>Basic Line Chart</h2>
<p>A simple line chart displaying multiple data series over time.</p>
<ComponentExample code={basicCode}>
  <TimeseriesBasic />
</ComponentExample>

<h2>Discrete Count Data</h2>
<p>
  Set <code>yAxisMinInterval={'{1}'}</code> for discrete values such as request
  counts. This prevents fractional y-axis tick marks while leaving the default
  axis behavior unchanged for rates and other continuous values.
</p>
<ComponentExample code={discreteCode}>
  <TimeseriesDiscrete />
</ComponentExample>

<h2>Reference Markers</h2>
<p>
  Use the <code>markers</code> prop to render vertical reference lines at
  specific timestamps, such as deployments, releases, or configuration changes.
  Markers can include short labels, descriptions for tooltips, colors, and line
  styles.
</p>
<ComponentExample code={markersCode}>
  <TimeseriesMarkers />
</ComponentExample>

<h2>Thresholds</h2>
<p>
  Use the <code>thresholds</code> prop to render horizontal reference lines on
  the value axis, such as memory limits or quota boundaries. Thresholds include
  a value and color, with an optional label.
</p>
<ComponentExample code={thresholdsCode}>
  <TimeseriesThresholds />
</ComponentExample>

<h2>Custom Timestamp and Value Formats</h2>
<p>
  Use <code>xAxisTickFormat</code> to customize x-axis labels and
  <code>tooltipTimestampFormat</code> to customize timestamps in standard and
  marker tooltips. Both receive the raw timestamp in milliseconds, so the same
  user-selected time zone can be applied consistently. Tooltip timestamps use
  the browser's locale and time zone when no formatter is provided.
</p>
<ComponentExample code={customFormatCode}>
  <TimeseriesCustomFormat />
</ComponentExample>

<h2>Gradient Fill</h2>
<p>
  Set <code>gradient</code> to <code>true</code> to render a vertical gradient
  fill beneath each line series. The fill fades from the series color at the top
  to transparent at the bottom, giving the chart a polished area-chart look
  without losing the clarity of individual lines.
</p>
<ComponentExample code={gradientCode}>
  <TimeseriesGradient />
</ComponentExample>

<h2>Incomplete Data</h2>
<p>
  Use the <code>incomplete</code> prop to indicate regions where data may be
  incomplete or still being collected.
</p>
<ComponentExample code={incompleteCode}>
  <TimeseriesIncomplete />
</ComponentExample>

<h2>Time Range Selection</h2>
<p>
  Enable time range selection by providing the <code>onTimeRangeChange</code>
  callback. Users can click and drag on the chart to select a time range.
</p>
<ComponentExample code={timeRangeCode}>
  <TimeseriesTimeRange />
</ComponentExample>

<h2>Tooltip footer</h2>
<p>
  Use the <code>tooltipFooter</code> prop to add brief supporting text below
  the values in standard series tooltips. It works with every timeseries chart
  configuration, including line, bar, gradient, threshold, and custom-axis
  charts.
</p>
<ComponentExample code={footerCode}>
  <TimeseriesTooltipFooter />
</ComponentExample>

<h2>Tooltip Cursor Tracking</h2>
<p>
  Use the <code>tooltipFollowCursor</code> prop to control which axis the
  tooltip tracks the cursor on. The default is <code>"both"</code>, which
  follows the cursor freely. Set it to <code>"x"</code> for a Recharts-style
  axis-locked tooltip that only moves horizontally.
</p>
<ComponentExample code={followCursorCode}>
  <TimeseriesFollowCursor />
</ComponentExample>

<h2>Tooltip Boundary</h2>
<p>
  Use the <code>tooltipBoundary</code> prop to constrain the tooltip to a
  specific container element. By default the tooltip avoids overflowing any
  clipping ancestor (scroll containers, viewports). Pass a DOM element to
  restrict it further — useful when the chart lives inside a card or panel and
  the tooltip shouldn't escape it.
</p>
<ComponentExample code={boundaryCode}>
  <TimeseriesTooltipBoundary />
</ComponentExample>

<h2>Bar Chart</h2>
<p>
  Set <code>type="bar"</code> to render series as stacked bars instead of
  lines. All other props — axes, tooltips, colors — work identically.
</p>
<ComponentExample code={barCode}>
  <TimeseriesBar />
</ComponentExample>

<h2>Legend Highlight</h2>
<p>
  Hovering a legend item highlights the corresponding series on the chart and
  fades the others. Use <code>onPointerEnter</code> and
  <code>onPointerLeave</code> on <code>ChartLegend</code> items together with
  <code>dispatchAction</code> on the chart instance.
</p>
<ComponentExample code={legendHighlightCode}>
  <TimeseriesLegendHighlight />
</ComponentExample>

<h2>Legend Click</h2>
<p>
  Clicking a <code>ChartLegend</code> item isolates that series, showing only
  it and hiding the rest. Clicking the already-isolated series restores them
  all.
</p>
<ComponentExample code={legendClickCode}>
  <TimeseriesLegendClick />
</ComponentExample>

<h2>Loading State</h2>
<p>
  Set <code>loading</code> to <code>true</code> to show a skeleton that
  matches the chart's <code>type</code> while data loads.
</p>

<h3>Line</h3>
<ComponentExample code={loadingLineCode}>
  <TimeseriesLoadingLine />
</ComponentExample>

<h3>Bar</h3>
<ComponentExample code={loadingBarCode}>
  <TimeseriesLoadingBar />
</ComponentExample>
