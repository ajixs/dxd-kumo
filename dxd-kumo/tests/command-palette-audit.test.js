import { describe, it, expect, afterEach } from 'vitest';
import { cleanup } from '@testing-library/svelte';
import { cleanup } from '@testing-library/svelte';
import { afterEach } from 'vitest';
import { readdirSync, readFileSync } from 'node:fs';
import { join } from 'node:path';
import { compile } from 'svelte/compiler';

afterEach(cleanup);

/**
 * CommandPalette audit.
 *
 * Reference: original/.../pages/components/command-palette.mdx
 *            original/.../components/demos/CommandPaletteDemo.tsx
 *
 * Two real bugs, both confirmed in a browser before touching anything.
 *
 * 1. **Mouse click on an item did nothing.** Every demo wires selection through
 *    `Item onClick`. bits-ui's `Combobox.Item` is an alias of `Select.Item`,
 *    whose `onpointerdown` calls `preventDefault()`. Per spec that suppresses
 *    the compatibility mouse events, `click` included — so an `onclick` prop
 *    never fired for a real mouse press. Verified with a document-level capture
 *    listener: zero click events reached the page. Keyboard worked (the Enter
 *    bridge calls the registered `onClick` directly), which is exactly why the
 *    vitest suite stayed green while the component was unusable with a mouse.
 *    Fixed with a native `pointerup` listener added by an action on the item
 *    element; `click` is only honoured at `detail === 0`, which is how assistive
 *    tech activates an option.
 *
 * 2. **Every demo snippet used a default import.** `import CommandPalette from
 *    '@dxd/kumo/components/command-palette'` — the granular entry exports named
 *    bindings only, so the default binding is `undefined` and the palette would
 *    not render. The barrel import in the same snippets had the same shape.
 *
 * Also fixed: `usageCode` was copied from upstream React (`onOpenChange={setOpen}`,
 * arrow-function props, no `<script>`), and all five demos embedded raw markup in
 * `code={...}` instead of a `xxxCode` const — which the docs contract forbids and
 * which also meant this page had no paste coverage at all.
 *
 * Verified correct and left alone: heading parity 30/30, 5 ComponentExamples,
 * 8 Snippets, 2 PropsTables, the 15 documented parts, arrow-key highlight,
 * Enter, Ctrl/Cmd+Enter with `newTab: true`, Escape, autofocus, filtering, the
 * empty state, the loading spinner, the autocomplete-suppression attributes,
 * group labels, the footer hints, and ResultItem breadcrumbs plus its
 * highlight-only arrow.
 */
// The palette portals to document.body, so popups from earlier tests leak into
// later `document` queries without this.
afterEach(cleanup);

const ROOT = process.cwd();
const DOC = readFileSync(join(ROOT, 'src/lib/docs/CommandPaletteDoc.svelte'), 'utf8');
const DEMO_DIR = join(ROOT, 'src/lib/docs/demos/command-palette');
const DEMO_SOURCES = readdirSync(DEMO_DIR)
  .filter((f) => f.endsWith('.svelte'))
  .map((f) => readFileSync(join(DEMO_DIR, f), 'utf8'));
/** Displayed snippets live in the demo files (rendered) and the Usage const. */
const SNIPPETS = [DOC, ...DEMO_SOURCES].join('\n');
/** Markup only: the <script> block holds the code constants. */
const MARKUP = DOC.slice(DOC.lastIndexOf('</script>') + '</script>'.length);

describe('CommandPalette — page structure matches the reference', () => {
  it('keeps the reference heading sequence', () => {
    const expected = [
      'Installation', 'Barrel', 'Granular', 'Usage', 'Keyboard Navigation',
      'Examples', 'With Grouped Items', 'Simple Flat List', 'Loading State',
      'Disabling Browser Autocomplete', 'ResultItem with Breadcrumbs',
      'Component Parts', 'CommandPalette.Root', 'CommandPalette.Dialog',
      'CommandPalette.Panel', 'CommandPalette.Input', 'CommandPalette.List',
      'CommandPalette.Results', 'CommandPalette.Group', 'CommandPalette.GroupLabel',
      'CommandPalette.Items', 'CommandPalette.Item', 'CommandPalette.ResultItem',
      'CommandPalette.HighlightedText', 'CommandPalette.Empty',
      'CommandPalette.Loading', 'CommandPalette.Footer', 'API Reference',
      'CommandPalette.Root Props', 'CommandPalette.ResultItem Props',
    ];
    const actual = [...MARKUP.matchAll(/<h([234])[^>]*>(.*?)<\/h\1>/g)].map((m) =>
      m[2].replace(/<[^>]+>/g, '').trim()
    );
    expect(actual).toEqual(expected);
  });

  it('has 6 ComponentExamples, 3 Snippets and 2 PropsTables', () => {
    expect((MARKUP.match(/<ComponentExample/g) ?? []).length).toBe(6);
    // Installation (barrel + granular) and Usage. The Examples sections are
    // ComponentExamples, which render their own internal code panel.
    expect((MARKUP.match(/<Snippet/g) ?? []).length).toBe(3);
    expect((MARKUP.match(/<PropsTable/g) ?? []).length).toBe(2);
  });

  it('documents all 15 parts with a registry entry each', async () => {
    const { getComponentData } = await import('../src/lib/docs/component-registry.js');
    const parts = [
      'Root', 'Dialog', 'Panel', 'Input', 'List', 'Results', 'Group', 'GroupLabel',
      'Items', 'Item', 'ResultItem', 'HighlightedText', 'Empty', 'Loading', 'Footer',
    ];
    for (const part of parts) {
      expect(MARKUP, `heading for ${part} missing`).toContain(`CommandPalette.${part}`);
    }
    // The page renders two PropsTables; both targets must resolve.
    expect(getComponentData('CommandPalette')).not.toBeNull();
    expect(getComponentData('CommandPalette.ResultItem')).not.toBeNull();
  });

  it('the compound namespace exposes every documented part', async () => {
    const { default: CommandPalette } = await import('../src/lib/custom/command-palette-compound.js');
    for (const part of [
      'Root', 'Dialog', 'Panel', 'Input', 'List', 'Results', 'Group', 'GroupLabel',
      'Items', 'Item', 'ResultItem', 'HighlightedText', 'Empty', 'Loading', 'Footer',
    ]) {
      expect(CommandPalette[part], `namespace missing ${part}`).toBeTruthy();
    }
  });

  it('documents the keyboard shortcuts the component implements', () => {
    for (const key of ['↑', '↓', 'Enter', '⌘/Ctrl', 'Escape']) {
      expect(MARKUP, `missing ${key}`).toContain(key);
    }
  });
});

describe('CommandPalette — snippets are runnable', () => {
  it('no snippet uses a default import from the granular entry', () => {
    // The granular module exports named bindings only; `import X from ...` is
    // undefined and renders nothing.
    expect(SNIPPETS).not.toMatch(/import CommandPalette from '@dxd\/kumo/);
    expect(SNIPPETS).not.toMatch(/import Button from '@dxd\/kumo/);
    expect(SNIPPETS).not.toMatch(/import Icon from '@dxd\/kumo/);
  });

  it('the granular entry really has no default export', async () => {
    const mod = await import('../src/lib/components/command-palette.js');
    expect(mod.default).toBeUndefined();
    expect(mod.CommandPalette).toBeTruthy();
  });

  it('every snippet compiles and imports what it uses', async () => {
    const { render } = await import('@testing-library/svelte');
    const { default: Doc } = await import('../src/lib/docs/CommandPaletteDoc.svelte');
    const { container } = render(Doc);

    const blocks = [
      ...[...container.querySelectorAll('.component-example-code pre')].map((p) => p.textContent ?? ''),
      ...[...container.querySelectorAll('.snippet-block')].map((n) => n.textContent ?? ''),
    ];
    const problems = [];
    for (const [i, text] of blocks.entries()) {
      const code = text.trim();
      if (!code) continue;
      if (!/<script>/.test(code)) {
        // The two Installation snippets are single import lines on purpose.
        if (!/^import \{/.test(code)) problems.push(`#${i}: no <script> block`);
        continue;
      }
      const used = [...new Set([...code.matchAll(/<([A-Z][\w]*)/g)].map((m) => m[1]))];
      const imported = [...code.matchAll(/import\s+\{([^}]*)\}\s+from/g)].flatMap((m) =>
        m[1].split(',').map((x) => x.trim()).filter(Boolean)
      );
      const missing = used.filter((u) => !imported.includes(u));
      if (missing.length) problems.push(`#${i}: missing import ${missing.join(', ')}`);
      try {
        compile(code, { generate: 'client' });
      } catch (e) {
        problems.push(`#${i}: does not compile — ${e.message.split('\n')[0]}`);
      }
    }
    expect(problems, problems.join('; ')).toEqual([]);
  });

  it('no snippet contains React syntax', async () => {
    const { render } = await import('@testing-library/svelte');
    const { default: Doc } = await import('../src/lib/docs/CommandPaletteDoc.svelte');
    const { container } = render(Doc);
    const offenders = [
      ...[...container.querySelectorAll('.component-example-code pre')].map((p) => p.textContent ?? ''),
      ...[...container.querySelectorAll('.snippet-block')].map((n) => n.textContent ?? ''),
    ].filter((c) => /\buseState\b|\bReact\.|className=|set[A-Z]\w*\((?<!setTimeout\()(?<!setInterval\()/.test(c));
    expect(offenders, 'a snippet still uses React syntax').toEqual([]);
  });

  it('every example is a named const, not inline markup', () => {
    // The docs contract requires xxxCode consts; inline markup also blocks
    // fixture generation, so this page had no paste coverage before.
    expect(MARKUP).not.toMatch(/<ComponentExample\s+code=\{`/);
    expect(DOC, 'missing const usageCode').toContain('const usageCode = ');
    const demos = {
      groupedCode: 'Grouped.svelte',
      simpleCode: 'Simple.svelte',
      loadingCode: 'Loading.svelte',
      noAutocompleteCode: 'NoAutocomplete.svelte',
      resultItemCode: 'ResultItem.svelte',
    };
    for (const [name, file] of Object.entries(demos)) {
      expect(DOC, `missing raw import ${name}`).toContain(
        `import ${name} from './demos/command-palette/${file}?raw';`
      );
      expect(
        readFileSync(join(DEMO_DIR, file), 'utf8'),
        `${file} is not a runnable snippet`
      ).toContain('<script>');
    }
  });
});

describe('CommandPalette — selection works with a pointer', () => {
  /** Mount a palette and return helpers. */
  async function mount() {
    const { render } = await import('@testing-library/svelte');
    const { default: Host } = await import('./fixtures/CommandPalettePointerHost.svelte');
    const clicks = [];
    const selects = [];
    const utils = render(Host, {
      props: {
        onItemClick: (item) => clicks.push(item.title),
        onSelect: (item, opts) => selects.push({ title: item.title, ...opts }),
      },
    });
    const { fireEvent } = await import('@testing-library/svelte');
    await fireEvent.click(utils.container.querySelector('button'));
    await new Promise((r) => setTimeout(r, 400));
    return { ...utils, clicks, selects, fireEvent };
  }

  it('a pointer press on an item calls onClick', async () => {
    const { clicks } = await mount();
    const option = document.querySelector('[role="option"]');
    expect(option, 'no option rendered').toBeTruthy();
    // This is what a real mouse press looks like: bits-ui prevents default on
    // pointerdown, so no click event follows. The component must not depend on it.
    option.dispatchEvent(
      new PointerEvent('pointerup', { bubbles: true, cancelable: true, pointerType: 'mouse', button: 0 })
    );
    await new Promise((r) => setTimeout(r, 100));
    expect(clicks, 'pointerup did not reach onClick').toEqual(['Alpha']);
  });

  it('an assistive-tech click (detail 0) calls onClick', async () => {
    const { clicks, fireEvent } = await mount();
    const option = document.querySelector('[role="option"]');
    await fireEvent.click(option); // fireEvent sets detail 0
    await new Promise((r) => setTimeout(r, 100));
    expect(clicks).toEqual(['Alpha']);
  });

  it('Enter selects the highlighted item through the onClick bridge', async () => {
    const { clicks, fireEvent } = await mount();
    const input = document.querySelector('input[role="combobox"]');
    expect(input.getAttribute('aria-activedescendant'), 'nothing highlighted').toBeTruthy();
    await fireEvent.keyDown(input, { key: 'Enter' });
    await new Promise((r) => setTimeout(r, 150));
    expect(clicks).toEqual(['Alpha']);
  });

  it('Ctrl+Enter reports newTab instead of calling onClick', async () => {
    const { clicks, selects, fireEvent } = await mount();
    const input = document.querySelector('input[role="combobox"]');
    await fireEvent.keyDown(input, { key: 'Enter', ctrlKey: true });
    await new Promise((r) => setTimeout(r, 150));
    expect(selects).toEqual([{ title: 'Alpha', newTab: true }]);
    expect(clicks, 'Ctrl+Enter must not also fire onClick').toEqual([]);
  });

  it('Meta+Enter reports newTab too', async () => {
    const { selects, fireEvent } = await mount();
    const input = document.querySelector('input[role="combobox"]');
    await fireEvent.keyDown(input, { key: 'Enter', metaKey: true });
    await new Promise((r) => setTimeout(r, 150));
    expect(selects).toEqual([{ title: 'Alpha', newTab: true }]);
  });

  it('a disabled item ignores the pointer', async () => {
    const { render, fireEvent } = await import('@testing-library/svelte');
    const { default: Host } = await import('./fixtures/CommandPalettePointerHost.svelte');
    const clicks = [];
    const utils = render(Host, {
      props: { onItemClick: (item) => clicks.push(item.title), disabledFirst: true },
    });
    await fireEvent.click(utils.container.querySelector('button'));
    await new Promise((r) => setTimeout(r, 400));
    const option = document.querySelector('[role="option"]');
    option.dispatchEvent(
      new PointerEvent('pointerup', { bubbles: true, cancelable: true, pointerType: 'mouse', button: 0 })
    );
    await new Promise((r) => setTimeout(r, 100));
    expect(clicks).toEqual([]);
  });
});

describe('CommandPalette — accessibility contract', () => {
  it('wires combobox → listbox → option with aria-activedescendant', async () => {
    const { render, fireEvent } = await import('@testing-library/svelte');
    const { default: Host } = await import('./fixtures/CommandPalettePointerHost.svelte');
    const utils = render(Host, { props: {} });
    await fireEvent.click(utils.container.querySelector('button'));
    await new Promise((r) => setTimeout(r, 400));

    const input = document.querySelector('input[role="combobox"]');
    expect(input).toBeTruthy();
    expect(input.getAttribute('aria-expanded')).toBe('true');
    expect(document.querySelector('[role="listbox"]')).toBeTruthy();
    const options = [...document.querySelectorAll('[role="option"]')];
    expect(options.length).toBe(2);
    const active = input.getAttribute('aria-activedescendant');
    expect(active, 'no active descendant').toBeTruthy();
    expect(document.getElementById(active)?.getAttribute('role')).toBe('option');
  });

  it('the input is focused on open', async () => {
    const { render, fireEvent } = await import('@testing-library/svelte');
    const { default: Host } = await import('./fixtures/CommandPalettePointerHost.svelte');
    const utils = render(Host, { props: {} });
    await fireEvent.click(utils.container.querySelector('button'));
    await new Promise((r) => setTimeout(r, 400));
    expect(document.activeElement?.getAttribute('role')).toBe('combobox');
  });
});

/**
 * The dialog had no accessible name. Fixed here.
 *
 * Measured in the browser's accessibility tree before the change: the
 * `role="dialog"` node had an empty name, and so did the listbox. A screen
 * reader announces the palette as just "dialog". Upstream has the same gap —
 * there is no aria-label anywhere in command-palette.tsx — and the visible
 * "Commands" text on the page is a GroupLabel inside the list, not a dialog
 * title, so it cannot label the dialog.
 *
 * Added a `label` prop defaulting to "Command palette", applied as aria-label on
 * Dialog.Content and passed through Root. Verified after: the dialog node reads
 * "Command palette". The listbox staying unnamed is correct for the
 * combobox+listbox pattern — the combobox carries the name.
 *
 * Also verified in the browser, and pinned below:
 * - Filtering works where a demo supplies a filter: typing "cre" in the grouped
 *   demo leaves only "Create New Project", and "zzz" shows "No commands found".
 * - The default filter is `() => true`, so a demo that supplies no filter does
 *   NOT filter. The Simple Flat List demo is one of those — and so is upstream's
 *   (`CommandPaletteDemo.tsx` passes no filter either). Documented, not changed.
 * - ArrowDown/ArrowUp move `aria-activedescendant` while focus stays in the
 *   input; Escape closes the dialog.
 */
describe('CommandPalette — the dialog has an accessible name', () => {
  const DIALOG = readFileSync(join(ROOT, 'src/lib/custom/CommandPaletteDialog.svelte'), 'utf8');
  const ROOT_SRC = readFileSync(join(ROOT, 'src/lib/custom/CommandPalette.svelte'), 'utf8');

  it('Dialog.Content carries an aria-label', () => {
    expect(DIALOG).toContain('aria-label={label}');
    expect(DIALOG).toContain("label = 'Command palette'");
  });

  it('Root passes the label through', () => {
    expect(ROOT_SRC).toContain("label = 'Command palette'");
    expect(ROOT_SRC).toContain('{label}');
  });

  it('the rendered dialog is named', async () => {
    const { render } = await import('@testing-library/svelte');
    const { default: Host } = await import('./fixtures/CommandPaletteDialogHost.svelte');
    render(Host, { props: { open: true } });
    await new Promise((r) => setTimeout(r, 200));
    const dialog = document.querySelector('[role="dialog"]');
    expect(dialog, 'no dialog rendered').toBeTruthy();
    expect(dialog.getAttribute('aria-label'), 'the dialog has no accessible name').toBeTruthy();
  });

  it('the name can be overridden at the call site', async () => {
    const { render } = await import('@testing-library/svelte');
    const { default: Host } = await import('./fixtures/CommandPaletteDialogHost.svelte');
    render(Host, { props: { open: true, label: 'Jump to file' } });
    await new Promise((r) => setTimeout(r, 200));
    expect(document.querySelector('[role="dialog"]').getAttribute('aria-label')).toBe(
      'Jump to file'
    );
  });
});

describe('CommandPalette — filtering is the consumer\'s job', () => {
  it('the default filter accepts everything', () => {
    const panel = readFileSync(join(ROOT, 'src/lib/custom/CommandPalettePanel.svelte'), 'utf8');
    expect(panel).toContain('filter ?? (() => true)');
    expect(panel).toContain('consumer memfilter sendiri');
  });

  it('the page says so, so the Simple Flat List demo is not read as broken', () => {
    const doc = readFileSync(join(ROOT, 'src/lib/docs/CommandPaletteDoc.svelte'), 'utf8');
    const visible = doc
      .slice(doc.lastIndexOf('</script>'))
      .replace(/<!--[\s\S]*?-->/g, '')
      .replace(/<[^>]+>/g, ' ')
      .replace(/\s+/g, ' ');
    expect(visible).toContain('does not filter on its own');
  });
});
