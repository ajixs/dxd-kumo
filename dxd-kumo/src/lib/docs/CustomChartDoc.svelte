<script>
  // CustomChartDoc — docs page for the generic `Chart` component
  // (port of upstream kumo-docs-astro `charts/custom.mdx`).
  //
  // Mirrors the two upstream demos: a basic pie chart and an HTML tooltip using
  // `dangerousHtmlFormatter`.
  import EChart from '../custom/EChart.svelte';
  import ComponentExample from './ComponentExample.svelte';
  import PropsTable from './PropsTable.svelte';
  import Snippet from './Snippet.svelte';
  import { useIsDarkMode } from './use-is-dark-mode.svelte.js';

  // ECharts: use the core + specific modules to match upstream tree-shaking.
  import * as echarts from 'echarts/core';
  import { PieChart, LineChart, BarChart } from 'echarts/charts';
  import {
    GridComponent,
    TooltipComponent,
    LegendComponent,
    MarkLineComponent,
  } from 'echarts/components';
  import { CanvasRenderer } from 'echarts/renderers';

  echarts.use([PieChart, LineChart, BarChart, GridComponent, TooltipComponent, LegendComponent, MarkLineComponent, CanvasRenderer]);

  const isDarkMode = useIsDarkMode();

  const pieChartOption = {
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

  const customTooltipOption = {
    tooltip: {
      trigger: 'item',
      dangerousHtmlFormatter: (params) => {
        const safeName = echarts.format.encodeHTML(params.name);
        const safeValue = echarts.format.encodeHTML(String(params.value));
        const safePercent = echarts.format.encodeHTML(
          String(Math.round(params.percent)),
        );
        return `
          <div style="padding: 8px;">
            <div style="font-weight: 600; margin-bottom: 4px;">${safeName}</div>
            <div>Value: <strong>${safeValue}</strong></div>
            <div style="font-size: 12px; opacity: 0.7; margin-top: 4px;">
              ${safePercent}% of total
            </div>
          </div>
        `;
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

  const introCode = `<script>
  import { Chart } from '@dxd/kumo';
  import * as echarts from 'echarts/core';
  import { PieChart } from 'echarts/charts';
  import { GridComponent, TooltipComponent, LegendComponent } from 'echarts/components';
  import { CanvasRenderer } from 'echarts/renderers';

  echarts.use([PieChart, GridComponent, TooltipComponent, LegendComponent, CanvasRenderer]);
  // Theme state: point this at your own dark-mode source.
  let isDarkMode = $state(false);
<\/script>

<Chart
  echarts={echarts}
  options={{
    series: [{ type: 'pie', data: [{ value: 101, name: 'Series A' }] }],
  }}
  height={400}
  isDarkMode={isDarkMode}
/>`;
  const importCode = `import * as echarts from 'echarts/core';
import { PieChart } from 'echarts/charts';
import { GridComponent, TooltipComponent, LegendComponent } from 'echarts/components';
import { CanvasRenderer } from 'echarts/renderers';

echarts.use([PieChart, GridComponent, TooltipComponent, LegendComponent, CanvasRenderer]);`;
  const tooltipCode = `<script>
  import { Chart } from '@dxd/kumo';
  import * as echarts from 'echarts/core';
  import { PieChart } from 'echarts/charts';
  import { GridComponent, TooltipComponent, LegendComponent } from 'echarts/components';
  import { CanvasRenderer } from 'echarts/renderers';

  echarts.use([PieChart, GridComponent, TooltipComponent, LegendComponent, CanvasRenderer]);
  // Theme state: point this at your own dark-mode source.
  let isDarkMode = $state(false);
<\/script>

<Chart
  echarts={echarts}
  options={{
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

        return \`<div style="padding: 8px;">
          <div style="font-weight: 600; margin-bottom: 4px;">\${safeName}</div>
          <div>Value: <strong>\${safeValue}</strong></div>
          <div style="font-size: 12px; opacity: 0.7; margin-top: 4px;">
            \${safePercent}% of total
          </div>
        </div>\`;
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
  }}
  height={400}
  isDarkMode={isDarkMode}
/>`;
</script>

<h1>Custom Chart</h1>
<p>A base wrapper around Apache ECharts with full control over the option object. Use this component when you need a chart type not covered by a higher-level Kumo chart.</p>

<h2>Custom Chart</h2>
<ComponentExample code={introCode}>
  <EChart {echarts} options={pieChartOption} height={400} isDarkMode={isDarkMode()} />
</ComponentExample>
<Snippet code={importCode} lang="js" />

<h2>Custom Tooltip with HTML</h2>
<p>
  For tooltips that require custom HTML formatting, use the
  <code>dangerousHtmlFormatter</code> property instead of the standard
  <code>formatter</code>. This makes the security implications more explicit.
  When using <code>dangerousHtmlFormatter</code>, it is <strong>strongly
  recommended</strong> to sanitize any user-provided content using
  <code>echarts.format.encodeHTML</code> to prevent XSS vulnerabilities.
</p>
<ComponentExample code={tooltipCode}>
  <EChart {echarts} options={customTooltipOption} height={400} isDarkMode={isDarkMode()} />
</ComponentExample>

<PropsTable component="Chart" />
