import { describe, it, expect, afterEach, beforeAll, afterAll } from 'vitest';
import { cleanup, render, fireEvent } from '@testing-library/svelte';
import { readFileSync } from 'node:fs';
import { join } from 'node:path';
import { readUpstream } from './upstream.js';

/**
 * Empty audit.
 *
 * Reference: original/.../pages/components/empty.mdx
 *            original/.../components/empty/empty.tsx
 *
 * No bug. The component and the page were both correct; this audit verified
 * them and locked the behaviour down.
 *
 * One thing worth recording because it looks like a bug and is not: the title's
 * text style does NOT follow `size`. It follows whether a `description` exists —
 * with a description the title renders as `heading`/`lg`, without one as
 * `secondary`/`base`. That reads as an inconsistency until you check upstream,
 * which branches on exactly the same condition (empty.tsx:118 vs 122). `size`
 * only changes the container's padding and gap.
 *
 * Verified in the browser and correct as documented:
 * - 6 ComponentExamples, 1 PropsTable, no overflow, no console errors.
 * - Basic renders `<h2>` title plus `<p>` description.
 * - Sizes: sm `px-6 py-8 gap-4`, base `px-10 py-16 gap-6`, lg `px-12 py-20
 *   gap-8`. The demo's icons scale with it too — 32 / 48 / 64 measured.
 * - `commandLine` renders a `$` prefix plus the command, and a copy button that
 *   really writes to the clipboard ("npm create kumo-project" read back through
 *   `navigator.clipboard.readText()`), with a check icon and a live region.
 * - `contents` renders custom action buttons ("Retry", "Go Back").
 * - Minimal needs only `title`; no description element is rendered at all.
 * - `icon` accepts a snippet and renders it above the text (48px measured).
 */
afterEach(cleanup);

const ROOT = process.cwd();
const DOC = readFileSync(join(ROOT, 'src/lib/docs/EmptyDoc.svelte'), 'utf8');
const MARKUP = DOC.slice(DOC.lastIndexOf('</script>') + '</script>'.length);
const VARIANTS = readFileSync(join(ROOT, 'src/lib/custom/empty-variants.js'), 'utf8');
const UPSTREAM = readUpstream('packages/kumo/src/components/empty/empty.tsx');

describe('Empty — page structure matches the reference', () => {
  it('keeps the reference heading sequence', () => {
    const expected = [
      'Installation', 'Usage', 'Examples', 'Basic', 'Sizes',
      'With Command Line', 'With Actions', 'Minimal', 'API Reference',
    ];
    const actual = [...MARKUP.matchAll(/<h([234])[^>]*>([\s\S]*?)<\/h\1>/g)]
      .map((m) => m[2].replace(/<[^>]+>/g, '').replace(/\s+/g, ' ').trim())
      // Demos render their own <h2> titles; only the page's own headings count.
      .filter((t) => !t.startsWith('No ') && t !== 'Nothing here');
    expect(actual).toEqual(expected);
  });

  it('has 6 ComponentExamples and 1 PropsTable', () => {
    expect((MARKUP.match(/<ComponentExample/g) ?? []).length).toBe(6);
    expect((MARKUP.match(/<PropsTable component=/g) ?? []).length).toBe(1);
  });

  it('the PropsTable target exists in the registry', async () => {
    const { getComponentData } = await import('../src/lib/docs/component-registry.js');
    const keys = [...MARKUP.matchAll(/<PropsTable component="([^"]+)"/g)].map((m) => m[1]);
    expect(keys).toEqual(['Empty']);
    const data = getComponentData('Empty');
    expect(data, 'Empty missing from the registry').not.toBeNull();
    const names = data.props.map((p) => p.name.replace(/\*$/, ''));
    for (const prop of ['title', 'description', 'icon', 'commandLine', 'contents', 'size', 'class']) {
      expect(names, `${prop} missing`).toContain(prop);
    }
  });

  it('keeps the reference prose', () => {
    expect(MARKUP).toContain('three sizes to fit different container contexts');
    expect(MARKUP).toContain('Include a copyable command');
    expect(MARKUP).toContain('Add custom action buttons using the');
    expect(MARKUP).toContain('At minimum, only a title is required');
  });
});

describe('Empty — the title style follows the description, not the size', () => {
  it.skipIf(!UPSTREAM)('the port branches on description', async () => {
    const { default: Host } = await import('./fixtures/EmptyHost.svelte');
    const withDesc = render(Host, { props: { mode: 'basic' } });
    const a = withDesc.container.querySelector('h2');
    expect(a.className).toContain('font-semibold');
    cleanup();
    const noDesc = render(Host, { props: { mode: 'minimal' } });
    const b = noDesc.container.querySelector('h2');
    expect(b.className).toContain('text-kumo-subtle');
  });

  it.skipIf(!UPSTREAM)('upstream branches on the same condition', () => {
    // Guard the parity: if upstream ever ties this to size, the port must follow.
    expect(UPSTREAM).toContain('<Text variant="heading" size="lg" as="h2">');
    expect(UPSTREAM).toContain('<Text variant="secondary" size="base" as="h2">');
  });

  it('size only changes the container spacing', () => {
    expect(VARIANTS).toContain("sm: {");
    expect(VARIANTS).toContain('px-6 py-8 gap-4');
    expect(VARIANTS).toContain('px-10 py-16 gap-6');
    expect(VARIANTS).toContain('px-12 py-20 gap-8');
  });
});

describe('Empty — rendering', () => {
  async function mount(props) {
    const { default: Host } = await import('./fixtures/EmptyHost.svelte');
    return render(Host, { props });
  }

  it('renders a title and description', async () => {
    const { container } = await mount({ mode: 'basic' });
    const root = container.querySelector('[data-kumo-component="Empty"]');
    expect(root, 'no Empty root').toBeTruthy();
    expect(container.querySelector('h2').textContent.trim()).toBe('No packages found');
    expect(container.querySelector('p').textContent).toContain('Get started');
  });

  it('each size applies its own spacing class', async () => {
    const expected = {
      sm: 'px-6',
      base: 'px-10',
      lg: 'px-12',
    };
    for (const [size, cls] of Object.entries(expected)) {
      const { container } = await mount({ mode: 'sized', size });
      const root = container.querySelector('[data-kumo-component="Empty"]');
      expect(root.className, `size ${size} missing ${cls}`).toContain(cls);
      cleanup();
    }
  });

  it('minimal renders no description element', async () => {
    const { container } = await mount({ mode: 'minimal' });
    expect(container.querySelector('h2').textContent.trim()).toBe('Nothing here');
    expect(container.querySelector('p'), 'a description was rendered').toBeFalsy();
  });

  it('an icon snippet renders above the text', async () => {
    const { container } = await mount({ mode: 'icon' });
    const svg = container.querySelector('svg');
    expect(svg, 'no icon rendered').toBeTruthy();
    expect(svg.getAttribute('width')).toBe('48');
  });
});

describe('Empty — the command line is copyable', () => {
  const originalClipboard = navigator.clipboard;
  let written;
  beforeAll(() => {
    Object.defineProperty(navigator, 'clipboard', {
      configurable: true,
      value: { writeText: (v) => { written = v; return Promise.resolve(); } },
    });
  });
  afterAll(() => {
    Object.defineProperty(navigator, 'clipboard', {
      configurable: true,
      value: originalClipboard,
    });
  });

  it('shows the command with a $ prefix and a copy button', async () => {
    const { default: Host } = await import('./fixtures/EmptyHost.svelte');
    const { container } = render(Host, { props: { mode: 'command' } });
    const root = container.querySelector('[data-kumo-component="Empty"]');
    expect(root.textContent).toContain('npm create kumo-project');
    expect(root.textContent).toContain('$');
    const btn = container.querySelector('button');
    expect(btn, 'no copy button').toBeTruthy();
    expect(btn.getAttribute('aria-label'), 'copy button has no name').toBeTruthy();
  });

  it('clicking the button copies the command', async () => {
    const { default: Host } = await import('./fixtures/EmptyHost.svelte');
    const { container } = render(Host, { props: { mode: 'command' } });
    written = undefined;
    await fireEvent.click(container.querySelector('button'));
    await new Promise((r) => setTimeout(r, 120));
    expect(written, 'nothing reached the clipboard').toBe('npm create kumo-project');
  });

  it('the copy feedback is announced, not just shown', async () => {
    // Upstream only swaps the icon to a checkmark. ClipboardText and
    // InlineCopyText in this port both announce; Empty was the only copy control
    // that did not, so this live region is a deliberate port addition.
    const { default: Host } = await import('./fixtures/EmptyHost.svelte');
    const { container } = render(Host, { props: { mode: 'command' } });
    const live = container.querySelector('[aria-live="polite"]');
    expect(live, 'no live region').toBeTruthy();
    expect(live.className).toContain('sr-only');

    written = undefined;
    await fireEvent.click(container.querySelector('button'));
    await new Promise((r) => setTimeout(r, 120));
    expect(live.textContent).toContain('copied');
  });
});

describe('Empty — contents renders custom actions', () => {
  it('renders whatever the caller passes', async () => {
    const { default: Host } = await import('./fixtures/EmptyHost.svelte');
    const { container } = render(Host, { props: { mode: 'actions' } });
    const buttons = [...container.querySelectorAll('button')].map((b) => b.textContent.trim());
    expect(buttons).toContain('Retry');
    expect(buttons).toContain('Go Back');
  });
});

describe('Empty — snippets are runnable', () => {
  it('every snippet imports what it renders', async () => {
    const { default: Doc } = await import('../src/lib/docs/EmptyDoc.svelte');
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
    const { default: Doc } = await import('../src/lib/docs/EmptyDoc.svelte');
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
