<script>
  import { TimeseriesChart } from '@dxd/kumo';
  import * as echarts from 'echarts/core';
  import { LineChart } from 'echarts/charts';
  import { GridComponent, TooltipComponent } from 'echarts/components';
  import { CanvasRenderer } from 'echarts/renderers';

  echarts.use([LineChart, GridComponent, TooltipComponent, CanvasRenderer]);

  const data = [
    { timestamp: '2024-01-01T00:00:00Z', value: 12 },
    { timestamp: '2024-01-01T01:00:00Z', value: 18 },
  ];
</script>

<TimeseriesChart
  {echarts}
  {data}
  height={300}
  xAxisName="Time (UTC)"
  yAxisName="Requests"
/>
