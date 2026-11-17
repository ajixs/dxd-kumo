import { describe, it, expect, afterEach } from 'vitest';
import { cleanup, render } from '@testing-library/svelte';
import { readFileSync } from 'node:fs';
import { join } from 'node:path';

/**
 * Loader audit.
 *
 * Reference: original/.../pages/components/loader.mdx
 *            original/.../components/loader/loader.tsx
 *
 * No component bug. One misleading section, now explained on the page.
 *
 * "Custom Size" renders `<Loader size={24} />` and "Default Size" renders
 * `<Loader />`, whose default is `base` = 24px. Measured in the browser, both
 * spinners are exactly 24x24 — the section demonstrates nothing. Upstream has
 * the identical flaw (its `LoaderCustomSizeDemo` is also `size={24}`), so this
 * is inherited rather than introduced, and changing the value would break demo
 * parity. The page now carries a visible note naming the sizes that do differ.
 *
 * Verified in the browser and correct as documented:
 * - 3 ComponentExamples, 1 PropsTable, no overflow, no console errors.
 * - The root is an `<svg>` with `role="status"` and `aria-label="Loading"`, so a
 *   screen reader announces it without extra markup.
 * - `aria-label` overrides the default announcement.
 * - Named sizes map to 16 / 24 / 32 px, a number passes through exactly
 *   (48 -> 48), and `width`/`height` are set as attributes so the box is
 *   reserved before paint — no layout shift.
 * - `stroke="currentColor"`, so `class="text-kumo-subtle"` recolours the spinner
 *   and the class reaches the element.
 * - Two circles (the track at 0.1 opacity plus the moving arc) and three SMIL
 *   animations: a 2s rotation and a 1.5s dash cycle. Verified the rotation angle
 *   actually changes over 700ms, so the spinner animates rather than sitting
 *   still.
 *
 * On reduced motion: the port does guard its animations, but the guards live in
 * each component's `<style>` block rather than in `binding.css` — Toast,
 * ClipboardText and TimeseriesChart each carry their own
 * `@media (prefers-reduced-motion: reduce)`. Loader's own animation is SVG SMIL,
 * which CSS cannot disable, and upstream does not guard it either, so this is
 * parity rather than a regression.
 */
afterEach(cleanup);

const ROOT = process.cwd();
const DOC = readFileSync(join(ROOT, 'src/lib/docs/LoaderDoc.svelte'), 'utf8');
const MARKUP = DOC.slice(DOC.lastIndexOf('</script>') + '</script>'.length);
const SRC = readFileSync(join(ROOT, 'src/lib/custom/Loader.svelte'), 'utf8');
const VARIANTS = readFileSync(join(ROOT, 'src/lib/custom/loader-variants.js'), 'utf8');

describe('Loader — page structure matches the reference', () => {
  it('keeps the reference heading sequence', () => {
    const expected = [
      'Installation', 'Barrel', 'Granular', 'Usage', 'Examples',
      'Default Size', 'Custom Size', 'API Reference',
    ];
    const actual = [...MARKUP.matchAll(/<h([234])[^>]*>([\s\S]*?)<\/h\1>/g)].map((m) =>
      m[2].replace(/<[^>]+>/g, '').replace(/\s+/g, ' ').trim()
    );
    expect(actual).toEqual(expected);
  });

  it('has 3 ComponentExamples and 1 PropsTable', () => {
    expect((MARKUP.match(/<ComponentExample/g) ?? []).length).toBe(3);
    expect((MARKUP.match(/<PropsTable component=/g) ?? []).length).toBe(1);
  });

  it('the PropsTable target exists in the registry', async () => {
    const { getComponentData } = await import('../src/lib/docs/component-registry.js');
    const keys = [...MARKUP.matchAll(/<PropsTable component="([^"]+)"/g)].map((m) => m[1]);
    expect(keys).toEqual(['Loader']);
    const data = getComponentData('Loader');
    expect(data, 'Loader missing from the registry').not.toBeNull();
    for (const prop of ['size', 'class', 'aria-label']) {
      expect(data.props.map((p) => p.name), `${prop} missing`).toContain(prop);
    }
  });
});

describe('Loader — the Custom Size note is honest', () => {
  it('the page explains that size={24} is the default', () => {
    expect(MARKUP).toContain('Note for this port');
    expect(MARKUP).toContain('is exactly the');
    expect(MARKUP).toContain('default');
  });

  it('base really is 24, so the two demos are identical', () => {
    expect(VARIANTS).toContain('base: { value: 24 }');
  });

  it('the note names sizes that actually differ', () => {
    expect(MARKUP).toContain('size="sm"');
    expect(MARKUP).toContain('size="lg"');
  });

  it('both demos still use the reference values', () => {
    // Parity: upstream's custom-size demo is also size={24}.
    expect(DOC).toContain('const customSizeCode');
    const body = DOC.slice(DOC.indexOf('const customSizeCode'));
    expect(body.slice(0, 200)).toContain('size={24}');
  });
});

describe('Loader — it announces itself', () => {
  it('renders role=status with a default label', async () => {
    const { default: Host } = await import('./fixtures/LoaderHost.svelte');
    const { container } = render(Host, { props: { mode: 'default' } });
    const svg = container.querySelector('svg');
    expect(svg, 'no svg').toBeTruthy();
    expect(svg.getAttribute('role')).toBe('status');
    expect(svg.getAttribute('aria-label')).toBe('Loading');
  });

  it('a custom aria-label replaces the default', async () => {
    const { default: Host } = await import('./fixtures/LoaderHost.svelte');
    const { container } = render(Host, { props: { mode: 'label' } });
    expect(container.querySelector('svg').getAttribute('aria-label')).toBe('Memuat data');
  });

  it('the default label is defined in the component', () => {
    expect(SRC).toContain("'aria-label': ariaLabel = 'Loading'");
  });
});

describe('Loader — sizes', () => {
  async function mount(mode) {
    const { default: Host } = await import('./fixtures/LoaderHost.svelte');
    return render(Host, { props: { mode } });
  }

  it('named sizes map to 16 / 24 / 32', async () => {
    const { container } = await mount('named');
    const sizes = [...container.querySelectorAll('svg')].map((s) => s.getAttribute('width'));
    expect(sizes).toEqual(['16', '24', '32']);
  });

  it('a numeric size passes through exactly', async () => {
    const { container } = await mount('numeric');
    const svg = container.querySelector('svg');
    expect(svg.getAttribute('width')).toBe('48');
    expect(svg.getAttribute('height')).toBe('48');
  });

  it('width and height are attributes, so the box is reserved before paint', () => {
    // Setting them as CSS would still shift layout on first paint.
    expect(SRC).toContain('width={sizeValue}');
    expect(SRC).toContain('height={sizeValue}');
  });

  it('the default is base', async () => {
    const { container } = await mount('default');
    expect(container.querySelector('svg').getAttribute('width')).toBe('24');
  });
});

describe('Loader — appearance', () => {
  it('strokes with currentColor so text colour drives it', async () => {
    const { default: Host } = await import('./fixtures/LoaderHost.svelte');
    const { container } = render(Host, { props: { mode: 'colored' } });
    const svg = container.querySelector('svg');
    expect(svg.getAttribute('stroke')).toBe('currentColor');
    expect(svg.getAttribute('class')).toContain('text-kumo-subtle');
  });

  it('draws a track plus a moving arc', async () => {
    const { default: Host } = await import('./fixtures/LoaderHost.svelte');
    const { container } = render(Host, { props: { mode: 'default' } });
    const svg = container.querySelector('svg');
    expect(svg.querySelectorAll('circle').length).toBe(2);
    // The faded track keeps the ring visible between dash cycles.
    expect(svg.querySelector('circle[opacity="0.1"]')).toBeTruthy();
  });

  it('carries the three SMIL animations that make it spin', async () => {
    const { default: Host } = await import('./fixtures/LoaderHost.svelte');
    const { container } = render(Host, { props: { mode: 'default' } });
    const svg = container.querySelector('svg');
    expect(svg.querySelectorAll('animateTransform').length).toBe(1);
    expect(svg.querySelectorAll('animate').length).toBe(2);
    expect(svg.querySelector('animateTransform').getAttribute('type')).toBe('rotate');
  });
});

describe('Loader — snippets are runnable', () => {
  it('every snippet imports what it renders', async () => {
    const { default: Doc } = await import('../src/lib/docs/LoaderDoc.svelte');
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
    const { default: Doc } = await import('../src/lib/docs/LoaderDoc.svelte');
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
