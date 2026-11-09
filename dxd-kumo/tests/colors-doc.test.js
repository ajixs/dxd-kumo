import { render, cleanup } from '@testing-library/svelte';
import { describe, expect, it, afterEach } from 'vitest';
import ColorsDoc from '../src/lib/docs/ColorsDoc.svelte';
import { ChartPalette } from '../src/lib/custom/Color.js';

afterEach(cleanup);

// Semantic token names (mirrors ChartSemanticColorName in upstream Color.ts).
const semanticColorNames = [
  'Attention',
  'Warning',
  'Success',
  'Neutral',
  'Disabled',
  'Skeleton',
];

// Categorical palette slots 0..5.
const categoricalColorIndices = Array.from({ length: 6 }, (_, i) => i);

// Total swatches rendered by the page:
//   6 semantic + 6 categorical + 6 CVD-simulated + 5 sequential steps.
const expectedSwatchCount =
  semanticColorNames.length +
  categoricalColorIndices.length +
  categoricalColorIndices.length +
  ChartPalette.sequential('blues', false).length;

describe('Chart Colors docs page', () => {
  it('mounts and renders the h1 and upstream section headings', () => {
    render(ColorsDoc);

    expect(document.querySelector('h1')?.textContent.trim()).toBe(
      'Chart Colors',
    );

    const headings = [...document.querySelectorAll('h2')].map((h) =>
      h.textContent.trim(),
    );
    for (const heading of [
      'Color systems',
      'Semantic tokens',
      'Categorical palette',
      'Sequential scale',
    ]) {
      expect(headings).toContain(heading);
    }
  });

  it('renders one swatch per palette entry', () => {
    render(ColorsDoc);

    const swatches = document.querySelectorAll('.chart-swatch');
    expect(swatches.length).toBe(expectedSwatchCount);

    // Every swatch carries a background-color from the palette.
    for (const swatch of swatches) {
      expect(swatch.style.backgroundColor).toMatch(
        /^#(?:[0-9A-F]{3,4}){1,2}$|^rgba?\(/i,
      );
    }
  });

  it('renders the categorical palette values 1:1 from ChartPalette', () => {
    render(ColorsDoc);

    // The hex labels shown in the document should match ChartPalette output.
    const text = document.body.textContent;
    for (const idx of categoricalColorIndices) {
      expect(text).toContain(String(ChartPalette.categorical(idx, false)));
    }
    for (const name of semanticColorNames) {
      expect(text).toContain(String(ChartPalette.semantic(name, false)));
    }
    for (const hex of ChartPalette.sequential('blues', false)) {
      expect(text).toContain(hex);
    }
  });
});
