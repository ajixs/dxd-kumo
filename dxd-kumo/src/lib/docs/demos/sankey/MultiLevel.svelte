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
</script>

<SankeyChart
  echarts={echarts}
  nodes={nodes}
  links={links}
  height={350}
  nodeWidth={20}
  nodePadding={15}
  isDarkMode={isDarkMode}
/>
