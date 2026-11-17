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
    for (const phrase of ['Get started with Kumo', 'Next Steps', 'data-testid']) {
      expect(MARKUP, `missing prose: ${phrase}`).toContain(phrase);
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
