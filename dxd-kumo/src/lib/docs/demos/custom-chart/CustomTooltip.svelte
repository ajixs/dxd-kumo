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
    tooltip: {
      trigger: 'item',
      // Use dangerousHtmlFormatter, not formatter: the wrapper maps it onto
      // ECharts' formatter and makes the HTML injection explicit.
      dangerousHtmlFormatter: (params) => {
        // Escape every dynamic value to prevent XSS.
        const safeName = echarts.format.encodeHTML(params.name);
        const safeValue = echarts.format.encodeHTML(String(params.value));
        const safePercent = echarts.format.encodeHTML(
          String(Math.round(params.percent)),
        );

        return `<div style="padding: 8px;">
          <div style="font-weight: 600; margin-bottom: 4px;">${safeName}</div>
          <div>Value: <strong>${safeValue}</strong></div>
          <div style="font-size: 12px; opacity: 0.7; margin-top: 4px;">
            ${safePercent}% of total
          </div>
        </div>`;
      },
    },
    series: [
      {
        type: 'pie',
        data: [
          { value: 101, name: 'Series A' },
          { value: 202, name: 'Series B' },
          { value: 150, name: '<img src=x onerror=alert("XSS")>' },
          { value: 303, name: 'Series C' },
          { value: 404, name: 'Series D' },
        ],
      },
    ],
  };
</script>

<Chart echarts={echarts} {options} height={400} isDarkMode={isDarkMode} />
