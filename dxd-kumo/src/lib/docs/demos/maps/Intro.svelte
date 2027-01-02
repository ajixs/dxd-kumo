<script>
  import { BubbleMap } from '@dxd/kumo';
  import * as echarts from 'echarts/core';
  import { MapChart, ScatterChart } from 'echarts/charts';
  import { TooltipComponent } from 'echarts/components';
  import { CanvasRenderer } from 'echarts/renderers';

  echarts.use([MapChart, ScatterChart, TooltipComponent, CanvasRenderer]);

  // Theme state: point this at your own dark-mode source.
  let { isDarkMode = false } = $props();

  const cloudflareLocations = [
    { city: 'San Francisco', iata: 'SFO', lat: 37.77, lon: -122.42 },
    { city: 'Los Angeles', iata: 'LAX', lat: 34.05, lon: -118.24 },
    { city: 'Seattle', iata: 'SEA', lat: 47.61, lon: -122.33 },
    { city: 'Dallas', iata: 'DFW', lat: 32.78, lon: -96.8 },
    { city: 'Chicago', iata: 'ORD', lat: 41.88, lon: -87.63 },
    { city: 'Atlanta', iata: 'ATL', lat: 33.75, lon: -84.39 },
    { city: 'Miami', iata: 'MIA', lat: 25.76, lon: -80.19 },
    { city: 'Ashburn', iata: 'IAD', lat: 39.04, lon: -77.49 },
    { city: 'New York', iata: 'EWR', lat: 40.71, lon: -74.01 },
    { city: 'Toronto', iata: 'YYZ', lat: 43.65, lon: -79.38 },
    { city: 'Mexico City', iata: 'MEX', lat: 19.43, lon: -99.13 },
    { city: 'Sao Paulo', iata: 'GRU', lat: -23.55, lon: -46.63 },
    { city: 'Buenos Aires', iata: 'EZE', lat: -34.6, lon: -58.38 },
    { city: 'London', iata: 'LHR', lat: 51.51, lon: -0.13 },
    { city: 'Amsterdam', iata: 'AMS', lat: 52.37, lon: 4.9 },
    { city: 'Paris', iata: 'CDG', lat: 48.86, lon: 2.35 },
    { city: 'Frankfurt', iata: 'FRA', lat: 50.11, lon: 8.68 },
    { city: 'Madrid', iata: 'MAD', lat: 40.42, lon: -3.7 },
    { city: 'Milan', iata: 'MXP', lat: 45.46, lon: 9.19 },
    { city: 'Stockholm', iata: 'ARN', lat: 59.33, lon: 18.06 },
    { city: 'Istanbul', iata: 'IST', lat: 41.01, lon: 28.98 },
    { city: 'Dubai', iata: 'DXB', lat: 25.2, lon: 55.27 },
    { city: 'Cairo', iata: 'CAI', lat: 30.04, lon: 31.24 },
    { city: 'Lagos', iata: 'LOS', lat: 6.52, lon: 3.38 },
    { city: 'Johannesburg', iata: 'JNB', lat: -26.2, lon: 28.05 },
    { city: 'Mumbai', iata: 'BOM', lat: 19.08, lon: 72.88 },
    { city: 'Delhi', iata: 'DEL', lat: 28.61, lon: 77.21 },
    { city: 'Singapore', iata: 'SIN', lat: 1.35, lon: 103.82 },
    { city: 'Jakarta', iata: 'CGK', lat: -6.21, lon: 106.85 },
    { city: 'Hong Kong', iata: 'HKG', lat: 22.32, lon: 114.17 },
    { city: 'Tokyo', iata: 'NRT', lat: 35.68, lon: 139.69 },
    { city: 'Seoul', iata: 'ICN', lat: 37.57, lon: 126.98 },
    { city: 'Sydney', iata: 'SYD', lat: -33.87, lon: 151.21 },
  ];

  // Load the GeoJSON in your app and pass it in.
  let geoJson = $state(null);
  $effect(() => {
    let cancelled = false;
    fetch('https://cdn.jsdelivr.net/gh/johan/world.geo.json@master/countries.geo.json')
      .then((response) => (response.ok ? response.json() : null))
      .then((json) => {
        if (!cancelled) geoJson = json;
      })
      .catch(() => {});
    return () => {
      cancelled = true;
    };
  });
</script>

<div class="w-full">
  {#if geoJson}
    <BubbleMap
      echarts={echarts}
      {geoJson}
      data={cloudflareLocations}
      lng="lon"
      lat="lat"
      name="city"
      value={() => 1}
      bubbleColor="#F6821F"
      minRadius={8}
      maxRadius={8}
      isDarkMode={isDarkMode}
      tooltipFormatter={(row) =>
        `<span style="font-size:12px"><strong>${row.city}</strong><span style="color:var(--text-color-kumo-subtle);margin-left:8px">${row.iata}</span></span>`}
    />
  {/if}
</div>
