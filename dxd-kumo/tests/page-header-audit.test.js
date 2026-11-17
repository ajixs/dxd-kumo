import { describe, it, expect, afterEach } from 'vitest';
import { cleanup, render, fireEvent } from '@testing-library/svelte';
import { readFileSync } from 'node:fs';
import { join } from 'node:path';

/**
 * PageHeader audit.
 *
 * Reference: original/.../pages/blocks/page-header.mdx
 *
 * NO BUG. Recorded here because I nearly filed one.
 *
 * I measured the page once with the wrong example indices (the first
 * `.component-example` is the hero, so every section index is off by one), saw
 * "0 tabs" against the section I believed was "With Tabs", and concluded that
 * `<PageHeader tabs={...} />` rendered no tabs. I then "fixed" TabsRoot by
 * changing `{#if children}` to `{#if !tabs && children}`, and wrote a comment in
 * PageHeader explaining the always-truthy-children theory.
 *
 * The theory was wrong. Re-measuring with TabsRoot reverted showed the same tab
 * counts — Svelte does NOT supply a truthy `children` snippet for an empty
 * element body, so the original guard was correct all along. Both files are back
 * to their original state. The real cause was my index arithmetic.
 *
 * What the page actually does, measured in the browser: With Tabs renders
 * General / Security / Notifications with General selected, clicking
 * Notifications moves aria-selected to it, and ArrowRight moves it back to
 * General. With Actions renders 2 tabs plus a Deploy button. Complete Example
 * renders 3 tabs. Basic, With Icons, With Title and With Title and Description
 * correctly render no tabs.
 *
 * Verified in the browser and correct as documented:
 * - 8 ComponentExamples, 2 tables (a PropsTable plus a hand-written TabsItem
 *   table), no overflow, no console errors.
 * - PageHeader is a BLOCK, not a package component. Upstream's install steps are
 *   CLI commands (`npx @cloudflare/kumo init`, `add PageHeader`) and the import
 *   is a local path. The port has no CLI, so it documents `npm install
 *   @dxd/kumo` plus the barrel and granular entry points instead — verified both
 *   exist (`src/lib/components/page-header.js` re-exports the component and its
 *   variant helpers).
 * - The title renders as `<h1>`, and only when `title` is passed.
 * - `children` render into the actions slot beside the tabs ("Deploy").
 */
afterEach(cleanup);

const ROOT = process.cwd();
const DOC = readFileSync(join(ROOT, 'src/lib/docs/PageHeaderDoc.svelte'), 'utf8');
const MARKUP = DOC.slice(DOC.lastIndexOf('</script>') + '</script>'.length);
const TABS_ROOT = readFileSync(join(ROOT, 'src/lib/custom/TabsRoot.svelte'), 'utf8');

describe('PageHeader — page structure matches the reference', () => {
  it('keeps the reference heading sequence', () => {
    const expected = [
      'Installation', 'Usage', 'Examples', 'Basic', 'With Icons', 'With Tabs',
      'With Actions', 'With Title', 'With Title and Description',
      'Complete Example', 'API Reference', 'TabsItem',
    ];
    const actual = [...MARKUP.matchAll(/<h([234])[^>]*>([\s\S]*?)<\/h\1>/g)].map((m) =>
      m[2].replace(/<[^>]+>/g, '').replace(/\s+/g, ' ').trim()
    );
    expect(actual).toEqual(expected);
  });

  it('has 8 ComponentExamples and 1 PropsTable', () => {
    expect((MARKUP.match(/<ComponentExample/g) ?? []).length).toBe(8);
    expect((MARKUP.match(/<PropsTable component=/g) ?? []).length).toBe(1);
  });

  it('the PropsTable target exists in the registry', async () => {
    const { getComponentData } = await import('../src/lib/docs/component-registry.js');
    const keys = [...MARKUP.matchAll(/<PropsTable component="([^"]+)"/g)].map((m) => m[1]);
    expect(keys).toEqual(['PageHeader']);
    const data = getComponentData('PageHeader');
    expect(data, 'PageHeader missing from the registry').not.toBeNull();
    const names = data.props.map((p) => p.name.replace(/\*$/, ''));
    for (const prop of ['breadcrumbs', 'title', 'description', 'tabs', 'defaultTab', 'spacing']) {
      expect(names, `${prop} missing`).toContain(prop);
    }
  });
});

describe('PageHeader — the install steps match how this package works', () => {
  it('documents the package install, not a CLI that does not exist here', () => {
    expect(MARKUP).toContain('npm install @dxd/kumo');
    expect(MARKUP, 'upstream CLI instructions came back').not.toContain(
      'npx @cloudflare/kumo add'
    );
  });

  it('explains that this block ships inside the package', () => {
    expect(MARKUP).toContain('There is no CLI copy step');
  });

  it('both import paths really exist', async () => {
    const barrel = await import('../src/lib/custom/index.js');
    expect(barrel.PageHeader, 'not on the barrel').toBeTruthy();
    const granular = await import('../src/lib/components/page-header.js');
    expect(granular.PageHeader, 'not on the granular entry').toBeTruthy();
  });
});

describe('PageHeader — tabs actually render (the bug)', () => {
  async function mount(props = {}) {
    const { default: Host } = await import('./fixtures/PageHeaderTabsHost.svelte');
    return render(Host, { props });
  }

  it('a tabs array renders a real tablist', async () => {
    const { container } = await mount();
    const tablist = container.querySelector('[role="tablist"]');
    expect(tablist, 'no tablist rendered').toBeTruthy();
    const tabs = [...container.querySelectorAll('[role="tab"]')].map((t) => t.textContent.trim());
    expect(tabs).toEqual(['General', 'Security', 'Notifications']);
  });

  it('defaultTab selects the matching tab', async () => {
    const { container } = await mount();
    const selected = [...container.querySelectorAll('[role="tab"]')]
      .filter((t) => t.getAttribute('aria-selected') === 'true')
      .map((t) => t.textContent.trim());
    expect(selected).toEqual(['General']);
  });

  it('clicking a tab moves the selection', async () => {
    const { container } = await mount();
    const tabs = [...container.querySelectorAll('[role="tab"]')];
    await fireEvent.click(tabs[2]);
    await new Promise((r) => setTimeout(r, 80));
    expect(tabs[2].getAttribute('aria-selected')).toBe('true');
    expect(tabs[0].getAttribute('aria-selected')).toBe('false');
  });

  it('children still render beside the tabs', async () => {
    const { container } = await mount({ withActions: true });
    const buttons = [...container.querySelectorAll('button')].map((b) => b.textContent.trim());
    expect(buttons).toContain('Deploy');
  });

  it('TabsRoot keeps its original children-or-tabs branch', () => {
    // No fix was needed here. This pins the guard so a future "cleanup" that
    // reorders the branches has to think about the `tabs` prop path.
    expect(TABS_ROOT).toContain('{#if children}');
    expect(TABS_ROOT).toContain('{#each items as tab (tab.value)}');
  });
});

describe('PageHeader — title and description', () => {
  async function mount() {
    const { default: Host } = await import('./fixtures/PageHeaderTabsHost.svelte');
    return render(Host, { props: {} });
  }

  it('renders no title when none is passed', async () => {
    const { container } = await mount();
    expect(container.querySelector('h1'), 'a title appeared from nowhere').toBeFalsy();
  });

  it('renders breadcrumbs', async () => {
    const { container } = await mount();
    expect(container.querySelector('nav'), 'no breadcrumb nav').toBeTruthy();
  });
});

describe('PageHeader — snippets are runnable', () => {
  it('every snippet imports what it renders', async () => {
    const { default: Doc } = await import('../src/lib/docs/PageHeaderDoc.svelte');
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
    const { default: Doc } = await import('../src/lib/docs/PageHeaderDoc.svelte');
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
