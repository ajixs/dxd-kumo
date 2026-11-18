import { describe, it, expect, afterEach } from 'vitest';
import { cleanup, render } from '@testing-library/svelte';
import { readFileSync } from 'node:fs';
import { join } from 'node:path';
import * as echarts from 'echarts/core';
import { MapChart, ScatterChart } from 'echarts/charts';
import { TooltipComponent } from 'echarts/components';
import { CanvasRenderer } from 'echarts/renderers';
import { readUpstream } from './upstream.js';

echarts.use([MapChart, ScatterChart, TooltipComponent, CanvasRenderer]);

/**
 * Maps page audit.
 *
 * Reference: original/.../pages/charts/maps.astro (an .astro page, not .mdx)
 *
 * TWO REAL ACCESSIBILITY BUGS, both verified in the browser's accessibility tree.
 *
 * 1. The ECharts maps were invisible to assistive tech.
 *    BubbleMap and ChoroplethMap render into a <div> with no role and no name.
 *    Measured before the fix: the AX tree contained NO node at all for the two
 *    canvases. Worse, passing `aria-label` to them put the attribute on the div and
 *    still did nothing — a generic container has no role, so the label is not
 *    exposed. EChart only set role="img" when `options.aria.enabled` was on, which
 *    neither map enables.
 *
 *    Fixed on two sides: EChart now sets role="img" whenever an aria-label or
 *    aria-labelledby is present, and both maps gained a default label
 *    ("Bubble map chart" / "Choropleth map chart") that callers can override.
 *    Verified after: the AX tree has three image nodes with those names.
 *
 * 2. The globe announced "locations locations".
 *    GlobeMap names its sr-only marker list `${ariaLabel} locations`. The page
 *    passes aria-label="Cloudflare availability locations", so the announced name
 *    was "Cloudflare availability locations locations". Upstream composes it the
 *    same way (GlobeMap.tsx:570), so this is a faithful port of an upstream wart —
 *    but it is still wrong output. Made idempotent: " locations" is appended only
 *    when the label does not already end with it.
 *
 * Verified in the browser, correct as documented:
 * - 4 ComponentExamples on both sides, and the same four sections have one. The
 *   Custom Tooltips section has no example upstream either, so the port is right to
 *   have none.
 * - All three ECharts canvases are actually painted: 35%, 35% and 34% non-transparent
 *   pixels. A blank canvas would have meant the demo silently failed.
 * - GlobeMap keyboard rotation works. It is focusable (role="group", tabindex=0,
 *   aria-label plus aria-describedby pointing at the instructions), and pressing
 *   ArrowRight then ArrowUp moves the marker cx/cy values.
 */
afterEach(cleanup);

const ROOT = process.cwd();
const DOC = readFileSync(join(ROOT, 'src/lib/docs/MapsDoc.svelte'), 'utf8');
const MARKUP = DOC.slice(DOC.lastIndexOf('</script>') + '</script>'.length);
const UPSTREAM = readUpstream('packages/kumo-docs-astro/src/pages/charts/maps.astro');

describe('Maps — structure matches the reference', () => {
  it.skipIf(!UPSTREAM)('keeps the reference heading sequence', () => {
    const expected = [
      'Installation', 'Barrel', 'Granular', 'Usage', 'Examples',
      'Bubble Map', 'Choropleth Map', 'Cloudflare Availability Locations',
      'Custom Tooltips', 'API Reference', 'BubbleMap', 'ChoroplethMap', 'GlobeMap',
    ];
    const actual = [...MARKUP.matchAll(/<h([234])[^>]*>([\s\S]*?)<\/h\1>/g)].map((m) =>
      m[2].replace(/<[^>]+>/g, '').replace(/\s+/g, ' ').trim()
    );
    expect(actual).toEqual(expected);
  });

  it.skipIf(!UPSTREAM)('has the same number of ComponentExamples as the reference', () => {
    const upstream = (UPSTREAM.match(/<ComponentExample/g) ?? []).length;
    expect((MARKUP.match(/<ComponentExample/g) ?? []).length).toBe(upstream);
    expect(upstream).toBe(4);
  });

  it.skipIf(!UPSTREAM)('the reference really has no example under Custom Tooltips', () => {
    // Guards against "fixing" the port by inventing a fifth example.
    const tips = UPSTREAM.indexOf('Custom Tooltips');
    const api = UPSTREAM.indexOf('API Reference');
    expect(UPSTREAM.slice(tips, api)).not.toContain('<ComponentExample');
  });

  it('has 3 PropsTables, all present in the registry', async () => {
    const { getComponentData } = await import('../src/lib/docs/component-registry.js');
    const keys = [...MARKUP.matchAll(/<PropsTable component="([^"]+)"/g)].map((m) => m[1]);
    expect(keys.length).toBe(3);
    const missing = keys.filter((k) => !getComponentData(k));
    expect(missing, `no registry entry: ${missing.join(', ')}`).toEqual([]);
  });

  it('keeps the reference prose', () => {
    for (const phrase of ['GeoJSON', 'Bubble Map', 'Choropleth Map']) {
      expect(MARKUP, `missing prose: ${phrase}`).toContain(phrase);
    }
  });
});

describe('Maps — the ECharts maps are exposed to assistive tech (the bug)', () => {
  const GEO = { type: 'FeatureCollection', features: [] };

  it('BubbleMap carries role="img" and a default name', async () => {
    const { default: BubbleMap } = await import('../src/lib/custom/BubbleMap.svelte');
    const { container } = render(BubbleMap, {
      props: {
        echarts, geoJson: GEO,
        data: [{ city: 'X', lat: 1, lon: 2, v: 1 }],
        lng: 'lon', lat: 'lat', name: 'city', value: 'v',
      },
    });
    const el = container.querySelector('[role="img"]');
    expect(el, 'BubbleMap has no role="img"').toBeTruthy();
    expect(el.getAttribute('aria-label')).toBe('Bubble map chart');
  });

  it('ChoroplethMap carries role="img" and a default name', async () => {
    const { default: ChoroplethMap } = await import('../src/lib/custom/ChoroplethMap.svelte');
    const { container } = render(ChoroplethMap, {
      props: {
        echarts, geoJson: GEO,
        data: [{ region: 'X', value: 1 }],
        name: 'region', value: 'value',
      },
    });
    const el = container.querySelector('[role="img"]');
    expect(el, 'ChoroplethMap has no role="img"').toBeTruthy();
    expect(el.getAttribute('aria-label')).toBe('Choropleth map chart');
  });

  it('a caller-supplied label wins, and still gets the role', async () => {
    const { default: BubbleMap } = await import('../src/lib/custom/BubbleMap.svelte');
    const { container } = render(BubbleMap, {
      props: {
        echarts, geoJson: GEO,
        data: [{ city: 'X', lat: 1, lon: 2, v: 1 }],
        lng: 'lon', lat: 'lat', name: 'city', value: 'v',
        'aria-label': 'Requests by city',
      },
    });
    const el = container.querySelector('[role="img"]');
    expect(el.getAttribute('aria-label')).toBe('Requests by city');
  });

  it('EChart sets the role from the label, not only from options.aria', () => {
    // The root cause. Before: role came only from options.aria.enabled.
    const src = readFileSync(join(ROOT, 'src/lib/custom/EChart.svelte'), 'utf8');
    expect(src).toContain('hasAriaLabel');
    expect(src).toContain("rest['aria-label'] !== undefined");
    expect(src).toContain('isImageRole');
  });
});

describe('Maps — the globe does not say "locations" twice (the bug)', () => {
  it('the list label is idempotent', () => {
    const src = readFileSync(join(ROOT, 'src/lib/custom/GlobeMap.svelte'), 'utf8');
    expect(src).toContain('listLabel');
    expect(src).toContain("endsWith('locations')");
    // The unconditional composition must be gone.
    expect(src).not.toContain('aria-label={`${ariaLabel} locations`}');
  });

  it('the default label still gets a " locations" suffix', async () => {
    const { default: GlobeMap } = await import('../src/lib/custom/GlobeMap.svelte');
    const { container } = render(GlobeMap, {
      props: {
        markers: [{ name: 'SFO', latitude: 37.77, longitude: -122.42 }],
      },
    });
    const list = container.querySelector('ul.sr-only');
    expect(list, 'the sr-only marker list is missing').toBeTruthy();
    expect(list.getAttribute('aria-label')).toBe('Interactive globe map locations');
  });

  it('a label already ending in "locations" is not doubled', async () => {
    const { default: GlobeMap } = await import('../src/lib/custom/GlobeMap.svelte');
    const { container } = render(GlobeMap, {
      props: {
        'aria-label': 'Cloudflare availability locations',
        markers: [{ name: 'SFO', latitude: 37.77, longitude: -122.42 }],
      },
    });
    const list = container.querySelector('ul.sr-only');
    expect(list.getAttribute('aria-label')).toBe('Cloudflare availability locations');
  });

  it('the globe is focusable and described for keyboard use', () => {
    const src = readFileSync(join(ROOT, 'src/lib/custom/GlobeMap.svelte'), 'utf8');
    expect(src).toContain('aria-describedby');
    expect(src).toContain('tabindex');
    expect(src).toContain('role="group"');
  });
});

describe('Maps — snippets are complete', () => {
  it('every snippet that uses echarts imports and registers it', async () => {
    const { default: Doc } = await import('../src/lib/docs/MapsDoc.svelte');
    const { container } = render(Doc);
    const blocks = [
      ...[...container.querySelectorAll('.component-example-code pre')].map((p) => p.textContent ?? ''),
      ...[...container.querySelectorAll('.snippet-block')].map((n) => n.textContent ?? ''),
    ];
    const problems = [];
    for (const [i, text] of blocks.entries()) {
      const code = text.trim();
      if (!code.includes('echarts={echarts}')) continue;
      if (!/import \* as echarts from 'echarts\/core'/.test(code)) {
        problems.push(`#${i}: uses echarts but does not import it`);
      }
      if (!/echarts\.use\(\[/.test(code)) {
        problems.push(`#${i}: never calls echarts.use([...])`);
      }
      if (!/from 'echarts\/charts'/.test(code)) {
        problems.push(`#${i}: does not import the chart modules`);
      }
    }
    expect(problems, problems.join('; ')).toEqual([]);
  });

  it('no snippet hard-codes GeoJSON inline', () => {
    // The page's contract is "load the GeoJSON in your app and pass it in", so a
    // snippet embedding a FeatureCollection would be both wrong and enormous.
    expect(MARKUP).not.toContain('"FeatureCollection"');
  });
});
