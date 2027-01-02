<script>
  import { Chart } from '@dxd/kumo';
  import * as echarts from 'echarts/core';
  import { PieChart } from 'echarts/charts';
  import { GridComponent, TooltipComponent, LegendComponent } from 'echarts/components';
  import { CanvasRenderer } from 'echarts/renderers';

  echarts.use([PieChart, GridComponent, TooltipComponent, LegendComponent, CanvasRenderer]);

  // Theme state: point this at your own dark-mode source.
  let { isDarkMode = false } = $props();

  const options = {
    animation: true,
    animationDuration: 2000,
    tooltip: { show: true },
    series: [
      {
        type: 'pie',
        data: [
          { value: 101, name: 'Series A' },
          { value: 202, name: 'Series B' },
          { value: 303, name: 'Series C' },
          { value: 404, name: 'Series D' },
          { value: 505, name: 'Series E' },
        ],
      },
    ],
  };
</script>

<Chart echarts={echarts} {options} height={400} isDarkMode={isDarkMode} />
