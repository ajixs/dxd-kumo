import { describe, it, expect } from 'vitest';

describe('granular entry points that docs advertise', () => {
  it('chart entry exports the whole chart family', async () => {
    const m = await import('../src/lib/components/chart.js');
    for (const k of ['Chart','ChartLegend','TimeseriesChart','SankeyChart','BubbleMap','ChoroplethMap','GlobeMap','ChartPalette']) {
      expect(m[k], `missing export ${k}`).toBeTruthy();
    }
  });
  it('autocomplete entry exports the compound namespace', async () => {
    const m = await import('../src/lib/components/autocomplete.js');
    expect(m.Autocomplete).toBeTruthy();
    expect(m.Autocomplete.Item).toBeTruthy();
    expect(m.autocompleteVariants).toBeTypeOf('function');
  });
  it('empty entry exports Empty plus variants', async () => {
    const m = await import('../src/lib/components/empty.js');
    expect(m.Empty).toBeTruthy();
    expect(m.emptyVariants).toBeTypeOf('function');
    expect(m.KUMO_EMPTY_VARIANTS).toBeTruthy();
  });
  it('clipboard-text entry exports ClipboardText', async () => {
    const m = await import('../src/lib/components/clipboard-text.js');
    expect(m.ClipboardText).toBeTruthy();
  });
  it('inline-copy-text entry exports InlineCopyText plus variants', async () => {
    const m = await import('../src/lib/components/inline-copy-text.js');
    expect(m.InlineCopyText).toBeTruthy();
    expect(m.KUMO_INLINE_COPY_TEXT_VARIANTS).toBeTruthy();
  });
  it('layer-card entry exports LayerCard', async () => {
    const m = await import('../src/lib/components/layer-card.js');
    expect(m.LayerCard).toBeTruthy();
  });
});

// Guard: every `@dxd/kumo/components/<x>` snippet in any doc page must point at
// an entry file that actually exists. This is the class of bug where the docs
// advertise an import path the package does not ship (silent for users until
// they copy the snippet and get "module not found").
describe('doc granular imports resolve to real entry files', () => {
  it('no doc references a missing entry point', async () => {
    const fs = await import('node:fs');
    const path = await import('node:path');
    const docsDir = path.resolve(__dirname, '../src/lib/docs');
    const compDir = path.resolve(__dirname, '../src/lib/components');
    const broken = [];
    for (const f of fs.readdirSync(docsDir).filter((n) => n.endsWith('Doc.svelte'))) {
      const src = fs.readFileSync(path.join(docsDir, f), 'utf8');
      for (const m of src.matchAll(/@dxd\/kumo\/components\/([a-z0-9-]+)/g)) {
        if (!fs.existsSync(path.join(compDir, m[1] + '.js'))) {
          broken.push(`${f} -> components/${m[1]}.js`);
        }
      }
    }
    expect(broken).toEqual([]);
  });
});
