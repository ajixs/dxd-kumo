import { describe, it, expect, afterEach } from 'vitest';
import { cleanup, render, fireEvent } from '@testing-library/svelte';
import { readFileSync } from 'node:fs';
import { join } from 'node:path';

/**
 * Combobox audit.
 *
 * Reference: original/.../pages/components/combobox.mdx
 *            original/.../components/combobox/combobox.tsx
 *
 * Three real bugs, all in `Combobox.TriggerMultipleWithInput` (the multi-select
 * trigger with inline search). Found by driving the "Multiple" demo in a browser:
 *
 * 1. Clicking the inline input did nothing. `aria-expanded` stayed "false", the
 *    popup never mounted. bits-ui does not open its popup on input click, and
 *    `TriggerInput` already worked around that with an `onclick` that calls the
 *    root's `setOpen(true)`; the multiple trigger never got the same bridge. The
 *    only way to open the list was ArrowDown.
 *
 * 2. Typing never filtered. The typed value reached the DOM input but the port's
 *    own query state (which drives `filterItems`) was never updated, so a search
 *    for "zzz" still listed all 20 bots. Same root cause: `TriggerInput` bridges
 *    `oninput` to `ctx.setInputValue`, the multiple trigger did not.
 *
 * 3. After picking an item the query stuck. The list stayed filtered to the one
 *    match while the popup stayed open, so the user was trapped on a single-item
 *    list until they closed and reopened. Base UI clears the query on item press
 *    in multiple mode (`input-clear` with `isItemPress`).
 *
 * Verified in the browser after the fix: click opens (8 options), typing "dis"
 * filters to Discordbot, picking adds a chip, the query clears, the full list of
 * 8 returns, the popup stays open, and removing the chip drops to 0.
 *
 * Single-select was re-checked for regressions at the same time: click opens,
 * "ban" filters to Banana, picking closes and shows the label, reopening resets
 * to the full list, and the clear button empties the input.
 *
 * Note on the fix shape: controlling bits-ui's `inputValue` from the port looked
 * tidier but broke single-select, where bits-ui is the one that fills in the
 * selected label — the input went blank after selecting. The clear therefore
 * writes through the native value setter plus a real `input` event, which is the
 * only thing bits-ui's own state listens to.
 */
afterEach(cleanup);

const ROOT = process.cwd();
const DOC = readFileSync(join(ROOT, 'src/lib/docs/ComboboxDoc.svelte'), 'utf8');
const MARKUP = DOC.slice(DOC.lastIndexOf('</script>') + '</script>'.length);

const MULTI = readFileSync(
  join(ROOT, 'src/lib/custom/ComboboxTriggerMultipleWithInput.svelte'),
  'utf8'
);
const ROOT_SRC = readFileSync(join(ROOT, 'src/lib/custom/Combobox.svelte'), 'utf8');

describe('Combobox — page structure matches the reference', () => {
  it('keeps the reference heading sequence', () => {
    const expected = [
      'Installation', 'Barrel', 'Granular', 'Usage', 'Examples', 'Sizes',
      'Searchable Item (Inside)', 'Searchable Select with Placeholder',
      'Object Item Collections', 'Custom Trigger', 'Grouped', 'Multiple',
      'With Field', 'Disabled', 'Disabled Items', 'Error State', 'Filtering',
      // "Object Item Collections" really does appear twice upstream: once as an
      // example, once as the Filtering follow-up. Not a port duplication.
      'Object Item Collections', 'Customizing Dropdown Height',
      'API Reference', 'Combobox', 'Combobox.Content', 'Combobox.Item',
      'Additional Sub-components',
    ];
    const actual = [...MARKUP.matchAll(/<h([234])[^>]*>([\s\S]*?)<\/h\1>/g)].map((m) =>
      m[2].replace(/<[^>]+>/g, '').replace(/\s+/g, ' ').trim()
    );
    expect(actual).toEqual(expected);
  });

  it('has 13 ComponentExamples', () => {
    expect((MARKUP.match(/<ComponentExample/g) ?? []).length).toBe(13);
  });

  it('every PropsTable target exists in the registry', async () => {
    const { getComponentData } = await import('../src/lib/docs/component-registry.js');
    const keys = [...MARKUP.matchAll(/<PropsTable component="([^"]+)"/g)].map((m) => m[1]);
    expect(keys.length).toBe(3);
    for (const key of keys) {
      expect(getComponentData(key), `${key} missing from the registry`).not.toBeNull();
    }
  });
});

describe('Combobox — popup placement stability', () => {
  it('chooses the side from anchor space before measuring popup height', () => {
    const src = readFileSync(join(ROOT, 'src/lib/custom/ComboboxContent.svelte'), 'utf8');
    expect(src).toContain('const spaceBelow =');
    expect(src).toContain('const spaceAbove =');
    expect(src).toContain('const availableHeight = Math.max(120, placedAbove ? spaceAbove : spaceBelow)');
  });
});

describe('Combobox — the multi-select input is wired like the single one', () => {
  it('opens the popup when the input is clicked', () => {
    // The bug: no bridge at all, so a click left aria-expanded at "false".
    expect(MULTI, 'no onclick bridge on the inline input').toMatch(
      /onclick=\{handleInputClick\}/
    );
    expect(MULTI).toContain('ctx.setOpen?.(true)');
  });

  it('reports the typed query so the list can filter', () => {
    expect(MULTI, 'no oninput bridge on the inline input').toMatch(
      /oninput=\{handleInput\}/
    );
    expect(MULTI).toContain('ctx.setInputValue?.(');
  });

  it('both inputs in the part carry the bridges (inputSide top and right)', () => {
    // The part renders its input in one of two places depending on `inputSide`.
    const occurrences = MULTI.match(/onclick=\{handleInputClick\}/g) ?? [];
    expect(occurrences.length, 'a branch is missing the bridges').toBe(2);
  });

  it('clears the query after a multiple selection', () => {
    // Without this the list stays filtered to the picked item while the popup is open.
    expect(ROOT_SRC).toContain("document.querySelector('[data-kumo-part=\"trigger-multiple\"] input')");
    expect(ROOT_SRC, 'must dispatch a real input event').toContain(
      "new Event('input', { bubbles: true })"
    );
  });
});

describe('Combobox — behaviour', () => {
  const settle = () => new Promise((r) => setTimeout(r, 120));

  async function mount(mode) {
    const { default: Host } = await import('./fixtures/ComboboxHost.svelte');
    const changes = [];
    const utils = render(Host, {
      props: { mode, onValueChange: (v) => changes.push(v) },
    });
    return { ...utils, changes };
  }

  const optionTexts = () =>
    [...document.querySelectorAll('[role="option"]')].map((o) => o.textContent.trim());

  function clickItem(el) {
    for (const type of ['pointerdown', 'pointerup']) {
      el.dispatchEvent(
        new PointerEvent(type, { bubbles: true, cancelable: true, clientX: 5, clientY: 5 })
      );
    }
  }

  it('single: clicking the input opens the listbox', async () => {
    const { container } = await mount('single');
    const input = container.querySelector('[data-kumo-part="trigger-input"] input');
    expect(input.getAttribute('aria-expanded')).toBe('false');
    await fireEvent.click(input);
    await settle();
    expect(document.querySelector('[role="listbox"]'), 'listbox did not open').toBeTruthy();
    expect(optionTexts().length).toBe(5);
  });

  it('single: selecting an option reports the value and closes', async () => {
    const { container, changes } = await mount('single');
    const input = container.querySelector('[data-kumo-part="trigger-input"] input');
    await fireEvent.click(input);
    await settle();
    const banana = [...document.querySelectorAll('[role="option"]')].find(
      (o) => o.textContent.trim() === 'Banana'
    );
    clickItem(banana);
    await settle();
    expect(changes).toContain('Banana');
    expect(document.querySelector('[role="listbox"]')).toBeFalsy();
  });

  it('multiple: clicking the inline input opens the listbox', async () => {
    const { container } = await mount('multiple');
    const input = container.querySelector('[data-kumo-part="trigger-multiple"] input');
    expect(input, 'no inline input').toBeTruthy();
    await fireEvent.click(input);
    await settle();
    expect(document.querySelector('[role="listbox"]'), 'listbox did not open').toBeTruthy();
    expect(optionTexts().length).toBe(5);
  });

  it('multiple: inline input has no browser outline and uses the shared focus ring', async () => {
    const { default: Host } = await import('./fixtures/ComboboxHost.svelte');
    const { container } = render(Host, { props: { mode: 'multiple' } });
    const trigger = container.querySelector('[data-kumo-part="trigger-multiple"]');
    const input = trigger.querySelector('input');
    expect(trigger.className).toContain('focus-within:ring-[1.5px]');
    expect(input.className).toContain('outline-none');
  });

  it('multiple: picking an option adds a chip and keeps the popup open', async () => {
    const { container, changes } = await mount('multiple');
    const input = container.querySelector('[data-kumo-part="trigger-multiple"] input');
    await fireEvent.click(input);
    await settle();
    const apple = [...document.querySelectorAll('[role="option"]')].find(
      (o) => o.textContent.trim() === 'Apple'
    );
    clickItem(apple);
    await settle();
    expect(changes.at(-1)).toEqual(['Apple']);
    expect(container.querySelectorAll('[data-kumo-part="chip"]').length).toBe(1);
    expect(document.querySelector('[role="listbox"]'), 'popup closed on multi select').toBeTruthy();
  });

  it('multiple: two selections give two chips', async () => {
    const { container, changes } = await mount('multiple');
    const input = container.querySelector('[data-kumo-part="trigger-multiple"] input');
    await fireEvent.click(input);
    await settle();
    for (const label of ['Apple', 'Banana']) {
      const opt = [...document.querySelectorAll('[role="option"]')].find(
        (o) => o.textContent.trim() === label
      );
      clickItem(opt);
      await settle();
    }
    expect(changes.at(-1)).toEqual(['Apple', 'Banana']);
    expect(container.querySelectorAll('[data-kumo-part="chip"]').length).toBe(2);
  });

  it('Escape closes the listbox', async () => {
    const { container } = await mount('single');
    const input = container.querySelector('[data-kumo-part="trigger-input"] input');
    await fireEvent.click(input);
    await settle();
    await fireEvent.keyDown(document.body, { key: 'Escape' });
    await new Promise((r) => setTimeout(r, 250));
    expect(document.querySelector('[role="listbox"]')).toBeFalsy();
  });
});

describe('Combobox — demo parity', () => {
  it('Disabled demo shows both trigger types, initial value, and hides clear', async () => {
    const { default: Demo } = await import('../src/lib/docs/demos/combobox/Disabled.svelte');
    const { container } = render(Demo);
    expect(container.querySelectorAll('[data-kumo-part="trigger-input"]')).toHaveLength(1);
    expect(container.querySelectorAll('[data-kumo-part="trigger"]')).toHaveLength(2);
    expect(container.querySelector('[data-kumo-part="trigger-input"] input').value).toBe('Apple');
    expect(container.textContent).toContain('English');
    const clears = [...container.querySelectorAll('[data-kumo-part="clear"]')];
    expect(clears.length).toBeGreaterThan(0);
    for (const clear of clears) {
      expect(clear.disabled).toBe(true);
      expect(clear.hasAttribute('data-disabled')).toBe(true);
    }
  });

  it('hides the clear action when the input has no value or query', async () => {
    const { default: Host } = await import('./fixtures/ComboboxHost.svelte');
    const { container } = render(Host, { props: { mode: 'single' } });
    const clear = container.querySelector('[data-kumo-part="clear"]');
    expect(clear).toBeTruthy();
    expect(clear.disabled).toBe(true);
    expect(clear.hasAttribute('data-disabled')).toBe(true);
  });

  it('Sizes and SizesInside demos show all four size variants', async () => {
    for (const file of ['Sizes.svelte', 'SizesInside.svelte']) {
      const src = readFileSync(join(ROOT, 'src/lib/docs/demos/combobox', file), 'utf8');
      for (const size of ['xs', 'sm', 'base', 'lg']) {
        expect(src, `${file} missing size="${size}"`).toContain(`size="${size}"`);
      }
    }
  });

  it('Multiple demo keeps upstream Submit action and scroll cap', async () => {
    const src = readFileSync(join(ROOT, 'src/lib/docs/demos/combobox/Multiple.svelte'), 'utf8');
    expect(src).toContain('<Button variant="primary">Submit</Button>');
    expect(src).toContain('max-h-[200px]');
    expect(src).toContain('petalbot');
  });

  it('With Field wires the visible label to the combobox input', async () => {
    const { default: Demo } = await import('../src/lib/docs/demos/combobox/WithField.svelte');
    const { container } = render(Demo);
    const input = container.querySelector('[data-kumo-part="trigger-input"] input');
    expect(input).toBeTruthy();
    expect(input.id).toBeTruthy();
    const label = container.querySelector(`label[for="${input.id}"]`);
    expect(label?.textContent).toContain('Database');
  });

  it('Custom Trigger renders the emoji through Value children', async () => {
    const { default: Demo } = await import('../src/lib/docs/demos/combobox/CustomTrigger.svelte');
    const { container } = render(Demo);
    const value = container.querySelector('[data-kumo-part="value"]');
    expect(value.textContent).toContain('🇬🇧');
    expect(value.textContent).toContain('English');
  });
});

describe('Combobox — snippets are runnable', () => {
  it('every snippet imports what it renders', async () => {
    const { default: Doc } = await import('../src/lib/docs/ComboboxDoc.svelte');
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
    const { default: Doc } = await import('../src/lib/docs/ComboboxDoc.svelte');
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
