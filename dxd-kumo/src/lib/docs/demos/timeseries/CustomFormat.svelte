<script>
  import { TimeseriesChart, ChartPalette } from '@dxd/kumo';
  import * as echarts from 'echarts/core';
  import { LineChart } from 'echarts/charts';
  import {
    AriaComponent,
    AxisPointerComponent,
    BrushComponent,
    GridComponent,
    LegendComponent,
    MarkLineComponent,
    ToolboxComponent,
    TooltipComponent,
  } from 'echarts/components';
  import { CanvasRenderer } from 'echarts/renderers';
  import { LabelLayout, UniversalTransition } from 'echarts/features';

  echarts.use([
    LineChart,
    AriaComponent,
    AxisPointerComponent,
    BrushComponent,
    GridComponent,
    LegendComponent,
    MarkLineComponent,
    ToolboxComponent,
    TooltipComponent,
    LabelLayout,
    UniversalTransition,
    CanvasRenderer,
  ]);

  function buildSeriesData(seed = 0, points = 50, stepMs = 60_000, timeScale = 1) {
    const end = Date.now();
    const start = end - (points - 1) * stepMs;

    return Array.from({ length: points }, (_, i) => {
      const ts = start + i * stepMs;
      const trend = i * 0.15;
      const noise = (Math.random() - 0.5) * 8;
      const value = Math.round((30 + seed * 15 + trend + noise) * 100) / 100;
      return [ts, value * timeScale];
    });
  }

  const data = [
    { name: 'Requests', data: buildSeriesData(0, 50, 60_000, 1000), color: ChartPalette.semantic('Neutral') },
  ];
</script>

<TimeseriesChart
  echarts={echarts}
  {data}
  xAxisName="Time (UTC)"
  yAxisName="Requests"
  xAxisTickFormat={(ts) =>
    new Intl.DateTimeFormat(undefined, {
      timeZone: 'UTC',
      hour: '2-digit',
      minute: '2-digit',
    }).format(ts)}
  yAxisTickFormat={(value) => (value >= 1000 ? `${value / 1000}k` : value.toString())}
  tooltipValueFormat={(value) => `${(value / 1000).toFixed(1)}k requests`}
  tooltipTimestampFormat={(ts) =>
    new Intl.DateTimeFormat(undefined, {
      timeZone: 'UTC',
      dateStyle: 'medium',
      timeStyle: 'medium',
    }).format(ts)}
/>
