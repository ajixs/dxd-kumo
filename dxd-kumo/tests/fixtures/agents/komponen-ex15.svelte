<script>
  import { SankeyChart } from '@dxd/kumo';
  import * as echarts from 'echarts/core';
  import { SankeyChart as EChartsSankey } from 'echarts/charts';
  import { TooltipComponent } from 'echarts/components';
  import { CanvasRenderer } from 'echarts/renderers';

  echarts.use([EChartsSankey, TooltipComponent, CanvasRenderer]);

  const nodes = [{ name: 'Requests' }, { name: 'Cache' }, { name: 'Origin' }];
  const links = [
    { source: 'Requests', target: 'Cache', value: 700 },
    { source: 'Requests', target: 'Origin', value: 300 },
  ];
</script>

<SankeyChart {echarts} {nodes} {links} height={350} />
