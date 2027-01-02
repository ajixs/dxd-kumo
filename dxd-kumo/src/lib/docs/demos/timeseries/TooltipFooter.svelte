<script>
  import {
    TimeseriesChart,
    ChartLegend,
    LayerCard,
    LayerCardPrimary,
    LayerCardSecondary,
    ChartPalette,
  } from '@dxd/kumo';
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

  const footerData = [
    { name: 'P99', data: buildSeriesData(3, 30, 60_000, 1), color: ChartPalette.semantic('Attention') },
    { name: 'P95', data: buildSeriesData(2, 30, 60_000, 0.6), color: ChartPalette.semantic('Warning') },
    { name: 'P75', data: buildSeriesData(1, 30, 60_000, 0.4), color: ChartPalette.semantic('Neutral') },
    { name: 'P50', data: buildSeriesData(0, 30, 60_000, 0.2), color: ChartPalette.semantic('Neutral') },
  ];
</script>

<LayerCard>
  <LayerCardSecondary>Read latency</LayerCardSecondary>
  <LayerCardPrimary>
    <div class="mb-2 flex gap-4 divide-x divide-kumo-hairline px-2">
      <ChartLegend variant="large" name="P99" color={ChartPalette.semantic('Attention')} value="124" unit="ms" />
      <ChartLegend variant="large" name="P95" color={ChartPalette.semantic('Warning')} value="76" unit="ms" />
      <ChartLegend variant="large" name="P75" color={ChartPalette.semantic('Neutral')} value="32" unit="ms" />
      <ChartLegend variant="large" name="P50" color={ChartPalette.semantic('Neutral')} value="10" unit="ms" />
    </div>
    <TimeseriesChart
      echarts={echarts}
      data={footerData}
      height={300}
      xAxisName="Time (UTC)"
      tooltipFooter="Percentiles use a five-minute rolling window."
    />
  </LayerCardPrimary>
</LayerCard>
