import { describe, it, expect, afterEach } from 'vitest';
import { cleanup, render } from '@testing-library/svelte';
import { readFileSync } from 'node:fs';
import { join } from 'node:path';
import { readUpstream } from './upstream.js';

/**
 * Surface audit.
 *
 * This page has NO upstream `.mdx` — the parity checker reports "1 tanpa mdx
 * upstream" — so the audit works against `components/surface/surface.tsx`, the
 * variant map, and what the page promises.
 *
 * No component bug. One false promise, now corrected in the page itself.
 *
 * `color="primary"` and `color="secondary"` render IDENTICALLY. Both map to an
 * empty class string in `surface-variants.js`, and upstream's
 * `KUMO_SURFACE_VARIANTS` does the same (`classes: ""` for both). Measured in
 * the browser: two Surface boxes labelled "Primary" and "Secondary" have the
 * same `bg-kumo-base shadow-xs ring ring-kumo-line`, the same computed
 * `rgb(255, 255, 255)`, and no CSS anywhere targets `[data-surface-color]`.
 * The demo section is called "Color variants", so a reader reasonably expects a
 * visual difference that does not exist.
 *
 * Rather than invent styling upstream does not have, the page now carries a
 * visible note saying the two variants differ only in their data attribute. The
 * test below pins both halves: the note exists, and upstream still has no
 * classes for either variant (so the note stays true).
 *
 * Verified in the browser and correct as documented:
 * - 2 ComponentExamples, 1 PropsTable, no overflow, no console errors.
 * - The root is a `<div>` carrying `data-deprecated="surface"` and
 *   `data-surface-color`, so the deprecation is discoverable from the DOM.
 * - Caller `class` wins over the wrapper's `rounded-none`: the documented
 *   `class="rounded-lg p-4"` measures radius 8px and padding 16px.
 * - The `render` snippet swaps the root element and its children render once —
 *   the documented example produces exactly one `<section>` containing
 *   "Section content" once, with Surface's classes applied to the section.
 * - The Migration section points at LayerCard, which is the real replacement.
 */
afterEach(cleanup);

const ROOT = process.cwd();
const DOC = readFileSync(join(ROOT, 'src/lib/docs/SurfaceDoc.svelte'), 'utf8');
const MARKUP = DOC.slice(DOC.lastIndexOf('</script>') + '</script>'.length);
const VARIANTS = readFileSync(join(ROOT, 'src/lib/custom/surface-variants.js'), 'utf8');
const UPSTREAM = readUpstream('packages/kumo/src/components/surface/surface.tsx');

describe('Surface — page structure', () => {
  it('keeps the port page heading sequence', () => {
    const expected = [
      'Basic Usage', 'Installation', 'Barrel', 'Granular', 'Examples',
      'Color variants', 'Custom element', 'Migration', 'API Reference',
    ];
    const actual = [...MARKUP.matchAll(/<h([234])[^>]*>([\s\S]*?)<\/h\1>/g)].map((m) =>
      m[2].replace(/<[^>]+>/g, '').replace(/\s+/g, ' ').trim()
    );
    expect(actual).toEqual(expected);
  });

  it('has 2 ComponentExamples and 1 PropsTable', () => {
    expect((MARKUP.match(/<ComponentExample/g) ?? []).length).toBe(2);
    expect((MARKUP.match(/<PropsTable component=/g) ?? []).length).toBe(1);
  });

  it('the PropsTable target exists in the registry', async () => {
    const { getComponentData } = await import('../src/lib/docs/component-registry.js');
    const keys = [...MARKUP.matchAll(/<PropsTable component="([^"]+)"/g)].map((m) => m[1]);
    expect(keys).toEqual(['Surface']);
    const data = getComponentData('Surface');
    expect(data, 'Surface missing from the registry').not.toBeNull();
    for (const prop of ['color', 'render', 'children', 'class']) {
      expect(data.props.map((p) => p.name), `${prop} missing`).toContain(prop);
    }
  });

  it('the page says it is deprecated and points at LayerCard', () => {
    expect(MARKUP).toContain('Deprecated');
    expect(MARKUP).toContain('LayerCard');
    expect(MARKUP).toContain('New code should use');
  });
});

describe('Surface — the color variants claim is corrected, not invented', () => {
  it('the page carries a visible note', () => {
    expect(MARKUP).toContain('Note for this port');
    expect(MARKUP).toContain('render identically');
  });

  it('both variants really map to an empty class string', () => {
    // If either ever gains classes, the note is wrong and should be replaced.
    for (const variant of ['primary', 'secondary']) {
      expect(VARIANTS, `${variant} gained classes`).toMatch(
        new RegExp(`${variant}:\\s*\\{\\s*classes:\\s*''`)
      );
    }
  });

  it.skipIf(!UPSTREAM)('upstream also ships no classes for either variant', () => {
    // Count the empty class strings in upstream's variant map.
    const matches = UPSTREAM.match(/classes:\s*""/g) ?? [];
    expect(matches.length, 'upstream variant classes changed').toBe(2);
  });

  it('the two variants still differ in their data attribute', async () => {
    const { default: Host } = await import('./fixtures/SurfaceHost.svelte');
    const { container } = render(Host, { props: { mode: 'colors' } });
    const colors = [...container.querySelectorAll('[data-surface-color]')].map((n) =>
      n.getAttribute('data-surface-color')
    );
    expect(colors).toEqual(['primary', 'secondary']);
  });
});

describe('Surface — behaviour', () => {
  it('marks itself deprecated in the DOM', async () => {
    const { default: Host } = await import('./fixtures/SurfaceHost.svelte');
    const { container } = render(Host, { props: { mode: 'basic' } });
    const root = container.querySelector('[data-surface-color]');
    expect(root, 'no Surface root').toBeTruthy();
    expect(root.getAttribute('data-deprecated')).toBe('surface');
    expect(root.textContent.trim()).toBe('Card content');
  });

  it('caller classes win over the wrapper radius', async () => {
    const { default: Host } = await import('./fixtures/SurfaceHost.svelte');
    const { container } = render(Host, { props: { mode: 'customClass' } });
    const root = container.querySelector('[data-surface-color]');
    // tailwind-merge drops `rounded-none` in favour of the later `rounded-lg`.
    expect(root.className).toContain('rounded-lg');
    expect(root.className).not.toContain('rounded-none');
    expect(root.className).toContain('p-4');
  });

  it('the render snippet swaps the root element', async () => {
    const { default: Host } = await import('./fixtures/SurfaceHost.svelte');
    const { container } = render(Host, { props: { mode: 'render' } });
    const sections = container.querySelectorAll('section');
    expect(sections.length, 'render snippet did not take over the root').toBe(1);
    // Children render exactly once, not once in the wrapper and once in the child.
    const occurrences = (container.textContent.match(/Section content/g) ?? []).length;
    expect(occurrences).toBe(1);
    expect(sections[0].className).toContain('bg-kumo-base');
  });

  it('without render the root stays a div', async () => {
    const { default: Host } = await import('./fixtures/SurfaceHost.svelte');
    const { container } = render(Host, { props: { mode: 'basic' } });
    expect(container.querySelector('section')).toBeFalsy();
  });
});

describe('Surface — snippets are runnable', () => {
  it('every snippet imports what it renders', async () => {
    const { default: Doc } = await import('../src/lib/docs/SurfaceDoc.svelte');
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
    const { default: Doc } = await import('../src/lib/docs/SurfaceDoc.svelte');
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