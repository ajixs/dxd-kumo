import { describe, it, expect, afterEach } from 'vitest';
import { cleanup, render } from '@testing-library/svelte';
import { readFileSync, readdirSync } from 'node:fs';
import { join } from 'node:path';

/**
 * Grid audit.
 *
 * Reference: original/.../pages/components/grid.mdx
 *            original/.../components/grid/grid.tsx
 *
 * One real bug, and a big one for a documentation page: NONE of the eleven
 * snippets could be pasted and run.
 *
 * Every ComponentExample on this page was written as a bare inline template
 * literal starting at `<Grid …>`, with no `<script>` block and no imports. A
 * reader who copied one into a fresh `.svelte` file got `Grid is not defined`,
 * `LayerCard is not defined`, `Text is not defined`. The snippet verifier
 * reported 0/11. All eleven now carry the same header:
 *
 *   <script>
 *     import { Grid, LayerCard, Text } from '@dxd/kumo';
 *   </script>
 *
 * and the verifier reports 11/11. The live demos were already correct — the
 * snippet text and the rendered markup were identical, so only the wrapper was
 * missing.
 *
 * Verified in the browser and correct as documented:
 * - 11 ComponentExamples, 2 tables (the All Variants reference plus the Grid
 *   PropsTable), no overflow, no console errors.
 * - All nine variants emit the documented breakpoint ladder: 2up is
 *   `grid-cols-1 md:grid-cols-2`, side-by-side is always `grid-cols-2`, 2-1 and
 *   1-2 use `md:grid-cols-[2fr_1fr]` / `[1fr_2fr]`, 1-3up jumps straight to
 *   `lg:grid-cols-3`, 6up starts at `grid-cols-2`, 1-2-4up stops at `lg`.
 * - Gaps: none `gap-0`, sm `gap-3`, base `gap-2 md:gap-6 lg:gap-8`, lg `gap-8`.
 * - `mobileDivider` adds `border-b border-kumo-hairline pb-8 md:border-b-0
 *   md:pb-0` to every item, and is gated on the 4up variant exactly as the page
 *   says — a 2up grid with mobileDivider renders no borders.
 * - `<GridItem>` and `<Grid item>` produce the same markup; GridItem is just a
 *   thin wrapper that forwards props and sets `item`.
 * - `class` passes through and merges, so `class="col-span-2"` on an item wins.
 * - A nested Grid reads its own variant, not the parent's: an inner 3up inside
 *   an outer 2up renders `lg:grid-cols-3`.
 * - With no variant at all the grid defaults to 2up.
 *
 * Note on the All Variants table: it lists all nine variants and each row
 * matches the class map, so it is a real reference rather than a stale copy.
 */
afterEach(cleanup);

const ROOT = process.cwd();
const DOC = readFileSync(join(ROOT, 'src/lib/docs/GridDoc.svelte'), 'utf8');
const MARKUP = DOC.slice(DOC.lastIndexOf('</script>') + '</script>'.length);
const SRC = readFileSync(join(ROOT, 'src/lib/custom/Grid.svelte'), 'utf8');

describe('Grid — page structure matches the reference', () => {
  it('keeps the reference heading sequence', () => {
    const expected = [
      'Installation', 'Grid Variants', 'Asymmetric Layouts', 'Gap Sizes',
      'Mobile Dividers', 'All Variants', 'API Reference', 'Grid', 'GridItem',
    ];
    const actual = [...MARKUP.matchAll(/<h([234])[^>]*>([\s\S]*?)<\/h\1>/g)].map((m) =>
      m[2].replace(/<[^>]+>/g, '').replace(/\s+/g, ' ').trim()
    );
    expect(actual).toEqual(expected);
  });

  it('has 11 ComponentExamples and 2 tables', () => {
    expect((MARKUP.match(/<ComponentExample/g) ?? []).length).toBe(11);
    expect((MARKUP.match(/<table/g) ?? []).length).toBe(1);
    expect((MARKUP.match(/<PropsTable component=/g) ?? []).length).toBe(1);
  });

  it('the PropsTable target exists in the registry', async () => {
    const { getComponentData } = await import('../src/lib/docs/component-registry.js');
    const keys = [...MARKUP.matchAll(/<PropsTable component="([^"]+)"/g)].map((m) => m[1]);
    expect(keys).toEqual(['Grid']);
    const data = getComponentData('Grid');
    expect(data, 'Grid missing from the registry').not.toBeNull();
    for (const prop of ['variant', 'gap', 'mobileDivider', 'item', 'children', 'class']) {
      expect(data.props.map((p) => p.name), `${prop} missing`).toContain(prop);
    }
  });

  it('keeps the reference prose', () => {
    expect(MARKUP).toContain('organizing content into columns');
    expect(MARKUP).toContain('adapt responsively across breakpoints');
    expect(MARKUP).toContain('asymmetric variants for sidebar/main content layouts');
    expect(MARKUP).toContain('Control the spacing between grid items');
    expect(MARKUP).toContain('only works with the');
  });
});

describe('Grid — every snippet is pasteable', () => {
  it('each ComponentExample snippet carries a script block', () => {
    // The bug: eleven bare fragments. A reader got `Grid is not defined`.
    const snippets = readdirSync(join(ROOT, 'src/lib/docs/demos/grid'))
      .filter((f) => f.endsWith('.svelte'))
      .map((f) => readFileSync(join(ROOT, 'src/lib/docs/demos/grid', f), 'utf8'));
    expect(snippets.length, 'snippet count changed').toBe(11);
    for (const [i, code] of snippets.entries()) {
      expect(code, `#${i} has no <script>`).toContain('<script>');
      expect(code, `#${i} does not import Grid`).toContain('Grid');
    }
  });

  it('each snippet imports every component it renders', () => {
    const snippets = readdirSync(join(ROOT, 'src/lib/docs/demos/grid'))
      .filter((f) => f.endsWith('.svelte'))
      .map((f) => readFileSync(join(ROOT, 'src/lib/docs/demos/grid', f), 'utf8'));
    for (const [i, code] of snippets.entries()) {
      const used = [...new Set([...code.matchAll(/<([A-Z][\w]*)/g)].map((m) => m[1]))];
      const imported = [...code.matchAll(/import\s+\{([^}]*)\}\s+from/g)].flatMap((m) =>
        m[1].split(',').map((x) => x.trim()).filter(Boolean)
      );
      const missing = used.filter((u) => !imported.includes(u));
      expect(missing, `#${i}: missing ${missing.join(', ')}`).toEqual([]);
    }
  });

  it('the snippets import from the package, not a relative path', () => {
    const snippets = readdirSync(join(ROOT, 'src/lib/docs/demos/grid'))
      .filter((f) => f.endsWith('.svelte'))
      .map((f) => readFileSync(join(ROOT, 'src/lib/docs/demos/grid', f), 'utf8'));
    for (const code of snippets) {
      expect(code).not.toMatch(/from '\.\.?\//);
      expect(code).toContain("from '@dxd/kumo'");
    }
  });
});

describe('Grid — variants', () => {
  async function mount(props) {
    const { default: Host } = await import('./fixtures/GridHost.svelte');
    return render(Host, { props: { mode: 'variant', ...props } });
  }

  function grid(container) {
    return container.querySelector('div[class*="grid-cols"]');
  }

  const expected = {
    '2up': 'grid-cols-1 md:grid-cols-2',
    'side-by-side': 'grid-cols-2',
    '2-1': 'grid-cols-1 md:grid-cols-[2fr_1fr]',
    '1-2': 'grid-cols-1 md:grid-cols-[1fr_2fr]',
    '1-3up': 'grid-cols-1 lg:grid-cols-3',
    '3up': 'grid-cols-1 md:grid-cols-2 lg:grid-cols-3',
    '4up': 'grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4',
    '6up': 'grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-6',
    '1-2-4up': 'grid-cols-1 md:grid-cols-2 lg:grid-cols-4',
  };

  for (const [variant, classes] of Object.entries(expected)) {
    it(`variant="${variant}" emits its breakpoint ladder`, async () => {
      const { container } = await mount({ variant, gap: 'base' });
      expect(grid(container).className).toContain(classes);
      cleanup();
    });
  }

  it('the All Variants table documents every variant in the map', () => {
    // A table that drifts from the class map is worse than no table.
    for (const variant of Object.keys(expected)) {
      expect(SRC, `${variant} missing from the class map`).toContain(`'${variant}':`);
      expect(MARKUP, `${variant} missing from the table`).toContain(`>${variant}<`);
    }
  });

  it('the default variant is 2up', async () => {
    const { default: Host } = await import('./fixtures/GridHost.svelte');
    const { container } = render(Host, { props: { mode: 'noVariant' } });
    expect(grid(container).className).toContain('md:grid-cols-2');
  });
});

describe('Grid — gaps', () => {
  async function mount(gap) {
    const { default: Host } = await import('./fixtures/GridHost.svelte');
    return render(Host, { props: { mode: 'variant', variant: '2up', gap } });
  }

  const expected = {
    none: 'gap-0',
    sm: 'gap-3',
    base: 'gap-2 md:gap-6 lg:gap-8',
    lg: 'gap-8',
  };

  for (const [gap, cls] of Object.entries(expected)) {
    it(`gap="${gap}" emits ${cls}`, async () => {
      const { container } = await mount(gap);
      expect(container.querySelector('div[class*="grid-cols"]').className).toContain(cls);
      cleanup();
    });
  }

  it('base is the default gap', async () => {
    const { default: Host } = await import('./fixtures/GridHost.svelte');
    const { container } = render(Host, { props: { mode: 'noVariant' } });
    expect(container.querySelector('div[class*="grid-cols"]').className).toContain('md:gap-6');
  });
});

describe('Grid — mobileDivider', () => {
  async function mount(props) {
    const { default: Host } = await import('./fixtures/GridHost.svelte');
    return render(Host, { props: { mode: 'divider', ...props } });
  }

  it('adds mobile borders to every item on 4up', async () => {
    const { container } = await mount({ mobileDivider: true });
    const items = [...container.querySelector('.grid').children];
    expect(items.length).toBe(4);
    for (const item of items) {
      expect(item.className).toContain('border-b');
      expect(item.className).toContain('md:border-b-0');
    }
  });

  it('is a no-op outside the 4up variant, as documented', async () => {
    const { default: Host } = await import('./fixtures/GridHost.svelte');
    const { container } = render(Host, {
      props: { mode: 'variant', variant: '2up', mobileDivider: true },
    });
    const items = [...container.querySelector('.grid').children];
    for (const item of items) {
      expect(item.className).not.toContain('border-b');
    }
  });

  it('the 4up gate is in the source', () => {
    expect(SRC).toContain("effectiveVariant === '4up'");
  });
});

describe('Grid — composition', () => {
  it('GridItem and <Grid item> produce the same markup', async () => {
    const { default: Host } = await import('./fixtures/GridHost.svelte');
    const viaItem = render(Host, { props: { mode: 'variant', variant: '2up', gap: 'sm' } });
    const itemClasses = [...viaItem.container.querySelector('.grid').children].map(
      (n) => n.className
    );
    cleanup();
    const viaWrapper = render(Host, { props: { mode: 'gridItem' } });
    const wrapperClasses = [...viaWrapper.container.querySelector('.grid').children].map(
      (n) => n.className
    );
    expect(wrapperClasses).toEqual(itemClasses.slice(0, 2));
  });

  it('GridItem is exported from the barrel and the granular entry', async () => {
    const barrel = await import('../src/lib/custom/index.js');
    expect(barrel.GridItem).toBeTruthy();
    const granular = await import('../src/lib/components/grid.js');
    expect(granular.GridItem).toBeTruthy();
    expect(granular.Grid).toBeTruthy();
  });

  it('caller class merges onto the grid', async () => {
    const { default: Host } = await import('./fixtures/GridHost.svelte');
    const { container } = render(Host, { props: { mode: 'classPassthrough' } });
    const g = container.querySelector('div[class*="grid-cols"]');
    expect(g.className).toContain('max-w-lg');
    expect(g.className).toContain('md:grid-cols-2');
  });

  it('a nested grid keeps its own variant', async () => {
    const { default: Host } = await import('./fixtures/GridHost.svelte');
    const { container } = render(Host, { props: { mode: 'nested' } });
    const grids = [...container.querySelectorAll('div[class*="grid-cols"]')];
    expect(grids.length).toBe(2);
    expect(grids[0].className).toContain('md:grid-cols-2');
    expect(grids[1].className).toContain('lg:grid-cols-3');
  });
});
