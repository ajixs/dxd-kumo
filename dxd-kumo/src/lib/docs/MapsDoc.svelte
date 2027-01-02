<script>
  // Docs page for `charts/maps`, modeled on the upstream
  // kumo-docs-astro pages/charts/maps.astro + Chart/*MapDemo.tsx demos.
  import ComponentExample from './ComponentExample.svelte';
  import PropsTable from './PropsTable.svelte';
  import Snippet from './Snippet.svelte';
  import MapsIntro from './demos/maps/Intro.svelte';
  import MapsBubble from './demos/maps/Bubble.svelte';
  import MapsChoropleth from './demos/maps/Choropleth.svelte';
  import MapsGlobe from './demos/maps/Globe.svelte';
  import introCode from './demos/maps/Intro.svelte?raw';
  import bubbleCode from './demos/maps/Bubble.svelte?raw';
  import choroplethCode from './demos/maps/Choropleth.svelte?raw';
  import globeCode from './demos/maps/Globe.svelte?raw';
  import { useIsDarkMode } from './use-is-dark-mode.svelte.js';

  const isDarkMode = useIsDarkMode();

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
  <MapsIntro isDarkMode={isDarkMode()} />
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
  <MapsBubble isDarkMode={isDarkMode()} />
</ComponentExample>

<h3>Choropleth Map</h3>
<p>
  Shade regions by value. Data rows are joined to GeoJSON features by
  <code class="text-kumo-default">name</code> (matched against the feature's
  <code class="text-kumo-default">nameProperty</code>, default
  <code class="text-kumo-default">"name"</code>).
</p>
<ComponentExample code={choroplethCode}>
  <MapsChoropleth isDarkMode={isDarkMode()} />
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
  <MapsGlobe isDarkMode={isDarkMode()} />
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
