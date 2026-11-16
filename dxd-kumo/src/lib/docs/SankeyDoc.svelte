<script>
  // SankeyDoc — docs page for `charts/sankey`
  // (port of upstream kumo-docs-astro src/pages/charts/sankey.astro + the
  // SankeyChartDemo.tsx demos it embeds).
  import SankeyChart from '../custom/SankeyChart.svelte';
  import { ChartPalette } from '../custom/Color.js';
  import ComponentExample from './ComponentExample.svelte';
  import PropsTable from './PropsTable.svelte';
  import Snippet from './Snippet.svelte';
  import { useIsDarkMode } from './use-is-dark-mode.svelte.js';

  // ECharts: use the core + specific modules so the consumer controls
  // which modules are bundled (tree-shaking), same as upstream.
  import * as echarts from 'echarts/core';
  import { SankeyChart as SankeyChartType } from 'echarts/charts';
  import { TooltipComponent } from 'echarts/components';
  import { CanvasRenderer } from 'echarts/renderers';

  echarts.use([SankeyChartType, TooltipComponent, CanvasRenderer]);

  const isDarkMode = useIsDarkMode();

  const introCode = `<script>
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
    { name: 'Networks', value: 84100, color: ChartPalette.categorical(1) },
    { name: 'Devices', value: 50800, color: ChartPalette.categorical(2) },
    { name: 'Other', value: 2000, color: ChartPalette.categorical(3) },
    { name: 'Apps', value: 122600, color: ChartPalette.categorical(4) },
    { name: 'Tunnels', value: 87800, color: ChartPalette.categorical(5) },
    { name: 'BYOIP', value: 29500, color: ChartPalette.categorical(6) },
    { name: 'Other Target', value: 600, color: ChartPalette.categorical(7) },
  ];

  const links = [
    { source: 0, target: 4, value: 80000 },
    { source: 0, target: 5, value: 20000 },
    { source: 0, target: 6, value: 3600 },
    { source: 1, target: 4, value: 30000 },
    { source: 1, target: 5, value: 50000 },
    { source: 1, target: 6, value: 4100 },
    { source: 2, target: 4, value: 10000 },
    { source: 2, target: 5, value: 15000 },
    { source: 2, target: 6, value: 20000 },
    { source: 2, target: 7, value: 5800 },
    { source: 3, target: 5, value: 1400 },
    { source: 3, target: 7, value: 600 },
  ];
<\/script>

<SankeyChart echarts={echarts} nodes={nodes} links={links} height={350} isDarkMode={isDarkMode} />`;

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

  const basicCode = `<script>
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
    { name: 'Networks', value: 84100, color: ChartPalette.categorical(1) },
    { name: 'Devices', value: 50800, color: ChartPalette.categorical(2) },
    { name: 'Other', value: 2000, color: ChartPalette.categorical(3) },
    { name: 'Apps', value: 122600, color: ChartPalette.categorical(4) },
    { name: 'Tunnels', value: 87800, color: ChartPalette.categorical(5) },
    { name: 'BYOIP', value: 29500, color: ChartPalette.categorical(6) },
    { name: 'Other Target', value: 600, color: ChartPalette.categorical(7) },
  ];

  const links = [
    { source: 0, target: 4, value: 80000 },
    { source: 0, target: 5, value: 20000 },
    { source: 0, target: 6, value: 3600 },
    { source: 1, target: 4, value: 30000 },
    { source: 1, target: 5, value: 50000 },
    { source: 1, target: 6, value: 4100 },
    { source: 2, target: 4, value: 10000 },
    { source: 2, target: 5, value: 15000 },
    { source: 2, target: 6, value: 20000 },
    { source: 2, target: 7, value: 5800 },
    { source: 3, target: 5, value: 1400 },
    { source: 3, target: 7, value: 600 },
  ];
<\/script>

<SankeyChart echarts={echarts} nodes={nodes} links={links} height={350} isDarkMode={isDarkMode} />`;

  const multiLevelCode = `<script>
  import { SankeyChart, ChartPalette } from '@dxd/kumo';

  import * as echarts from 'echarts/core';
  import { SankeyChart as SankeyChartType } from 'echarts/charts';
  import { TooltipComponent } from 'echarts/components';
  import { CanvasRenderer } from 'echarts/renderers';

  echarts.use([SankeyChartType, TooltipComponent, CanvasRenderer]);
  // Theme state: point this at your own dark-mode source.
  let isDarkMode = $state(false);

  const nodes = [
    { name: 'Input 1', color: ChartPalette.categorical(0) },
    { name: 'Input 2', color: ChartPalette.categorical(1) },
    { name: 'Process A', color: ChartPalette.categorical(2) },
    { name: 'Process B', color: ChartPalette.categorical(3) },
    { name: 'Output X', color: ChartPalette.categorical(4) },
    { name: 'Output Y', color: ChartPalette.categorical(5) },
  ];

  const links = [
    { source: 0, target: 2, value: 40 },
    { source: 0, target: 3, value: 20 },
    { source: 1, target: 2, value: 30 },
    { source: 1, target: 3, value: 35 },
    { source: 2, target: 4, value: 50 },
    { source: 2, target: 5, value: 20 },
    { source: 3, target: 4, value: 25 },
    { source: 3, target: 5, value: 30 },
  ];
<\/script>

<SankeyChart
  echarts={echarts}
  nodes={nodes}
  links={links}
  height={350}
  nodeWidth={20}
  nodePadding={15}
  isDarkMode={isDarkMode}
/>`;

  const fullWidthCode = `<script>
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
    { name: 'Networks', value: 84100, color: ChartPalette.categorical(1) },
    { name: 'Devices', value: 50800, color: ChartPalette.categorical(2) },
    { name: 'Other', value: 2000, color: ChartPalette.categorical(3) },
    { name: 'Apps', value: 122600, color: ChartPalette.categorical(4) },
    { name: 'Tunnels', value: 87800, color: ChartPalette.categorical(5) },
    { name: 'BYOIP', value: 29500, color: ChartPalette.categorical(6) },
    { name: 'Other Target', value: 600, color: ChartPalette.categorical(7) },
  ];

  const links = [
    { source: 0, target: 4, value: 80000 },
    { source: 0, target: 5, value: 20000 },
    { source: 0, target: 6, value: 3600 },
    { source: 1, target: 4, value: 30000 },
    { source: 1, target: 5, value: 50000 },
    { source: 1, target: 6, value: 4100 },
    { source: 2, target: 4, value: 10000 },
    { source: 2, target: 5, value: 15000 },
    { source: 2, target: 6, value: 20000 },
    { source: 2, target: 7, value: 5800 },
    { source: 3, target: 5, value: 1400 },
    { source: 3, target: 7, value: 600 },
  ];
<\/script>

<SankeyChart
  echarts={echarts}
  nodes={nodes}
  links={links}
  height={350}
  left={0}
  right={0}
  isDarkMode={isDarkMode}
/>`;

  const richTooltipCode = `<script>
  import { SankeyChart, ChartPalette } from '@dxd/kumo';

  import * as echarts from 'echarts/core';
  import { SankeyChart as SankeyChartType } from 'echarts/charts';
  import { TooltipComponent } from 'echarts/components';
  import { CanvasRenderer } from 'echarts/renderers';

  echarts.use([SankeyChartType, TooltipComponent, CanvasRenderer]);
  // Theme state: point this at your own dark-mode source.
  let isDarkMode = $state(false);

  const nodes = [
    {
      name: 'Apps',
      value: 122600,
      color: ChartPalette.categorical(0),
      tooltipData: { Apps: 166, Sessions: 122600 },
    },
    {
      name: 'Tunnels',
      value: 31800,
      color: ChartPalette.categorical(1),
      tooltipData: { Tunnels: 42, Sessions: 31800 },
    },
    {
      name: 'Users',
      value: 103600,
      color: ChartPalette.categorical(2),
      tooltipData: { Users: 1250, Sessions: 103600 },
    },
    {
      name: 'Devices',
      value: 50800,
      color: ChartPalette.categorical(3),
      tooltipData: { Devices: 890, Sessions: 50800 },
    },
  ];

  const links = [
    { source: 2, target: 0, value: 80000 },
    { source: 2, target: 1, value: 23600 },
    { source: 3, target: 0, value: 42600 },
    { source: 3, target: 1, value: 8200 },
  ];

  // Escape HTML so a node name can never inject markup into the tooltip.
  function escapeHtml(str) {
    return str
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;')
      .replace(/'/g, '&#39;');
  }

  function richTooltip(params) {
    if (params.type === 'node' && params.node) {
      const { tooltipData } = params.node;
      const safeName = escapeHtml(params.name);
      let html = \`<div style="display:flex;align-items:center;gap:6px;margin-bottom:4px;">
        <span style="display:inline-block;width:10px;height:10px;border-radius:50%;background:\${params.color}"></span>
        <strong>\${safeName}</strong>
      </div>\`;

      if (tooltipData) {
        for (const [key, val] of Object.entries(tooltipData)) {
          const safeKey = escapeHtml(key);
          const formatted =
            typeof val === 'number'
              ? val.toLocaleString()
              : escapeHtml(String(val));
          html += \`<div style="display:flex;justify-content:space-between;gap:16px;">
            <span>\${safeKey}</span><strong>\${formatted}</strong>
          </div>\`;
        }
      }
      return html;
    }

    if (params.type === 'link' && params.link) {
      const safeSource = escapeHtml(params.link.source);
      const safeTarget = escapeHtml(params.link.target);
      return \`\${safeSource} → \${safeTarget}: <strong>\${params.link.value.toLocaleString()}</strong>\`;
    }

    return '';
  }
<\/script>

<SankeyChart
  echarts={echarts}
  nodes={nodes}
  links={links}
  height={300}
  tooltipFormatter={richTooltip}
  isDarkMode={isDarkMode}
/>`;

  const interactiveCode = `<script>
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
    { name: 'Networks', value: 84100, color: ChartPalette.categorical(1) },
    { name: 'Devices', value: 50800, color: ChartPalette.categorical(2) },
    { name: 'Other', value: 2000, color: ChartPalette.categorical(3) },
    { name: 'Apps', value: 122600, color: ChartPalette.categorical(4) },
    { name: 'Tunnels', value: 87800, color: ChartPalette.categorical(5) },
    { name: 'BYOIP', value: 29500, color: ChartPalette.categorical(6) },
    { name: 'Other Target', value: 600, color: ChartPalette.categorical(7) },
  ];

  const links = [
    { source: 0, target: 4, value: 80000 },
    { source: 0, target: 5, value: 20000 },
    { source: 0, target: 6, value: 3600 },
    { source: 1, target: 4, value: 30000 },
    { source: 1, target: 5, value: 50000 },
    { source: 1, target: 6, value: 4100 },
    { source: 2, target: 4, value: 10000 },
    { source: 2, target: 5, value: 15000 },
    { source: 2, target: 6, value: 20000 },
    { source: 2, target: 7, value: 5800 },
    { source: 3, target: 5, value: 1400 },
    { source: 3, target: 7, value: 600 },
  ];

  let lastClicked = $state(null);

  function handleNodeClick(node) {
    lastClicked = node.name;
  }

  function handleLinkClick(link) {
    lastClicked = 'link ' + link.source + ' → ' + link.target;
  }
<\/script>

<div class="flex w-full flex-col gap-2">
  <div class="flex items-center gap-2 text-sm text-kumo-subtle">
    <span>{lastClicked ? \`Last clicked: \${lastClicked}\` : 'Click a node or link'}</span>
  </div>
  <SankeyChart
    echarts={echarts}
    nodes={nodes}
    links={links}
    height={350}
    onNodeClick={handleNodeClick}
    onLinkClick={handleLinkClick}
    isDarkMode={isDarkMode}
  />
</div>`;

  const drillDownCode = `<script>
  import { SankeyChart, ChartPalette } from '@dxd/kumo';

  import * as echarts from 'echarts/core';
  import { SankeyChart as SankeyChartType } from 'echarts/charts';
  import { TooltipComponent } from 'echarts/components';
  import { CanvasRenderer } from 'echarts/renderers';

  echarts.use([SankeyChartType, TooltipComponent, CanvasRenderer]);
  // Theme state: point this at your own dark-mode source.
  let isDarkMode = $state(false);

  const sourceNames = ['Users', 'Networks', 'Devices'];
  const targetNames = ['Apps', 'Tunnels', 'BYOIP'];

  const allNodes = [
    { name: 'Users', value: 103600, color: ChartPalette.categorical(0) },
    { name: 'Networks', value: 84100, color: ChartPalette.categorical(1) },
    { name: 'Devices', value: 50800, color: ChartPalette.categorical(2) },
    { name: 'Apps', value: 122600, color: ChartPalette.categorical(3) },
    { name: 'Tunnels', value: 87800, color: ChartPalette.categorical(4) },
    { name: 'BYOIP', value: 29500, color: ChartPalette.categorical(5) },
  ];

  const allLinks = [
    { source: 0, target: 3, value: 80000 },
    { source: 0, target: 4, value: 20000 },
    { source: 0, target: 5, value: 3600 },
    { source: 1, target: 3, value: 30000 },
    { source: 1, target: 4, value: 50000 },
    { source: 1, target: 5, value: 4100 },
    { source: 2, target: 3, value: 12600 },
    { source: 2, target: 4, value: 17800 },
    { source: 2, target: 5, value: 20400 },
  ];

  let selectedSource = $state(null);
  let selectedTarget = $state(null);

  // Keep only the links that match the current selection, then remap their
  // source/target indices onto the reduced node list.
  const drillDown = $derived.by(() => {
    const relevant = allLinks.filter((link) => {
      const from = allNodes[link.source].name;
      const to = allNodes[link.target].name;
      return (
        (!selectedSource || from === selectedSource) &&
        (!selectedTarget || to === selectedTarget)
      );
    });

    const names = [
      ...new Set(
        relevant.flatMap((link) => [
          allNodes[link.source].name,
          allNodes[link.target].name,
        ]),
      ),
    ];
    const nodes = names.map((name) => allNodes.find((n) => n.name === name));
    const indexOf = (name) => nodes.findIndex((n) => n.name === name);

    const links = relevant.map((link) => ({
      ...link,
      source: indexOf(allNodes[link.source].name),
      target: indexOf(allNodes[link.target].name),
    }));

    return { nodes, links };
  });

  function handleNodeClick(node) {
    if (sourceNames.includes(node.name)) {
      selectedSource = selectedSource === node.name ? null : node.name;
    } else if (targetNames.includes(node.name)) {
      selectedTarget = selectedTarget === node.name ? null : node.name;
    }
  }

  function resetFilters() {
    selectedSource = null;
    selectedTarget = null;
  }
<\/script>

<div class="flex w-full flex-col gap-2">
  <div class="flex items-center gap-2 text-sm text-kumo-subtle">
    <span>
      {selectedSource || selectedTarget
        ? \`Showing: \${[selectedSource, selectedTarget].filter(Boolean).join(' → ')}\`
        : 'Click a node to filter'}
    </span>
    {#if selectedSource || selectedTarget}
      <button type="button" class="text-kumo-brand hover:underline" onclick={resetFilters}>
        Reset
      </button>
    {/if}
  </div>
  <SankeyChart
    echarts={echarts}
    nodes={drillDown.nodes}
    links={drillDown.links}
    height={300}
    onNodeClick={handleNodeClick}
    isDarkMode={isDarkMode}
  />
</div>`;

  const inlineLabelCode = `<script>
  import { SankeyChart, ChartPalette } from '@dxd/kumo';

  import * as echarts from 'echarts/core';
  import { SankeyChart as SankeyChartType } from 'echarts/charts';
  import { TooltipComponent } from 'echarts/components';
  import { CanvasRenderer } from 'echarts/renderers';

  echarts.use([SankeyChartType, TooltipComponent, CanvasRenderer]);
  // Theme state: point this at your own dark-mode source.
  let isDarkMode = $state(false);

  // Small nodes where the default stacked labels would collide.
  const nodes = [
    { name: 'Workloads', value: 109870 },
    { name: 'Users', value: 45 },
    { name: 'API Management', value: 42 },
    { name: 'Device Enrollment', value: 38 },
    { name: 'Service Token', value: 109870 },
    { name: 'Self-hosted', value: 109826 },
    { name: 'Tunnels', value: 87 },
    { name: 'Mesh', value: 87 },
  ];

  const links = [
    { source: 0, target: 4, value: 80000 },
    { source: 0, target: 5, value: 29870 },
    { source: 1, target: 5, value: 45 },
    { source: 2, target: 6, value: 42 },
    { source: 3, target: 7, value: 38 },
  ];
<\/script>

<SankeyChart
  echarts={echarts}
  nodes={nodes}
  links={links}
  height={300}
  nodeLabelLayout="inline"
  isDarkMode={isDarkMode}
/>`;

  // --- Basic demo data (upstream SankeyChartDemo.basicNodes/basicLinks) ---
  const basicNodes = [
    { name: 'Users', value: 103600, color: ChartPalette.categorical(0) },
    { name: 'Networks', value: 84100, color: ChartPalette.categorical(1) },
    { name: 'Devices', value: 50800, color: ChartPalette.categorical(2) },
    { name: 'Other', value: 2000, color: ChartPalette.categorical(3) },
    { name: 'Apps', value: 122600, color: ChartPalette.categorical(4) },
    { name: 'Tunnels', value: 87800, color: ChartPalette.categorical(5) },
    { name: 'BYOIP', value: 29500, color: ChartPalette.categorical(6) },
    { name: 'Other Target', value: 600, color: ChartPalette.categorical(7) },
  ];

  const basicLinks = [
    { source: 0, target: 4, value: 80000 },
    { source: 0, target: 5, value: 20000 },
    { source: 0, target: 6, value: 3600 },
    { source: 1, target: 4, value: 30000 },
    { source: 1, target: 5, value: 50000 },
    { source: 1, target: 6, value: 4100 },
    { source: 2, target: 4, value: 10000 },
    { source: 2, target: 5, value: 15000 },
    { source: 2, target: 6, value: 20000 },
    { source: 2, target: 7, value: 5800 },
    { source: 3, target: 5, value: 1400 },
    { source: 3, target: 7, value: 600 },
  ];

  // --- Multi-level demo data ---
  const multiLevelNodes = [
    { name: 'Input 1', color: ChartPalette.categorical(0) },
    { name: 'Input 2', color: ChartPalette.categorical(1) },
    { name: 'Process A', color: ChartPalette.categorical(2) },
    { name: 'Process B', color: ChartPalette.categorical(3) },
    { name: 'Output X', color: ChartPalette.categorical(4) },
    { name: 'Output Y', color: ChartPalette.categorical(5) },
  ];

  const multiLevelLinks = [
    { source: 0, target: 2, value: 40 },
    { source: 0, target: 3, value: 20 },
    { source: 1, target: 2, value: 30 },
    { source: 1, target: 3, value: 35 },
    { source: 2, target: 4, value: 50 },
    { source: 2, target: 5, value: 20 },
    { source: 3, target: 4, value: 25 },
    { source: 3, target: 5, value: 30 },
  ];

  // --- Rich tooltip demo data ---
  const tooltipNodes = [
    {
      name: 'Apps',
      value: 122600,
      color: ChartPalette.categorical(0),
      tooltipData: { Apps: 166, Sessions: 122600 },
    },
    {
      name: 'Tunnels',
      value: 31800,
      color: ChartPalette.categorical(1),
      tooltipData: { Tunnels: 42, Sessions: 31800 },
    },
    {
      name: 'Users',
      value: 103600,
      color: ChartPalette.categorical(2),
      tooltipData: { Users: 1250, Sessions: 103600 },
    },
    {
      name: 'Devices',
      value: 50800,
      color: ChartPalette.categorical(3),
      tooltipData: { Devices: 890, Sessions: 50800 },
    },
  ];

  const tooltipLinks = [
    { source: 2, target: 0, value: 80000 },
    { source: 2, target: 1, value: 23600 },
    { source: 3, target: 0, value: 42600 },
    { source: 3, target: 1, value: 8200 },
  ];

  // Escape HTML special characters in custom tooltips (same as upstream demo)
  function escapeHtml(str) {
    return str
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;')
      .replace(/'/g, '&#39;');
  }

  function richTooltip(params) {
    if (params.type === 'node' && params.node) {
      const { tooltipData } = params.node;
      const safeName = escapeHtml(params.name);
      let html = `<div style="display:flex;align-items:center;gap:6px;margin-bottom:4px;">
        <span style="display:inline-block;width:10px;height:10px;border-radius:50%;background:${params.color}"></span>
        <strong>${safeName}</strong>
      </div>`;

      if (tooltipData) {
        for (const [key, val] of Object.entries(tooltipData)) {
          const safeKey = escapeHtml(key);
          const formatted =
            typeof val === 'number'
              ? val.toLocaleString()
              : escapeHtml(String(val));
          html += `<div style="display:flex;justify-content:space-between;gap:16px;">
            <span>${safeKey}</span><strong>${formatted}</strong>
          </div>`;
        }
      }
      return html;
    }

    if (params.type === 'link' && params.link) {
      const safeSource = escapeHtml(params.link.source);
      const safeTarget = escapeHtml(params.link.target);
      return `${safeSource} → ${safeTarget}: <strong>${params.link.value.toLocaleString()}</strong>`;
    }

    return '';
  }

  // --- Inline label demo data ---
  const inlineLabelNodes = [
    { name: 'Workloads', value: 109870 },
    { name: 'Users', value: 45 },
    { name: 'API Management', value: 42 },
    { name: 'Device Enrollment', value: 38 },
    { name: 'Service Token', value: 109870 },
    { name: 'Self-hosted', value: 109826 },
    { name: 'Tunnels', value: 87 },
    { name: 'Mesh', value: 87 },
  ];

  const inlineLabelLinks = [
    { source: 0, target: 4, value: 80000 },
    { source: 0, target: 5, value: 29870 },
    { source: 1, target: 5, value: 45 },
    { source: 2, target: 6, value: 42 },
    { source: 3, target: 7, value: 38 },
  ];

  // --- Drill-down demo state ---
  const sourceNames = ['Users', 'Networks', 'Devices'];
  const targetNames = ['Apps', 'Tunnels', 'BYOIP'];

  const allNodes = [
    { name: 'Users', value: 103600, color: ChartPalette.categorical(0) },
    { name: 'Networks', value: 84100, color: ChartPalette.categorical(1) },
    { name: 'Devices', value: 50800, color: ChartPalette.categorical(2) },
    { name: 'Apps', value: 122600, color: ChartPalette.categorical(3) },
    { name: 'Tunnels', value: 87800, color: ChartPalette.categorical(4) },
    { name: 'BYOIP', value: 29500, color: ChartPalette.categorical(5) },
  ];

  const allLinks = [
    { source: 0, target: 3, value: 80000 },
    { source: 0, target: 4, value: 20000 },
    { source: 0, target: 5, value: 3600 },
    { source: 1, target: 3, value: 30000 },
    { source: 1, target: 4, value: 50000 },
    { source: 1, target: 5, value: 4100 },
    { source: 2, target: 3, value: 12600 },
    { source: 2, target: 4, value: 17800 },
    { source: 2, target: 5, value: 20400 },
  ];

  let selectedSource = $state(null);
  let selectedTarget = $state(null);
  let lastClicked = $state(null);

  // Compute filtered nodes and links together (upstream useMemo port).
  const drillDown = $derived.by(() => {
    if (!selectedSource && !selectedTarget) {
      return { filteredNodes: allNodes, filteredLinks: allLinks };
    }

    // First, determine which links to include
    let relevantLinks = allLinks;
    if (selectedSource && selectedTarget) {
      const sourceIdx = allNodes.findIndex((n) => n.name === selectedSource);
      const targetIdx = allNodes.findIndex((n) => n.name === selectedTarget);
      relevantLinks = allLinks.filter(
        (l) => l.source === sourceIdx && l.target === targetIdx,
      );
    } else if (selectedSource) {
      const sourceIdx = allNodes.findIndex((n) => n.name === selectedSource);
      relevantLinks = allLinks.filter((l) => l.source === sourceIdx);
    } else if (selectedTarget) {
      const targetIdx = allNodes.findIndex((n) => n.name === selectedTarget);
      relevantLinks = allLinks.filter((l) => l.target === targetIdx);
    }

    // Determine which nodes are involved in the relevant links
    const involvedNodeIndices = new Set();
    for (const link of relevantLinks) {
      involvedNodeIndices.add(link.source);
      involvedNodeIndices.add(link.target);
    }

    // Build filtered nodes with recalculated values based on link flow
    const nodeValueMap = new Map();
    for (const link of relevantLinks) {
      const sourceName = allNodes[link.source]?.name;
      const targetName = allNodes[link.target]?.name;
      if (sourceName) {
        nodeValueMap.set(
          sourceName,
          (nodeValueMap.get(sourceName) ?? 0) + link.value,
        );
      }
      if (targetName) {
        nodeValueMap.set(
          targetName,
          (nodeValueMap.get(targetName) ?? 0) + link.value,
        );
      }
    }

    const nodes = allNodes
      .filter((_, idx) => involvedNodeIndices.has(idx))
      .map((node) => ({
        ...node,
        value: nodeValueMap.get(node.name) ?? node.value,
      }));

    // Remap link indices to the new filtered node array
    const nodeIndexMap = new Map(nodes.map((n, idx) => [n.name, idx]));
    const links = relevantLinks.map((link) => ({
      ...link,
      source: nodeIndexMap.get(allNodes[link.source]?.name ?? '') ?? 0,
      target: nodeIndexMap.get(allNodes[link.target]?.name ?? '') ?? 0,
    }));

    return { filteredNodes: nodes, filteredLinks: links };
  });

  function handleNodeClick(node) {
    lastClicked = node.name;
    if (sourceNames.includes(node.name)) {
      // Toggle source selection
      selectedSource = selectedSource === node.name ? null : node.name;
    } else if (targetNames.includes(node.name)) {
      // Toggle target selection
      selectedTarget = selectedTarget === node.name ? null : node.name;
    }
  }

  function handleLinkClick(link) {
    lastClicked = 'link ' + link.source + ' → ' + link.target;
  }

  function resetFilters() {
    selectedSource = null;
    selectedTarget = null;
  }
</script>

<h1>Sankey Chart</h1>
<p>A Sankey diagram component for visualizing flow data between nodes using ECharts.</p>

<ComponentExample code={introCode}>
  <SankeyChart
    {echarts}
    nodes={basicNodes}
    links={basicLinks}
    height={350}
    isDarkMode={isDarkMode()}
  />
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
  <SankeyChart
    {echarts}
    nodes={basicNodes}
    links={basicLinks}
    height={350}
    isDarkMode={isDarkMode()}
  />
</ComponentExample>

<h3>Multi-Level Flow</h3>
<p>Sankey diagrams can show multiple levels of flow through intermediate nodes.</p>
<ComponentExample code={multiLevelCode}>
  <SankeyChart
    {echarts}
    nodes={multiLevelNodes}
    links={multiLevelLinks}
    height={350}
    nodeWidth={20}
    nodePadding={15}
    isDarkMode={isDarkMode()}
  />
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
  <SankeyChart
    {echarts}
    nodes={basicNodes}
    links={basicLinks}
    height={350}
    left={0}
    right={0}
    isDarkMode={isDarkMode()}
  />
</ComponentExample>

<h3>Rich Tooltips</h3>
<p>
  Use <code class="text-kumo-default">tooltipFormatter</code> for full control
  over tooltip content.
</p>
<ComponentExample code={richTooltipCode}>
  <SankeyChart
    {echarts}
    nodes={tooltipNodes}
    links={tooltipLinks}
    height={300}
    tooltipFormatter={richTooltip}
    isDarkMode={isDarkMode()}
  />
</ComponentExample>

<h3>Interactive</h3>
<p>
  Use <code class="text-kumo-default">onNodeClick</code> and
  <code class="text-kumo-default">onLinkClick</code> to handle interactions.
</p>
<ComponentExample code={interactiveCode}>
  <div class="flex w-full flex-col gap-2">
    <div class="flex items-center gap-2 text-sm text-kumo-subtle">
      <span>
        {lastClicked ? `Last clicked: ${lastClicked}` : 'Click a node or link'}
      </span>
    </div>
    <SankeyChart
      {echarts}
      nodes={basicNodes}
      links={basicLinks}
      height={350}
      onNodeClick={handleNodeClick}
      onLinkClick={handleLinkClick}
      isDarkMode={isDarkMode()}
    />
  </div>
</ComponentExample>

<h3>Drill-Down Filtering</h3>
<p>
  Click a source node to filter the chart and show only its connections. Click
  again or use the reset button to restore the full view.
</p>
<ComponentExample code={drillDownCode}>
  <div class="flex w-full flex-col gap-2">
    <div class="flex items-center gap-2 text-sm text-kumo-subtle">
      <span>
        {selectedSource || selectedTarget
          ? `Showing: ${[selectedSource, selectedTarget].filter(Boolean).join(' → ')}`
          : 'Click a node to filter'}
      </span>
      {#if selectedSource || selectedTarget}
        <button
          type="button"
          class="text-kumo-brand hover:underline"
          onclick={resetFilters}
        >
          Reset
        </button>
      {/if}
    </div>
    <SankeyChart
      {echarts}
      nodes={drillDown.filteredNodes}
      links={drillDown.filteredLinks}
      height={300}
      onNodeClick={handleNodeClick}
      isDarkMode={isDarkMode()}
    />
  </div>
</ComponentExample>

<h3>Inline Label Layout</h3>
<p>
  Use <code class="text-kumo-default">nodeLabelLayout="inline"</code> to display
  node values and names on a single line. This prevents label overlap on small
  nodes where the default stacked layout would cause text to collide.
</p>
<ComponentExample code={inlineLabelCode}>
  <SankeyChart
    {echarts}
    nodes={inlineLabelNodes}
    links={inlineLabelLinks}
    height={300}
    nodeLabelLayout="inline"
    isDarkMode={isDarkMode()}
  />
</ComponentExample>

<h2 id="sankey-api">API Reference</h2>
<PropsTable component="SankeyChart" />
