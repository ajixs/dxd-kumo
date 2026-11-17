<script>
  import { BubbleMap } from '@dxd/kumo';
  import * as echarts from 'echarts/core';
  import { MapChart, ScatterChart } from 'echarts/charts';
  import { TooltipComponent } from 'echarts/components';
  import { CanvasRenderer } from 'echarts/renderers';

  echarts.use([MapChart, ScatterChart, TooltipComponent, CanvasRenderer]);

  // Bentuk minimal yang cukup untuk merender. Ganti dengan GeoJSON asli
  // (misalnya Natural Earth) lewat fetch atau import.
  const geoJson = {
    type: 'FeatureCollection',
    features: [
      {
        type: 'Feature',
        properties: { name: 'Box' },
        geometry: {
          type: 'Polygon',
          coordinates: [[[-20, -20], [20, -20], [20, 20], [-20, 20], [-20, -20]]],
        },
      },
    ],
  };

  const locations = [
    { city: 'San Francisco', lat: 37.77, lon: -122.42 },
    { city: 'London', lat: 51.51, lon: -0.13 },
  ];
</script>

<BubbleMap
  {echarts}
  {geoJson}
  data={locations}
  lng="lon"
  lat="lat"
  name="city"
  value={() => 1}
  minRadius={8}
  maxRadius={8}
  height={400}
/>
