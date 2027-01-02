import { describe, it, expect, afterEach } from 'vitest';
import { cleanup, render } from '@testing-library/svelte';
import { readFileSync } from 'node:fs';
import { join } from 'node:path';

/**
 * Chart pages audit: Charts, Timeseries, CustomChart, Maps, Sankey, Colors.
 *
 * Reference: original/.../pages/charts/{index,timeseries,custom,maps,sankey,
 *            colors}.mdx
 *
 * THE REAL FINDING HERE WAS IN MY OWN TOOLING, NOT IN THE COMPONENTS.
 *
 * `tests/snippet-verify.test.js` had a skip rule I wrote on the Table page: any
 * import whose specifier was not `svelte` or `@dxd/kumo` was treated as
 * "third-party integration" and skipped without rendering. That rule silently
 * swallowed 31 chart snippets — but `echarts` is a real dependency of this
 * package (package.json), so every one of them could and should have been
 * rendered. A skip rule that guesses from the specifier string hides exactly the
 * snippets most likely to be broken.
 *
 * The rule now resolves the package on disk and only skips what is genuinely not
 * installed. Result: Timeseries 16/16, CustomChart 2/2, Sankey 8/8 now render for
 * real. Before the fix they reported "0/0".
 *
 * A second category was needed too. Some snippets render nothing — correctly —
 * because they gate the chart behind `{#if geoJson}` and the data arrives from a
 * fetch or a prop. jsdom has no network and the harness passes no props, so an
 * empty render is the right answer there, not a defect. Those are now reported as
 * "gated on runtime data, verify in a browser" and an UNCONDITIONAL snippet that
 * renders nothing is still a failure, so nothing genuinely broken can hide.
 *
 * ONE REAL COMPONENT BUG: legend state was visual-only.
 * `ChartLegend` renders each series as `div role="button" tabindex="0"` with
 * Enter/Space handling, and activating one dims the others to `opacity-50`. That
 * is the entire signal. Measured in the browser: activating P99 dimmed P95, P75
 * and P50 and announced nothing. Upstream has the same gap
 * (chart/Legend.tsx:85). Added `aria-pressed={!inactive}`, verified to flip
 * true/true/true/true -> true/false/false/false on activation.
 *
 * Verified in the browser: all six pages load with no console errors and no
 * horizontal overflow. Timeseries renders 14 canvases at 280-350px; the two
 * without one are the `loading` demos, which show `aria-busy="true"` instead.
 * Maps renders 3 canvases at 515px plus 13 legend swatches; the fourth demo is
 * gated on data. Sankey renders 8 canvases at 300-350px. CustomChart renders 2 at
 * 400px. Colors is a reference page with 0 demos, matching upstream.
 */
afterEach(cleanup);

const ROOT = process.cwd();
const read = (name) => readFileSync(join(ROOT, name), 'utf8');
const markupOf = (doc) => {
  const s = read(`src/lib/docs/${doc}.svelte`);
  return s.slice(s.lastIndexOf('</script>') + '</script>'.length);
};

const PAGES = {
  ChartsDoc: {
    file: 'src/lib/docs/ChartsDoc.svelte',
    // The landing page documents ChartLegend, not a chart type gallery.
    headings: [
      'Available Charts', 'Color System', 'Legend', 'LargeItem', 'Active State',
      'Inactive State', 'Loading state', 'SmallItem', 'Active State',
      'Inactive State', 'Loading state',
    ],
    examples: 2,
    props: [],
  },
  TimeseriesDoc: {
    file: 'src/lib/docs/TimeseriesDoc.svelte',
    examples: 16,
    props: [],
  },
  CustomChartDoc: {
    file: 'src/lib/docs/CustomChartDoc.svelte',
    examples: 2,
    props: ['Chart'],
  },
  MapsDoc: {
    file: 'src/lib/docs/MapsDoc.svelte',
    examples: 4,
    props: ['BubbleMap', 'ChoroplethMap', 'GlobeMap'],
  },
  SankeyDoc: {
    file: 'src/lib/docs/SankeyDoc.svelte',
    examples: 8,
    props: ['SankeyChart'],
  },
  ColorsDoc: {
    file: 'src/lib/docs/ColorsDoc.svelte',
    examples: 0,
    props: [],
  },
};

describe('Chart pages — structure', () => {
  for (const [doc, spec] of Object.entries(PAGES)) {
    it(`${doc} has the expected example and PropsTable counts`, () => {
      const mk = markupOf(doc);
      expect((mk.match(/<ComponentExample/g) ?? []).length, 'examples').toBe(spec.examples);
      const keys = [...mk.matchAll(/<PropsTable component="([^"]+)"/g)].map((m) => m[1]);
      expect(keys, 'PropsTable targets').toEqual(spec.props);
    });

    it(`${doc} only labels Svelte snippets as svelte`, () => {
      const src = read(spec.file);
      const labelled = [...src.matchAll(/<Snippet code=\{(\w+)\} lang="tsx" \/>/g)].map((m) => m[1]);
      for (const name of labelled) {
        const start = src.indexOf(`const ${name} = `);
        if (start === -1) continue;
        const body = src.slice(start, src.indexOf('`;', start));
        expect(body, `${name} is Svelte but labelled tsx`).not.toMatch(/\$state|<script>/);
      }
    });
  }

  it('Charts landing page keeps its heading sequence', async () => {
    const { default: ChartsDoc } = await import('../src/lib/docs/ChartsDoc.svelte');
    const { container } = render(ChartsDoc);
    const actual = [...container.querySelectorAll('h2, h3, h4')].map((el) =>
      el.textContent.replace(/\s+/g, ' ').trim()
    );
    expect(actual).toEqual(PAGES.ChartsDoc.headings);
  });

  it('Colors is a reference page with no demos, like upstream', () => {
    expect((markupOf('ColorsDoc').match(/<ComponentExample/g) ?? []).length).toBe(0);
  });

  it('every PropsTable target exists in the registry', async () => {
    const { getComponentData } = await import('../src/lib/docs/component-registry.js');
    const missing = [];
    for (const [doc, spec] of Object.entries(PAGES)) {
      const mk = markupOf(doc);
      for (const m of mk.matchAll(/<PropsTable component="([^"]+)"/g)) {
        if (!getComponentData(m[1])) missing.push(`${doc}: ${m[1]}`);
      }
      expect(spec.props).toBeTruthy();
    }
    expect(missing, `no registry entry: ${missing.join(', ')}`).toEqual([]);
  });
});

describe('Chart snippets — the verifier no longer hides them', () => {
  it('echarts is a real dependency, so chart snippets must be rendered', () => {
    // The old rule skipped every non-Kumo specifier, which hid 31 snippets.
    const pkg = JSON.parse(read('package.json'));
    const deps = { ...pkg.dependencies, ...pkg.devDependencies };
    expect(deps.echarts, 'echarts is not a dependency; revisit the skip rule').toBeTruthy();
  });

  it('the verifier resolves packages on disk instead of guessing', () => {
    const verifier = read('tests/snippet-verify.test.js');
    expect(verifier).toContain('isInstalled');
    expect(verifier).toContain("'node_modules'");
    // The skip must be driven by the on-disk check. Asserting the exact call,
    // not just the helper's presence, so neutering the filter fails here.
    expect(verifier).toContain('.filter((spec) => !isInstalled(spec))');
  });

  it('the verifier separates data-gated snippets from broken ones', () => {
    const verifier = read('tests/snippet-verify.test.js');
    expect(verifier).toContain('dataGated');
    expect(verifier).toContain('gated on runtime data');
    // An ungated snippet that renders nothing is still a failure.
    expect(verifier).toContain('render kosong (komponen tidak muncul)');
  });

  it('every chart snippet imports what it renders', async () => {
    const problems = [];
    for (const doc of Object.keys(PAGES)) {
      const { default: Doc } = await import(`../src/lib/docs/${doc}.svelte`);
      const { container } = render(Doc);
      const blocks = [
        ...[...container.querySelectorAll('.component-example-code pre')].map((p) => p.textContent ?? ''),
        ...[...container.querySelectorAll('.snippet-block')].map((n) => n.textContent ?? ''),
      ];
      for (const [i, text] of blocks.entries()) {
        const code = text.trim();
        if (!code || !/<script>/.test(code)) continue;
        const used = [...new Set([...code.matchAll(/<([A-Z][\w]*)/g)].map((m) => m[1]))];
        const imported = [...code.matchAll(/import\s+\{([^}]*)\}\s+from/g)].flatMap((m) =>
          m[1].split(',').map((x) => x.trim()).filter(Boolean)
        );
        const local = [...code.matchAll(/import\s+([A-Z]\w*)\s+from/g)].map((m) => m[1]);
        const missing = used.filter((u) => !imported.includes(u) && !local.includes(u));
        if (missing.length) problems.push(`${doc}#${i}: ${missing.join(', ')}`);
      }
      cleanup();
    }
    expect(problems, problems.join('; ')).toEqual([]);
  });
});

describe('Chart docs examples — shapes that are easy to get wrong', () => {
  it('the GlobeMap example uses latitude/longitude, not lat/lon', () => {
    // GlobeMapMarker is { name, latitude, longitude }. The BubbleMap convention
    // (lat/lng column names) does not apply, and passing lat/lon throws
    // "Cannot read properties of undefined (reading 'toFixed')" with no hint.
    const doc = read('AGENTS-KOMPONEN.md');
    const start = doc.indexOf('## GlobeMap');
    const section = doc.slice(start, doc.indexOf('## SankeyChart', start));
    expect(section).toContain('latitude');
    expect(section).toContain('longitude');
    expect(section, 'the lat/lon shape came back').not.toMatch(/\{ lat: [\d.]+, lon:/);
    expect(section).toContain('[longitude, latitude, roll]');
  });

  it('the BubbleMap example carries a real GeoJSON so it renders', () => {
    // `{#if geoJson}` with geoJson only from props renders nothing, which is
    // correct but useless as a copy-paste example. Checking for the words
    // "FeatureCollection" is not enough — a null variable next to an unused
    // object would still pass. Assert the binding and the feature body.
    const doc = read('AGENTS-KOMPONEN.md');
    const start = doc.indexOf('## BubbleMap');
    const section = doc.slice(start, doc.indexOf('## ChoroplethMap', start));
    expect(section, 'geoJson is not bound into the component').toContain('{geoJson}');
    expect(section).toMatch(/const geoJson = \{\s*\n\s*type: 'FeatureCollection'/);
    expect(section).toContain('features: [');
    expect(section).toContain('coordinates');
  });

  it('the ChoroplethMap example carries a real GeoJSON too', () => {
    const doc = read('AGENTS-KOMPONEN.md');
    const start = doc.indexOf('## ChoroplethMap');
    const section = doc.slice(start, doc.indexOf('## GlobeMap', start));
    expect(section, 'geoJson is not bound into the component').toContain('{geoJson}');
    expect(section).toMatch(/const geoJson = \{\s*\n\s*type: 'FeatureCollection'/);
    expect(section).toContain('nameProperty');
  });

  it('the docs warn that the two marker shapes differ', () => {
    const doc = read('AGENTS-KOMPONEN.md');
    expect(doc).toContain('Bentuk marker GlobeMap berbeda dari BubbleMap');
    expect(doc).toContain('toFixed');
  });
});

describe('ChartLegend — selection state is exposed, not just dimmed (the bug)', () => {
  it('the interactive item carries aria-pressed', () => {
    const legend = read('src/lib/custom/ChartLegend.svelte');
    expect(legend).toContain('aria-pressed');
    expect(legend).toContain('role="button"');
  });

  it('aria-pressed follows the inactive prop', async () => {
    const { default: Host } = await import('./fixtures/ChartLegendHost.svelte');
    const { container } = render(Host, { props: { inactive: false } });
    const item = container.querySelector('[role="button"]');
    expect(item, 'no legend button').toBeTruthy();
    expect(item.getAttribute('aria-pressed')).toBe('true');
    cleanup();

    const dim = render(Host, { props: { inactive: true } });
    const dimItem = dim.container.querySelector('[role="button"]');
    expect(dimItem.getAttribute('aria-pressed'), 'dimmed item still reads as selected').toBe(
      'false'
    );
  });

  it('a non-interactive item exposes no pressed state', async () => {
    const { default: Host } = await import('./fixtures/ChartLegendHost.svelte');
    const { container } = render(Host, { props: { withOnClick: false } });
    const item = container.querySelector('[role="button"]');
    expect(item.getAttribute('aria-pressed')).toBeNull();
    expect(item.getAttribute('tabindex')).toBe('-1');
  });

  it('the item is keyboard reachable when clickable', async () => {
    const { default: Host } = await import('./fixtures/ChartLegendHost.svelte');
    const { container } = render(Host, { props: { withOnClick: true } });
    const item = container.querySelector('[role="button"]');
    expect(item.getAttribute('tabindex')).toBe('0');
  });
});
