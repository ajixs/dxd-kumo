<script>
  import { ChoroplethMap } from '@dxd/kumo';
  import * as echarts from 'echarts/core';
  import { MapChart } from 'echarts/charts';
  import { VisualMapComponent, TooltipComponent } from 'echarts/components';
  import { CanvasRenderer } from 'echarts/renderers';

  echarts.use([MapChart, VisualMapComponent, TooltipComponent, CanvasRenderer]);

  // Theme state: point this at your own dark-mode source.
  let { isDarkMode = false } = $props();

  const countries = [
    { country: 'United States of America', requests: 4200 },
    { country: 'Germany', requests: 3100 },
    { country: 'United Kingdom', requests: 2800 },
    { country: 'Japan', requests: 2500 },
    { country: 'France', requests: 2200 },
    { country: 'Brazil', requests: 1700 },
    { country: 'India', requests: 1500 },
    { country: 'Canada', requests: 1300 },
    { country: 'Australia', requests: 1100 },
    { country: 'Spain', requests: 900 },
    { country: 'Netherlands', requests: 700 },
    { country: 'Mexico', requests: 600 },
    { country: 'Argentina', requests: 420 },
    { country: 'Nigeria', requests: 300 },
    { country: 'South Africa', requests: 220 },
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
    <ChoroplethMap
      echarts={echarts}
      {geoJson}
      data={countries}
      name="country"
      value="requests"
      valueFormat={fmt}
      isDarkMode={isDarkMode}
    />
  {/if}
</div>
