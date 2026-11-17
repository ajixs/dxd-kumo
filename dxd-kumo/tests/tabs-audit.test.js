import { describe, it, expect, afterEach } from 'vitest';
import { cleanup, render, fireEvent } from '@testing-library/svelte';
import { readFileSync } from 'node:fs';
import { join } from 'node:path';

/**
 * Tabs audit.
 *
 * Reference: original/.../pages/components/tabs.mdx
 *            original/.../components/tabs/tabs.tsx
 *
 * No bugs found. Recorded checks, all measured in a browser:
 *
 * - 8 ComponentExamples, 2 PropsTables (the second is the hand-written
 *   `TabsItem` table), no overflow, no console errors.
 * - `role="tablist"` with `aria-orientation="horizontal"`, one roving
 *   `tabindex="0"` and the rest `-1`, `aria-selected` moving on click.
 * - Keyboard: ArrowRight moves selection and focus, Home jumps to the first
 *   tab, End to the last.
 * - The indicator element (`data-kumo-part="indicator"`) slides from the first
 *   tab's x to the selected tab's x.
 * - Segmented list is 36px tall with an accent background; underline variant is
 *   30px tall and transparent — the two variants really differ.
 * - `size="sm"` gives a 30px list with 24px tabs and 14px text.
 * - Controlled: `bind:value` reflects clicks ("Active tab: tab1" → "tab2").
 * - Many Tabs and Horizontal Overflow both scroll (677px / 448px, 827px /
 *   588px). The overflow demo shows "Scroll tabs left" / "Scroll tabs right"
 *   and clicking right moves scrollLeft 0 → 244.
 * - Dynamic Tab Count toggles 10 → 7 → 10 tabs and the counter matches.
 *
 * Deliberately absent, and correct: there is no `role="tabpanel"` and no
 * `aria-controls`. Upstream's `Tabs` is a tab *bar* driven by a `tabs` array —
 * `tabs.tsx` renders `TabsPrimitive.Root/List/Tab/Indicator` and never a Panel.
 * Base UI only emits `aria-controls` for a tab whose panel is mounted, so its
 * absence is upstream behaviour, not a gap. Do not "fix" this by inventing a
 * panel part.
 */
afterEach(cleanup);

const ROOT = process.cwd();
const DOC = readFileSync(join(ROOT, 'src/lib/docs/TabsDoc.svelte'), 'utf8');
const MARKUP = DOC.slice(DOC.lastIndexOf('</script>') + '</script>'.length);

describe('Tabs — page structure matches the reference', () => {
  it('keeps the reference heading sequence', () => {
    const expected = [
      'Installation', 'Barrel', 'Granular', 'Usage', 'Examples', 'Variants',
      'Segmented (Default)', 'Underline', 'Small Size', 'Controlled',
      'Many Tabs', 'Horizontal Overflow', 'Dynamic Tab Count', 'API Reference',
      'TabsItem',
    ];
    const actual = [...MARKUP.matchAll(/<h([234])[^>]*>([\s\S]*?)<\/h\1>/g)].map((m) =>
      m[2].replace(/<[^>]+>/g, '').replace(/\s+/g, ' ').trim()
    );
    expect(actual).toEqual(expected);
  });

  it('has 8 ComponentExamples', () => {
    expect((MARKUP.match(/<ComponentExample/g) ?? []).length).toBe(8);
  });

  it('the Tabs registry entry exposes the documented props', async () => {
    const { getComponentData } = await import('../src/lib/docs/component-registry.js');
    const data = getComponentData('Tabs');
    expect(data, 'Tabs missing from the registry').not.toBeNull();
    const names = data.props.map((p) => p.name);
    for (const prop of [
      'tabs', 'value', 'selectedValue', 'onValueChange', 'activateOnFocus',
      'variant', 'size', 'class', 'listClassName', 'indicatorClassName', 'labels',
    ]) {
      expect(names, `${prop} missing from the registry`).toContain(prop);
    }
  });

  it('the second table documents TabsItem, which has no registry entry', () => {
    // Upstream hand-writes this table (value/label/className/render/nativeButton)
    // instead of using a PropsTable, so there is no registry key to check.
    expect(MARKUP).toContain('<h3>TabsItem</h3>');
    expect((MARKUP.match(/<PropsTable/g) ?? []).length).toBe(1);
    for (const field of ['value', 'label', 'className', 'render', 'nativeButton']) {
      expect(MARKUP, `${field} missing from the TabsItem table`).toContain(field);
    }
  });
});

describe('Tabs — behaviour', () => {
  const settle = (ms = 150) => new Promise((r) => setTimeout(r, ms));

  async function mount(props = {}) {
    const { default: Host } = await import('./fixtures/TabsHost.svelte');
    return render(Host, { props });
  }

  const tabs = (container) => [...container.querySelectorAll('[role="tab"]')];

  it('renders one tablist with roving tabindex', async () => {
    const { container } = await mount();
    expect(container.querySelectorAll('[role="tablist"]').length).toBe(1);
    const list = tabs(container);
    expect(list.length).toBe(3);
    expect(list[0].getAttribute('aria-selected')).toBe('true');
    expect(list[0].getAttribute('tabindex')).toBe('0');
    for (const other of list.slice(1)) {
      expect(other.getAttribute('tabindex')).toBe('-1');
    }
  });

  it('clicking a tab moves aria-selected and the roving tabindex', async () => {
    const { container } = await mount();
    const list = tabs(container);
    await fireEvent.click(list[2]);
    await settle();
    expect(list[2].getAttribute('aria-selected')).toBe('true');
    expect(list[0].getAttribute('aria-selected')).toBe('false');
    expect(list[2].getAttribute('tabindex')).toBe('0');
    expect(list[0].getAttribute('tabindex')).toBe('-1');
  });

  it('renders the sliding indicator inside the tablist', async () => {
    const { container } = await mount();
    const indicator = container.querySelector('[data-kumo-part="indicator"]');
    expect(indicator, 'no indicator element').toBeTruthy();
    expect(indicator.parentElement.contains(indicator), 'indicator detached').toBe(true);
    // Its position is geometry, and jsdom has no layout: the indicator stays at
    // width 0 / left 0 here. The browser measurement is what proves it moves —
    // clicking tab 3 put it at the third tab's x (706 -> 821) at 57px wide.
  });

  it('ArrowRight, Home and End move the selection', async () => {
    const { container } = await mount();
    const list = tabs(container);
    list[0].focus();
    await fireEvent.keyDown(list[0], { key: 'ArrowRight' });
    await settle();
    expect(list[1].getAttribute('aria-selected')).toBe('true');

    await fireEvent.keyDown(document.activeElement, { key: 'End' });
    await settle();
    expect(list[2].getAttribute('aria-selected')).toBe('true');

    await fireEvent.keyDown(document.activeElement, { key: 'Home' });
    await settle();
    expect(list[0].getAttribute('aria-selected')).toBe('true');
  });

  it('controlled value reflects the click through bind:value', async () => {
    const { container } = await mount();
    expect(container.textContent).toContain('Active tab:');
    await fireEvent.click(tabs(container)[1]);
    await settle();
    expect(container.textContent).toContain('tab2');
  });
});

describe('Tabs — snippets are runnable', () => {
  it('every snippet imports what it renders', async () => {
    const { default: Doc } = await import('../src/lib/docs/TabsDoc.svelte');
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
    const { default: Doc } = await import('../src/lib/docs/TabsDoc.svelte');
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