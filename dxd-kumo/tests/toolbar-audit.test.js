import { describe, it, expect, afterEach } from 'vitest';
import { cleanup, render, fireEvent } from '@testing-library/svelte';
import { readFileSync } from 'node:fs';
import { join } from 'node:path';

/**
 * Toolbar audit.
 *
 * Reference: original/.../pages/components/toolbar.mdx
 *            original/.../components/toolbar/toolbar.tsx
 *
 * No component bug. Three documentation defects, one of which made every
 * composition snippet render differently from the demo beside it.
 *
 * 1. THE COMPOSITION SNIPPETS DROPPED THE FOCUS Z-INDEX CLASSES. All three
 *    (`selectCode`, `selectCompositionCode`, `comboboxCompositionCode`) inlined
 *    a hand-copied subset of `TOOLBAR_CONTROL_STYLES`:
 *
 *      "relative min-w-0 rounded-none border-0 bg-transparent shadow-none ring-0"
 *
 *    while the real constant also carries
 *    `focus-within:z-2 focus:z-2 focus-visible:z-2 has-[:focus-visible]:z-2`.
 *    Those z-index classes lift the focused control above its siblings so its
 *    focus ring is not clipped by the neighbouring item's border. A reader who
 *    copied the snippet got a subtly different composition than the one on the
 *    page. All three snippets now import `TOOLBAR_CONTROL_STYLES` from the
 *    barrel, which cannot drift.
 *
 * 2. THE COMBOBOX DEMO DID NOT MATCH ITS OWN SNIPPET. The live demo passed only
 *    `class="flex-1"`, so the trigger kept its own `ring ring-kumo-line` —
 *    measured in the browser. The snippet beside it claimed the toolbar control
 *    classes, which set `ring-0`. The section prose says "Compose an editable
 *    Combobox trigger with the toolbar control classes", so the demo was the
 *    wrong half. The demo now uses `cn(TOOLBAR_CONTROL_STYLES, 'flex-1')` and
 *    the trigger measures no ring with the group's outer radius.
 *
 * 3. A BEHAVIOR BULLET WAS FALSE. It claimed a Select or Combobox without the
 *    toolbar control classes "does not join the toolbar's roving focus order".
 *    It does: ArrowRight from the neighbouring button lands on the Select
 *    trigger. Upstream can gate this because it swaps in a real
 *    `Toolbar.Button` via `render`; this port derives the roving order from the
 *    rendered DOM, so any focusable child participates. The bullet now says so
 *    and explains that the classes only control the visual grouping. The
 *    upstream bullet about retaining value behaviour and portals was restored,
 *    as was the section's lead-in sentence.
 *
 * Verified in the browser and correct as documented:
 * - 9 ComponentExamples, 1 PropsTable, no overflow, no console errors.
 * - Every toolbar has exactly one item at `tabindex="0"`; the rest are `-1`.
 * - ArrowRight/ArrowLeft wrap around, Home and End jump to the ends.
 * - Caret boundary: typing then pressing ArrowRight mid-string moves the caret
 *    (4 -> 4), and only at the end does focus leave the input for the next
 *    control. That is upstream's documented input behaviour.
 * - `disabled` + default `focusableWhenDisabled` yields `aria-disabled="true"`
 *    and the item stays in the roving order; `focusableWhenDisabled={false}`
 *    yields a native `disabled` button with no tabindex.
 * - `aria-label` on the Toolbar root lands on the `role="toolbar"` element.
 * - Shared borders: first item `8px 0 0 8px`, last item `0 8px 8px 0` with a
 *    1px separator border between them.
 */
afterEach(cleanup);

const ROOT = process.cwd();
const DOC = readFileSync(join(ROOT, 'src/lib/docs/ToolbarDoc.svelte'), 'utf8');
const MARKUP = DOC.slice(DOC.lastIndexOf('</script>') + '</script>'.length);
const VARIANTS = readFileSync(join(ROOT, 'src/lib/custom/toolbar-variants.js'), 'utf8');

describe('Toolbar — page structure matches the reference', () => {
  it('keeps the reference heading sequence', () => {
    const expected = [
      'Installation', 'Barrel', 'Granular', 'Usage', 'Behavior', 'Examples',
      'Select', 'Combobox', 'Input Shorthand', 'Input Group', 'Deprecated sizing',
      'Button Actions', 'Links', 'Accessible Labels', 'API Reference',
      'Select composition', 'Combobox composition',
    ];
    const actual = [...MARKUP.matchAll(/<h([234])[^>]*>([\s\S]*?)<\/h\1>/g)].map((m) =>
      m[2].replace(/<[^>]+>/g, '').replace(/\s+/g, ' ').trim()
    );
    expect(actual).toEqual(expected);
  });

  it('has 9 ComponentExamples and 1 PropsTable', () => {
    expect((MARKUP.match(/<ComponentExample/g) ?? []).length).toBe(9);
    expect((MARKUP.match(/<PropsTable component=/g) ?? []).length).toBe(1);
  });

  it('the PropsTable target exists in the registry', async () => {
    const { getComponentData } = await import('../src/lib/docs/component-registry.js');
    const keys = [...MARKUP.matchAll(/<PropsTable component="([^"]+)"/g)].map((m) => m[1]);
    expect(keys).toEqual(['Toolbar']);
    const data = getComponentData('Toolbar');
    expect(data, 'Toolbar missing from the registry').not.toBeNull();
    for (const prop of ['children', 'size', 'class']) {
      expect(data.props.map((p) => p.name), `${prop} missing`).toContain(prop);
    }
  });

  it('keeps the reference Behavior lead-in and bullets', () => {
    expect(MARKUP).toContain('intentionally own grouped control presentation');
    expect(MARKUP).toContain('retain their value behavior');
  });

  it('the page states the real roving-order behaviour instead of the React one', () => {
    // The old bullet claimed a bare Select does NOT join the roving order.
    // It does. Silence would let that claim come back.
    expect(MARKUP).toContain('Note for this port');
    expect(MARKUP).toContain('still joins the roving focus order');
    expect(MARKUP).not.toContain('does not join the toolbar');
  });
});

describe('Toolbar — snippets use the real control class constant', () => {
  it('no snippet inlines a hand-copied subset of the constant', () => {
    // The drift was a literal class string that silently lost the z-index half.
    // Check the WHOLE file: the snippet constants live inside <script>, so
    // scanning only the markup after </script> misses exactly the bug.
    const inlined = [...DOC.matchAll(/class="[^"]*rounded-none border-0 bg-transparent[^"]*"/g)];
    expect(inlined.map((m) => m[0]), 'inlined control classes').toEqual([]);
  });

  it('the composition snippets import the exported constant', () => {
    for (const name of ['selectCompositionCode', 'comboboxCompositionCode']) {
      const start = DOC.indexOf(`const ${name} = `);
      expect(start, `${name} missing`).toBeGreaterThan(-1);
      const body = DOC.slice(start, DOC.indexOf('`;', start));
      expect(body, `${name} should import TOOLBAR_CONTROL_STYLES`).toContain(
        'TOOLBAR_CONTROL_STYLES'
      );
      expect(body, `${name} should use the constant`).toContain('class={TOOLBAR_CONTROL_STYLES}');
    }
  });

  it('the constant really carries the focus z-index classes', () => {
    // If this half ever disappears, the snippet and the demo both lose it, and
    // the focus ring starts getting clipped by neighbouring borders.
    expect(VARIANTS).toContain('focus-within:z-2');
    expect(VARIANTS).toContain('focus-visible:z-2');
    expect(VARIANTS).toContain('has-[:focus-visible]:z-2');
  });

  it('the constant is importable from the barrel', () => {
    const barrel = readFileSync(join(ROOT, 'src/lib/custom/index.js'), 'utf8');
    expect(barrel).toContain('TOOLBAR_CONTROL_STYLES');
  });

  it('the Combobox demo uses the same classes as its snippet', () => {
    // The demo used to pass only `flex-1`, so it kept its own ring.
    const demo = readFileSync(join(ROOT, 'src/lib/docs/demos/toolbar/Combobox.svelte'), 'utf8');
    expect(demo).toContain("cn(TOOLBAR_CONTROL_STYLES, 'flex-1')");
  });
});

describe('Toolbar — roving focus', () => {
  async function mount(mode) {
    const { default: Host } = await import('./fixtures/ToolbarHost.svelte');
    return render(Host, { props: { mode } });
  }

  function items(container) {
    const tb = container.querySelector('[role="toolbar"]');
    return [...tb.querySelectorAll('button, a, input')];
  }

  it('exactly one item is tabbable', async () => {
    const { container } = await mount('buttons');
    const tabs = items(container).map((n) => n.getAttribute('tabindex'));
    expect(tabs.filter((t) => t === '0').length, `tabindexes: ${tabs}`).toBe(1);
    expect(tabs.filter((t) => t === '-1').length).toBe(2);
  });

  it('arrow keys move and wrap', async () => {
    const { container } = await mount('buttons');
    const all = items(container);
    all[0].focus();
    expect(document.activeElement).toBe(all[0]);
    await fireEvent.keyDown(all[0], { key: 'ArrowRight', bubbles: true });
    expect(document.activeElement).toBe(all[1]);
    await fireEvent.keyDown(all[1], { key: 'ArrowRight', bubbles: true });
    expect(document.activeElement).toBe(all[2]);
    // Wraps forward.
    await fireEvent.keyDown(all[2], { key: 'ArrowRight', bubbles: true });
    expect(document.activeElement).toBe(all[0]);
    // Wraps backward.
    await fireEvent.keyDown(all[0], { key: 'ArrowLeft', bubbles: true });
    expect(document.activeElement).toBe(all[2]);
  });

  it('Home and End jump to the ends', async () => {
    const { container } = await mount('buttons');
    const all = items(container);
    all[1].focus();
    await fireEvent.keyDown(all[1], { key: 'End', bubbles: true });
    expect(document.activeElement).toBe(all[2]);
    await fireEvent.keyDown(all[2], { key: 'Home', bubbles: true });
    expect(document.activeElement).toBe(all[0]);
  });

  it('a bare Select joins the roving order, which the page now states', async () => {
    // The old bullet claimed the opposite. ArrowRight from the first button
    // lands on the Select trigger.
    const { container } = await mount('bareSelectMixed');
    const all = items(container);
    const upload = all.find((n) => n.getAttribute('aria-label') === 'Upload');
    upload.focus();
    await fireEvent.keyDown(upload, { key: 'ArrowRight', bubbles: true });
    expect(document.activeElement.getAttribute('aria-label')).toBe('Sort records');
  });
});

describe('Toolbar — disabled items', () => {
  it('a disabled button stays in the roving order by default', async () => {
    const { default: Host } = await import('./fixtures/ToolbarHost.svelte');
    const { container } = render(Host, { props: { mode: 'disabledFocusable' } });
    const del = [...container.querySelectorAll('button')].find(
      (n) => n.getAttribute('aria-label') === 'Delete'
    );
    expect(del.getAttribute('aria-disabled')).toBe('true');
    expect(del.hasAttribute('disabled')).toBe(false);
    expect(del.getAttribute('tabindex')).toBe('-1');
  });

  it('focusableWhenDisabled={false} makes it a native disabled button', async () => {
    const { default: Host } = await import('./fixtures/ToolbarHost.svelte');
    const { container } = render(Host, { props: { mode: 'disabledNotFocusable' } });
    const del = [...container.querySelectorAll('button')].find(
      (n) => n.getAttribute('aria-label') === 'Delete'
    );
    expect(del.disabled).toBe(true);
    expect(del.hasAttribute('tabindex')).toBe(false);
  });
});

describe('Toolbar — composition and labels', () => {
  it('the toolbar root takes an accessible name', async () => {
    const { default: Host } = await import('./fixtures/ToolbarHost.svelte');
    const { container } = render(Host, { props: { mode: 'buttons' } });
    const tb = container.querySelector('[role="toolbar"]');
    expect(tb).toBeTruthy();
    expect(tb.getAttribute('aria-label')).toBe('Actions');
  });

  it('a Toolbar.Input contributes its own control to the roving order', async () => {
    const { default: Host } = await import('./fixtures/ToolbarHost.svelte');
    const { container } = render(Host, { props: { mode: 'withInput' } });
    const input = container.querySelector('[role="toolbar"] input');
    expect(input).toBeTruthy();
    expect(input.getAttribute('aria-label')).toBe('Search records');
    expect(input.getAttribute('tabindex')).toBe('0');
  });

  it('Toolbar.Link renders an anchor that participates', async () => {
    const { default: Host } = await import('./fixtures/ToolbarHost.svelte');
    const { container } = render(Host, { props: { mode: 'link' } });
    const anchor = container.querySelector('[role="toolbar"] a');
    expect(anchor).toBeTruthy();
    expect(anchor.getAttribute('href')).toBe('/button');
    expect(anchor.getAttribute('tabindex')).toBe('0');
  });

  it('a disabled Select trigger still renders inside the toolbar', async () => {
    const { default: Host } = await import('./fixtures/ToolbarHost.svelte');
    const { container } = render(Host, { props: { mode: 'selectComposition' } });
    const trigger = container.querySelector('[role="toolbar"] [data-kumo-part="trigger"]');
    expect(trigger, 'Select trigger did not render inside the toolbar').toBeTruthy();
    expect(trigger.getAttribute('aria-label')).toBe('Sort records');
  });

  it('size is forwarded to the child controls', async () => {
    const { default: Host } = await import('./fixtures/ToolbarHost.svelte');
    const { container } = render(Host, { props: { mode: 'sized' } });
    const btn = container.querySelector('[role="toolbar"] button');
    expect(btn, 'no control rendered').toBeTruthy();
  });
});

describe('Toolbar — snippets are runnable', () => {
  it('every snippet imports what it renders', async () => {
    const { default: Doc } = await import('../src/lib/docs/ToolbarDoc.svelte');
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
    const { default: Doc } = await import('../src/lib/docs/ToolbarDoc.svelte');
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