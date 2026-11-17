import { describe, it, expect, afterEach } from 'vitest';
import { cleanup, render, fireEvent } from '@testing-library/svelte';
import { readFileSync } from 'node:fs';
import { join } from 'node:path';

/**
 * Sidebar audit.
 *
 * Reference: original/.../pages/components/sidebar.astro
 *            original/.../components/sidebar/*
 *
 * One real bug: the "Scroll to Item" snippet was not runnable at all. It showed
 * a bare `{#snippet nav()}` block ending in `<ScrollToItemDemo />`, using three
 * things the reader never got — `ScrollToItemDemo` (a component that only exists
 * inside this docs app), `items`, and `sidebar`. Copying it produced
 * "ScrollToItemDemo is not defined". Rewritten as a real two-file listing that
 * imports `useSidebar` and defines the item list; see the note on why it needs
 * two files below.
 *
 * One fidelity fix: the Transition Completion snippet printed
 * "Last change: {lastChange}" while the demo beside it printed
 * "Last completed change: …" with a `<strong>` around the value, and it
 * described its content as `…` where the demo renders a Header and a real menu.
 * Snippet now matches the demo.
 *
 * Measured in the browser and correct as documented:
 * - 14 ComponentExamples, 4 PropsTables, no overflow at 320/390/1280px, no
 *   console errors.
 * - Collapse toggle: aside 260 -> 57 -> 260 with data-state expanded/collapsed,
 *   trigger labelled "Collapse sidebar".
 * - Resize: drag the "Resize sidebar" handle moves the aside 280 -> 360.
 * - Peeking: hovering the collapsed rail sets data-state="peeking" and expands
 *   the content container to 260 while the rail stays 57.
 * - Right side: data-side="right", aside sits at x=970 with main at x=354.
 * - Loading: Sidebar.Loading renders role="status", aria-label="Loading", 14
 *   skeleton lines; the footer button swaps it for the real nav and back.
 * - Auto Scroll: expanding Compute grows the scroll area 538 -> 796 and scrolls
 *   it to 242.
 * - Transition Completion: "—" -> "closed" -> "opened" through
 *   onOpenChangeComplete.
 * - Scroll to Item: align="center" on item-13 moves it from y=465 to y=252 in a
 *   538px viewport; "First" and "Last" move scrollTop as well.
 * - Sliding Views: two views, inactive one inert + aria-hidden="true"; clicking
 *   "Zone settings" slides account from x=354 to x=95 and zone from 613 to 354.
 * - Mobile: below the breakpoint the sidebar is a `<nav aria-label="Navigation">`
 *   (not a dialog) that slides in from x=94 to x=354, aria-hidden flips, and the
 *   backdrop goes opacity 0 / pointer-events none -> 0.8 / auto. Escape reverses
 *   it. Full-screen mobile is 388px wide and keeps the backdrop hidden.
 *
 * Why "Scroll to Item" needs two files
 * ------------------------------------
 * Svelte reads context during component init, so a snippet defined in the same
 * file as its `<Sidebar.Provider>` closes over the wrong context and throws
 * "useSidebar must be used within a Sidebar.Provider". The snippet therefore
 * shows `ScrollToItemButtons.svelte` (the consumer) plus `App.svelte` (the
 * provider). tests/snippet-verify.test.js understands `// File: Name.svelte`
 * markers and renders the last part with the earlier ones written to disk.
 */
afterEach(cleanup);

const ROOT = process.cwd();
const DOC = readFileSync(join(ROOT, 'src/lib/docs/SidebarDoc.svelte'), 'utf8');
const MARKUP = DOC.slice(DOC.lastIndexOf('</script>') + '</script>'.length);
const CONTEXT = readFileSync(join(ROOT, 'src/lib/custom/sidebar-context.svelte.js'), 'utf8');

describe('Sidebar — page structure matches the reference', () => {
  it('keeps the reference heading sequence', () => {
    const expected = [
      'Installation', 'Barrel', 'Granular', 'Usage', 'Examples', 'Basic',
      'Toggle & Collapsed State', 'Loading', 'Resizable', 'Right Side',
      'Peeking', 'Auto Scroll', 'Transition Completion', 'Scroll to Item',
      'Sliding Views', 'Full Example', 'Mobile', 'Full-screen mobile',
      'API Reference', 'Sidebar', 'Sidebar.Provider', 'Sidebar.Content',
      'Sidebar.MenuButton', 'Sidebar.MenuSubButton',
    ];
    const actual = [...MARKUP.matchAll(/<h([234])[^>]*>([\s\S]*?)<\/h\1>/g)].map((m) =>
      m[2].replace(/<[^>]+>/g, '').replace(/&amp;/g, '&').replace(/\s+/g, ' ').trim()
    );
    expect(actual).toEqual(expected);
  });

  it('has 14 ComponentExamples', () => {
    expect((MARKUP.match(/<ComponentExample/g) ?? []).length).toBe(14);
  });

  it('every PropsTable target exists in the registry', async () => {
    const { getComponentData } = await import('../src/lib/docs/component-registry.js');
    const keys = [...MARKUP.matchAll(/<PropsTable component="([^"]+)"/g)].map((m) => m[1]);
    expect(keys.length).toBe(4);
    for (const key of keys) {
      expect(getComponentData(key), `${key} missing from the registry`).not.toBeNull();
    }
  });
});

describe('Sidebar — the Scroll to Item snippet runs', () => {
  const snippetOf = (name) => DOC.match(new RegExp('const ' + name + ' = `([\\s\\S]*?)`;'))[1];

  it('never references a demo-only component', () => {
    // `<ScrollToItemDemo />` only exists inside this docs app.
    expect(snippetOf('scrollToItemCode')).not.toContain('ScrollToItemDemo');
  });

  it('defines the pieces it uses', () => {
    const code = snippetOf('scrollToItemCode');
    expect(code).toContain('useSidebar');
    expect(code).toContain('Array.from({ length: 24 }');
    expect(code).toContain("scrollToItem('item-12'");
  });

  it('splits into two files so the context is available', () => {
    // One file cannot both provide the context and consume it.
    const code = snippetOf('scrollToItemCode');
    const files = [...code.matchAll(/^\/\/ File: (\S+)$/gm)].map((m) => m[1]);
    expect(files).toEqual(['ScrollToItemButtons.svelte', 'App.svelte']);
    expect(CONTEXT).toContain('useSidebar must be used within a Sidebar.Provider');
  });
});

describe('Sidebar — snippets show the demo, not a paraphrase', () => {
  const snippetOf = (name) => DOC.match(new RegExp('const ' + name + ' = `([\\s\\S]*?)`;'))[1];

  it('the Transition Completion snippet uses the demo copy', () => {
    const code = snippetOf('transitionCode');
    expect(code).toContain('Last completed change:');
    expect(code).toContain('text-kumo-strong');
    expect(code, 'stale shorter label').not.toContain('Last change:');
  });

  it('no snippet hides content behind an ellipsis placeholder', () => {
    // `…` compiles and renders as literal text, so it silently teaches nothing.
    for (const name of ['basicCode', 'toggleCode', 'loadingCode', 'resizableCode',
      'rightCode', 'peekingCode', 'autoScrollCode', 'transitionCode',
      'slidingViewsCode', 'mobileCode', 'fullScreenMobileCode']) {
      expect(snippetOf(name), `${name} still has a placeholder`).not.toContain('…');
    }
  });
});

describe('Sidebar — behaviour', () => {
  const settle = (ms = 200) => new Promise((r) => setTimeout(r, ms));

  async function mount(props = {}) {
    const { default: Host } = await import('./fixtures/SidebarHost.svelte');
    return render(Host, { props });
  }

  it('renders the desktop rail with the documented data attributes', async () => {
    const { container } = await mount();
    const aside = container.querySelector('aside[data-sidebar="sidebar"]');
    expect(aside, 'no aside[data-sidebar="sidebar"]').toBeTruthy();
    expect(aside.getAttribute('data-state')).toBe('expanded');
    expect(aside.getAttribute('data-collapsible')).toBe('icon');
    expect(aside.getAttribute('data-side')).toBe('left');
  });

  it('the trigger collapses and restores the sidebar', async () => {
    const { container } = await mount();
    const aside = container.querySelector('aside[data-sidebar="sidebar"]');
    const trigger = container.querySelector('[data-kumo-part="trigger"]');
    expect(trigger, 'no trigger').toBeTruthy();
    await fireEvent.click(trigger);
    await settle(400);
    expect(aside.getAttribute('data-state')).toBe('collapsed');
    await fireEvent.click(trigger);
    await settle(400);
    expect(aside.getAttribute('data-state')).toBe('expanded');
  });

  it('side="right" docks the rail on the trailing edge', async () => {
    const { container } = await mount({ side: 'right' });
    const aside = container.querySelector('aside[data-sidebar="sidebar"]');
    expect(aside.getAttribute('data-side')).toBe('right');
  });

  it('Sidebar.Loading is announced as a status region', async () => {
    const { container } = await mount({ loading: true });
    const loading = container.querySelector('[data-sidebar="loading"]');
    expect(loading, 'no loading block').toBeTruthy();
    expect(loading.getAttribute('role')).toBe('status');
    expect(loading.getAttribute('aria-label')).toBe('Loading');
  });

  it('menu buttons carry an accessible name', async () => {
    const { container } = await mount();
    // MenuButton renders an <a> when it has an href and a <button> otherwise.
    // The rail trigger is the only control allowed to have no visible text, so
    // exclude it by part and require a name from everything else.
    const items = [...container.querySelectorAll('a, button')].filter(
      (n) => n.getAttribute('data-kumo-part') !== 'trigger'
    );
    expect(items.length, 'no menu items rendered').toBeGreaterThan(0);
    for (const n of items) {
      expect(
        n.textContent.trim() || n.getAttribute('aria-label'),
        'menu item with no accessible name'
      ).toBeTruthy();
    }
  });
});

describe('Sidebar — snippets are runnable', () => {
  it('every snippet imports what it renders', async () => {
    const { default: Doc } = await import('../src/lib/docs/SidebarDoc.svelte');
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
      const local = [...code.matchAll(/import\s+([A-Z]\w*)\s+from/g)].map((m) => m[1]);
      const missing = used.filter((u) => !imported.includes(u) && !local.includes(u));
      if (missing.length) problems.push(`#${i}: missing import ${missing.join(', ')}`);
    }
    expect(problems, problems.join('; ')).toEqual([]);
  });

  it('no snippet uses a default import or React syntax', async () => {
    const { default: Doc } = await import('../src/lib/docs/SidebarDoc.svelte');
    const { container } = render(Doc);
    const blocks = [
      ...[...container.querySelectorAll('.component-example-code pre')].map((p) => p.textContent ?? ''),
      ...[...container.querySelectorAll('.snippet-block')].map((n) => n.textContent ?? ''),
    ];
    for (const code of blocks) {
      expect(code, 'default import').not.toMatch(/import\s+[A-Z]\w*\s+from\s+'@dxd\/kumo'/);
      expect(code, 'React syntax').not.toMatch(/\buseState\b|\bReact\.|className=/);
    }
  });
});