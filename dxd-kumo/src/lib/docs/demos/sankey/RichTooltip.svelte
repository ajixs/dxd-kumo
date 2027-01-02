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
</script>

<SankeyChart
  echarts={echarts}
  nodes={nodes}
  links={links}
  height={300}
  tooltipFormatter={richTooltip}
  isDarkMode={isDarkMode}
/>
