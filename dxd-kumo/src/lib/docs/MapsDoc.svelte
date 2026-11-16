<script>
  // Docs page for `charts/maps`, modeled on the upstream
  // kumo-docs-astro pages/charts/maps.astro + Chart/*MapDemo.tsx demos.
  import * as echarts from 'echarts/core';
  import { MapChart, ScatterChart } from 'echarts/charts';
  import {
    TooltipComponent,
    VisualMapComponent,
  } from 'echarts/components';
  import { CanvasRenderer } from 'echarts/renderers';

  import { BubbleMap, ChoroplethMap } from '../custom/Maps.svelte';
  import GlobeMap from '../custom/GlobeMap.svelte';
  import ComponentExample from './ComponentExample.svelte';
  import PropsTable from './PropsTable.svelte';
  import Snippet from './Snippet.svelte';
  import { useIsDarkMode } from './use-is-dark-mode.svelte.js';

  const isDarkMode = useIsDarkMode();

  echarts.use([
    MapChart,
    ScatterChart,
    TooltipComponent,
    VisualMapComponent,
    CanvasRenderer,
  ]);

  const WORLD_GEO_JSON_URL =
    'https://cdn.jsdelivr.net/gh/johan/world.geo.json@master/countries.geo.json';

  // ── GeoJSON (fetched client-side; maps render nothing until it loads) ────
  let geoJson = $state(null);

  $effect(() => {
    let cancelled = false;
    fetch(WORLD_GEO_JSON_URL)
      .then((response) => (response.ok ? response.json() : null))
      .then((json) => {
        if (!cancelled) geoJson = json;
      })
      .catch(() => {
        // Demos simply stay hidden when the map data cannot be loaded.
      });
    return () => {
      cancelled = true;
    };
  });

  // ── Intro: Cloudflare locations (uniform orange pins) ────────────────────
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

  // ── Bubble map: raw rows with a value accessor ───────────────────────────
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

  // ── Choropleth: country-level traffic joined by name ────────────────────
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

  // ── Globe: illustrative availability locations ───────────────────────────
  const availabilityLocations = [
    { name: 'SFO', description: 'San Francisco', latitude: 37.77, longitude: -122.42 },
    { name: 'LAX', description: 'Los Angeles', latitude: 34.05, longitude: -118.24 },
    { name: 'SEA', description: 'Seattle', latitude: 47.61, longitude: -122.33 },
    { name: 'DFW', description: 'Dallas', latitude: 32.78, longitude: -96.8 },
    { name: 'ORD', description: 'Chicago', latitude: 41.88, longitude: -87.63 },
    { name: 'IAD', description: 'Ashburn', latitude: 39.04, longitude: -77.49 },
    { name: 'EWR', description: 'New York', latitude: 40.71, longitude: -74.01 },
    { name: 'GRU', description: 'Sao Paulo', latitude: -23.55, longitude: -46.63 },
    { name: 'EZE', description: 'Buenos Aires', latitude: -34.6, longitude: -58.38 },
    { name: 'LHR', description: 'London', latitude: 51.51, longitude: -0.13 },
    { name: 'AMS', description: 'Amsterdam', latitude: 52.37, longitude: 4.9 },
    { name: 'CDG', description: 'Paris', latitude: 48.86, longitude: 2.35 },
    { name: 'FRA', description: 'Frankfurt', latitude: 50.11, longitude: 8.68 },
    { name: 'MAD', description: 'Madrid', latitude: 40.42, longitude: -3.7 },
    { name: 'DXB', description: 'Dubai', latitude: 25.2, longitude: 55.27 },
    { name: 'LOS', description: 'Lagos', latitude: 6.52, longitude: 3.38 },
    { name: 'JNB', description: 'Johannesburg', latitude: -26.2, longitude: 28.05 },
    { name: 'BOM', description: 'Mumbai', latitude: 19.08, longitude: 72.88 },
    { name: 'SIN', description: 'Singapore', latitude: 1.35, longitude: 103.82 },
    { name: 'HKG', description: 'Hong Kong', latitude: 22.32, longitude: 114.17 },
    { name: 'NRT', description: 'Tokyo', latitude: 35.68, longitude: 139.69 },
    { name: 'ICN', description: 'Seoul', latitude: 37.57, longitude: 126.98 },
    { name: 'SYD', description: 'Sydney', latitude: -33.87, longitude: 151.21 },
  ];

  const fmt = (n) =>
    `${n >= 1000 ? `${(n / 1000).toLocaleString()}k` : n.toString()} requests`;

  // ── Code snippets ────────────────────────────────────────────────────────
  const introCode = `<script>
import { BubbleMap } from '@dxd/kumo';
import * as echarts from 'echarts/core';
import { MapChart, ScatterChart } from 'echarts/charts';
import { TooltipComponent } from 'echarts/components';
import { CanvasRenderer } from 'echarts/renderers';

echarts.use([MapChart, ScatterChart, TooltipComponent, CanvasRenderer]);

// Theme state: point this at your own dark-mode source.
let isDarkMode = $state(false);

const cloudflareLocations = [
  { city: 'San Francisco', iata: 'SFO', lat: 37.77, lon: -122.42 },
  { city: 'London', iata: 'LHR', lat: 51.51, lon: -0.13 },
  { city: 'Singapore', iata: 'SIN', lat: 1.35, lon: 103.82 },
  // ...more locations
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
  return () => { cancelled = true; };
});
<\/script>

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
    tooltipFormatter={(row) =>
      \`<span style="font-size:12px"><strong>\${row.city}</strong><span style="color:var(--text-color-kumo-subtle);margin-left:8px">\${row.iata}</span></span>\`}
    isDarkMode={isDarkMode}
  />
{/if}`;

  const bubbleCode = `<script>
import { BubbleMap } from '@dxd/kumo';
import * as echarts from 'echarts/core';
import { MapChart, ScatterChart } from 'echarts/charts';
import { TooltipComponent } from 'echarts/components';
import { CanvasRenderer } from 'echarts/renderers';

echarts.use([MapChart, ScatterChart, TooltipComponent, CanvasRenderer]);

// Theme state: point this at your own dark-mode source.
let isDarkMode = $state(false);

const colos = [
  { iata: 'SFO', city: 'San Francisco', lat: 37.77, lon: -122.42, requests: 1600 },
  { iata: 'EWR', city: 'New York', lat: 40.71, lon: -74.0, requests: 980 },
  { iata: 'GRU', city: 'Sao Paulo', lat: -23.55, lon: -46.63, requests: 540 },
  { iata: 'LHR', city: 'London', lat: 51.5, lon: -0.12, requests: 1500 },
  { iata: 'LOS', city: 'Lagos', lat: 6.52, lon: 3.38, requests: 320 },
  { iata: 'FRA', city: 'Frankfurt', lat: 50.11, lon: 8.68, requests: 760 },
  { iata: 'BOM', city: 'Mumbai', lat: 19.07, lon: 72.87, requests: 640 },
  { iata: 'SIN', city: 'Singapore', lat: 1.35, lon: 103.82, requests: 880 },
  { iata: 'NRT', city: 'Tokyo', lat: 35.68, lon: 139.69, requests: 1100 },
  { iata: 'SYD', city: 'Sydney', lat: -33.86, lon: 151.21, requests: 410 },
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
  return () => { cancelled = true; };
});

const fmt = (n) =>
  \`\${n >= 1000 ? \`\${(n / 1000).toLocaleString()}k\` : n.toString()} requests\`;
<\/script>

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
{/if}`;

  const choroplethCode = `<script>
import { ChoroplethMap } from '@dxd/kumo';
import * as echarts from 'echarts/core';
import { MapChart } from 'echarts/charts';
import { VisualMapComponent, TooltipComponent } from 'echarts/components';
import { CanvasRenderer } from 'echarts/renderers';

echarts.use([MapChart, VisualMapComponent, TooltipComponent, CanvasRenderer]);

// Theme state: point this at your own dark-mode source.
let isDarkMode = $state(false);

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
  return () => { cancelled = true; };
});

const fmt = (n) =>
  \`\${n >= 1000 ? \`\${(n / 1000).toLocaleString()}k\` : n.toString()} requests\`;
<\/script>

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
{/if}`;

  const globeCode = `<script>
import { GlobeMap } from '@dxd/kumo';

// Theme state: point this at your own dark-mode source.
let isDarkMode = $state(false);

const cloudflareAvailabilityLocations = [
  { name: 'SFO', description: 'San Francisco', latitude: 37.77, longitude: -122.42 },
  { name: 'LHR', description: 'London', latitude: 51.51, longitude: -0.13 },
  { name: 'CDG', description: 'Paris', latitude: 48.86, longitude: 2.35 },
  { name: 'SIN', description: 'Singapore', latitude: 1.35, longitude: 103.82 },
  { name: 'NRT', description: 'Tokyo', latitude: 35.68, longitude: 139.69 },
  // ...more locations
];
<\/script>

<div class="mx-auto max-w-xl">
  <GlobeMap
    markers={cloudflareAvailabilityLocations}
    landColor="var(--text-color-kumo-inactive)"
    landHatchSpacing={8}
    oceanColor="transparent"
    showGraticule
    markerColor="var(--color-kumo-brand)"
    markerRadius={8}
    autoRotate
    isDarkMode={isDarkMode}
  />
</div>`;

  const customTooltipsCode = `<script>
import { BubbleMap } from '@dxd/kumo';
import * as echarts from 'echarts/core';
import { MapChart, ScatterChart } from 'echarts/charts';
import { TooltipComponent } from 'echarts/components';
import { CanvasRenderer } from 'echarts/renderers';

echarts.use([MapChart, ScatterChart, TooltipComponent, CanvasRenderer]);

// Theme state: point this at your own dark-mode source.
let isDarkMode = $state(false);

const colos = [
  { iata: 'SFO', city: 'San Francisco', lat: 37.77, lon: -122.42, requests: 1200 },
  { iata: 'LHR', city: 'London', lat: 51.5, lon: -0.12, requests: 1500 },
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
  return () => { cancelled = true; };
});
<\/script>

{#if geoJson}
  <BubbleMap
    echarts={echarts}
    {geoJson}
    data={colos}
    lng="lon"
    lat="lat"
    name="city"
    value="requests"
    tooltipFormatter={(row) =>
      \`<strong>\${row.city}</strong><br />\${row.requests.toLocaleString()}\`}
  />
{/if}`;

  const usageCode = `<script>
  import { BubbleMap, ChoroplethMap } from '@dxd/kumo';
  import * as echarts from 'echarts/core';
  import { MapChart, ScatterChart } from 'echarts/charts';
  import { TooltipComponent, VisualMapComponent } from 'echarts/components';
  import { CanvasRenderer } from 'echarts/renderers';

  echarts.use([
    MapChart,
    ScatterChart,
    TooltipComponent,
    VisualMapComponent,
    CanvasRenderer,
  ]);

  // Load GeoJSON in your app and pass it to the map components.
  let { geoJson } = $props();

  const colos = [
    { iata: 'SFO', city: 'San Francisco', lat: 37.77, lon: -122.42, requests: 1200 },
    { iata: 'LHR', city: 'London', lat: 51.5, lon: -0.12, requests: 1500 },
  ];

  const countries = [
    { country: 'United States of America', requests: 4200 },
    { country: 'Germany', requests: 3100 },
  ];
<\/script>

{#if geoJson}
  <BubbleMap
    echarts={echarts}
    {geoJson}
    data={colos}
    lng="lon"
    lat="lat"
    name="city"
    value="requests"
  />

  <ChoroplethMap
    echarts={echarts}
    {geoJson}
    data={countries}
    name="country"
    value="requests"
  />
{/if}`;
</script>

<h1>Maps</h1>
<p>Map chart components for visualizing geographic data with GeoJSON.</p>

<ComponentExample code={introCode}>
  {#if geoJson}
    <BubbleMap
      echarts={echarts}
      geoJson={geoJson}
      data={cloudflareLocations}
      lng="lon"
      lat="lat"
      name="city"
      value={() => 1}
      bubbleColor="#F6821F"
      minRadius={8}
      maxRadius={8}
      isDarkMode={isDarkMode()}
      tooltipFormatter={(row) =>
        `<span style="font-size:12px"><strong>${row.city}</strong><span style="color:var(--text-color-kumo-subtle);margin-left:8px">${row.iata}</span></span>`}
    />
  {/if}
</ComponentExample>

<h2>Installation</h2>
<p>
  <code class="text-kumo-default">BubbleMap</code> and
  <code class="text-kumo-default">ChoroplethMap</code> require
  <code class="text-kumo-default">echarts</code> as a peer dependency.
  <code class="text-kumo-default">GlobeMap</code> renders a built-in Natural
  Earth land mask directly to SVG and does not use WebGL or require ECharts.
  Planar map consumers provide GeoJSON; map components do not fetch map data or
  use map tiles.
</p>
<Snippet code="npm install echarts" lang="bash" />

<h3>Barrel</h3>
<Snippet
  code={`import { BubbleMap, ChoroplethMap, GlobeMap } from '@dxd/kumo';`}
  lang="js"
/>

<h3>Granular</h3>
<Snippet
  code={`import { BubbleMap, ChoroplethMap, GlobeMap } from '@dxd/kumo/components/chart';`}
  lang="js"
/>

<h2>Usage</h2>
<Snippet code={usageCode} lang="svelte" />

<h2>Examples</h2>

<h3>Bubble Map</h3>
<p>
  Plot raw rows by longitude and latitude. The
  <code class="text-kumo-default">value</code> accessor controls proportional
  bubble size.
</p>
<ComponentExample code={bubbleCode}>
  {#if geoJson}
    <BubbleMap
      echarts={echarts}
      geoJson={geoJson}
      data={colos}
      lng="lon"
      lat="lat"
      name="city"
      value="requests"
      valueFormat={fmt}
      minRadius={8}
      isDarkMode={isDarkMode()}
    />
  {/if}
</ComponentExample>

<h3>Choropleth Map</h3>
<p>
  Shade regions by value. Data rows are joined to GeoJSON features by
  <code class="text-kumo-default">name</code> (matched against the feature's
  <code class="text-kumo-default">nameProperty</code>, default
  <code class="text-kumo-default">"name"</code>).
</p>
<ComponentExample code={choroplethCode}>
  {#if geoJson}
    <ChoroplethMap
      echarts={echarts}
      geoJson={geoJson}
      data={countries}
      name="country"
      value="requests"
      valueFormat={fmt}
      isDarkMode={isDarkMode()}
    />
  {/if}
</ComponentExample>

<h3>Cloudflare Availability Locations</h3>
<p>
  Plot geographic markers without WebGL. Hatched neutral land, a transparent
  ocean, horizon-faded markers, and dense geographic guides echo the globe
  styling on Cloudflare's marketing homepage while keeping the blue locations
  prominent. These illustrative locations use major network metros and IATA
  identifiers; drag the globe or focus it and use the arrow keys to reveal
  points on the hidden hemisphere.
</p>
<ComponentExample code={globeCode}>
  <div class="mx-auto max-w-xl">
    <GlobeMap
      markers={availabilityLocations}
      landColor="var(--text-color-kumo-inactive)"
      landHatchSpacing={8}
      oceanColor="transparent"
      showGraticule={true}
      markerColor="var(--color-kumo-brand)"
      markerRadius={8}
      autoRotate={true}
      aria-label="Cloudflare availability locations"
      isDarkMode={isDarkMode()}
    />
  </div>
</ComponentExample>

<h3>Custom Tooltips</h3>
<p>
  Provide <code class="text-kumo-default">tooltipFormatter</code> when the
  default name/value tooltip is not enough. The formatter returns HTML rendered
  by ECharts, so escape user-provided values.
</p>
<Snippet code={customTooltipsCode} lang="svelte" />

<h2 id="maps-api">API Reference</h2>
<h3 class="mb-2 mt-6 text-lg">BubbleMap</h3>
<PropsTable component="BubbleMap" />
<h3 class="mb-2 mt-6 text-lg">ChoroplethMap</h3>
<PropsTable component="ChoroplethMap" />
<h3 class="mb-2 mt-6 text-lg">GlobeMap</h3>
<PropsTable component="GlobeMap" />
