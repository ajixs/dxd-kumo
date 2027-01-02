<script>
  import { SankeyChart, ChartPalette } from '@dxd/kumo';
  import * as echarts from 'echarts/core';
  import { SankeyChart as SankeyChartType } from 'echarts/charts';
  import { TooltipComponent } from 'echarts/components';
  import { CanvasRenderer } from 'echarts/renderers';

  echarts.use([SankeyChartType, TooltipComponent, CanvasRenderer]);

  // Theme state: point this at your own dark-mode source.
  let { isDarkMode = false } = $props();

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
</script>

<SankeyChart
  echarts={echarts}
  nodes={nodes}
  links={links}
  height={300}
  nodeLabelLayout="inline"
  isDarkMode={isDarkMode}
/>
