<script>
  import { BubbleMap } from '@dxd/kumo';
  import * as echarts from 'echarts/core';
  import { MapChart, ScatterChart } from 'echarts/charts';
  import { TooltipComponent } from 'echarts/components';
  import { CanvasRenderer } from 'echarts/renderers';

  echarts.use([MapChart, ScatterChart, TooltipComponent, CanvasRenderer]);

  // Theme state: point this at your own dark-mode source.
  let { isDarkMode = false } = $props();

  const colos = [
    { iata: 'SFO', city: 'San Francisco', country: 'US', lat: 37.77, lon: -122.42, requests: 1600 },
    { iata: 'EWR', city: 'New York', country: 'US', lat: 40.71, lon: -74.0, requests: 980 },
    { iata: 'GRU', city: 'Sao Paulo', country: 'BR', lat: -23.55, lon: -46.63, requests: 540 },
    { iata: 'LHR', city: 'London', country: 'GB', lat: 51.5, lon: -0.12, requests: 1500 },
    { iata: 'LOS', city: 'Lagos', country: 'NG', lat: 6.52, lon: 3.38, requests: 320 },
    { iata: 'FRA', city: 'Frankfurt', country: 'DE', lat: 50.11, lon: 8.68, requests: 760 },
    { iata: 'BOM', city: 'Mumbai', country: 'IN', lat: 19.07, lon: 72.87, requests: 640 },
    { iata: 'SIN', city: 'Singapore', country: 'SG', lat: 1.35, lon: 103.82, requests: 880 },
    { iata: 'NRT', city: 'Tokyo', country: 'JP', lat: 35.68, lon: 139.69, requests: 1100 },
    { iata: 'SYD', city: 'Sydney', country: 'AU', lat: -33.86, lon: 151.21, requests: 410 },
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

  const fmt = (n) =>
    `${n >= 1000 ? `${(n / 1000).toLocaleString()}k` : n.toString()} requests`;
</script>

<div class="w-full">
  {#if geoJson}
    <BubbleMap
      echarts={echarts}
      {geoJson}
      data={colos}
      lng="lon"
      lat="lat"
      name="city"
      value="requests"
      valueFormat={fmt}
      minRadius={8}
      isDarkMode={isDarkMode}
    />
  {/if}
</div>
