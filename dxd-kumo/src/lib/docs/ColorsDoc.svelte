<script>
  // Docs page for slug `charts/colors` — port of upstream
  // kumo-docs-astro/src/pages/charts/colors.mdx.
  // Palette values come 1:1 from ChartPalette (ported from chart/Color.ts).
  import { ChartPalette } from '../custom/Color.js';
  import LayerCard from '../custom/LayerCard.svelte';
  import LayerCardPrimary from '../custom/LayerCardPrimary.svelte';
  import LayerCardSecondary from '../custom/LayerCardSecondary.svelte';
  import Table from '../custom/table-compound.js';
  import EChart from '../custom/EChart.svelte';
  import { useIsDarkMode } from './use-is-dark-mode.svelte.js';

  // ECharts modules for the demo charts — mirrors upstream ColorDemo.tsx.
  import * as echarts from 'echarts/core';
  import { BarChart, HeatmapChart, LineChart, PieChart } from 'echarts/charts';
  import {
    AxisPointerComponent,
    GridComponent,
    LegendComponent,
    TooltipComponent,
    VisualMapComponent,
  } from 'echarts/components';
  import { CanvasRenderer } from 'echarts/renderers';

  echarts.use([
    BarChart,
    HeatmapChart,
    LineChart,
    PieChart,
    AxisPointerComponent,
    GridComponent,
    LegendComponent,
    TooltipComponent,
    VisualMapComponent,
    CanvasRenderer,
  ]);

  const isDarkMode = useIsDarkMode();

  // ─── Demo data — mirrors upstream ColorDemo.tsx ─────────────────────────────
  const BAR_LABELS = ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'];
  const CACHE_DATA = {
    Hit: [18200, 19400, 21000, 20500, 22100, 16800, 15200],
    Miss: [4200, 4800, 5100, 4900, 5300, 3900, 3600],
    Revalidated: [2800, 3100, 3300, 3200, 3500, 2600, 2400],
    Expired: [1100, 1200, 1300, 1250, 1400, 1050, 950],
    Unknown: [900, 1000, 1100, 1050, 1150, 850, 780],
  };
  const semanticBarSeries = $derived([
    { name: 'Hit', data: CACHE_DATA.Hit, color: String(ChartPalette.semantic('Success', isDarkMode())), type: 'bar', stack: 'total', barWidth: 28 },
    { name: 'Miss', data: CACHE_DATA.Miss, color: String(ChartPalette.semantic('Attention', isDarkMode())), type: 'bar', stack: 'total', barWidth: 28 },
    { name: 'Revalidated', data: CACHE_DATA.Revalidated, color: String(ChartPalette.semantic('Neutral', isDarkMode())), type: 'bar', stack: 'total', barWidth: 28 },
    { name: 'Expired', data: CACHE_DATA.Expired, color: String(ChartPalette.semantic('Warning', isDarkMode())), type: 'bar', stack: 'total', barWidth: 28 },
    { name: 'Unknown', data: CACHE_DATA.Unknown, color: String(ChartPalette.semantic('Disabled', isDarkMode())), type: 'bar', stack: 'total', barWidth: 28 },
  ]);
  const semanticBarOption = $derived({
    backgroundColor: 'transparent',
    grid: { left: 56, right: 16, top: 40, bottom: 40 },
    legend: { top: 4, left: 0, itemWidth: 10, itemHeight: 10, icon: 'circle', textStyle: { fontSize: 11 } },
    tooltip: { trigger: 'axis' },
    xAxis: { type: 'category', data: BAR_LABELS, axisLine: { show: false }, axisTick: { show: false } },
    yAxis: { type: 'value', axisLine: { show: false }, axisTick: { show: false }, splitLine: { lineStyle: { type: 'dashed', opacity: 0.5 } } },
    series: semanticBarSeries,
  });

  const HEATMAP_HOURS = ['00:00', '06:00', '12:00', '18:00'];
  const HEATMAP_DAYS = ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'];
  const HEATMAP_VALUES = [
    [4, 12, 24, 36],
    [6, 14, 26, 38],
    [8, 16, 28, 40],
    [10, 18, 30, 42],
    [12, 20, 32, 44],
    [14, 22, 34, 46],
    [16, 24, 36, 48],
  ];
  const heatmapScale = $derived(ChartPalette.sequential('blues', isDarkMode()));
  const heatmapMax = $derived(Math.max(...HEATMAP_VALUES.flat()));
  const heatmapData = $derived(
    HEATMAP_DAYS.flatMap((_, dayIndex) =>
      HEATMAP_HOURS.map((_, hourIndex) => [hourIndex, dayIndex, HEATMAP_VALUES[dayIndex][hourIndex]]),
    ),
  );
  const heatmapPieces = $derived.by(() => {
    const stepSize = Math.max(1, Math.ceil((heatmapMax + 1) / heatmapScale.length));
    return heatmapScale.map((color, i) => {
      const min = i * stepSize;
      const max = i === heatmapScale.length - 1 ? heatmapMax : (i + 1) * stepSize - 1;
      return { min, max, color, label: `${min}\u2013${max}` };
    });
  });
  const heatmapOption = $derived({
    backgroundColor: 'transparent',
    grid: { left: 72, right: 24, top: 20, bottom: 70 },
    // `dangerousHtmlFormatter` is the key EChart honours; a plain `formatter`
    // is dropped by its tooltip transform (security), leaving no tooltip at all.
    tooltip: {
      position: 'top',
      dangerousHtmlFormatter: (params) => {
        const p = Array.isArray(params) ? params[0] : params;
        const point = p?.data;
        if (!point) return '';
        const [hourIndex, dayIndex, value] = point;
        const day = HEATMAP_DAYS[dayIndex] ?? '';
        const hour = HEATMAP_HOURS[hourIndex] ?? '';
        return `${day} ${hour}<br/>Request density: ${value}`;
      },
    },
    xAxis: { type: 'category', data: HEATMAP_HOURS, splitArea: { show: true }, axisLine: { show: false }, axisTick: { show: false } },
    yAxis: { type: 'category', data: HEATMAP_DAYS, splitArea: { show: true }, axisLine: { show: false }, axisTick: { show: false } },
    visualMap: {
      type: 'piecewise',
      show: true,
      dimension: 2,
      orient: 'horizontal',
      left: 'center',
      bottom: 16,
      itemWidth: 16,
      itemHeight: 10,
      textStyle: { fontSize: 11 },
      pieces: heatmapPieces,
    },
    series: [
      {
        type: 'heatmap',
        data: heatmapData,
        label: { show: false },
        itemStyle: {
          borderColor: isDarkMode() ? '#1F2937' : '#bcd8fa',
          borderWidth: 0.5,
        },
      },
    ],
  });

  const SIX_SERIES = ['US', 'EU', 'APAC', 'LATAM', 'MEA', 'Other'];
  const REGION_BASELINES = [4820, 3610, 2190, 1120, 640, 870];
  const LINE_TIMESTAMPS = (() => {
    const end = Date.now();
    const step = 6 * 60 * 60 * 1000;
    return Array.from({ length: 28 }, (_, i) => end - (27 - i) * step);
  })();
  const LINE_STYLE_BY_SERIES = { US: 'dashed', EU: 'solid', APAC: 'dashed', LATAM: 'solid', MEA: 'dotted', Other: 'solid' };
  const lineSeries = $derived(
    SIX_SERIES.map((name, i) => ({
      name,
      type: 'line',
      data: LINE_TIMESTAMPS.map(
        (ts, j) =>
          [
            ts,
            Math.max(
              0,
              Math.round(
                REGION_BASELINES[i] * (0.8 + 0.4 * Math.sin(j * 0.4 + i)) +
                  (Math.random() - 0.5) * REGION_BASELINES[i] * 0.15,
              ),
            ),
          ],
      ),
      color: String(ChartPalette.categorical(i, isDarkMode())),
      showSymbol: false,
      lineStyle: { width: 2, type: LINE_STYLE_BY_SERIES[name] ?? 'solid' },
    })),
  );
  const lineChartOption = $derived({
    backgroundColor: 'transparent',
    legend: { top: 4, left: 0, itemWidth: 10, itemHeight: 10, icon: 'circle', textStyle: { fontSize: 11 } },
    grid: { left: 56, right: 16, top: 52, bottom: 40 },
    tooltip: { trigger: 'axis' },
    xAxis: { type: 'time', name: 'Time (UTC)', axisLine: { show: false }, axisTick: { show: false } },
    // The axis name sits above the grid's top edge; the grid starts at 52 so it
    // clears the legend row (top: 4) instead of overlapping it.
    yAxis: {
      type: 'value',
      name: 'Requests',
      nameLocation: 'end',
      nameGap: 12,
      axisLine: { show: false },
      axisTick: { show: false },
      splitLine: { lineStyle: { type: 'dashed', opacity: 0.5 } },
    },
    series: lineSeries,
  });

  const COUNTRY_SLICES = [
    { name: 'United States', value: 2000 },
    { name: 'United Kingdom', value: 1500 },
    { name: 'Germany', value: 1000 },
    { name: 'France', value: 500 },
    { name: 'Japan', value: 300 },
    { name: 'Canada', value: 250 },
  ];
  const donutOption = $derived({
    color: COUNTRY_SLICES.map((_, i) => String(ChartPalette.categorical(i, isDarkMode()))),
    backgroundColor: 'transparent',
    tooltip: { trigger: 'item', formatter: '{b}: {c} req ({d}%)' },
    series: [
      {
        type: 'pie',
        radius: ['42%', '70%'],
        data: COUNTRY_SLICES,
        label: { show: true, formatter: '{b}' },
      },
    ],
  });

  // Semantic token names — mirrors ChartSemanticColorName in upstream Color.ts.
  const semanticColorNames = [
    'Attention',
    'Warning',
    'Success',
    'Neutral',
    'Disabled',
    'Skeleton',
  ];

  // Categorical palette slots, indexed 0..5.
  const categoricalColorIndices = Array.from({ length: 6 }, (_, i) => i);

  // Sequential scale steps ("blues" palette) for the active theme.
  const sequentialScale = $derived(ChartPalette.sequential('blues', isDarkMode()));

  // Quick-reference rows for the color systems table.
  const colorSystemRows = [
    {
      system: 'Semantic',
      when: 'Data has inherent polarity — good/bad, pass/fail, blocked/allowed',
      task: 'Evaluate',
      examples: 'WAF actions, Web Vitals, error rates, TLS versions',
    },
    {
      system: 'Categorical',
      when: 'Nominal categories with no inherent order or polarity',
      task: 'Identify',
      examples: 'Countries, URLs, ASNs, worker versions, service names',
    },
    {
      system: 'Sequential',
      when: 'Single metric varying in magnitude — more = darker',
      task: 'Read magnitude',
      examples: 'Choropleth maps, heatmaps, bot score histograms',
    },
  ];

  // Deuteranopia simulation matrix (Brettel/Viénot-style), applied in linear sRGB.
  const DEUTERANOPIA_MATRIX = [
    [0.367, 0.861, -0.228],
    [0.28, 0.673, 0.047],
    [-0.012, 0.043, 0.969],
  ];

  const clampChannel = (value) => Math.max(0, Math.min(255, Math.round(value)));

  function hexToRgb(hex) {
    const normalized = hex.replace('#', '');
    const chunk =
      normalized.length === 3
        ? normalized
            .split('')
            .map((char) => `${char}${char}`)
            .join('')
        : normalized;
    return [
      Number.parseInt(chunk.slice(0, 2), 16),
      Number.parseInt(chunk.slice(2, 4), 16),
      Number.parseInt(chunk.slice(4, 6), 16),
    ];
  }

  function rgbToHex([r, g, b]) {
    return `#${[r, g, b]
      .map((channel) => clampChannel(channel).toString(16).padStart(2, '0'))
      .join('')
      .toUpperCase()}`;
  }

  function srgbToLinear(channel) {
    const normalized = channel / 255;
    return normalized <= 0.04045
      ? normalized / 12.92
      : ((normalized + 0.055) / 1.055) ** 2.4;
  }

  function linearToSrgb(channel) {
    const clamped = Math.max(0, Math.min(1, channel));
    const encoded =
      clamped <= 0.0031308
        ? clamped * 12.92
        : 1.055 * clamped ** (1 / 2.4) - 0.055;
    return encoded * 255;
  }

  // Simulate how a hex color appears to someone with deuteranopia.
  function simulateCvdHex(hex) {
    const [r, g, b] = hexToRgb(hex);
    const matrix = DEUTERANOPIA_MATRIX;
    const lr = srgbToLinear(r);
    const lg = srgbToLinear(g);
    const lb = srgbToLinear(b);
    return rgbToHex([
      linearToSrgb(matrix[0][0] * lr + matrix[0][1] * lg + matrix[0][2] * lb),
      linearToSrgb(matrix[1][0] * lr + matrix[1][1] * lg + matrix[1][2] * lb),
      linearToSrgb(matrix[2][0] * lr + matrix[2][1] * lg + matrix[2][2] * lb),
    ]);
  }

  // Categorical palette with deuteranopia applied — same length as the palette.
  const cvdColors = $derived(
    categoricalColorIndices.map((index) =>
      simulateCvdHex(String(ChartPalette.categorical(index, isDarkMode()))),
    ),
  );
</script>

<h1>Chart Colors</h1>
<p>
  Semantic and categorical color tokens for Cloudflare dashboard charts.
</p>
<p>
  Chart colors in Kumo are split into three systems — <strong>semantic</strong>
  tokens for data with inherent polarity, a <strong>categorical</strong> palette
  for nominal series and a <strong>sequential</strong> scale for density
  encoding. Using the right system for the data type is the most important color
  decision in a chart.
</p>

<h2>Color systems</h2>
<p>
  Charts in the dashboard serve different jobs, so color is not
  &ldquo;one-size-fits-all.&rdquo; To avoid misreading data, we use different
  color systems based on the data task.
</p>

<LayerCard>
  <LayerCardSecondary class="!m-0 !p-0"></LayerCardSecondary>
  <Table class="!m-0 !p-0">
    <Table.Header>
      <Table.Row>
        <Table.Head>System</Table.Head>
        <Table.Head>When to use</Table.Head>
        <Table.Head>User task</Table.Head>
        <Table.Head>Examples</Table.Head>
      </Table.Row>
    </Table.Header>
  </Table>
  <LayerCardPrimary class="!p-0 !m-0">
    <Table role="presentation" layout="fixed" class="!p-0 !m-0 w-full">
      <Table.Body>
        {#each colorSystemRows as row (row.system)}
          <Table.Row>
            <Table.Cell>{row.system}</Table.Cell>
            <Table.Cell>{row.when}</Table.Cell>
            <Table.Cell>{row.task}</Table.Cell>
            <Table.Cell>{row.examples}</Table.Cell>
          </Table.Row>
        {/each}
      </Table.Body>
    </Table>
  </LayerCardPrimary>
</LayerCard>

<h2>Semantic tokens</h2>
<div class="mb-6">
  <p>
    Semantic chart colors should be used when the data has inherent polarity,
    i.e. status, severity and health data. Semantic colors communicate to the
    user that this data needs their attention and an action might be required.
  </p>
  <p>
    Semantic chart colors are derived from our existing badge/status semantic
    tokens so meaning stays consistent across components and contexts. We
    intentionally adjust hue/chroma for charts to be less visually aggressive
    than badges to reduce visual fatigue and false urgency.
  </p>
</div>

<LayerCard>
  <LayerCardSecondary class="!p-0 !m-0">
    <Table role="presentation" layout="fixed" class="!p-0 !m-0">
      <Table.Body>
        <Table.Row>
          {#each semanticColorNames as name (name)}
            <Table.Cell class="whitespace-nowrap w-1/6">{name}</Table.Cell>
          {/each}
        </Table.Row>
      </Table.Body>
    </Table>
  </LayerCardSecondary>
  <LayerCardPrimary class="!p-0 !m-0">
    <Table role="presentation" layout="fixed" class="!p-0 !m-0">
      <Table.Body>
        <Table.Row>
          {#each semanticColorNames as name (name)}
            <Table.Cell class="w-1/6">
              <div class="flex items-center gap-2">
                <div
                  class="chart-swatch size-5 rounded"
                  style:background-color={ChartPalette.semantic(name, isDarkMode())}
                ></div>
                <span class="font-mono text-xs">
                  {ChartPalette.semantic(name, isDarkMode())}
                </span>
              </div>
            </Table.Cell>
          {/each}
        </Table.Row>
      </Table.Body>
    </Table>
  </LayerCardPrimary>
</LayerCard>

<div class="mt-6"></div>
<LayerCard>
  <LayerCardSecondary>Bar chart — cache status by day (semantic tokens)</LayerCardSecondary>
  <LayerCardPrimary class="overflow-visible">
    <EChart {echarts} options={semanticBarOption} height={260} isDarkMode={isDarkMode()} />
  </LayerCardPrimary>
</LayerCard>

<h2>Categorical palette</h2>
<div class="mb-6">
  <p>
    Use the categorical palette when the data has no inherent polarity. The
    palette is ordered for maximum perceptual distance between adjacent slots to
    ensure it's CVD friendly and the data is easily distinguishable.
  </p>
</div>

<LayerCard>
  <LayerCardSecondary class="!p-0 !m-0">
    <Table role="presentation" layout="fixed" class="!p-0 !m-0">
      <Table.Body>
        <Table.Row>
          {#each categoricalColorIndices as colorIdx (colorIdx)}
            <Table.Cell class="whitespace-nowrap w-1/6">{colorIdx}</Table.Cell>
          {/each}
        </Table.Row>
      </Table.Body>
    </Table>
  </LayerCardSecondary>
  <LayerCardPrimary class="!p-0 !m-0">
    <Table role="presentation" layout="fixed" class="!p-0 !m-0">
      <Table.Body>
        <Table.Row>
          {#each categoricalColorIndices as colorIdx (colorIdx)}
            <Table.Cell class="w-1/6">
              <div class="flex items-center gap-2">
                <div
                  class="chart-swatch size-5 rounded"
                  style:background-color={ChartPalette.categorical(
                    colorIdx,
                    isDarkMode(),
                  )}
                ></div>
                <span class="font-mono text-xs">
                  {ChartPalette.categorical(colorIdx, isDarkMode())}
                </span>
              </div>
            </Table.Cell>
          {/each}
        </Table.Row>
      </Table.Body>
    </Table>
  </LayerCardPrimary>
</LayerCard>

<div
  class="text-kumo-info bg-kumo-info-tint/50 rounded-lg py-1 px-4 ring ring-kumo-info mb-12"
>
  We reduced categorical tokens from 16 (8 hues &times; 2 lightness variants) to
  5 because most charts intentionally surface only top categories at once
  (commonly 5). When a chart needs more than 5 series it should cycle those
  tokens with modulo (color = tokens[i % 5]) for consistent, predictable
  styling.
</div>

<div class="my-4">
  <p>
    Categorical colors are tested using a CVD simulator to ensure they remain
    distinguishable for users with color vision deficiency. Here's an example of
    what the categorical colors might look like to someone with deuteranopia.
  </p>
</div>

<LayerCard>
  <LayerCardSecondary class="!p-0 !m-0">
    <Table role="presentation" layout="fixed" class="!p-0 !m-0">
      <Table.Body>
        <Table.Row>
          {#each categoricalColorIndices as colorIdx (colorIdx)}
            <Table.Cell class="whitespace-nowrap w-1/6">{colorIdx}</Table.Cell>
          {/each}
        </Table.Row>
      </Table.Body>
    </Table>
  </LayerCardSecondary>
  <LayerCardPrimary class="!p-0 !m-0">
    <Table role="presentation" layout="fixed" class="!p-0 !m-0">
      <Table.Body>
        <Table.Row>
          {#each cvdColors as color, index (index)}
            <Table.Cell class="text-center w-1/6">
              <div class="flex items-center gap-2">
                <div
                  class="chart-swatch size-5 rounded"
                  style:background-color={color}
                ></div>
                <span class="font-mono text-xs">{color}</span>
              </div>
            </Table.Cell>
          {/each}
        </Table.Row>
      </Table.Body>
    </Table>
  </LayerCardPrimary>
</LayerCard>

<div class="mt-6"></div>
<LayerCard>
  <LayerCardSecondary>Donut chart — traffic by country</LayerCardSecondary>
  <LayerCardPrimary class="overflow-visible">
    <EChart {echarts} options={donutOption} height={300} isDarkMode={isDarkMode()} />
  </LayerCardPrimary>
</LayerCard>

<div class="mt-6"></div>
<LayerCard>
  <LayerCardSecondary>Line chart — requests by region</LayerCardSecondary>
  <LayerCardPrimary class="overflow-visible">
    <EChart {echarts} options={lineChartOption} height={260} isDarkMode={isDarkMode()} />
  </LayerCardPrimary>
</LayerCard>

<div
  class="text-kumo-info bg-kumo-info-tint/50 rounded-lg py-1 px-4 ring ring-kumo-info mb-6 mt-8"
>
  <span class="font-semibold"
    >Color alone should not be used to convey information.</span
  >
  When implementing line charts, ensure that you're using patterns (e.g.
  dashes/dots) on top of the color palette to differentiate between data points.
  Since dots and dashes appear lighter, we avoid pairing them with light colors
  since those lines can fade out.
</div>

<h2>Sequential scale</h2>
<div class="mb-6">
  <p>
    A 5-step single-hue scale for encoding <strong>density</strong> — use when a
    single metric varies in magnitude across a set of values and color intensity
    should reinforce that magnitude. Common uses: choropleth maps (traffic
    volume by country), heatmaps, and histogram fills. The sequential scale is
    not appropriate for categorical series differentiation — use the categorical
    palette for that.
  </p>
  <p>
    Darker steps encode higher values in light mode; lighter steps encode higher
    values in dark mode so the most prominent color always corresponds to the
    highest magnitude.
  </p>
</div>

<LayerCard>
  <LayerCardSecondary class="!p-0 !m-0">
    <Table role="presentation" layout="fixed" class="!p-0 !m-0">
      <Table.Body>
        <Table.Row>
          {#each sequentialScale as _, i (i)}
            <Table.Cell class="whitespace-nowrap w-1/5"
              >Step {i + 1}</Table.Cell
            >
          {/each}
        </Table.Row>
      </Table.Body>
    </Table>
  </LayerCardSecondary>
  <LayerCardPrimary class="!p-0 !m-0">
    <Table role="presentation" layout="fixed" class="!p-0 !m-0">
      <Table.Body>
        <Table.Row>
          {#each sequentialScale as hex, i (i)}
            <Table.Cell class="w-1/5">
              <div class="flex items-center gap-2">
                <div
                  class="chart-swatch size-5 rounded"
                  style:background-color={hex}
                ></div>
                <span class="font-mono text-xs">{hex}</span>
              </div>
            </Table.Cell>
          {/each}
        </Table.Row>
      </Table.Body>
    </Table>
  </LayerCardPrimary>
</LayerCard>
<div class="mt-6">
  <LayerCard>
    <LayerCardSecondary>Heatmap — request density by day and hour (sequential scale)</LayerCardSecondary>
    <LayerCardPrimary class="overflow-visible">
      <EChart {echarts} options={heatmapOption} height={300} isDarkMode={isDarkMode()} />
    </LayerCardPrimary>
  </LayerCard>
</div>
