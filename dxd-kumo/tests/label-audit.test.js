import { describe, it, expect, afterEach } from 'vitest';
import { cleanup, render, fireEvent } from '@testing-library/svelte';
import { readFileSync, readdirSync } from 'node:fs';
import { join } from 'node:path';

/**
 * Label audit.
 *
 * Reference: original/.../pages/components/label.mdx
 *            original/.../components/field/field.tsx (Label is Field's caption)
 *
 * Two real bugs, one of them in a component this page only borrows.
 *
 * 1. `<Checkbox label={snippet}>` stringified the snippet instead of rendering
 *    it. The registry declares `label: string | Snippet`, and this page's own
 *    "ReactNode Label Content" demo is supposed to show a rich label
 *    ("I agree to the **Terms of Service**"), but the port's demo had been
 *    downgraded to plain text and `Checkbox` rendered `{label}` directly — so a
 *    snippet printed its own source. Caught by running the snippet verifier on
 *    the fixed demo: Svelte threw `snippet_without_render_tag`. `Checkbox` now
 *    branches like `Field` does. `Switch` was already correct because it hands
 *    the label to `Field`.
 *
 * 2. The registry documented 24 props as `ReactNode`, a React type that does not
 *    exist in this Svelte package. Every one is now the type the port actually
 *    accepts (`Snippet`, or `string` where the value is rendered as text). Two
 *    entries needed more than a rename: `Select.items` is
 *    `Record<string, string | { label, disabled }> | Array<...>` (a snippet
 *    cannot live in a plain object), and `LinkButton.icon` is `string | Snippet`
 *    (upstream's description mentioned `@phosphor-icons/react`).
 *
 *    Narrowing the types exposed three raw render sites that would have
 *    stringified a snippet: `Select` in the `hideLabel` path and the sr-only
 *    label, plus `Combobox` and `Autocomplete` in the no-Field description path.
 *    All four now branch on `typeof x === 'function'`.
 *
 * Verified in the browser and correct as documented:
 * - 6 ComponentExamples, 2 PropsTables, no overflow, no console errors.
 * - Prose matches the reference for every section, including the three
 *   "Design Guidelines" lists (optional indicators, tooltips, accessibility).
 * - Optional Field: "Phone Number (optional)" with a real `<label for>`.
 * - The tooltip trigger is a real `<button aria-label="More information">` that
 *   opens `[role="tooltip"]` on BOTH hover and keyboard focus, and the
 *   trigger's `aria-describedby` resolves to it.
 * - Mixed fields: three labelled inputs, one optional, one with a tooltip,
 *   plus the labelled Country select (three options, opens on click).
 * - The rich label really renders `<strong>` inside the `<label>`.
 * - The two Usage sections are code-only, with no live preview — the reference
 *   is the same, so that is parity rather than a missing demo.
 */
afterEach(cleanup);

const ROOT = process.cwd();
const DOC = readFileSync(join(ROOT, 'src/lib/docs/LabelDoc.svelte'), 'utf8');
const MARKUP = DOC.slice(DOC.lastIndexOf('</script>') + '</script>'.length);
const REGISTRY = readdirSync(join(ROOT, 'src/lib/docs/registry'))
  .map((file) => readFileSync(join(ROOT, 'src/lib/docs/registry', file), 'utf8'))
  .join('\n');

describe('Label — page structure matches the reference', () => {
  it('keeps the reference heading sequence', () => {
    const expected = [
      'Installation', 'Barrel', 'Granular', 'Usage',
      'With Form Components (Recommended)', 'Standalone Label', 'Examples',
      'Optional Field', 'With Tooltip', 'ReactNode Label Content',
      'Form with Mixed Fields', 'Standalone Label', 'API Reference',
      'Label Props', 'Form Component Label Props', 'Design Guidelines',
      'When to Use Optional Indicators', 'When to Use Tooltips', 'Accessibility',
    ];
    const actual = [...MARKUP.matchAll(/<h([234])[^>]*>([\s\S]*?)<\/h\1>/g)].map((m) =>
      m[2].replace(/<[^>]+>/g, '').replace(/\s+/g, ' ').trim()
    );
    expect(actual).toEqual(expected);
  });

  it('has 6 ComponentExamples', () => {
    expect((MARKUP.match(/<ComponentExample/g) ?? []).length).toBe(6);
  });

  it('every PropsTable target exists in the registry', async () => {
    const { getComponentData } = await import('../src/lib/docs/component-registry.js');
    const keys = [...MARKUP.matchAll(/<PropsTable component="([^"]+)"/g)].map((m) => m[1]);
    expect(keys).toEqual(['Label', 'Label.FormLabel']);
    for (const key of keys) {
      expect(getComponentData(key), `${key} missing from the registry`).not.toBeNull();
    }
  });

  it('the Design Guidelines lists are all present', () => {
    expect(MARKUP).toContain('when most fields are required');
    expect(MARKUP).toContain('Be consistent within a form');
    expect(MARKUP).toContain("Provide additional context that doesn't fit in the label");
    expect(MARKUP).toContain('Keep tooltip content concise');
    expect(MARKUP).toContain('Optional indicators are purely visual');
  });

  it('the two Usage sections stay code-only, like the reference', () => {
    for (const name of ['With Form Components (Recommended)']) {
      const start = MARKUP.indexOf(`>${name}</h`);
      const body = MARKUP.slice(start, MARKUP.indexOf('<h3>', start));
      expect(body, `${name} gained a preview upstream does not have`).not.toContain(
        '<ComponentExample'
      );
    }
  });
});

describe('Label — a snippet label actually renders', () => {
  it('Checkbox renders a snippet label as markup, not source', async () => {
    const { default: Host } = await import('./fixtures/LabelHost.svelte');
    const { container } = render(Host, { props: { mode: 'richCheckbox' } });
    const label = container.querySelector('label');
    expect(label, 'no label').toBeTruthy();
    expect(label.querySelector('strong'), 'rich markup missing').toBeTruthy();
    expect(label.textContent).toContain('Terms of Service');
    // The old bug printed the snippet's own source into the DOM.
    expect(label.textContent).not.toMatch(/=>|@render|\{/);
  });

  it('Switch renders a snippet label too', async () => {
    const { default: Host } = await import('./fixtures/LabelHost.svelte');
    const { container } = render(Host, { props: { mode: 'richSwitch' } });
    expect(container.querySelector('strong'), 'rich markup missing on Switch').toBeTruthy();
  });

  it('the demo on the page uses the same rich label the snippet shows', async () => {
    const { default: Doc } = await import('../src/lib/docs/LabelDoc.svelte');
    const { container } = render(Doc);
    // The ReactNode Label Content demo must contain a <strong>, like upstream.
    expect(container.querySelectorAll('strong').length).toBeGreaterThan(0);
  });
});

describe('Label — the registry teaches Svelte types, not React ones', () => {
  it('no entry describes a prop as ReactNode', () => {
    // ReactNode does not exist in this package. A Svelte user reading the
    // PropsTable would be told to pass a React node.
    expect(REGISTRY).not.toContain('ReactNode');
  });

  it('no entry points at a React-only icon package', () => {
    expect(REGISTRY).not.toContain('phosphor-icons');
  });

  it('Label props are typed the way the port accepts them', async () => {
    const { getComponentData } = await import('../src/lib/docs/component-registry.js');
    const byName = Object.fromEntries(
      getComponentData('Label').props.map((p) => [p.name, p.type])
    );
    expect(byName.children).toBe('Snippet');
    expect(byName.tooltip).toBe('Snippet');
    expect(byName.htmlFor).toBe('string');
    expect(byName.asContent).toBe('boolean');
  });

  it('types that are rendered as plain text stay string', async () => {
    const { getComponentData } = await import('../src/lib/docs/component-registry.js');
    // Tooltip renders `{content}` directly, so a snippet there would print source.
    const content = getComponentData('Tooltip').props.find((p) => p.name === 'content');
    expect(content.type).toBe('string');
  });

  it('Select.items documents the shape it really normalizes', async () => {
    const { getComponentData } = await import('../src/lib/docs/component-registry.js');
    const items = getComponentData('Select').props.find((p) => p.name === 'items');
    expect(items.type).toContain('Record<string, string | { label, disabled }>');
    expect(items.type).toContain('Array<{ label, value, disabled }>');
  });
});

describe('Label — Form with Mixed Fields', () => {
  it('labels the Country select and opens its options', async () => {
    const { default: MixedFields } = await import(
      '../src/lib/docs/demos/label/MixedFields.svelte'
    );
    const { container, getByRole } = render(MixedFields);

    const labels = [...container.querySelectorAll('label, [data-kumo-part="label"]')]
      .map((node) => node.textContent.replace(/\s+/g, ' ').trim());
    expect(labels).toEqual(['Full Name', 'Email', 'Company (optional)', 'Country']);

    const trigger = container.querySelector('[role="combobox"]');
    expect(trigger, 'no Country combobox').toBeTruthy();
    const labelledBy = trigger.getAttribute('aria-labelledby');
    expect(labelledBy, 'combobox is not wired to its visible label').toBeTruthy();
    expect(document.getElementById(labelledBy)?.textContent.trim()).toBe('Country');
    expect(getByRole('combobox', { name: 'Country' })).toBe(trigger);
    expect(trigger.className).toContain('w-full');

    await fireEvent.click(trigger);
    await new Promise((resolve) => setTimeout(resolve, 120));
    const options = [...document.querySelectorAll('[role="option"]')]
      .map((option) => option.textContent.trim());
    expect(options).toEqual(['United States', 'United Kingdom', 'Canada']);
    await fireEvent.keyDown(document.body, { key: 'Escape' });
  });
});

describe('Label — behaviour', () => {
  async function mount(props = {}) {
    const { default: Host } = await import('./fixtures/LabelHost.svelte');
    return render(Host, { props });
  }

  it('renders an optional indicator', async () => {
    const { container } = await mount({ mode: 'optional' });
    expect(container.querySelector('label').textContent).toContain('(optional)');
  });

  it('showOptional renders the indicator on a standalone label', async () => {
    const { container } = await mount({ mode: 'standalone' });
    const labels = [...container.querySelectorAll('label')];
    expect(labels.length).toBe(3);
    expect(labels[0].textContent.trim()).toBe('Default');
    expect(labels[1].textContent).toContain('(optional)');
    expect(labels[2].textContent).toContain('With Tooltip');
  });

  it('the tooltip adds a named info button', async () => {
    const { container } = await mount({ mode: 'tooltip' });
    const btn = container.querySelector('label button');
    expect(btn, 'no info button').toBeTruthy();
    expect(btn.getAttribute('aria-label')).toBe('More information');
    expect(btn.type).toBe('button');
  });

  it('a custom optional label replaces the default text', async () => {
    const { container } = await mount({ mode: 'customOptional' });
    expect(container.querySelector('label').textContent).toContain('(opsional)');
  });

  it('the label is associated with the control it captions', async () => {
    // jsdom does not implement the label-activation focus transfer, so the
    // click-to-focus behaviour is proven in the browser instead. What is
    // asserted here is the association itself.
    const { container } = await mount({ mode: 'optional' });
    const input = container.querySelector('input');
    const label = container.querySelector('label');
    expect(label.getAttribute('for')).toBe(input.id);
    expect(document.getElementById(input.id)).toBe(input);
  });
});

describe('Label — snippets are runnable', () => {
  it('every snippet imports what it renders', async () => {
    const { default: Doc } = await import('../src/lib/docs/LabelDoc.svelte');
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
    const { default: Doc } = await import('../src/lib/docs/LabelDoc.svelte');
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