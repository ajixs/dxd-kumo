<script>
  // Docs page for `charts/timeseries`, modeled on the upstream
  // kumo-docs-astro pages/charts/timeseries.mdx + ChartDemo.tsx demos.
  import * as echarts from 'echarts/core';
  import { BarChart, LineChart } from 'echarts/charts';
  import {
    AriaComponent,
    AxisPointerComponent,
    BrushComponent,
    GridComponent,
    LegendComponent,
    MarkLineComponent,
    ToolboxComponent,
    TooltipComponent,
  } from 'echarts/components';
  import { CanvasRenderer } from 'echarts/renderers';
  import { LabelLayout, UniversalTransition } from 'echarts/features';

  import TimeseriesChart from '../custom/TimeseriesChart.svelte';
  import { ChartPalette } from '../custom/Color.js';
  import ChartLegend from '../custom/ChartLegend.svelte';
  import LayerCard from '../custom/LayerCard.svelte';
  import LayerCardPrimary from '../custom/LayerCardPrimary.svelte';
  import LayerCardSecondary from '../custom/LayerCardSecondary.svelte';
  import Select from '../custom/Select.svelte';
  import ComponentExample from './ComponentExample.svelte';
  import PropsTable from './PropsTable.svelte';
  import Snippet from './Snippet.svelte';

  echarts.use([
    BarChart,
    LineChart,
    AxisPointerComponent,
    BrushComponent,
    GridComponent,
    LegendComponent,
    MarkLineComponent,
    ToolboxComponent,
    TooltipComponent,
    AriaComponent,
    LabelLayout,
    UniversalTransition,
    CanvasRenderer,
  ]);


  const basicCode = `
<script>
  import { TimeseriesChart } from '@dxd/kumo';
  import * as echarts from 'echarts/core';
  import { LineChart } from 'echarts/charts';
  import {
    AriaComponent, AxisPointerComponent, BrushComponent, GridComponent, MarkLineComponent,
    ToolboxComponent, TooltipComponent,
  } from 'echarts/components';
  import { CanvasRenderer } from 'echarts/renderers';

  echarts.use([
    LineChart, AriaComponent, AxisPointerComponent, BrushComponent, GridComponent,
    MarkLineComponent, ToolboxComponent, TooltipComponent, CanvasRenderer,
  ]);

  const requestsData = buildSeriesData(0);
  const errorsData = buildSeriesData(1, 20, 0.3);

  function buildSeriesData(seed = 0, points = 20, scale = 1) {
    const end = Date.now();
    return Array.from({ length: points }, (_, i) => {
      const ts = end - (points - 1 - i) * 60_000;
      const value = Math.round((30 + seed * 15 + i * 0.5 + ((i * 37) % 5)) * 100) / 100;
      return [ts, value * scale];
    });
  }

<\/script>

<TimeseriesChart
  echarts={echarts}
  data={[
    { name: 'Requests', data: requestsData, color: '#B9D6FF' },
    { name: 'Errors', data: errorsData, color: '#FC574A' },
  ]}
  xAxisName="Time (UTC)"
  yAxisName="Count"
/>`;

  const discreteCode = `
<script>
  import { TimeseriesChart } from '@dxd/kumo';
  import * as echarts from 'echarts/core';
  import { LineChart } from 'echarts/charts';
  import {
    AriaComponent, AxisPointerComponent, BrushComponent, GridComponent, MarkLineComponent,
    ToolboxComponent, TooltipComponent,
  } from 'echarts/components';
  import { CanvasRenderer } from 'echarts/renderers';

  echarts.use([
    LineChart, AriaComponent, AxisPointerComponent, BrushComponent, GridComponent,
    MarkLineComponent, ToolboxComponent, TooltipComponent, CanvasRenderer,
  ]);

  const values = [0, 1, 3, 2, 5, 4, 7, 3, 6, 2, 4, 1];
  const end = Date.now();
  const data = [
    {
      name: 'Requests',
      color: '#B9D6FF',
      data: values.map((value, index) => [end - (values.length - index - 1) * 60_000, value]),
    },
  ];
<\/script>

<TimeseriesChart
  echarts={echarts}
  {data}
  xAxisName="Time (UTC)"
  yAxisName="Requests"
  yAxisMinInterval={1}
/>`;

  const markersCode = `
<script>
  import { TimeseriesChart } from '@dxd/kumo';
  import * as echarts from 'echarts/core';
  import { LineChart } from 'echarts/charts';
  import {
    AriaComponent, AxisPointerComponent, BrushComponent, GridComponent, MarkLineComponent,
    ToolboxComponent, TooltipComponent,
  } from 'echarts/components';
  import { CanvasRenderer } from 'echarts/renderers';

  echarts.use([
    LineChart, AriaComponent, AxisPointerComponent, BrushComponent, GridComponent,
    MarkLineComponent, ToolboxComponent, TooltipComponent, CanvasRenderer,
  ]);

  const end = Date.now();
  const data = [
    { name: 'Requests', color: '#B9D6FF', data: buildSeriesData(0) },
    { name: 'Errors', color: '#FC574A', data: buildSeriesData(1, 20, 0.3) },
  ];
  const markers = [
    { timestamp: end - 15 * 60_000, label: 'change a1b2c3d4', description: 'Configuration change applied' },
    { timestamp: end - 14 * 60_000, label: 'change b2c3d4e5', description: 'Routing rule updated' },
    { timestamp: end - 13 * 60_000, label: 'change c3d4e5f6', description: 'Limit adjusted' },
    { timestamp: end - 4 * 60_000, label: 'change e5f6g7h8', description: 'New version released', lineStyle: 'dotted' },
  ];

  function buildSeriesData(seed = 0, points = 20, scale = 1) {
    const end = Date.now();
    return Array.from({ length: points }, (_, i) => {
      const ts = end - (points - 1 - i) * 60_000;
      const value = Math.round((30 + seed * 15 + i * 0.5 + ((i * 37) % 5)) * 100) / 100;
      return [ts, value * scale];
    });
  }

<\/script>

<TimeseriesChart
  echarts={echarts}
  {data}
  {markers}
  xAxisName="Time (UTC)"
  yAxisName="Count"
/>`;

  const thresholdsCode = `
<script>
  import { TimeseriesChart } from '@dxd/kumo';
  import * as echarts from 'echarts/core';
  import { LineChart } from 'echarts/charts';
  import {
    AriaComponent, AxisPointerComponent, BrushComponent, GridComponent, MarkLineComponent,
    ToolboxComponent, TooltipComponent,
  } from 'echarts/components';
  import { CanvasRenderer } from 'echarts/renderers';

  echarts.use([
    LineChart, AriaComponent, AxisPointerComponent, BrushComponent, GridComponent,
    MarkLineComponent, ToolboxComponent, TooltipComponent, CanvasRenderer,
  ]);

  const data = [
    { name: 'Memory used', color: '#B9D6FF', data: buildSeriesData(0) },
  ];

  function buildSeriesData(seed = 0, points = 20, scale = 1) {
    const end = Date.now();
    return Array.from({ length: points }, (_, i) => {
      const ts = end - (points - 1 - i) * 60_000;
      const value = Math.round((30 + seed * 15 + i * 0.5 + ((i * 37) % 5)) * 100) / 100;
      return [ts, value * scale];
    });
  }

<\/script>

<TimeseriesChart
  echarts={echarts}
  {data}
  thresholds={[{ value: 55, label: 'Memory limit', color: '#FC574A' }]}
  xAxisName="Time (UTC)"
  yAxisName="Memory (MB)"
/>`;

  const customFormatCode = `<script>
  import { TimeseriesChart } from '@dxd/kumo';
  import * as echarts from 'echarts/core';
  import { LineChart } from 'echarts/charts';
  import {
    AriaComponent, AxisPointerComponent, BrushComponent, GridComponent, MarkLineComponent,
    ToolboxComponent, TooltipComponent,
  } from 'echarts/components';
  import { CanvasRenderer } from 'echarts/renderers';

  echarts.use([
    LineChart, AriaComponent, AxisPointerComponent, BrushComponent,
    GridComponent, ToolboxComponent, TooltipComponent, CanvasRenderer,
  ]);

  const end = Date.now();
  const data = [
    { name: 'Requests', color: '#B9D6FF',
      data: Array.from({ length: 20 }, (_, i) => [end - (19 - i) * 60_000, 8_000 + i * 350]) },
  ];
<\/script>

<TimeseriesChart
  echarts={echarts}
  {data}
  xAxisName="Time (UTC)"
  yAxisName="Requests"
  xAxisTickFormat={(ts) =>
    new Intl.DateTimeFormat(undefined, {
      timeZone: 'UTC',
      hour: '2-digit',
      minute: '2-digit',
    }).format(ts)}
  yAxisTickFormat={(value) => (value >= 1000 ? \`\${value / 1000}k\` : value.toString())}
  tooltipValueFormat={(value) => \`\${(value / 1000).toFixed(1)}k requests\`}
  tooltipTimestampFormat={(ts) =>
    new Intl.DateTimeFormat(undefined, {
      timeZone: 'UTC',
      dateStyle: 'medium',
      timeStyle: 'medium',
    }).format(ts)}
/>`;

  const gradientCode = `
<script>
  import { TimeseriesChart } from '@dxd/kumo';
  import * as echarts from 'echarts/core';
  import { LineChart } from 'echarts/charts';
  import {
    AriaComponent, AxisPointerComponent, BrushComponent, GridComponent, MarkLineComponent,
    ToolboxComponent, TooltipComponent,
  } from 'echarts/components';
  import { CanvasRenderer } from 'echarts/renderers';

  echarts.use([
    LineChart, AriaComponent, AxisPointerComponent, BrushComponent, GridComponent,
    MarkLineComponent, ToolboxComponent, TooltipComponent, CanvasRenderer,
  ]);

  const data = [
    { name: 'Requests', color: '#B9D6FF', data: buildSeriesData(0) },
    { name: 'Errors', color: '#FC574A', data: buildSeriesData(1, 20, 0.3) },
  ];

  function buildSeriesData(seed = 0, points = 20, scale = 1) {
    const end = Date.now();
    return Array.from({ length: points }, (_, i) => {
      const ts = end - (points - 1 - i) * 60_000;
      const value = Math.round((30 + seed * 15 + i * 0.5 + ((i * 37) % 5)) * 100) / 100;
      return [ts, value * scale];
    });
  }

<\/script>

<TimeseriesChart
  echarts={echarts}
  {data}
  xAxisName="Time (UTC)"
  yAxisName="Count"
  gradient
/>`;

  const incompleteCode = `
<script>
  import { TimeseriesChart } from '@dxd/kumo';
  import * as echarts from 'echarts/core';
  import { LineChart } from 'echarts/charts';
  import {
    AriaComponent, AxisPointerComponent, BrushComponent, GridComponent, MarkLineComponent,
    ToolboxComponent, TooltipComponent,
  } from 'echarts/components';
  import { CanvasRenderer } from 'echarts/renderers';

  echarts.use([
    LineChart, AriaComponent, AxisPointerComponent, BrushComponent, GridComponent,
    MarkLineComponent, ToolboxComponent, TooltipComponent, CanvasRenderer,
  ]);

  const end = Date.now();
  const data = [
    { name: 'Bandwidth', color: '#4290F0', data: buildSeriesData(0) },
  ];
  const incompleteTimestamp = end - 5 * 60_000;

  function buildSeriesData(seed = 0, points = 20, scale = 1) {
    const end = Date.now();
    return Array.from({ length: points }, (_, i) => {
      const ts = end - (points - 1 - i) * 60_000;
      const value = Math.round((30 + seed * 15 + i * 0.5 + ((i * 37) % 5)) * 100) / 100;
      return [ts, value * scale];
    });
  }

<\/script>

<TimeseriesChart
  echarts={echarts}
  {data}
  xAxisName="Time (UTC)"
  yAxisName="Mbps"
  incomplete={{ after: incompleteTimestamp }}
/>`;

  const timeRangeCode = `<script>
  import { TimeseriesChart } from '@dxd/kumo';
  import * as echarts from 'echarts/core';
  import { LineChart } from 'echarts/charts';
  import {
    AriaComponent, AxisPointerComponent, BrushComponent, GridComponent, MarkLineComponent,
    ToolboxComponent, TooltipComponent,
  } from 'echarts/components';
  import { CanvasRenderer } from 'echarts/renderers';

  echarts.use([
    LineChart, AriaComponent, AxisPointerComponent, BrushComponent,
    GridComponent, ToolboxComponent, TooltipComponent, CanvasRenderer,
  ]);

  const end = Date.now();
  const data = [
    { name: 'CPU Usage', color: '#4290F0',
      data: Array.from({ length: 20 }, (_, i) => [end - (19 - i) * 60_000, 30 + i * 2]) },
  ];
  let timeRangeReadout = $state('');

  function handleTimeRangeChange(from, to) {
    timeRangeReadout = \`From: \${new Date(from).toLocaleString()} — To: \${new Date(to).toLocaleString()}\`;
  }
<\/script>

<p class="text-sm text-kumo-subtle">{timeRangeReadout}</p>

<TimeseriesChart
  echarts={echarts}
  {data}
  xAxisName="Time (UTC)"
  yAxisName="%"
  onTimeRangeChange={handleTimeRangeChange}
/>`;

  const footerCode = `
<script>
  import { TimeseriesChart, ChartLegend, LayerCard, LayerCardPrimary, LayerCardSecondary } from '@dxd/kumo';
  import * as echarts from 'echarts/core';
  import { LineChart } from 'echarts/charts';
  import {
    AriaComponent, AxisPointerComponent, BrushComponent, GridComponent, MarkLineComponent,
    ToolboxComponent, TooltipComponent,
  } from 'echarts/components';
  import { CanvasRenderer } from 'echarts/renderers';

  echarts.use([
    LineChart, AriaComponent, AxisPointerComponent, BrushComponent, GridComponent,
    MarkLineComponent, ToolboxComponent, TooltipComponent, CanvasRenderer,
  ]);

  const data = [
    { name: 'P99', color: '#FC574A', data: buildSeriesData(3) },
    { name: 'P95', color: '#F8A054', data: buildSeriesData(2, 20, 0.6) },
    { name: 'P75', color: '#94A3B8', data: buildSeriesData(1, 20, 0.4) },
    { name: 'P50', color: '#94A3B8', data: buildSeriesData(0, 20, 0.2) },
  ];

  function buildSeriesData(seed = 0, points = 20, scale = 1) {
    const end = Date.now();
    return Array.from({ length: points }, (_, i) => {
      const ts = end - (points - 1 - i) * 60_000;
      const value = Math.round((30 + seed * 15 + i * 0.5 + ((i * 37) % 5)) * 100) / 100;
      return [ts, value * scale];
    });
  }

<\/script>

<LayerCard>
  <LayerCardSecondary>Read latency</LayerCardSecondary>
  <LayerCardPrimary>
    <div class="mb-2 flex gap-4 divide-x divide-kumo-hairline px-2">
      <ChartLegend variant="large" name="P99" color="#FC574A" value="124" unit="ms" />
      <ChartLegend variant="large" name="P95" color="#F8A054" value="76" unit="ms" />
      <ChartLegend variant="large" name="P75" color="#94A3B8" value="32" unit="ms" />
      <ChartLegend variant="large" name="P50" color="#94A3B8" value="10" unit="ms" />
    </div>
    <TimeseriesChart
      echarts={echarts}
      {data}
      height={300}
      xAxisName="Time (UTC)"
      tooltipFooter="Percentiles use a five-minute rolling window."
    />
  </LayerCardPrimary>
</LayerCard>`;

  const followCursorCode = `
<script>
  import { TimeseriesChart, Select } from '@dxd/kumo';
  import * as echarts from 'echarts/core';
  import { LineChart } from 'echarts/charts';
  import {
    AriaComponent, AxisPointerComponent, BrushComponent, GridComponent, MarkLineComponent,
    ToolboxComponent, TooltipComponent,
  } from 'echarts/components';
  import { CanvasRenderer } from 'echarts/renderers';

  echarts.use([
    LineChart, AriaComponent, AxisPointerComponent, BrushComponent, GridComponent,
    MarkLineComponent, ToolboxComponent, TooltipComponent, CanvasRenderer,
  ]);

  const data = [
    { name: 'P99', color: '#FC574A', data: buildSeriesData(0) },
    { name: 'P50', color: '#94A3B8', data: buildSeriesData(1, 20, 0.4) },
  ];
  let followCursor = $state('both');
  const followCursorItems = { both: 'Both axes', x: 'X-axis only' };

  function buildSeriesData(seed = 0, points = 20, scale = 1) {
    const end = Date.now();
    return Array.from({ length: points }, (_, i) => {
      const ts = end - (points - 1 - i) * 60_000;
      const value = Math.round((30 + seed * 15 + i * 0.5 + ((i * 37) % 5)) * 100) / 100;
      return [ts, value * scale];
    });
  }

<\/script>

<div class="flex w-full flex-col gap-4">
  <Select
    label="Tooltip follow cursor"
    items={followCursorItems}
    value={followCursor}
    onValueChange={(v) => {
      if (v) followCursor = v;
    }}
  />
  <TimeseriesChart
    echarts={echarts}
    {data}
    xAxisName="Time (UTC)"
    yAxisName="Latency (ms)"
    tooltipFollowCursor={followCursor}
  />
</div>`;

  const boundaryCode = `
<script>
  import { TimeseriesChart } from '@dxd/kumo';
  import * as echarts from 'echarts/core';
  import { LineChart } from 'echarts/charts';
  import {
    AriaComponent, AxisPointerComponent, BrushComponent, GridComponent, MarkLineComponent,
    ToolboxComponent, TooltipComponent,
  } from 'echarts/components';
  import { CanvasRenderer } from 'echarts/renderers';

  echarts.use([
    LineChart, AriaComponent, AxisPointerComponent, BrushComponent, GridComponent,
    MarkLineComponent, ToolboxComponent, TooltipComponent, CanvasRenderer,
  ]);

  const data = [
    { name: 'Requests', color: '#B9D6FF', data: buildSeriesData(0) },
    { name: 'Errors', color: '#FC574A', data: buildSeriesData(1, 20, 0.3) },
  ];
  let boundaryElement = $state(null);

  function buildSeriesData(seed = 0, points = 20, scale = 1) {
    const end = Date.now();
    return Array.from({ length: points }, (_, i) => {
      const ts = end - (points - 1 - i) * 60_000;
      const value = Math.round((30 + seed * 15 + i * 0.5 + ((i * 37) % 5)) * 100) / 100;
      return [ts, value * scale];
    });
  }

<\/script>

<div
  bind:this={boundaryElement}
  class="w-full overflow-auto rounded-lg border border-kumo-line"
  style="height: 300px"
>
  <TimeseriesChart
    echarts={echarts}
    {data}
    xAxisName="Time (UTC)"
    yAxisName="Count"
    height={280}
    tooltipBoundary={boundaryElement ?? undefined}
  />
</div>`;

  const barCode = `
<script>
  import { TimeseriesChart } from '@dxd/kumo';
  import * as echarts from 'echarts/core';
  import { BarChart } from 'echarts/charts';
  import {
    AriaComponent, AxisPointerComponent, BrushComponent, GridComponent, MarkLineComponent,
    ToolboxComponent, TooltipComponent,
  } from 'echarts/components';
  import { CanvasRenderer } from 'echarts/renderers';

  echarts.use([
    BarChart, AriaComponent, AxisPointerComponent, BrushComponent, GridComponent,
    ToolboxComponent, TooltipComponent, CanvasRenderer,
  ]);

  const data = [
    { name: 'Requests where age > 10', color: '#B9D6FF', data: buildSeriesData(0, 20) },
    { name: 'Errors', color: '#FC574A', data: buildSeriesData(1, 20, 0.3) },
  ];

  function buildSeriesData(seed = 0, points = 20, scale = 1) {
    const end = Date.now();
    return Array.from({ length: points }, (_, i) => {
      const ts = end - (points - 1 - i) * 60_000;
      const value = Math.round((30 + seed * 15 + i * 0.5 + ((i * 37) % 5)) * 100) / 100;
      return [ts, value * scale];
    });
  }

<\/script>

<TimeseriesChart
  echarts={echarts}
  type="bar"
  {data}
  xAxisName="Time (UTC)"
  yAxisName="Count"
  tooltipValueFormat={(r) => r.toFixed(2)}
/>`;





  const loadingBarCode = `
<script>
  import { TimeseriesChart } from '@dxd/kumo';
  import * as echarts from 'echarts/core';
  import { BarChart } from 'echarts/charts';
  import {
    AriaComponent, AxisPointerComponent, BrushComponent, GridComponent, MarkLineComponent,
    ToolboxComponent, TooltipComponent,
  } from 'echarts/components';
  import { CanvasRenderer } from 'echarts/renderers';

  echarts.use([
    BarChart, AriaComponent, AxisPointerComponent, BrushComponent, GridComponent,
    ToolboxComponent, TooltipComponent, CanvasRenderer,
  ]);

<\/script>

<TimeseriesChart
  echarts={echarts}
  type="bar"
  data={[]}
  loading
  xAxisName="Time (UTC)"
  yAxisName="Count"
/>`;

  const loadingLineCode = `
<script>
  import { TimeseriesChart } from '@dxd/kumo';
  import * as echarts from 'echarts/core';
  import { LineChart } from 'echarts/charts';
  import {
    AriaComponent, AxisPointerComponent, BrushComponent, GridComponent, MarkLineComponent,
    ToolboxComponent, TooltipComponent,
  } from 'echarts/components';
  import { CanvasRenderer } from 'echarts/renderers';

  echarts.use([
    LineChart, AriaComponent, AxisPointerComponent, BrushComponent, GridComponent,
    MarkLineComponent, ToolboxComponent, TooltipComponent, CanvasRenderer,
  ]);

<\/script>

<TimeseriesChart echarts={echarts} data={[]} loading xAxisName="Time (UTC)" yAxisName="Count" />`;

  const legendClickCode = `<script>
  import { TimeseriesChart, ChartLegend } from '@dxd/kumo';
  import * as echarts from 'echarts/core';
  import { LineChart } from 'echarts/charts';
  import {
    AriaComponent, AxisPointerComponent, BrushComponent, GridComponent, LegendComponent,
    MarkLineComponent, ToolboxComponent, TooltipComponent,
  } from 'echarts/components';
  import { CanvasRenderer } from 'echarts/renderers';

  echarts.use([
    LineChart, AriaComponent, AxisPointerComponent, BrushComponent,
    GridComponent, LegendComponent, MarkLineComponent,
    ToolboxComponent, TooltipComponent, CanvasRenderer,
  ]);

  const start = Date.UTC(2026, 0, 1);
  const data = [
    { name: 'P99', color: '#FC574A', data: [124, 110, 132, 118].map((value, i) => [start + i * 60000, value]) },
    { name: 'P95', color: '#F8A054', data: [76, 68, 82, 72].map((value, i) => [start + i * 60000, value]) },
  ];

  let chart = $state(null);
  let hidden = $state({});

  const series = [
    { name: 'P99', color: '#FC574A', value: '124', unit: 'ms' },
    { name: 'P95', color: '#F8A054', value: '76', unit: 'ms' },
  ];

  function toggle(name) {
    const chartInstance = chart?.getChart();
    if (!chartInstance) return;

    // Clicking the already-isolated series restores every series.
    const alreadyIsolated = series.every((s) =>
      s.name === name ? !hidden[s.name] : hidden[s.name],
    );

    for (const s of series) {
      const shouldHide = alreadyIsolated ? false : s.name !== name;
      hidden[s.name] = shouldHide;
      chartInstance.dispatchAction({
        type: shouldHide ? 'legendUnSelect' : 'legendSelect',
        name: s.name,
      });
    }
    hidden = { ...hidden };
  }
<\/script>

<div class="mb-2 flex divide-x divide-kumo-line px-2">
  {#each series as s (s.name)}
    <ChartLegend
      variant="large"
      name={s.name}
      color={s.color}
      value={s.value}
      unit={s.unit}
      class="not-first:pl-4"
      inactive={hidden[s.name] ?? false}
      onClick={() => toggle(s.name)}
    />
  {/each}
</div>

<TimeseriesChart
  bind:this={chart}
  {echarts}
  data={data}
  height={300}
  xAxisName="Time (UTC)"
  enableLegendSelection
/>`;

  const legendHighlightCode = `<script>
  import { TimeseriesChart, ChartLegend } from '@dxd/kumo';
  import * as echarts from 'echarts/core';
  import { LineChart } from 'echarts/charts';
  import {
    AriaComponent, AxisPointerComponent, BrushComponent, GridComponent, LegendComponent,
    MarkLineComponent, ToolboxComponent, TooltipComponent,
  } from 'echarts/components';
  import { CanvasRenderer } from 'echarts/renderers';

  echarts.use([
    LineChart, AriaComponent, AxisPointerComponent, BrushComponent,
    GridComponent, LegendComponent, MarkLineComponent,
    ToolboxComponent, TooltipComponent, CanvasRenderer,
  ]);

  const start = Date.UTC(2026, 0, 1);
  const data = [
    { name: 'P99', color: '#FC574A', data: [124, 110, 132, 118].map((value, i) => [start + i * 60000, value]) },
    { name: 'P95', color: '#F8A054', data: [76, 68, 82, 72].map((value, i) => [start + i * 60000, value]) },
  ];

  let chart = $state(null);
  let hovered = $state(null);

  const series = [
    { name: 'P99', color: '#FC574A', value: '124', unit: 'ms' },
    { name: 'P95', color: '#F8A054', value: '76', unit: 'ms' },
  ];

  function highlight(name) {
    hovered = name;
    chart?.getChart()?.dispatchAction({ type: 'highlight', seriesName: name });
  }

  function clear(name) {
    hovered = null;
    chart?.getChart()?.dispatchAction({ type: 'downplay', seriesName: name });
  }
<\/script>

<div class="mb-2 flex divide-x divide-kumo-line px-2">
  {#each series as s (s.name)}
    <ChartLegend
      variant="large"
      name={s.name}
      color={s.color}
      value={s.value}
      unit={s.unit}
      class="not-first:pl-4"
      inactive={hovered !== null && hovered !== s.name}
      onPointerEnter={() => highlight(s.name)}
      onPointerLeave={() => clear(s.name)}
    />
  {/each}
</div>

<TimeseriesChart
  bind:this={chart}
  {echarts}
  data={data}
  height={300}
  xAxisName="Time (UTC)"
/>`;

  function buildSeriesData(seed = 0, points = 50, stepMs = 60_000, timeScale = 1) {
    const end = Date.now();
    const start = end - (points - 1) * stepMs;

    return Array.from({ length: points }, (_, i) => {
      const ts = start + i * stepMs;
      const trend = i * 0.15;
      const noise = (Math.random() - 0.5) * 8;
      const value = Math.round((30 + seed * 15 + trend + noise) * 100) / 100;
      return [ts, value * timeScale];
    });
  }

  // ── Basic ────────────────────────────────────────────────────────────────
  const basicData = [
    { name: 'Requests', data: buildSeriesData(0, 50, 60_000, 1), color: ChartPalette.semantic('Neutral') },
    { name: 'Errors', data: buildSeriesData(1, 50, 60_000, 0.3), color: ChartPalette.semantic('Attention') },
  ];

  // ── Reference markers ────────────────────────────────────────────────────
  const markerSeries = [
    { name: 'Requests', data: buildSeriesData(0, 50, 60_000, 1), color: ChartPalette.semantic('Neutral') },
    { name: 'Errors', data: buildSeriesData(1, 50, 60_000, 0.3), color: ChartPalette.semantic('Attention') },
  ];
  const demoMarkers = [
    { timestamp: markerSeries[0].data[15][0], label: 'change a1b2c3d4', description: 'Configuration change applied' },
    { timestamp: markerSeries[0].data[16][0], label: 'change b2c3d4e5', description: 'Routing rule updated' },
    { timestamp: markerSeries[0].data[17][0], label: 'change c3d4e5f6', description: 'Limit adjusted' },
    {
      timestamp: markerSeries[0].data[34][0],
      label: 'change e5f6g7h8',
      description: 'New version released',
      lineStyle: 'dotted',
    },
  ];

  // ── Thresholds ───────────────────────────────────────────────────────────
  const thresholdSeries = [
    { name: 'Memory used', data: buildSeriesData(0, 50, 60_000, 1), color: ChartPalette.semantic('Neutral') },
  ];

  // ── Discrete counts ─────────────────────────────────────────────────────
  const discreteData = (() => {
    const values = [0, 1, 3, 2, 5, 4, 7, 3, 6, 2, 4, 1];
    const end = Date.now();
    return [
      {
        name: 'Requests',
        data: values.map((value, index) => [end - (values.length - index - 1) * 60_000, value]),
        color: ChartPalette.semantic('Neutral'),
      },
    ];
  })();

  // ── Custom format ───────────────────────────────────────────────────────
  const customFormatData = [
    { name: 'Requests', data: buildSeriesData(0, 50, 60_000, 1000), color: ChartPalette.semantic('Neutral') },
  ];

  // ── Incomplete ──────────────────────────────────────────────────────────
  const incompleteData = [
    { name: 'Bandwidth', data: buildSeriesData(0, 50, 60_000, 1), color: ChartPalette.categorical(0) },
  ];
  const incompleteTimestamp = incompleteData[0].data[incompleteData[0].data.length - 5][0];

  // ── Time range ──────────────────────────────────────────────────────────
  const timeRangeData = [
    { name: 'CPU Usage', data: buildSeriesData(0, 50, 60_000, 1), color: ChartPalette.categorical(0) },
  ];
  let timeRangeReadout = $state('');
  function handleTimeRangeChange(from, to) {
    timeRangeReadout = `From: ${new Date(from).toLocaleString()} — To: ${new Date(to).toLocaleString()}`;
  }

  // ── Tooltip footer (latency percentiles) ────────────────────────────────
  const footerData = [
    { name: 'P99', data: buildSeriesData(3, 30, 60_000, 1), color: ChartPalette.semantic('Attention') },
    { name: 'P95', data: buildSeriesData(2, 30, 60_000, 0.6), color: ChartPalette.semantic('Warning') },
    { name: 'P75', data: buildSeriesData(1, 30, 60_000, 0.4), color: ChartPalette.semantic('Neutral') },
    { name: 'P50', data: buildSeriesData(0, 30, 60_000, 0.2), color: ChartPalette.semantic('Neutral') },
  ];

  // ── Tooltip follow cursor ───────────────────────────────────────────────
  const followCursorData = [
    { name: 'P99', data: buildSeriesData(0, 50, 60_000, 1), color: ChartPalette.semantic('Attention') },
    { name: 'P50', data: buildSeriesData(1, 50, 60_000, 0.4), color: ChartPalette.semantic('Neutral') },
  ];
  let followCursor = $state('both');
  const followCursorItems = { both: 'Both axes', x: 'X-axis only' };

  // ── Tooltip boundary ────────────────────────────────────────────────────
  const boundaryData = [
    { name: 'Requests', data: buildSeriesData(0, 50, 60_000, 1), color: ChartPalette.semantic('Neutral') },
    { name: 'Errors', data: buildSeriesData(1, 50, 60_000, 0.3), color: ChartPalette.semantic('Attention') },
  ];
  let boundaryElement = $state(null);

  // ── Bar chart ───────────────────────────────────────────────────────────
  const barData = [
    { name: 'Requests where age > 10', data: buildSeriesData(0, 20, 3_600_000, 1), color: ChartPalette.semantic('Neutral') },
    { name: 'Errors', data: buildSeriesData(1, 20, 3_600_000, 0.3), color: ChartPalette.semantic('Attention') },
  ];

  // ── Legend demos ────────────────────────────────────────────────────────
  const legendSeries = [
    { name: 'P99', color: ChartPalette.semantic('Attention'), value: '124', unit: 'ms' },
    { name: 'P95', color: ChartPalette.semantic('Warning'), value: '76', unit: 'ms' },
    { name: 'P75', color: ChartPalette.semantic('Neutral'), value: '32', unit: 'ms' },
    { name: 'P50', color: ChartPalette.semantic('Neutral'), value: '10', unit: 'ms' },
  ];
  const legendData = legendSeries.map((s, i) => ({
    name: s.name,
    data: buildSeriesData(3 - i, 30, 60_000, 1 - i * 0.2),
    color: s.color,
  }));
  let highlightChart = $state(null);
  let hoveredSeries = $state(null);
  let clickChart = $state(null);
  let hiddenSeries = $state({});

  function handleLegendClick(name) {
    const chart = clickChart?.getChart();
    if (!chart) return;

    const isIsolated = legendSeries.every((s) => (s.name === name ? !hiddenSeries[s.name] : hiddenSeries[s.name]));

    const next = {};
    for (const s of legendSeries) {
      const shouldHide = isIsolated ? false : s.name !== name;
      next[s.name] = shouldHide;
      chart.dispatchAction({
        type: shouldHide ? 'legendUnSelect' : 'legendSelect',
        name: s.name,
      });
    }
    hiddenSeries = next;
  }
</script>

<h1>Timeseries Chart</h1>
<p>
  A specialized chart for displaying time-based data. Each data point is a tuple
  of <code>[timestamp_in_ms, value]</code>.
</p>

<h2>Basic Line Chart</h2>
<p>A simple line chart displaying multiple data series over time.</p>
<ComponentExample code={basicCode}>
  <TimeseriesChart echarts={echarts} data={basicData} xAxisName="Time (UTC)" yAxisName="Count" />
</ComponentExample>

<h2>Discrete Count Data</h2>
<p>
  Set <code>yAxisMinInterval={'{1}'}</code> for discrete values such as request
  counts. This prevents fractional y-axis tick marks while leaving the default
  axis behavior unchanged for rates and other continuous values.
</p>
<ComponentExample code={discreteCode}>
  <TimeseriesChart
    echarts={echarts}
    data={discreteData}
    xAxisName="Time (UTC)"
    yAxisName="Requests"
    yAxisMinInterval={1}
  />
</ComponentExample>

<h2>Reference Markers</h2>
<p>
  Use the <code>markers</code> prop to render vertical reference lines at
  specific timestamps, such as deployments, releases, or configuration changes.
  Markers can include short labels, descriptions for tooltips, colors, and line
  styles.
</p>
<ComponentExample code={markersCode}>
  <TimeseriesChart
    echarts={echarts}
    data={markerSeries}
    markers={demoMarkers}
    xAxisName="Time (UTC)"
    yAxisName="Count"
  />
</ComponentExample>

<h2>Thresholds</h2>
<p>
  Use the <code>thresholds</code> prop to render horizontal reference lines on
  the value axis, such as memory limits or quota boundaries. Thresholds include
  a value and color, with an optional label.
</p>
<ComponentExample code={thresholdsCode}>
  <TimeseriesChart
    echarts={echarts}
    data={thresholdSeries}
    thresholds={[{ value: 55, label: 'Memory limit', color: ChartPalette.semantic('Attention') }]}
    xAxisName="Time (UTC)"
    yAxisName="Memory (MB)"
  />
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
  <TimeseriesChart
    echarts={echarts}
    data={customFormatData}
    xAxisName="Time (UTC)"
    yAxisName="Requests"
    xAxisTickFormat={(ts) =>
      new Intl.DateTimeFormat(undefined, {
        timeZone: 'UTC',
        hour: '2-digit',
        minute: '2-digit',
      }).format(ts)}
    yAxisTickFormat={(value) => (value >= 1000 ? `${value / 1000}k` : value.toString())}
    tooltipValueFormat={(value) => `${(value / 1000).toFixed(1)}k requests`}
    tooltipTimestampFormat={(ts) =>
      new Intl.DateTimeFormat(undefined, {
        timeZone: 'UTC',
        dateStyle: 'medium',
        timeStyle: 'medium',
      }).format(ts)}
  />
</ComponentExample>

<h2>Gradient Fill</h2>
<p>
  Set <code>gradient</code> to <code>true</code> to render a vertical gradient
  fill beneath each line series. The fill fades from the series color at the top
  to transparent at the bottom, giving the chart a polished area-chart look
  without losing the clarity of individual lines.
</p>
<ComponentExample code={gradientCode}>
  <TimeseriesChart echarts={echarts} data={basicData} xAxisName="Time (UTC)" yAxisName="Count" gradient />
</ComponentExample>

<h2>Incomplete Data</h2>
<p>
  Use the <code>incomplete</code> prop to indicate regions where data may be
  incomplete or still being collected.
</p>
<ComponentExample code={incompleteCode}>
  <TimeseriesChart
    echarts={echarts}
    data={incompleteData}
    xAxisName="Time (UTC)"
    yAxisName="Mbps"
    incomplete={{ after: incompleteTimestamp }}
  />
</ComponentExample>

<h2>Time Range Selection</h2>
<p>
  Enable time range selection by providing the <code>onTimeRangeChange</code>
  callback. Users can click and drag on the chart to select a time range.
</p>
<ComponentExample code={timeRangeCode}>
  <p class="text-sm text-kumo-subtle">{timeRangeReadout}</p>
  <TimeseriesChart
    echarts={echarts}
    data={timeRangeData}
    xAxisName="Time (UTC)"
    yAxisName="%"
    onTimeRangeChange={handleTimeRangeChange}
  />
</ComponentExample>

<h2>Tooltip footer</h2>
<p>
  Use the <code>tooltipFooter</code> prop to add brief supporting text below
  the values in standard series tooltips. It works with every timeseries chart
  configuration, including line, bar, gradient, threshold, and custom-axis
  charts.
</p>
<ComponentExample code={footerCode}>
  <LayerCard>
    <LayerCardSecondary>Read latency</LayerCardSecondary>
    <LayerCardPrimary>
      <div class="mb-2 flex gap-4 divide-x divide-kumo-hairline px-2">
        <ChartLegend variant="large" name="P99" color={ChartPalette.semantic('Attention')} value="124" unit="ms" />
        <ChartLegend variant="large" name="P95" color={ChartPalette.semantic('Warning')} value="76" unit="ms" />
        <ChartLegend variant="large" name="P75" color={ChartPalette.semantic('Neutral')} value="32" unit="ms" />
        <ChartLegend variant="large" name="P50" color={ChartPalette.semantic('Neutral')} value="10" unit="ms" />
      </div>
      <TimeseriesChart
        echarts={echarts}
        data={footerData}
        height={300}
        xAxisName="Time (UTC)"
        tooltipFooter="Percentiles use a five-minute rolling window."
      />
    </LayerCardPrimary>
  </LayerCard>
</ComponentExample>

<h2>Tooltip Cursor Tracking</h2>
<p>
  Use the <code>tooltipFollowCursor</code> prop to control which axis the
  tooltip tracks the cursor on. The default is <code>"both"</code>, which
  follows the cursor freely. Set it to <code>"x"</code> for a Recharts-style
  axis-locked tooltip that only moves horizontally.
</p>
<ComponentExample code={followCursorCode}>
  <div class="flex w-full flex-col gap-4">
    <Select
      label="Tooltip follow cursor"
      items={followCursorItems}
      value={followCursor}
      onValueChange={(v) => {
        if (v) followCursor = v;
      }}
    />
    <TimeseriesChart
      echarts={echarts}
      data={followCursorData}
      xAxisName="Time (UTC)"
      yAxisName="Latency (ms)"
      tooltipFollowCursor={followCursor}
    />
  </div>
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
  <div
    bind:this={boundaryElement}
    class="w-full overflow-auto rounded-lg border border-kumo-line"
    style="height: 300px"
  >
    <TimeseriesChart
      echarts={echarts}
      data={boundaryData}
      xAxisName="Time (UTC)"
      yAxisName="Count"
      height={280}
      tooltipBoundary={boundaryElement ?? undefined}
    />
  </div>
</ComponentExample>

<h2>Bar Chart</h2>
<p>
  Set <code>type="bar"</code> to render series as stacked bars instead of
  lines. All other props — axes, tooltips, colors — work identically.
</p>
<ComponentExample code={barCode}>
  <TimeseriesChart
    echarts={echarts}
    type="bar"
    data={barData}
    xAxisName="Time (UTC)"
    yAxisName="Count"
    tooltipValueFormat={(r) => r.toFixed(2)}
  />
</ComponentExample>

<h2>Legend Highlight</h2>
<p>
  Hovering a legend item highlights the corresponding series on the chart and
  fades the others. Use <code>onPointerEnter</code> and
  <code>onPointerLeave</code> on <code>ChartLegend</code> items together with
  <code>dispatchAction</code> on the chart instance.
</p>
<ComponentExample code={legendHighlightCode}>
  <LayerCard>
    <LayerCardSecondary>Read latency</LayerCardSecondary>
    <LayerCardPrimary>
      <div class="mb-2 flex divide-x divide-kumo-line px-2">
        {#each legendSeries as s (s.name)}
          <ChartLegend
            variant="large"
            name={s.name}
            color={s.color}
            value={s.value}
            unit={s.unit}
            class="not-first:pl-4"
            inactive={hoveredSeries !== null && hoveredSeries !== s.name}
            onPointerEnter={() => {
              hoveredSeries = s.name;
              highlightChart
                ?.getChart()
                ?.dispatchAction({ type: 'highlight', seriesName: s.name });
            }}
            onPointerLeave={() => {
              hoveredSeries = null;
              highlightChart
                ?.getChart()
                ?.dispatchAction({ type: 'downplay', seriesName: s.name });
            }}
          />
        {/each}
      </div>
      <TimeseriesChart
        bind:this={highlightChart}
        echarts={echarts}
        data={legendData}
        height={300}
        xAxisName="Time (UTC)"
      />
    </LayerCardPrimary>
  </LayerCard>
</ComponentExample>

<h2>Legend Click</h2>
<p>
  Clicking a <code>ChartLegend</code> item isolates that series, showing only
  it and hiding the rest. Clicking the already-isolated series restores them
  all.
</p>
<ComponentExample code={legendClickCode}>
  <LayerCard>
    <LayerCardSecondary>Read latency</LayerCardSecondary>
    <LayerCardPrimary>
      <div class="mb-2 flex divide-x divide-kumo-line px-2">
        {#each legendSeries as s (s.name)}
          <ChartLegend
            variant="large"
            name={s.name}
            color={s.color}
            value={s.value}
            unit={s.unit}
            class="not-first:pl-4"
            inactive={hiddenSeries[s.name] ?? false}
            onClick={() => handleLegendClick(s.name)}
          />
        {/each}
      </div>
      <TimeseriesChart
        bind:this={clickChart}
        echarts={echarts}
        data={legendData}
        height={300}
        xAxisName="Time (UTC)"
        enableLegendSelection
      />
    </LayerCardPrimary>
  </LayerCard>
</ComponentExample>

<h2>Loading State</h2>
<p>
  Set <code>loading</code> to <code>true</code> to show a skeleton that
  matches the chart's <code>type</code> while data loads.
</p>

<h3>Line</h3>
<ComponentExample code={loadingLineCode}>
  <TimeseriesChart echarts={echarts} data={[]} loading xAxisName="Time (UTC)" yAxisName="Count" />
</ComponentExample>

<h3>Bar</h3>
<ComponentExample code={loadingBarCode}>
  <TimeseriesChart
    echarts={echarts}
    type="bar"
    data={[]}
    loading
    xAxisName="Time (UTC)"
    yAxisName="Count"
  />
</ComponentExample>

<h2>API Reference</h2>
<PropsTable component="TimeseriesChart" />
