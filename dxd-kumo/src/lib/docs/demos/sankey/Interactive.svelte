<script>
  import { SankeyChart, ChartPalette } from '@dxd/kumo';
  import * as echarts from 'echarts/core';
  import { SankeyChart as SankeyChartType } from 'echarts/charts';
  import { TooltipComponent } from 'echarts/components';
  import { CanvasRenderer } from 'echarts/renderers';

  echarts.use([SankeyChartType, TooltipComponent, CanvasRenderer]);

  // Theme state: point this at your own dark-mode source.
  let { isDarkMode = false } = $props();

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
</script>

<div class="flex w-full flex-col gap-2">
  <div class="flex items-center gap-2 text-sm text-kumo-subtle">
    <span>{lastClicked ? `Last clicked: ${lastClicked}` : 'Click a node or link'}</span>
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
</div>
