<script>
  // Docs page for slug `charts/colors` — port of upstream
  // kumo-docs-astro/src/pages/charts/colors.mdx.
  // Palette values come 1:1 from ChartPalette (ported from chart/Color.ts).
  import { ChartPalette } from '../custom/Color.js';
  import LayerCard from '../custom/LayerCard.svelte';
  import LayerCardPrimary from '../custom/LayerCardPrimary.svelte';
  import LayerCardSecondary from '../custom/LayerCardSecondary.svelte';
  import Table from '../custom/table-compound.js';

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

  // Sequential scale steps ("blues" palette, light-mode ordering).
  const sequentialScale = ChartPalette.sequential('blues', false);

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
  const cvdColors = categoricalColorIndices.map((index) =>
    simulateCvdHex(String(ChartPalette.categorical(index, false))),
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
    <Table.Body>
      <Table.Row>
        <Table.Cell>System</Table.Cell>
        <Table.Cell>When to use</Table.Cell>
        <Table.Cell>User task</Table.Cell>
        <Table.Cell>Examples</Table.Cell>
      </Table.Row>
    </Table.Body>
  </Table>
  <LayerCardPrimary class="!p-0 !m-0">
    <Table layout="fixed" class="!p-0 !m-0 w-full">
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
    <Table layout="fixed" class="!p-0 !m-0">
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
    <Table layout="fixed" class="!p-0 !m-0">
      <Table.Body>
        <Table.Row>
          {#each semanticColorNames as name (name)}
            <Table.Cell class="w-1/6">
              <div class="flex items-center gap-2">
                <div
                  class="chart-swatch size-5 rounded"
                  style:background-color={ChartPalette.semantic(name, false)}
                ></div>
                <span class="font-mono text-xs">
                  {ChartPalette.semantic(name, false)}
                </span>
              </div>
            </Table.Cell>
          {/each}
        </Table.Row>
      </Table.Body>
    </Table>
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
    <Table layout="fixed" class="!p-0 !m-0">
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
    <Table layout="fixed" class="!p-0 !m-0">
      <Table.Body>
        <Table.Row>
          {#each categoricalColorIndices as colorIdx (colorIdx)}
            <Table.Cell class="w-1/6">
              <div class="flex items-center gap-2">
                <div
                  class="chart-swatch size-5 rounded"
                  style:background-color={ChartPalette.categorical(
                    colorIdx,
                    false,
                  )}
                ></div>
                <span class="font-mono text-xs">
                  {ChartPalette.categorical(colorIdx, false)}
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
    <Table layout="fixed" class="!p-0 !m-0">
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
    <Table layout="fixed" class="!p-0 !m-0">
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
    <Table layout="fixed" class="!p-0 !m-0">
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
    <Table layout="fixed" class="!p-0 !m-0">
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
