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

  const values = [0, 1, 3, 2, 5, 4, 7, 3, 6, 2, 4, 1];
  const end = Date.now();
  const data = [
    {
      name: 'Requests',
      data: values.map((value, index) => [end - (values.length - index - 1) * 60_000, value]),
      color: ChartPalette.semantic('Neutral'),
    },
  ];
</script>

<TimeseriesChart
  echarts={echarts}
  {data}
  xAxisName="Time (UTC)"
  yAxisName="Requests"
  yAxisMinInterval={1}
/>
