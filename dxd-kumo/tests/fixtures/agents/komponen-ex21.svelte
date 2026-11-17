<script>
  import { ChoroplethMap } from '@dxd/kumo';
  import * as echarts from 'echarts/core';
  import { MapChart } from 'echarts/charts';
  import { TooltipComponent, VisualMapComponent } from 'echarts/components';
  import { CanvasRenderer } from 'echarts/renderers';

  echarts.use([MapChart, TooltipComponent, VisualMapComponent, CanvasRenderer]);

  // `properties.name` inilah yang dicocokkan oleh `nameProperty`.
  const geoJson = {
    type: 'FeatureCollection',
    features: [
      {
        type: 'Feature',
        properties: { name: 'Germany' },
        geometry: {
          type: 'Polygon',
          coordinates: [[[-20, -20], [20, -20], [20, 20], [-20, 20], [-20, -20]]],
        },
      },
    ],
  };

  const data = [{ country: 'Germany', requests: 3100 }];
</script>

<ChoroplethMap
  {echarts}
  {geoJson}
  {data}
  name="country"
  value="requests"
  min={0}
  max={5000}
  height={400}
/>
