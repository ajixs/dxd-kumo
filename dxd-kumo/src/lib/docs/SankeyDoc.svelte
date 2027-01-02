<script>
  // SankeyDoc — docs page for `charts/sankey`
  // (port of upstream kumo-docs-astro src/pages/charts/sankey.astro + the
  // SankeyChartDemo.tsx demos it embeds).
  import ComponentExample from './ComponentExample.svelte';
  import PropsTable from './PropsTable.svelte';
  import Snippet from './Snippet.svelte';
  import SankeyBasic from './demos/sankey/Basic.svelte';
  import SankeyMultiLevel from './demos/sankey/MultiLevel.svelte';
  import SankeyFullWidth from './demos/sankey/FullWidth.svelte';
  import SankeyRichTooltip from './demos/sankey/RichTooltip.svelte';
  import SankeyInteractive from './demos/sankey/Interactive.svelte';
  import SankeyDrillDown from './demos/sankey/DrillDown.svelte';
  import SankeyInlineLabel from './demos/sankey/InlineLabel.svelte';
  import basicCode from './demos/sankey/Basic.svelte?raw';
  import multiLevelCode from './demos/sankey/MultiLevel.svelte?raw';
  import fullWidthCode from './demos/sankey/FullWidth.svelte?raw';
  import richTooltipCode from './demos/sankey/RichTooltip.svelte?raw';
  import interactiveCode from './demos/sankey/Interactive.svelte?raw';
  import drillDownCode from './demos/sankey/DrillDown.svelte?raw';
  import inlineLabelCode from './demos/sankey/InlineLabel.svelte?raw';
  import { useIsDarkMode } from './use-is-dark-mode.svelte.js';

  const isDarkMode = useIsDarkMode();

  const installCode = `npm install echarts`;

  const barrelCode = `import { SankeyChart } from '@dxd/kumo';`;
  const granularCode = `import { SankeyChart } from '@dxd/kumo/components/chart';`;

  const usageCode = `<script>
  import { SankeyChart, ChartPalette } from '@dxd/kumo';
  import * as echarts from 'echarts/core';
  import { SankeyChart as SankeyChartType } from 'echarts/charts';
  import { TooltipComponent } from 'echarts/components';
  import { CanvasRenderer } from 'echarts/renderers';

  echarts.use([SankeyChartType, TooltipComponent, CanvasRenderer]);
  // Theme state: point this at your own dark-mode source.
  let isDarkMode = $state(false);

  const nodes = [
    { name: 'Users', value: 103600, color: ChartPalette.categorical(0) },
    { name: 'Devices', value: 50800, color: ChartPalette.categorical(1) },
    { name: 'Apps', value: 122600, color: ChartPalette.categorical(2) },
    { name: 'Tunnels', value: 31800, color: ChartPalette.categorical(3) },
  ];

  const links = [
    { source: 0, target: 2, value: 80000 },
    { source: 0, target: 3, value: 23600 },
    { source: 1, target: 2, value: 42600 },
    { source: 1, target: 3, value: 8200 },
  ];
<\/script>

<SankeyChart echarts={echarts} nodes={nodes} links={links} height={300} />`;
</script>

<h1>Sankey Chart</h1>
<p>A Sankey diagram component for visualizing flow data between nodes using ECharts.</p>

<ComponentExample code={basicCode}>
  <SankeyBasic isDarkMode={isDarkMode()} />
</ComponentExample>

<h2>Installation</h2>
<p class="mb-4">SankeyChart requires <code class="text-kumo-default">echarts</code> as a peer dependency.</p>
<Snippet code={installCode} lang="bash" />
<h3>Barrel</h3>
<Snippet code={barrelCode} lang="js" />
<h3>Granular</h3>
<Snippet code={granularCode} lang="js" />

<h2>Usage</h2>
<Snippet code={usageCode} lang="svelte" />

<h2>Examples</h2>

<h3>Basic Sankey</h3>
<p>A simple Sankey diagram showing flow between source and target nodes.</p>
<ComponentExample code={basicCode}>
  <SankeyBasic isDarkMode={isDarkMode()} />
</ComponentExample>

<h3>Multi-Level Flow</h3>
<p>Sankey diagrams can show multiple levels of flow through intermediate nodes.</p>
<ComponentExample code={multiLevelCode}>
  <SankeyMultiLevel isDarkMode={isDarkMode()} />
</ComponentExample>

<h3>Full-Width Layout</h3>
<p>
  Use <code class="text-kumo-default">left</code> and
  <code class="text-kumo-default">right</code> to control horizontal padding of
  the Sankey layout within its container. Set both to
  <code class="text-kumo-default">0</code> to eliminate the default 5% padding
  and fill the full width.
</p>
<ComponentExample code={fullWidthCode}>
  <SankeyFullWidth isDarkMode={isDarkMode()} />
</ComponentExample>

<h3>Rich Tooltips</h3>
<p>
  Use <code class="text-kumo-default">tooltipFormatter</code> for full control
  over tooltip content.
</p>
<ComponentExample code={richTooltipCode}>
  <SankeyRichTooltip isDarkMode={isDarkMode()} />
</ComponentExample>

<h3>Interactive</h3>
<p>
  Use <code class="text-kumo-default">onNodeClick</code> and
  <code class="text-kumo-default">onLinkClick</code> to handle interactions.
</p>
<ComponentExample code={interactiveCode}>
  <SankeyInteractive isDarkMode={isDarkMode()} />
</ComponentExample>

<h3>Drill-Down Filtering</h3>
<p>
  Click a source node to filter the chart and show only its connections. Click
  again or use the reset button to restore the full view.
</p>
<ComponentExample code={drillDownCode}>
  <SankeyDrillDown isDarkMode={isDarkMode()} />
</ComponentExample>

<h3>Inline Label Layout</h3>
<p>
  Use <code class="text-kumo-default">nodeLabelLayout="inline"</code> to display
  node values and names on a single line. This prevents label overlap on small
  nodes where the default stacked layout would cause text to collide.
</p>
<ComponentExample code={inlineLabelCode}>
  <SankeyInlineLabel isDarkMode={isDarkMode()} />
</ComponentExample>

<h2 id="sankey-api">API Reference</h2>
<PropsTable component="SankeyChart" />
