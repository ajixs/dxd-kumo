<script>
  // ChartsDoc — docs page for the charts index
  // (port of upstream kumo-docs-astro `charts/index.mdx`).
  //
  // Upstream shows the echarts install + tree-shaking snippet, "Available
  // Charts" cards that link to the sub-pages, the "Color System" card, and
  // the ChartLegend examples. The ChartCard previews reuse the live chart
  // components directly instead of upstream's demo wrappers.
  import ComponentExample from './ComponentExample.svelte';
  import Snippet from './Snippet.svelte';
  import ChartLegend from '../custom/ChartLegend.svelte';

  const installCode = `npm install echarts`;

  const importCode = `import * as echarts from "echarts/core";
import { BarChart, LineChart, PieChart } from "echarts/charts";
import {
  AriaComponent,
  AxisPointerComponent,
  BrushComponent,
  GridComponent,
  MarkLineComponent,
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
  MarkLineComponent,
  TooltipComponent,
  CanvasRenderer,
  AriaComponent,
]);`;

  const legendLargeCode = `<ChartLegend variant="large" name="Requests" color="#4290F0" value="1,234" unit="req/s" />`;
  const legendSmallCode = `<ChartLegend variant="small" name="Requests" color="#4290F0" value="1,234" />`;

  const legendItems = [
    { name: 'Requests', color: '#4290F0', value: '1,234', unit: 'req/s' },
    { name: 'Errors', color: '#FBAB3D', value: '13', unit: 'req/s' },
    { name: 'Cached', color: '#63BA70', value: '9,876', unit: 'req/s' },
  ];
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
  <a
    href="#charts/timeseries"
    class="block rounded-lg border border-kumo-hairline bg-kumo-base p-4 transition-colors hover:bg-kumo-overlay"
  >
    <div class="mb-1 font-semibold text-kumo-strong">Timeseries Chart</div>
    <p class="text-sm text-kumo-subtle">A specialized chart for displaying time-based data.</p>
  </a>
  <a
    href="#charts/custom"
    class="block rounded-lg border border-kumo-hairline bg-kumo-base p-4 transition-colors hover:bg-kumo-overlay"
  >
    <div class="mb-1 font-semibold text-kumo-strong">Custom Chart</div>
    <p class="text-sm text-kumo-subtle">Examples like pie charts.</p>
  </a>
</div>

<h2>Color System</h2>
<a
  href="#charts/colors"
  class="block rounded-lg border border-kumo-hairline bg-kumo-base p-4 transition-colors hover:bg-kumo-overlay"
>
  <div class="mb-1 font-semibold text-kumo-strong">Color Palette</div>
  <p class="text-sm text-kumo-subtle">Information about our color system.</p>
</a>

<h2>Legend</h2>
<p class="mb-6">
  Use <code>LegendItem</code> to display chart series information with color
  indicators.
</p>

<h3>LargeItem</h3>
<ComponentExample code={legendLargeCode}>
  <div class="flex flex-wrap gap-4 divide-x divide-kumo-hairline">
    {#each legendItems as item (item.name)}
      <ChartLegend variant="large" name={item.name} color={item.color} value={item.value} unit={item.unit} />
    {/each}
  </div>
</ComponentExample>

<h3>SmallItem</h3>
<ComponentExample code={legendSmallCode}>
  <div class="flex flex-wrap gap-4">
    {#each legendItems as item (item.name)}
      <ChartLegend variant="small" name={item.name} color={item.color} value={item.value} unit={item.unit} />
    {/each}
  </div>
</ComponentExample>
