import { describe, it, expect, afterEach } from 'vitest';
import { cleanup, render } from '@testing-library/svelte';
import { readFileSync } from 'node:fs';
import { join } from 'node:path';
import { readUpstream } from './upstream.js';

/**
 * SkeletonLine audit.
 *
 * Reference: original/.../pages/components/skeleton-line.mdx
 *            original/.../components/loader/skeleton-line.tsx
 *
 * One real documentation bug: the API table documented a `variant` prop that
 * does not exist.
 *
 * The port's hand-written table (this page uses a plain <table>, like upstream,
 * not a PropsTable) listed:
 *
 *   variant | 'default' | 'sketch' | 'default'
 *
 * Neither the component nor upstream has a `variant` prop. `SkeletonLine`
 * destructures minWidth, maxWidth, minDuration, maxDuration, minDelay,
 * maxDelay, blockHeight and class — nothing else. Passing
 * `<SkeletonLine variant="sketch" />` therefore falls through `...rest` onto the
 * div as a literal `variant="sketch"` HTML attribute: invalid on a div, silently
 * ignored, and it changes nothing. Verified in the DOM. The row is removed.
 *
 * The row also displaced `className` in the original table; the port documents
 * `class` instead, which is the repo-wide convention, so that part is correct.
 *
 * Verified in the browser and correct as documented:
 * - 5 ComponentExamples, 1 hand-written API table, no overflow, no console
 *   errors.
 * - Widths are randomised inside [minWidth, maxWidth] on every mount: a
 *   minWidth=50/maxWidth=50 line is always 50%, the default lands between 30
 *   and 100.
 * - Durations randomise inside 1.3..1.7s and delays inside 0..0.5s, and the
 *   `::after` shimmer animation actually picks them up (measured
 *   animation-name `shimmer`, duration matching the inline custom property).
 * - The default look is height 0.5rem, border-radius 2px, background
 *   rgb(243, 244, 246) — matching upstream's neutral-100.
 * - `class="h-2" ... "h-8"` overrides the height, because the base rule lives
 *   in `@layer base` so utilities win. Measured 8/16/24/32px.
 * - `blockHeight` accepts a number or a string and wraps the line in a
 *   `flex items-center` box of that height (48px, 3rem measured).
 *
 * On accessibility: the line carries no `aria-hidden` and no role, so a screen
 * reader skips it — it is an empty div. Upstream does the same, and adding a
 * role would make the placeholder *more* intrusive, so this is left as parity.
 */
afterEach(cleanup);

const ROOT = process.cwd();
const DOC = readFileSync(join(ROOT, 'src/lib/docs/SkeletonLineDoc.svelte'), 'utf8');
const MARKUP = DOC.slice(DOC.lastIndexOf('</script>') + '</script>'.length);
const SRC = readFileSync(join(ROOT, 'src/lib/custom/SkeletonLine.svelte'), 'utf8');
const UPSTREAM = readUpstream('packages/kumo/src/components/loader/skeleton-line.tsx');

describe('SkeletonLine — page structure matches the reference', () => {
  it('keeps the reference heading sequence', () => {
    const expected = [
      'Installation', 'Custom Widths', 'Custom Height', 'Block Height',
      'Card Loading State', 'API Reference',
    ];
    const actual = [...MARKUP.matchAll(/<h([234])[^>]*>([\s\S]*?)<\/h\1>/g)].map((m) =>
      m[2].replace(/<[^>]+>/g, '').replace(/\s+/g, ' ').trim()
    );
    expect(actual).toEqual(expected);
  });

  it('has 5 ComponentExamples', () => {
    expect((MARKUP.match(/<ComponentExample/g) ?? []).length).toBe(5);
  });

  it('keeps the reference prose for every section', () => {
    expect(MARKUP).toContain('Control the randomized width range');
    expect(MARKUP).toContain('Override the default height');
    expect(MARKUP).toContain('vertically centers');
    expect(MARKUP).toContain('loading states for cards and content areas');
  });
});

describe('SkeletonLine — the API table only documents real props', () => {
  it('does not document a variant prop', () => {
    // The bug: a row for a prop that neither the component nor upstream has.
    expect(MARKUP).not.toContain('<code>variant</code>');
    expect(MARKUP).not.toContain('sketch');
  });

  it('the component really has no variant prop', () => {
    // Check the destructured prop list, not the whole file: a stale comment
    // could mention the word without a prop existing.
    const props = SRC.slice(SRC.indexOf('let {'), SRC.indexOf('} = $props();'));
    expect(props).not.toMatch(/variant/);
    // The documented props are the only ones accepted.
    for (const prop of ['minWidth', 'maxWidth', 'blockHeight', 'class']) {
      expect(props, `${prop} missing`).toContain(prop);
    }
  });

  it.skipIf(!UPSTREAM)('upstream has no variant prop either', () => {
    expect(UPSTREAM).not.toMatch(/variant/);
  });

  it('a variant prop would leak as a dead HTML attribute', async () => {
    // Proves the row was not merely undocumented but actively misleading.
    const { default: Host } = await import('./fixtures/SkeletonLineHost.svelte');
    const { container } = render(Host, { props: { mode: 'variant' } });
    const line = container.querySelector('.skeleton-line');
    expect(line.hasAttribute('variant'), 'variant did not leak').toBe(true);
    // It changes nothing about the element.
    expect(line.className).toBe('skeleton-line');
  });

  it('the table documents every real prop', () => {
    for (const prop of [
      'minWidth', 'maxWidth', 'minDuration', 'maxDuration', 'minDelay',
      'maxDelay', 'blockHeight', 'class',
    ]) {
      expect(MARKUP, `${prop} missing from the table`).toContain(`<code>${prop}</code>`);
    }
  });

  it('the documented defaults match the component', () => {
    const defaults = {
      minWidth: '30', maxWidth: '100', minDuration: '1.3',
      maxDuration: '1.7', minDelay: '0', maxDelay: '0.5',
    };
    for (const [prop, value] of Object.entries(defaults)) {
      expect(SRC, `${prop} default drifted`).toContain(`${prop} = ${value}`);
      const row = MARKUP.slice(MARKUP.indexOf(`<code>${prop}</code>`));
      expect(row.slice(0, 200), `${prop} table default drifted`).toContain(`<code>${value}</code>`);
    }
  });
});

describe('SkeletonLine — randomised metrics', () => {
  async function mount(mode) {
    const { default: Host } = await import('./fixtures/SkeletonLineHost.svelte');
    return render(Host, { props: { mode } });
  }

  function widthOf(line) {
    return parseInt(line.style.getPropertyValue('--skeleton-width'), 10);
  }

  it('width stays inside the requested range', async () => {
    const { container } = await mount('widths');
    const widths = [...container.querySelectorAll('.skeleton-line')].map(widthOf);
    expect(widths[0]).toBeGreaterThanOrEqual(80);
    expect(widths[0]).toBeLessThanOrEqual(100);
    expect(widths[1]).toBeGreaterThanOrEqual(60);
    expect(widths[1]).toBeLessThanOrEqual(80);
    expect(widths[2]).toBeGreaterThanOrEqual(40);
    expect(widths[2]).toBeLessThanOrEqual(60);
  });

  it('a fixed range pins the width', async () => {
    const { container } = await mount('fixedWidth');
    expect(widthOf(container.querySelector('.skeleton-line'))).toBe(50);
  });

  it('the default range is 30..100', async () => {
    const { container } = await mount('default');
    const w = widthOf(container.querySelector('.skeleton-line'));
    expect(w).toBeGreaterThanOrEqual(30);
    expect(w).toBeLessThanOrEqual(100);
  });

  it('duration and delay land in their ranges', async () => {
    const { container } = await mount('default');
    const line = container.querySelector('.skeleton-line');
    const duration = parseFloat(line.style.getPropertyValue('--shimmer-duration'));
    const delay = parseFloat(line.style.getPropertyValue('--shimmer-delay'));
    expect(duration).toBeGreaterThanOrEqual(1.3);
    expect(duration).toBeLessThanOrEqual(1.7);
    expect(delay).toBeGreaterThanOrEqual(0);
    expect(delay).toBeLessThanOrEqual(0.5);
  });

  it('all three custom properties are set on the element', async () => {
    const { container } = await mount('default');
    const style = container.querySelector('.skeleton-line').getAttribute('style');
    expect(style).toContain('--skeleton-width:');
    expect(style).toContain('--shimmer-duration:');
    expect(style).toContain('--shimmer-delay:');
  });
});

describe('SkeletonLine — height', () => {
  async function mount(mode) {
    const { default: Host } = await import('./fixtures/SkeletonLineHost.svelte');
    return render(Host, { props: { mode } });
  }

  it('a utility class overrides the default height', async () => {
    const { container } = await mount('height');
    const classes = [...container.querySelectorAll('.skeleton-line')].map((n) => n.className);
    expect(classes).toEqual([
      'skeleton-line h-2', 'skeleton-line h-4', 'skeleton-line h-6', 'skeleton-line h-8',
    ]);
  });

  it('blockHeight wraps the line in a centring box', async () => {
    const { container } = await mount('blockHeightNumber');
    const wrap = container.querySelector('.skeleton-line').parentElement;
    expect(wrap.className).toContain('flex');
    expect(wrap.className).toContain('items-center');
    expect(wrap.getAttribute('style')).toContain('48px');
  });

  it('blockHeight accepts a CSS length string', async () => {
    const { container } = await mount('blockHeightString');
    expect(container.querySelector('.skeleton-line').parentElement.getAttribute('style'))
      .toContain('3rem');
  });

  it('without blockHeight there is no wrapper', async () => {
    const { container } = await mount('default');
    const line = container.querySelector('.skeleton-line');
    expect(line.parentElement.className).not.toContain('items-center');
  });
});

describe('SkeletonLine — snippets are runnable', () => {
  it('every snippet imports what it renders', async () => {
    const { default: Doc } = await import('../src/lib/docs/SkeletonLineDoc.svelte');
    const { container } = render(Doc);
    const blocks = [
      ...[...container.querySelectorAll('.component-example-code pre')].map((p) => p.textContent ?? ''),
      ...[...container.querySelectorAll('.snippet-block')].map((n) => n.textContent ?? ''),
    ];
    const problems = [];
    for (const [i, text] of blocks.entries()) {
      const code = text.trim();
      if (!code || !/<script>/.test(code)) continue;
      const used = [...new Set([...code.matchAll(/<([A-Z][\w]*)/g)].map((m) => m[1]))];
      const imported = [...code.matchAll(/import\s+\{([^}]*)\}\s+from/g)].flatMap((m) =>
        m[1].split(',').map((x) => x.trim()).filter(Boolean)
      );
      const missing = used.filter((u) => !imported.includes(u));
      if (missing.length) problems.push(`#${i}: missing import ${missing.join(', ')}`);
    }
    expect(problems, problems.join('; ')).toEqual([]);
  });

  it('no snippet uses a default import or React syntax', async () => {
    const { default: Doc } = await import('../src/lib/docs/SkeletonLineDoc.svelte');
    const { container } = render(Doc);
    const blocks = [
      ...[...container.querySelectorAll('.component-example-code pre')].map((p) => p.textContent ?? ''),
      ...[...container.querySelectorAll('.snippet-block')].map((n) => n.textContent ?? ''),
    ];
    for (const code of blocks) {
      expect(code, 'default import').not.toMatch(/import\s+[A-Z]\w*\s+from\s+'@dxd\/kumo/);
      expect(code, 'React syntax').not.toMatch(/\buseState\b|\bReact\.|className=/);
    }
  });
});
