import { describe, it, expect, afterEach } from 'vitest';
import { cleanup, render, fireEvent } from '@testing-library/svelte';
import { readFileSync } from 'node:fs';
import { join } from 'node:path';
import { compile } from 'svelte/compiler';

afterEach(cleanup);

/**
 * Breadcrumbs audit against upstream.
 *
 * Upstream sources:
 *   packages/kumo-docs-astro/src/pages/components/breadcrumbs.mdx
 *   packages/kumo-docs-astro/src/components/demos/BreadcrumbsDemo.tsx
 *   packages/kumo/src/components/breadcrumbs/breadcrumbs.tsx
 *
 * Findings fixed in this pass:
 *   1. The Usage section rendered only a code Snippet. Upstream renders a LIVE
 *      `<ComponentExample demo="BreadcrumbsDemo">` there, so the port had 5
 *      ComponentExamples instead of upstream's 6.
 *   2. All 5 snippets had no imports — copy-pasting one gave
 *      "Breadcrumbs is not defined". Upstream prepends the used imports.
 *   3. The `withIcons` / `loading` / `root` snippets omitted the `{#snippet
 *      icon()}` block that the live demos actually render, so the displayed code
 *      was not the code that ran.
 *
 * Verified correct and left alone: heading parity 13/13, all 5 API sections have
 * registry entries, `Installation` is a single barrel import (upstream has no
 * Barrel/Granular split for this page), and the responsive duplication in the
 * markup (`contents sm:hidden` + `hidden sm:contents`) is upstream behaviour.
 */
const ROOT = process.cwd();
const DOC = readFileSync(join(ROOT, 'src/lib/docs/BreadcrumbsDoc.svelte'), 'utf8');
/** Markup only: the <script> block holds the code constants. */
const MARKUP = DOC.slice(DOC.indexOf('</script>') + '</script>'.length);

describe('Breadcrumbs — page structure matches upstream', () => {
  it('keeps the upstream heading sequence', () => {
    const up = [
      'Installation', 'Usage', 'Examples', 'Basic', 'Loading', 'Root',
      'Clipboard', 'API Reference', 'Breadcrumbs', 'Breadcrumbs.Link',
      'Breadcrumbs.Current', 'Breadcrumbs.Separator', 'Breadcrumbs.Clipboard',
    ];
    const port = [...MARKUP.matchAll(/<h([234])[^>]*>(.*?)<\/h\1>/g)].map((m) =>
      m[2].replace(/<[^>]+>/g, '').trim()
    );
    expect(port).toEqual(up);
  });

  it('has 6 ComponentExamples like upstream', () => {
    // hero + Usage + Basic + Loading + Root + Clipboard
    expect((MARKUP.match(/<ComponentExample/g) ?? []).length).toBe(6);
  });

  it('Usage renders a live demo, not just code', () => {
    // Upstream: <ComponentExample demo="BreadcrumbsDemo">. The port used a bare
    // Snippet here, which cost one example and showed no rendered result.
    const usage = MARKUP.slice(MARKUP.indexOf('<h2>Usage</h2>'), MARKUP.indexOf('<h2>Examples</h2>'));
    expect(usage).toContain('<ComponentExample');
    expect(readFileSync(join(ROOT, 'src/lib/docs/demos/breadcrumbs/Usage.svelte'), 'utf8')).toContain('<Breadcrumbs>');
  });

  it('Installation is a single barrel import, like upstream', () => {
    // Upstream has no Barrel/Granular split on this page.
    const inst = MARKUP.slice(MARKUP.indexOf('<h2>Installation</h2>'), MARKUP.indexOf('<h2>Usage</h2>'));
    expect((inst.match(/<Snippet/g) ?? []).length).toBe(1);
  });

  it('all five API sections have registry entries', async () => {
    const { getComponentData } = await import('../src/lib/docs/component-registry.js');
    const targets = [...MARKUP.matchAll(/<PropsTable component="([^"]+)" \/>/g)].map((m) => m[1]);
    expect(targets).toEqual([
      'Breadcrumbs', 'Breadcrumbs.Link', 'Breadcrumbs.Current',
      'Breadcrumbs.Separator', 'Breadcrumbs.Clipboard',
    ]);
    const missing = targets.filter((t) => getComponentData(t) === null);
    expect(missing, `no registry entry: ${missing.join(', ')}`).toEqual([]);
  });
});

describe('Breadcrumbs — snippets are self-contained and runnable', () => {
  /**
   * Assertions read the RENDERED page, not the source file: the snippets are
   * template literals interpolating shared import constants, so a source regex
   * would only see `${IMPORT_BC}`.
   */
  it('every snippet has a <script> block with the imports it uses, and compiles', async () => {
    const { render } = await import('@testing-library/svelte');
    const { default: Doc } = await import('../src/lib/docs/BreadcrumbsDoc.svelte');
    const { container } = render(Doc);
    const blocks = [...container.querySelectorAll('.component-example-code pre')];
    expect(blocks.length).toBe(6);

    const problems = [];
    for (const [i, block] of blocks.entries()) {
      const code = (block.textContent ?? '').trim();
      if (!code) continue;
      if (!/<script>/.test(code)) problems.push(`#${i}: no <script> block`);

      const used = [...code.matchAll(/<([A-Z][\w]*)/g)].map((m) => m[1]);
      const imported = [...code.matchAll(/import\s+\{([^}]*)\}\s+from/g)].flatMap((m) =>
        m[1].split(',').map((x) => x.trim()).filter(Boolean)
      );
      const missing = [...new Set(used)].filter((u) => !imported.includes(u));
      if (missing.length) problems.push(`#${i}: missing import ${missing.join(', ')}`);

      try {
        compile(code, { generate: 'client' });
      } catch (e) {
        problems.push(`#${i}: does not compile — ${e.message.split('\n')[0]}`);
      }
    }
    expect(problems, problems.join('; ')).toEqual([]);
  });

  it('the displayed code matches the live markup for the icon demos', async () => {
    // withIcons, loading and root all render an icon snippet; the code must show
    // it too, otherwise the snippet is a different program from the preview.
    const { render } = await import('@testing-library/svelte');
    const { default: Doc } = await import('../src/lib/docs/BreadcrumbsDoc.svelte');
    const { container } = render(Doc);
    const examples = [...container.querySelectorAll('.component-example')];
    expect(examples.length).toBe(6);

    // hero, Loading, Root carry the icon snippet
    for (const i of [0, 3, 4]) {
      const code = examples[i].querySelector('.component-example-code pre')?.textContent ?? '';
      expect(code, `example #${i} should show {#snippet icon()}`).toContain('{#snippet icon()}');
    }
    // Usage and Basic have no icon upstream
    for (const i of [1, 2]) {
      const code = examples[i].querySelector('.component-example-code pre')?.textContent ?? '';
      expect(code, `example #${i} should not show an icon snippet`).not.toContain('{#snippet icon()}');
    }
  });

  it('every name the snippets import exists on the barrel', async () => {
    const barrel = await import('../src/lib/custom/index.js');
    for (const name of ['Breadcrumbs', 'Icon']) {
      expect(barrel[name], `${name} not exported from @dxd/kumo`).toBeTruthy();
    }
    for (const part of ['Link', 'Current', 'Separator', 'Clipboard']) {
      expect(barrel.Breadcrumbs[part], `Breadcrumbs.${part} missing`).toBeTruthy();
    }
  });

  it('every specifier used resolves through package exports', () => {
    const pkg = JSON.parse(readFileSync(join(ROOT, 'package.json'), 'utf8'));
    const specs = [...DOC.matchAll(/from '(@dxd\/kumo[^']*)'/g)].map((m) => m[1]);
    const toKey = (spec) => '.' + spec.slice(pkg.name.length);
    const resolves = (spec) => {
      const k = toKey(spec);
      if (pkg.exports[k]) return true;
      return Object.keys(pkg.exports).some((pattern) => {
        if (!pattern.includes('*')) return false;
        const [prefix, suffix = ''] = pattern.split('*');
        return k.startsWith(prefix) && k.endsWith(suffix);
      });
    };
    const unresolved = [...new Set(specs)].filter((s) => !resolves(s));
    expect(unresolved, `not exported: ${unresolved.join(', ')}`).toEqual([]);
  });
});

describe('Breadcrumbs — clipboard demo is wired', () => {
  it('Clipboard receives the text it copies', () => {
    // <Breadcrumbs.Clipboard text="#" /> — the component copies `text`.
    const live = readFileSync(join(ROOT, 'src/lib/docs/demos/breadcrumbs/Clipboard.svelte'), 'utf8');
    expect(live).toContain('<Breadcrumbs.Clipboard text="#" />');
  });

  it('Clipboard declares a text prop', () => {
    const src = readFileSync(join(ROOT, 'src/lib/custom/BreadcrumbsClipboard.svelte'), 'utf8');
    expect(src).toMatch(/let \{[^}]*text\s*=/);
  });

  it('the responsive duplicate markup is upstream behaviour, not a bug', () => {
    // Upstream renders the trail twice: `contents sm:hidden` for mobile and
    // `hidden sm:contents` for desktop. A "duplicate button" here is expected.
    const src = readFileSync(join(ROOT, 'src/lib/custom/Breadcrumbs.svelte'), 'utf8');
    expect(src).toContain('sm:hidden');
    expect(src).toContain('hidden sm:contents');
  });
});

/**
 * Breadcrumbs.Clipboard — three accessibility bugs, all inherited from upstream.
 *
 * Measured in the browser before the fix, on the Clipboard demo at 1280px:
 * - The button had computed `opacity: 0`. Focusing it through the keyboard left
 *   it at 0 while `:focus-visible` matched, so the tab order stopped on a control
 *   the user could not see. WCAG 2.4.7 failure. Upstream has only
 *   `opacity-0 group-hover:opacity-100`, no focus rule.
 * - `aria-label="Copy"` names no object. Every copy control on the page announced
 *   identically.
 * - Clicking it swapped the icon to a checkmark and announced nothing: no
 *   [aria-live] and no [role="status"] anywhere in the demo.
 *
 * All three are upstream behaviour, so these are deliberate port improvements
 * rather than parity fixes. After: opacity goes 0 -> 1 on focus, the name is
 * "Copy page link", and a polite live region reads "Link copied to clipboard".
 * The clipboard really receives the text (read back "#" through
 * navigator.clipboard.readText()).
 */
describe('Breadcrumbs.Clipboard — focusable, named, and announced', () => {
  const CLIP = readFileSync(join(ROOT, 'src/lib/custom/BreadcrumbsClipboard.svelte'), 'utf8');

  it('a focused copy button becomes visible', async () => {
    // Assert against the rendered class attribute, not the file. The first
    // version of this test searched the whole source, so the explanatory comment
    // that names these classes kept it green after the real rule was removed —
    // the same weakness that made my GeoJSON test useless. Render and read the
    // className instead.
    const { render } = await import('@testing-library/svelte');
    const { default: Host } = await import('./fixtures/BreadcrumbsClipboardHost.svelte');
    const { container } = render(Host, { props: { text: '#' } });
    const cls = container.querySelector('button').className;

    expect(cls, 'no focus-visible opacity rule').toContain('focus-visible:opacity-100');
    expect(cls, 'no group-focus-within opacity rule').toContain('group-focus-within:opacity-100');
    // The hover rule must stay, or mouse users lose it.
    expect(cls).toContain('group-hover:opacity-100');
    // And it must still start hidden, or it competes with the trail.
    expect(cls).toContain('opacity-0');
  });

  it('the copy button has a name that says what it copies', () => {
    expect(CLIP).not.toMatch(/aria-label="Copy"/);
    expect(CLIP).toContain("label = 'Copy page link'");
    expect(CLIP).toContain('aria-label={label}');
  });

  it('the label is overridable', () => {
    expect(CLIP).toContain('label =');
  });

  it('the copy result is announced', () => {
    expect(CLIP).toContain('aria-live="polite"');
    expect(CLIP).toContain('Link copied to clipboard');
    expect(CLIP).toContain('sr-only');
  });

  it('renders the improved label and the live region', async () => {
    const { default: Host } = await import('./fixtures/BreadcrumbsClipboardHost.svelte');
    const { container } = render(Host, { props: { text: 'https://example.com/workers' } });

    const button = container.querySelector('button');
    expect(button, 'no copy button').toBeTruthy();
    expect(button.getAttribute('aria-label')).toBe('Copy page link');

    const live = container.querySelector('[aria-live="polite"]');
    expect(live, 'no live region').toBeTruthy();
    expect(live.className).toContain('sr-only');
  });

  it('copies the text it was given', async () => {
    const original = navigator.clipboard;
    let written;
    Object.defineProperty(navigator, 'clipboard', {
      configurable: true,
      value: { writeText: (v) => { written = v; return Promise.resolve(); } },
    });
    try {
      const { default: Host } = await import('./fixtures/BreadcrumbsClipboardHost.svelte');
      const { container } = render(Host, { props: { text: 'https://example.com/workers' } });
      const button = container.querySelector('button');
      await fireEvent.click(button);
      await new Promise((r) => setTimeout(r, 150));
      expect(written, 'nothing reached the clipboard').toBe('https://example.com/workers');
      expect(container.querySelector('[aria-live]').textContent).toContain('Link copied');
    } finally {
      Object.defineProperty(navigator, 'clipboard', { configurable: true, value: original });
    }
  });

  it('an empty text copies nothing', async () => {
    const original = navigator.clipboard;
    let called = false;
    Object.defineProperty(navigator, 'clipboard', {
      configurable: true,
      value: { writeText: () => { called = true; return Promise.resolve(); } },
    });
    try {
      const { default: Host } = await import('./fixtures/BreadcrumbsClipboardHost.svelte');
      const { container } = render(Host, { props: { text: '' } });
      await fireEvent.click(container.querySelector('button'));
      await new Promise((r) => setTimeout(r, 120));
      expect(called, 'copied an empty string').toBe(false);
    } finally {
      Object.defineProperty(navigator, 'clipboard', { configurable: true, value: original });
    }
  });
});
