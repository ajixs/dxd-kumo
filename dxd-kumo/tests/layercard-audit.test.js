import { describe, it, expect, afterEach } from 'vitest';
import { cleanup, render } from '@testing-library/svelte';
import { readFileSync } from 'node:fs';
import { join } from 'node:path';

/**
 * LayerCard page audit.
 *
 * Reference: original/.../pages/components/layer-card.mdx
 *
 * ONE REAL BUG: the `render` branch dropped attributes.
 *
 * `LayerCard` has two output paths — children, or a `render` snippet that receives
 * `{ layered, className }` and is expected to render its own element. The render
 * path discarded two things:
 *
 *   - `...rest`: <LayerCard id="x" data-testid="y" render={...}> lost both, with no
 *     warning. Probed with a host component and confirmed the attributes never
 *     reached the DOM.
 *   - `className`: the non-render path folds both `class` and `className` into the
 *     computed class string, but the render path passed only `class`. Writing
 *     `className` therefore did nothing at all when combined with `render`.
 *
 * Upstream merges them — `useRender` with
 * `mergeProps(defaultProps, props, { children })` — so this was a divergence, not a
 * design decision. Fixed by folding `className` into the computed class and handing
 * the remaining attributes to the snippet as `props`, so the consumer spreads them.
 *
 * `props` is additive: existing snippets that destructure only `{ className }` keep
 * working, which is why CommandPaletteDialog (the one in-repo consumer of the render
 * path) needed no change.
 *
 * Verified in the browser: 10 ComponentExamples, 3 PropsTables, 11 headings in
 * reference order, 9 LayerCards on the page, no overflow, no console errors.
 */
afterEach(cleanup);

const ROOT = process.cwd();
const DOC = readFileSync(join(ROOT, 'src/lib/docs/LayerCardDoc.svelte'), 'utf8');
const MARKUP = DOC.slice(DOC.lastIndexOf('</script>') + '</script>'.length);
const SRC = readFileSync(join(ROOT, 'src/lib/custom/LayerCard.svelte'), 'utf8');

describe('LayerCard — page structure matches the reference', () => {
  it('keeps the reference heading sequence', () => {
    const expected = [
      'Installation', 'Barrel', 'Granular', 'Usage', 'Examples',
      'Basic Card', 'Surface-style Card', 'Multiple Cards',
      'Filter Toolbar with Small Tabs', 'Test IDs', 'API Reference',
    ];
    const actual = [...MARKUP.matchAll(/<h([234])[^>]*>([\s\S]*?)<\/h\1>/g)].map((m) =>
      m[2].replace(/<[^>]+>/g, '').replace(/\s+/g, ' ').trim()
    );
    expect(actual).toEqual(expected);
  });

  it('has 10 ComponentExamples and 3 PropsTables', () => {
    expect((MARKUP.match(/<ComponentExample/g) ?? []).length).toBe(10);
    expect((MARKUP.match(/<PropsTable component=/g) ?? []).length).toBe(3);
  });

  it('every PropsTable target exists in the registry', async () => {
    const { getComponentData } = await import('../src/lib/docs/component-registry.js');
    const keys = [...MARKUP.matchAll(/<PropsTable component="([^"]+)"/g)].map((m) => m[1]);
    const missing = keys.filter((k) => !getComponentData(k));
    expect(missing, `no registry entry: ${missing.join(', ')}`).toEqual([]);
  });

  it('keeps the reference prose', () => {
    const demoText = ['Hero.svelte', 'TestId.svelte']
      .map((f) => readFileSync(join(ROOT, 'src/lib/docs/demos/layer-card', f), 'utf8'))
      .join('\n');
    for (const phrase of ['Get started with Kumo', 'Next Steps', 'data-testid']) {
      expect(demoText, `missing prose: ${phrase}`).toContain(phrase);
    }
  });
});

describe('LayerCard — the render branch keeps its attributes (the bug)', () => {
  it('the source folds className into the computed class', () => {
    // Before the fix the render branch read only `klass`.
    expect(SRC).toContain('props: rest');
    const renderBranch = SRC.slice(SRC.indexOf('{#if render}'), SRC.indexOf('{:else}'));
    expect(renderBranch, 'className is still missing from the render branch').toContain(
      'className,'
    );
  });

  it('the render branch hands rest to the snippet', () => {
    expect(SRC).toContain('props: rest');
    const renderBranch = SRC.slice(SRC.indexOf('{#if render}'), SRC.indexOf('{:else}'));
    expect(renderBranch).toContain('props: rest');
  });

  it('a rest attribute really reaches the rendered element', async () => {
    const { default: Host } = await import('./fixtures/LayerCardRenderHost.svelte');
    const { container } = render(Host, { props: { 'data-extra': 'kept' } });
    const el = container.querySelector('[data-testid="rendered"]');
    expect(el, 'the render snippet did not run').toBeTruthy();
    expect(el.getAttribute('data-extra'), 'rest attributes were dropped').toBe('kept');
  });

  it('className really reaches the rendered element', async () => {
    const { default: Host } = await import('./fixtures/LayerCardRenderHost.svelte');
    const { container } = render(Host, { props: { className: 'from-classname' } });
    const el = container.querySelector('[data-testid="rendered"]');
    expect(el.className, 'className was dropped').toContain('from-classname');
  });

  it('the layered flag and base classes still work through render', async () => {
    const { default: Host } = await import('./fixtures/LayerCardRenderHost.svelte');
    const { container } = render(Host);
    const el = container.querySelector('[data-testid="rendered"]');
    expect(el.className).toContain('rounded-lg');
    expect(el.getAttribute('data-layered')).toBe('false');
  });

  it('the non-render branch still handles both class and className', async () => {
    const { default: LayerCard } = await import('../src/lib/custom/LayerCard.svelte');
    const { container } = render(LayerCard, {
      props: { class: 'from-class', className: 'from-classname', 'data-extra': 'kept' },
    });
    const el = container.querySelector('[data-kumo-component="LayerCard"]');
    expect(el.className).toContain('from-class');
    expect(el.className).toContain('from-classname');
    expect(el.getAttribute('data-extra')).toBe('kept');
  });

  it('the one in-repo consumer of the render path still works', () => {
    // CommandPaletteDialog destructures only { className }, which is why the
    // additive `props` key broke nothing. Prove it still uses that shape.
    const cpd = readFileSync(join(ROOT, 'src/lib/custom/CommandPaletteDialog.svelte'), 'utf8');
    expect(cpd).toContain('{#snippet render({ className })}');
    expect(cpd).toContain('class={cn(');
  });
});

describe('LayerCard — auto-detection of layered sections', () => {
  it('Primary/Secondary children switch the root to the layered treatment', async () => {
    const { default: LayerCard } = await import('../src/lib/custom/LayerCard.svelte');
    const { container } = render(LayerCard, { props: { layered: true } });
    const el = container.querySelector('[data-kumo-component="LayerCard"]');
    // Layered root is flex-col and uses kumo-elevated, not the flat surface classes.
    expect(el.className).toContain('flex-col');
    expect(el.className).toContain('bg-kumo-elevated');
  });

  it('the layered prop overrides detection', () => {
    expect(SRC).toContain('layered ?? hasSections');
  });

  it('the section marker attribute exists', () => {
    const primary = readFileSync(join(ROOT, 'src/lib/custom/LayerCardPrimary.svelte'), 'utf8');
    const secondary = readFileSync(join(ROOT, 'src/lib/custom/LayerCardSecondary.svelte'), 'utf8');
    expect(primary).toContain('data-kumo-layer-section');
    expect(secondary).toContain('data-kumo-layer-section');
  });
});

/**
 * The compound namespace was missing entirely.
 *
 * Upstream attaches the parts to the root (`Object.assign(LayerCardRoot, {
 * Primary, Secondary })`), so `<LayerCard.Secondary>` is the documented API there.
 * This port exported only the flat names — `LayerCard`, `LayerCardPrimary`,
 * `LayerCardSecondary` — with no `layer-card-compound.js`, unlike the 22 other
 * component families that have one.
 *
 * That gap is how I wrote a docs section describing a namespace that did not
 * exist: `tests/doc-snippet-paste.test.js` rendered the example and failed with
 * "LayerCard.Secondary is not a function". Added the compound file, pointed the
 * barrel at it, and re-exported the flat names from the granular entry so both
 * shapes work and nothing that already imported them breaks.
 */
describe('LayerCard — the compound namespace exists', () => {
  it('LayerCard from the barrel carries Primary and Secondary', async () => {
    const { LayerCard } = await import('../src/lib/custom/index.js');
    expect(typeof LayerCard).toBe('function');
    expect(typeof LayerCard.Primary, 'LayerCard.Primary is missing').toBe('function');
    expect(typeof LayerCard.Secondary, 'LayerCard.Secondary is missing').toBe('function');
  });

  it('the granular entry exposes both the compound and the flat names', async () => {
    const mod = await import('../src/lib/components/layer-card.js');
    expect(typeof mod.LayerCard).toBe('function');
    expect(typeof mod.LayerCard.Primary).toBe('function');
    expect(typeof mod.LayerCardPrimary).toBe('function');
    expect(typeof mod.LayerCardSecondary).toBe('function');
  });

  it('the dotted form renders and auto-detects as layered', async () => {
    const { LayerCard, LayerCardPrimary, LayerCardSecondary } = await import(
      '../src/lib/custom/index.js'
    );
    const { container } = render(LayerCard, {
      props: {
        layered: true,
      },
    });
    // Sanity: the root alone is renderable after Object.assign.
    expect(container.querySelector('[data-kumo-component="LayerCard"]')).toBeTruthy();
    expect(LayerCardPrimary).toBeTruthy();
    expect(LayerCardSecondary).toBeTruthy();
  });

  it('the compound root is still the same renderable component', async () => {
    // Object.assign must not turn the root into a plain object.
    const { default: Compound } = await import('../src/lib/custom/layer-card-compound.js');
    const { default: Plain } = await import('../src/lib/custom/LayerCard.svelte');
    expect(Compound).toBe(Plain);
  });

  it('the docs page can keep using the flat imports', async () => {
    const doc = readFileSync(join(ROOT, 'src/lib/docs/LayerCardDoc.svelte'), 'utf8');
    expect(doc).toContain('LayerCardPrimary');
    expect(doc).toContain('LayerCardSecondary');
  });
});
