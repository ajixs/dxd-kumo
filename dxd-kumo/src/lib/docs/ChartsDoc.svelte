<script>
  // ChartsDoc — docs page for the charts index
  // (port of upstream kumo-docs-astro `charts/index.mdx`).
  //
  // Upstream shows the echarts install + tree-shaking snippet, "Available
  // Charts" cards that link to the sub-pages, the "Color System" card, the
  // ChartLegend examples (active/inactive/loading) and a closing
  // ChartExampleDemo. The card previews and demos read the live theme via
  // useIsDarkMode(), exactly like upstream's ChartDemo.tsx.
  import ComponentExample from './ComponentExample.svelte';
  import Snippet from './Snippet.svelte';
  import ChartLegend from '../custom/ChartLegend.svelte';
  import LayerCard from '../custom/LayerCard.svelte';
  import LayerCardSecondary from '../custom/LayerCardSecondary.svelte';
  import LayerCardPrimary from '../custom/LayerCardPrimary.svelte';
  import TimeseriesChart from '../custom/TimeseriesChart.svelte';
  import EChart from '../custom/EChart.svelte';
  import { ChartPalette } from '../custom/Color.js';
  import { useIsDarkMode } from './use-is-dark-mode.svelte.js';

  // ECharts: use the core + specific modules to match upstream tree-shaking.
  import * as echarts from 'echarts/core';
  import { BarChart, LineChart, PieChart } from 'echarts/charts';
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

  echarts.use([
    BarChart,
    LineChart,
    PieChart,
    AxisPointerComponent,
    BrushComponent,
    GridComponent,
    LegendComponent,
    MarkLineComponent,
    ToolboxComponent,
    TooltipComponent,
    CanvasRenderer,
    AriaComponent,
  ]);

  const isDarkMode = useIsDarkMode();

  const installCode = `npm install echarts`;

  const importCode = `import * as echarts from "echarts/core";
import { BarChart, LineChart, PieChart } from "echarts/charts";
import {
  AriaComponent,
  AxisPointerComponent,
  BrushComponent,
  GridComponent,
  LegendComponent,
  MarkLineComponent,
  ToolboxComponent,
  TooltipComponent,
} from "echarts/components";
import { CanvasRenderer } from "echarts/renderers";

echarts.use([
  BarChart,
  LineChart,
  PieChart,
  AxisPointerComponent,
  BrushComponent,
  GridComponent,
  LegendComponent,
  MarkLineComponent,
  ToolboxComponent,
  TooltipComponent,
  CanvasRenderer,
  AriaComponent,
]);`;

  // ── ChartCard previews (upstream TimeseriesChartPreviewDemo / PieChartPreviewDemo) ──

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

  const timeseriesPreviewData = $derived([
    { name: 'Requests', data: buildSeriesData(0, 30, 60_000, 1), color: ChartPalette.semantic('Neutral', isDarkMode()) },
    { name: 'Errors', data: buildSeriesData(1, 30, 60_000, 0.3), color: ChartPalette.semantic('Attention', isDarkMode()) },
  ]);

  const piePreviewOption = {
    toolbox: { show: false },
    series: [
      {
        type: 'pie',
        data: [
          { value: 101, name: 'Series A' },
          { value: 202, name: 'Series B' },
          { value: 303, name: 'Series C' },
        ],
      },
    ],
  };

  // ── Legend demos (upstream LegendDefaultDemo / LegendCompactDemo) ──

  const legendLargeCode = `<script>
  import { ChartLegend, ChartPalette } from '@dxd/kumo';

  const legendItems = [
    { name: 'Requests', color: ChartPalette.semantic('Neutral'), value: '1,234', unit: 'req/s' },
    { name: 'Storage', color: ChartPalette.semantic('Attention'), value: '56', unit: 'GB' },
    { name: 'Warnings', color: ChartPalette.semantic('Warning'), value: '128' },
  ];
<\/script>

<div class="space-y-4">
    <h3 class="text-sm font-medium">Active State</h3>
    <div class="flex flex-wrap gap-4 divide-x divide-kumo-hairline">
      {#each legendItems as item (item.name)}
      <ChartLegend variant="large" name={item.name} color={item.color} value={item.value} unit={item.unit} />
      {/each}
    </div>

    <h3 class="mt-12 text-sm font-medium">Inactive State</h3>
    <div class="flex flex-wrap gap-4 divide-x divide-kumo-hairline">
      {#each legendItems as item (item.name)}
      <ChartLegend variant="large" name={item.name} color={item.color} value={item.value} unit={item.unit} inactive />
      {/each}
    </div>

    <h3 class="mt-12 text-sm font-medium">Loading state</h3>
    <div class="flex flex-wrap gap-4 divide-x divide-kumo-hairline">
      <ChartLegend variant="large" loading />
    </div>
  </div>`;
  const legendSmallCode = `<script>
  import { ChartLegend, ChartPalette } from '@dxd/kumo';

  const legendItems = [
    { name: 'Requests', color: ChartPalette.semantic('Neutral'), value: '1,234', unit: 'req/s' },
    { name: 'Storage', color: ChartPalette.semantic('Attention'), value: '56', unit: 'GB' },
    { name: 'Warnings', color: ChartPalette.semantic('Warning'), value: '128' },
  ];
<\/script>

<div class="space-y-4">
    <h3 class="text-sm font-medium">Active State</h3>
    <div class="flex flex-wrap gap-4">
      {#each legendItems as item (item.name)}
      <ChartLegend variant="small" name={item.name} color={item.color} value={item.value} unit={item.unit} />
      {/each}
    </div>

    <h3 class="mt-12 text-sm font-medium">Inactive State</h3>
    <div class="flex flex-wrap gap-4">
      {#each legendItems as item (item.name)}
      <ChartLegend variant="small" name={item.name} color={item.color} value={item.value} unit={item.unit} inactive />
      {/each}
    </div>

    <h3 class="mt-12 text-sm font-medium">Loading state</h3>
    <div class="flex flex-wrap gap-4">
      <ChartLegend variant="small" loading />
    </div>
  </div>`;

  const legendItems = $derived([
    { name: 'Requests', color: ChartPalette.semantic('Neutral', isDarkMode()), value: '1,234', unit: 'req/s' },
    { name: 'Storage', color: ChartPalette.semantic('Attention', isDarkMode()), value: '56', unit: 'GB' },
    { name: 'Warnings', color: ChartPalette.semantic('Warning', isDarkMode()), value: '128' },
  ]);

  // ── Closing example (upstream ChartExampleDemo) ──

  const exampleData = $derived([
    { name: 'P99', data: buildSeriesData(3, 30, 60_000, 1), color: ChartPalette.semantic('Attention', isDarkMode()) },
    { name: 'P95', data: buildSeriesData(2, 30, 60_000, 0.6), color: ChartPalette.semantic('Warning', isDarkMode()) },
    { name: 'P75', data: buildSeriesData(1, 30, 60_000, 0.4), color: ChartPalette.semantic('Neutral', isDarkMode()) },
    { name: 'P50', data: buildSeriesData(0, 30, 60_000, 0.2), color: ChartPalette.semantic('Neutral', isDarkMode()) },
  ]);

  const exampleLegendItems = $derived([
    { name: 'P99', color: ChartPalette.semantic('Attention', isDarkMode()), value: '124', unit: 'ms' },
    { name: 'P95', color: ChartPalette.semantic('Warning', isDarkMode()), value: '76', unit: 'ms' },
    { name: 'P75', color: ChartPalette.semantic('Neutral', isDarkMode()), value: '32', unit: 'ms' },
    { name: 'P50', color: ChartPalette.semantic('Neutral', isDarkMode()), value: '10', unit: 'ms' },
  ]);

  // Click isolates a series: show only the clicked one and hide the rest via the
  // (hidden) ECharts legend. Clicking the already-isolated series restores all.
  let exampleChart = $state(null);
  let hiddenSeries = $state({});

  // A theme switch re-inits the ECharts instance, resetting legend selection to
  // all-visible. Reset our state to match so the legend doesn't desync.
  let lastIsDark = isDarkMode();
  $effect(() => {
    const dark = isDarkMode();
    if (dark !== lastIsDark) {
      lastIsDark = dark;
      hiddenSeries = {};
    }
  });

  function handleLegendClick(name) {
    const chart = exampleChart?.getChart();

    if (!chart) return;

    const isIsolated = exampleLegendItems.every((s) =>
      s.name === name ? !hiddenSeries[s.name] : hiddenSeries[s.name],
    );

    const next = {};
    for (const s of exampleLegendItems) {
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

<h1>Charts</h1>
<p class="mb-4">Chart components are built on ECharts. Install it as a dependency:</p>
<Snippet code={installCode} lang="bash" />

<p class="my-4">
  For optimal bundle size, import only the ECharts components you need. The
  examples below show the minimum required imports for our use cases.
</p>
<Snippet code={importCode} lang="js" />

<h2>Available Charts</h2>
<div class="grid grid-cols-1 gap-4 sm:grid-cols-2">
  <div class="rounded-lg border border-kumo-hairline bg-kumo-elevated">
    <div class="p-4">
      <div class="text-kumo-default">Timeseries Chart</div>
      <div class="mt-1 text-sm text-kumo-subtle">A specialized chart for displaying time-based data.</div>

      <div class="mt-4">
        <a
          href="#charts/timeseries"
          class="inline-flex items-center justify-center rounded-md border border-kumo-hairline bg-kumo-control px-3 py-1.5 text-sm font-medium text-kumo-default transition-colors hover:bg-kumo-recessed"
        >
          Learn more
        </a>
      </div>
    </div>

    <div class="border-t border-kumo-hairline bg-kumo-base p-2">
      <TimeseriesChart yAxisTickCount={2} {echarts} isDarkMode={isDarkMode()} data={timeseriesPreviewData} height={160} />
    </div>
  </div>

  <div class="rounded-lg border border-kumo-hairline bg-kumo-elevated">
    <div class="p-4">
      <div class="text-kumo-default">Custom Chart</div>
      <div class="mt-1 text-sm text-kumo-subtle">Examples like pie charts.</div>

      <div class="mt-4">
        <a
          href="#charts/custom"
          class="inline-flex items-center justify-center rounded-md border border-kumo-hairline bg-kumo-control px-3 py-1.5 text-sm font-medium text-kumo-default transition-colors hover:bg-kumo-recessed"
        >
          Learn more
        </a>
      </div>
    </div>

    <div class="border-t border-kumo-hairline bg-kumo-base p-2">
      <EChart {echarts} options={piePreviewOption} height={160} isDarkMode={isDarkMode()} />
    </div>
  </div>
</div>

<h2>Color System</h2>
<div class="rounded-lg border border-kumo-hairline bg-kumo-elevated">
  <div class="p-4">
    <div class="text-kumo-default">Color Palette</div>
    <div class="mt-1 text-sm text-kumo-subtle">Information about our color system.</div>
    <div class="mt-4">
      <a href="#charts/colors" class="inline-flex items-center justify-center rounded-md border border-kumo-hairline bg-kumo-control px-3 py-1.5 text-sm font-medium text-kumo-default transition-colors hover:bg-kumo-recessed">Learn more</a>
    </div>
  </div>
</div>

<h2>Legend</h2>
<p class="mb-6">
  Use <code>LegendItem</code> to display chart series information with color
  indicators.
</p>

<h3>LargeItem</h3>
<ComponentExample code={legendLargeCode}>
  <div class="space-y-4">
    <h3 class="text-sm font-medium">Active State</h3>
    <div class="flex flex-wrap gap-4 divide-x divide-kumo-hairline">
      {#each legendItems as item (item.name)}
      <ChartLegend variant="large" name={item.name} color={item.color} value={item.value} unit={item.unit} />
      {/each}
    </div>

    <h3 class="mt-12 text-sm font-medium">Inactive State</h3>
    <div class="flex flex-wrap gap-4 divide-x divide-kumo-hairline">
      {#each legendItems as item (item.name)}
      <ChartLegend variant="large" name={item.name} color={item.color} value={item.value} unit={item.unit} inactive />
      {/each}
    </div>

    <h3 class="mt-12 text-sm font-medium">Loading state</h3>
    <div class="flex flex-wrap gap-4 divide-x divide-kumo-hairline">
      <ChartLegend variant="large" loading />
    </div>
  </div>
</ComponentExample>

<h3>SmallItem</h3>
<ComponentExample code={legendSmallCode}>
  <div class="space-y-4">
    <h3 class="text-sm font-medium">Active State</h3>
    <div class="flex flex-wrap gap-4">
      {#each legendItems as item (item.name)}
      <ChartLegend variant="small" name={item.name} color={item.color} value={item.value} unit={item.unit} />
      {/each}
    </div>

    <h3 class="mt-12 text-sm font-medium">Inactive State</h3>
    <div class="flex flex-wrap gap-4">
      {#each legendItems as item (item.name)}
      <ChartLegend variant="small" name={item.name} color={item.color} value={item.value} unit={item.unit} inactive />
      {/each}
    </div>

    <h3 class="mt-12 text-sm font-medium">Loading state</h3>
    <div class="flex flex-wrap gap-4">
      <ChartLegend variant="small" loading />
    </div>
  </div>
</ComponentExample>

<LayerCard>
  <LayerCardSecondary>Read latency</LayerCardSecondary>
  <LayerCardPrimary>
    <div class="mb-2 flex divide-x divide-kumo-line px-2">
      {#each exampleLegendItems as item (item.name)}
      <ChartLegend
        variant="large"
        name={item.name}
        color={item.color}
        value={item.value}
        unit={item.unit}
        inactive={hiddenSeries[item.name] ?? false}
        onClick={() => handleLegendClick(item.name)}
        class="not-first:pl-4"
      />
      {/each}
    </div>
    <TimeseriesChart
      bind:this={exampleChart}
      xAxisName="Time (UTC)"
      {echarts}
      isDarkMode={isDarkMode()}
      data={exampleData}
      height={300}
      enableLegendSelection
      tooltipFooter="Percentiles use a five-minute rolling window."
    />
  </LayerCardPrimary>
</LayerCard>
