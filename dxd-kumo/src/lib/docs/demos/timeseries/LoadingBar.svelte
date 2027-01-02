<script>
  import { TimeseriesChart } from '@dxd/kumo';
  import * as echarts from 'echarts/core';
  import { BarChart } from 'echarts/charts';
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
    BarChart,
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
</script>

<TimeseriesChart
  echarts={echarts}
  type="bar"
  data={[]}
  loading
  xAxisName="Time (UTC)"
  yAxisName="Count"
/>
