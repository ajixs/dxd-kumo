<script>
  import { TimeseriesChart, Select, ChartPalette } from '@dxd/kumo';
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

  const followCursorData = [
    { name: 'P99', data: buildSeriesData(0, 50, 60_000, 1), color: ChartPalette.semantic('Attention') },
    { name: 'P50', data: buildSeriesData(1, 50, 60_000, 0.4), color: ChartPalette.semantic('Neutral') },
  ];
  let followCursor = $state('both');
  const followCursorItems = { both: 'Both axes', x: 'X-axis only' };
</script>

<div class="flex w-full flex-col gap-4">
  <Select
    label="Tooltip follow cursor"
    items={followCursorItems}
    value={followCursor}
    onValueChange={(v) => {
      if (v) followCursor = v;
    }}
  />
  <TimeseriesChart
    echarts={echarts}
    data={followCursorData}
    xAxisName="Time (UTC)"
    yAxisName="Latency (ms)"
    tooltipFollowCursor={followCursor}
  />
</div>
