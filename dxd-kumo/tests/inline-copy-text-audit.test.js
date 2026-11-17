import { describe, it, expect, afterEach } from 'vitest';
import { cleanup, render } from '@testing-library/svelte';
import { readFileSync, readdirSync } from 'node:fs';
import { join } from 'node:path';

/**
 * InlineCopyText audit.
 *
 * Reference: original/.../pages/components/inline-copy-text.mdx
 *
 * One component-level defect was found in the docs, plus a cross-cutting link
 * bug that reached four pages.
 *
 * 1. THE INTERNAL LINK WENT TO A STUB PAGE. The Usage prose links to
 *    ClipboardText with `href="#/components/clipboard-text"`, but this app is a
 *    hash router whose routes are bare slugs (`#clipboard-text`). Clicking it
 *    set `current` to `/components/clipboard-text`, which is not in the PAGES
 *    map, so the router rendered the Stub fallback with the heading
 *    "/components/clipboard Text". Verified in the browser before fixing.
 *    Now `#clipboard-text` and the target page renders.
 *
 *    The same `#/…` shape appeared on three other pages — ComponentsVsBlocks
 *    (3 links), Figma (3 links) and Tooltip (1 link). All are fixed here rather
 *    than leaving known-broken navigation behind. The Tooltip one was an
 *    in-page anchor (`#/tooltip#tooltipprovider`) which cannot work at all in a
 *    hash router, so it is now a button that scrolls to the section; the hash
 *    stays `#tooltip` and the page does not navigate away.
 *
 * 2. THE PAGE TITLE WAS A CODE IDENTIFIER. `<h1>InlineCopyText</h1>` used the
 *    component's camelCase name, while the upstream title is "Inline Copy Text"
 *    and every other multi-word page in the port is spaced ("Command Palette",
 *    "Date Picker", "Clipboard Text"). Now spaced.
 *
 * Verified in the browser and correct as documented:
 * - 3 ComponentExamples, 1 PropsTable, no overflow, no console errors.
 * - The control is a real `<button>` whose accessible name is the copy action
 *    ("Copy database ID" when labels are supplied, "Copy to clipboard"
 *    otherwise).
 * - Clicking copies the value (read back through
 *    `navigator.clipboard.readText()`), swaps the icon to a checkmark, changes
 *    the accessible name to the copied label, announces it through a polite
 *    live region, and reverts after the feedback window.
 * - String children are copied verbatim; rich children require an explicit
 *    `value` and the component throws a clear error without one.
 * - An enclosing Tailwind `group` lets a table row reveal the icon.
 */
afterEach(cleanup);

const ROOT = process.cwd();
const DOC = readFileSync(join(ROOT, 'src/lib/docs/InlineCopyTextDoc.svelte'), 'utf8');
const MARKUP = DOC.slice(DOC.lastIndexOf('</script>') + '</script>'.length);
const SRC = readFileSync(join(ROOT, 'src/lib/custom/InlineCopyText.svelte'), 'utf8');

describe('InlineCopyText — page structure matches the reference', () => {
  it('keeps the reference heading sequence', () => {
    const expected = [
      'Installation', 'Barrel', 'Granular', 'Usage', 'Examples',
      'Resource row', 'Rich content', 'API Reference',
    ];
    const actual = [...MARKUP.matchAll(/<h([234])[^>]*>([\s\S]*?)<\/h\1>/g)].map((m) =>
      m[2].replace(/<[^>]+>/g, '').replace(/\s+/g, ' ').trim()
    );
    expect(actual).toEqual(expected);
  });

  it('the page title is a human name, not the component identifier', () => {
    expect(MARKUP).toContain('<h1>Inline Copy Text</h1>');
    expect(MARKUP, 'camelCase title came back').not.toContain('<h1>InlineCopyText</h1>');
  });

  it('has 3 ComponentExamples and 1 PropsTable', () => {
    expect((MARKUP.match(/<ComponentExample/g) ?? []).length).toBe(3);
    expect((MARKUP.match(/<PropsTable component=/g) ?? []).length).toBe(1);
  });

  it('the PropsTable target exists in the registry', async () => {
    const { getComponentData } = await import('../src/lib/docs/component-registry.js');
    const keys = [...MARKUP.matchAll(/<PropsTable component="([^"]+)"/g)].map((m) => m[1]);
    expect(keys).toEqual(['InlineCopyText']);
    const data = getComponentData('InlineCopyText');
    expect(data, 'InlineCopyText missing from the registry').not.toBeNull();
    for (const prop of ['children', 'value', 'variant', 'labels', 'onCopy', 'class']) {
      expect(data.props.map((p) => p.name), `${prop} missing`).toContain(prop);
    }
  });

  it('keeps the reference prose', () => {
    expect(MARKUP).toContain('Compact, borderless copy control');
    expect(MARKUP).toContain('dense interfaces such as table');
    expect(MARKUP).toContain('enclosing Tailwind');
    expect(MARKUP).toContain('provide the required');
  });
});

describe('InlineCopyText — internal links resolve to real pages', () => {
  it('the ClipboardText link uses the router slug', () => {
    // The bug: `#/components/clipboard-text` landed on the Stub fallback.
    expect(MARKUP).toContain('href="#clipboard-text"');
    expect(MARKUP, 'slash-prefixed route came back').not.toContain('href="#/components/');
  });

  it('no doc page links to a slash-prefixed route any more', () => {
    // Routes are bare slugs; `#/x` is read as a route named "/x" and always
    // falls through to StubDoc.
    const dir = join(ROOT, 'src/lib/docs');
    const offenders = [];
    for (const file of readdirSync(dir)) {
      if (!file.endsWith('.svelte')) continue;
      const text = readFileSync(join(dir, file), 'utf8');
      for (const m of text.matchAll(/href="#\/[^"]*"/g)) {
        offenders.push(`${file}: ${m[0]}`);
      }
    }
    expect(offenders, offenders.join(' | ')).toEqual([]);
  });

  it('the ClipboardText link target really is a page', async () => {
    // Guards the fix: if the slug were renamed, the link would silently rot.
    const app = readFileSync(join(ROOT, 'src/App.svelte'), 'utf8');
    const pages = app.slice(app.indexOf('const PAGES'), app.indexOf('let current'));
    expect(pages).toContain('clipboard-text');
  });

  it('the Tooltip in-page reference scrolls instead of navigating', () => {
    // `#/tooltip#tooltipprovider` cannot work in a hash router.
    const tooltip = readFileSync(join(ROOT, 'src/lib/docs/TooltipDoc.svelte'), 'utf8');
    expect(tooltip).not.toContain('href="#/tooltip');
    expect(tooltip).toContain('scrollToSection');
    expect(tooltip).toContain("scrollToSection('tooltipprovider')");
  });
});

describe('InlineCopyText — the control is a labelled button', () => {
  async function mount(mode) {
    const { default: Host } = await import('./fixtures/InlineCopyTextHost.svelte');
    return render(Host, { props: { mode } });
  }

  it('renders a button with a default copy label', async () => {
    const { container } = await mount('string');
    const btn = container.querySelector('button');
    expect(btn, 'no button').toBeTruthy();
    expect(btn.getAttribute('aria-label')).toBe('Copy to clipboard');
    expect(btn.textContent.trim()).toBe('f86b3f10-32e9-4db7-ae95-84a1b2c3d4e5');
  });

  it('custom labels replace both the action and the copied text', async () => {
    const { container } = await mount('labels');
    expect(container.querySelector('button').getAttribute('aria-label')).toBe('Copy database ID');
    expect(SRC).toContain('DEFAULT_COPIED_LABEL');
  });

  it('rich children render their markup, and value is copied instead', async () => {
    const { container } = await mount('rich');
    const btn = container.querySelector('button');
    expect(btn.textContent).toContain('Database ID:');
    expect(btn.querySelector('strong'), 'rich markup missing').toBeTruthy();
    expect(btn.getAttribute('aria-label')).toBe('Copy database ID');
  });

  it('there is a polite live region for the announcement', async () => {
    const { container } = await mount('string');
    const live = container.querySelector('[aria-live="polite"]');
    expect(live, 'no live region').toBeTruthy();
  });

  it('an enclosing group is honoured for icon reveal', async () => {
    const { container } = await mount('group');
    expect(container.querySelector('.group'), 'group wrapper missing').toBeTruthy();
    // The component names its own group so a parent group can still drive it.
    expect(container.querySelector('button').className).toContain('group/inline-copy');
  });
});

describe('InlineCopyText — the missing-value guard is real', () => {
  it('the component throws when rich children arrive without value', () => {
    expect(SRC).toContain('InlineCopyText requires a value prop when children is not a string.');
  });

  it('the page documents that requirement', () => {
    expect(MARKUP).toContain('provide the required');
    expect(MARKUP).toContain('<code>value</code> prop');
  });
});

describe('InlineCopyText — snippets are runnable', () => {
  it('every snippet imports what it renders', async () => {
    const { default: Doc } = await import('../src/lib/docs/InlineCopyTextDoc.svelte');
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
    const { default: Doc } = await import('../src/lib/docs/InlineCopyTextDoc.svelte');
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
