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

  const legendSeries = [
    { name: 'P99', color: ChartPalette.semantic('Attention'), value: '124', unit: 'ms' },
    { name: 'P95', color: ChartPalette.semantic('Warning'), value: '76', unit: 'ms' },
    { name: 'P75', color: ChartPalette.semantic('Neutral'), value: '32', unit: 'ms' },
    { name: 'P50', color: ChartPalette.semantic('Neutral'), value: '10', unit: 'ms' },
  ];
  const legendData = legendSeries.map((s, i) => ({
    name: s.name,
    data: buildSeriesData(3 - i, 30, 60_000, 1 - i * 0.2),
    color: s.color,
  }));
  let clickChart = $state(null);
  let hiddenSeries = $state({});

  function handleLegendClick(name) {
    const chart = clickChart?.getChart();
    if (!chart) return;

    const isIsolated = legendSeries.every((s) =>
      s.name === name ? !hiddenSeries[s.name] : hiddenSeries[s.name],
    );

    const next = {};
    for (const s of legendSeries) {
      const shouldHide = isIsolated ? false : s.name !== name;
      next[s.name] = shouldHide;
      chart.dispatchAction({
        type: shouldHide ? 'legendUnSelect' : 'legendSelect',
        name: s.name,
      });
    }
    hiddenSeries = next;
  }
</script>

<LayerCard>
  <LayerCardSecondary>Read latency</LayerCardSecondary>
  <LayerCardPrimary>
    <div class="mb-2 flex divide-x divide-kumo-line px-2">
      {#each legendSeries as s (s.name)}
        <ChartLegend
          variant="large"
          name={s.name}
          color={s.color}
          value={s.value}
          unit={s.unit}
          class="not-first:pl-4"
          inactive={hiddenSeries[s.name] ?? false}
          onClick={() => handleLegendClick(s.name)}
        />
      {/each}
    </div>
    <TimeseriesChart
      bind:this={clickChart}
      echarts={echarts}
      data={legendData}
      height={300}
      xAxisName="Time (UTC)"
      enableLegendSelection
    />
  </LayerCardPrimary>
</LayerCard>
