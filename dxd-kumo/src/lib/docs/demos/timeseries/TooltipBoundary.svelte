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

  const boundaryData = [
    { name: 'Requests', data: buildSeriesData(0, 50, 60_000, 1), color: ChartPalette.semantic('Neutral') },
    { name: 'Errors', data: buildSeriesData(1, 50, 60_000, 0.3), color: ChartPalette.semantic('Attention') },
  ];
  let boundaryElement = $state(null);
</script>

<div
  bind:this={boundaryElement}
  class="w-full overflow-auto rounded-lg border border-kumo-line"
  style="height: 300px"
>
  <TimeseriesChart
    echarts={echarts}
    data={boundaryData}
    xAxisName="Time (UTC)"
    yAxisName="Count"
    height={280}
    tooltipBoundary={boundaryElement ?? undefined}
  />
</div>
