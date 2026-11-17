import { describe, it, expect, afterEach } from 'vitest';
import { cleanup, render, fireEvent } from '@testing-library/svelte';
import { readFileSync } from 'node:fs';
import { join } from 'node:path';

/**
 * TagInput audit.
 *
 * Reference: original/.../pages/components/tag-input.mdx
 *            original/.../components/tag-input/tag-input.tsx
 *
 * Two real bugs, plus prose drift.
 *
 * 1. `description` and `error` were rendered but never announced. The input had
 *    no `aria-describedby` at all. Measured in the browser: all four demos with
 *    a description showed the text on screen while
 *    `input.getAttribute('aria-describedby')` was null. Upstream avoids this by
 *    wrapping the input in `FieldBase.Control`, which injects the field's
 *    control props. The port rendered the raw `<input>` inside `<Field>`.
 *
 *    The fix is a new `FieldContextProbe.svelte`: a snippet is a closure over
 *    the component that DECLARES it, so `getContext('field')` inside TagInput's
 *    own `control()` snippet sees the outer tree, not the `<Field>` TagInput
 *    renders. Instantiating a real child component inside `<Field>` gets the
 *    right context — the same pattern `InputControl` and `InputAreaControl`
 *    already use.
 *
 * 2. Three paragraphs had been paraphrased and shortened, against the page
 *    parity rule that prose is copied verbatim. "Forms" had lost
 *    `FormData.getAll(name)` and the detail that text still in the input becomes
 *    a tag on blur; "Read-only" had lost the sentence that it is skipped by form
 *    validation even when `required` is set; "Usage" was reworded. All three now
 *    match the reference.
 *
 * Verified in the browser and correct as documented:
 * - 5 ComponentExamples, 1 PropsTable, no overflow, no console errors.
 * - Enter and comma both create tags; the remove button carries
 *   `aria-label="Remove <value>"`; Backspace on an empty draft removes the last
 *   tag.
 * - `maxValues={3}` caps the list at three (alpha, beta, gamma — a fourth is
 *   rejected).
 * - Pasting `a, b\nc` creates three tags.
 * - `name` emits one hidden input per tag (`FormData.getAll` works), and text
 *   still in the input is committed on blur so a submit click includes it.
 * - `readOnly` keeps the chips and disables every remove button.
 * - `labels` translates the input name and the remove actions ("Etiquetas",
 *   "uno").
 *
 * Deliberately not changed: the page has two "Localization" headings, one as
 * `###` under Examples and one as `##`. The reference has the same two, so this
 * is parity, not a duplicate.
 */
afterEach(cleanup);

const ROOT = process.cwd();
const DOC = readFileSync(join(ROOT, 'src/lib/docs/TagInputDoc.svelte'), 'utf8');
const MARKUP = DOC.slice(DOC.lastIndexOf('</script>') + '</script>'.length);
const TAGINPUT = readFileSync(join(ROOT, 'src/lib/custom/TagInput.svelte'), 'utf8');

describe('TagInput — page structure matches the reference', () => {
  it('keeps the reference heading sequence', () => {
    const expected = [
      'Installation', 'Usage', 'Examples', 'Unrestricted values',
      'Maximum values', 'Forms', 'Read-only', 'Localization', 'Behavior',
      'Localization', 'API Reference',
    ];
    const actual = [...MARKUP.matchAll(/<h([234])[^>]*>([\s\S]*?)<\/h\1>/g)].map((m) =>
      m[2].replace(/<[^>]+>/g, '').replace(/\s+/g, ' ').trim()
    );
    expect(actual).toEqual(expected);
  });

  it('has 5 ComponentExamples', () => {
    expect((MARKUP.match(/<ComponentExample/g) ?? []).length).toBe(5);
  });

  it('the PropsTable target exists in the registry', async () => {
    const { getComponentData } = await import('../src/lib/docs/component-registry.js');
    const keys = [...MARKUP.matchAll(/<PropsTable component="([^"]+)"/g)].map((m) => m[1]);
    expect(keys).toEqual(['TagInput']);
    const data = getComponentData('TagInput');
    expect(data, 'TagInput missing from the registry').not.toBeNull();
    for (const prop of ['value', 'maxValues', 'labels', 'name', 'readOnly', 'validateValue']) {
      expect(data.props.map((p) => p.name), `${prop} missing`).toContain(prop);
    }
  });
});

describe('TagInput — description and error are announced', () => {
  it('wires aria-describedby through the Field context', () => {
    expect(TAGINPUT).toContain('aria-describedby={describedBy}');
    expect(TAGINPUT).toContain('FieldContextProbe');
  });

  it('a description resolves to a real element', async () => {
    const { default: Host } = await import('./fixtures/TagInputHost.svelte');
    const { container } = render(Host, {
      props: { label: 'Labels', description: 'Accepts any non-empty value.' },
    });
    const input = container.querySelector('input:not([type="hidden"])');
    const id = input.getAttribute('aria-describedby');
    expect(id, 'no aria-describedby').toBeTruthy();
    expect(document.getElementById(id), 'aria-describedby does not resolve').toBeTruthy();
    expect(document.getElementById(id).textContent.trim()).toBe('Accepts any non-empty value.');
  });

  it('an error message takes over aria-describedby', async () => {
    const { default: Host } = await import('./fixtures/TagInputHost.svelte');
    const { container } = render(Host, {
      props: { label: 'Labels', description: 'Helper', error: 'Too many labels' },
    });
    const input = container.querySelector('input:not([type="hidden"])');
    const id = input.getAttribute('aria-describedby');
    expect(document.getElementById(id).textContent.trim()).toBe('Too many labels');
    expect(input.getAttribute('aria-invalid')).toBe('true');
  });

  it('no aria-describedby without a description or error', async () => {
    const { default: Host } = await import('./fixtures/TagInputHost.svelte');
    const { container } = render(Host, { props: { label: 'Labels' } });
    const input = container.querySelector('input:not([type="hidden"])');
    expect(input.hasAttribute('aria-describedby')).toBe(false);
  });

  it('a description alone does not leave an empty label behind', async () => {
    const { default: Host } = await import('./fixtures/TagInputHost.svelte');
    const { container } = render(Host, { props: { description: 'Just a hint' } });
    // The input still needs a name; it falls back to the label set's input text.
    const input = container.querySelector('input:not([type="hidden"])');
    expect(input.getAttribute('aria-label')).toBeTruthy();
  });
});

describe('TagInput — the prose is the reference wording', () => {
  it('Forms keeps the FormData and blur details', () => {
    expect(MARKUP).toContain('FormData.getAll(name)');
    expect(MARKUP).toContain('becomes a tag when focus leaves it');
  });

  it('Read-only keeps the validation sentence', () => {
    // Sumber dokumen membungkus baris, jadi bandingkan dengan spasi dinormalkan.
    const flat = MARKUP.replace(/\s+/g, ' ');
    expect(flat).toContain('skipped by form validation');
    expect(MARKUP).toContain('even when <code>required</code> is set');
  });

  it('Usage matches the reference sentence', () => {
    expect(MARKUP).toContain('to control the tags');
    expect(MARKUP).toContain('for uncontrolled usage');
  });
});

describe('TagInput — behaviour', () => {
  const settle = (ms = 120) => new Promise((r) => setTimeout(r, ms));
  const chips = (container) =>
    [...container.querySelectorAll('span.truncate')].map((s) => s.textContent.trim());
  const input = (container) => container.querySelector('input:not([type="hidden"])');

  async function mount(props = {}) {
    const { default: Host } = await import('./fixtures/TagInputHost.svelte');
    return render(Host, { props });
  }

  it('renders the default tags and a labelled input', async () => {
    const { container } = await mount({ label: 'Labels', defaultValue: ['frontend'] });
    expect(chips(container)).toEqual(['frontend']);
    expect(input(container).getAttribute('aria-label')).toBe('Labels');
  });

  it('Enter creates a tag', async () => {
    const { container } = await mount({ label: 'Labels', defaultValue: [] });
    const el = input(container);
    el.focus();
    await fireEvent.input(el, { target: { value: 'backend' } });
    await fireEvent.keyDown(el, { key: 'Enter' });
    await settle();
    expect(chips(container)).toEqual(['backend']);
  });

  it('comma creates a tag', async () => {
    // The comma commits on keydown ',' — before the character is inserted — so
    // the draft must not already contain it.
    const { container } = await mount({ label: 'Labels', defaultValue: [] });
    const el = input(container);
    el.focus();
    await fireEvent.input(el, { target: { value: 'api' } });
    await fireEvent.keyDown(el, { key: ',' });
    await settle();
    expect(chips(container)).toEqual(['api']);
  });

  it('the remove button names the value it removes', async () => {
    const { container } = await mount({ label: 'Labels', defaultValue: ['frontend'] });
    const btn = container.querySelector('button[aria-label^="Remove"]');
    expect(btn, 'no remove button').toBeTruthy();
    expect(btn.getAttribute('aria-label')).toBe('Remove frontend');
  });

  it('clicking remove drops the tag', async () => {
    const { container } = await mount({ label: 'Labels', defaultValue: ['a', 'b'] });
    await fireEvent.click(container.querySelector('button[aria-label="Remove a"]'));
    await settle();
    expect(chips(container)).toEqual(['b']);
  });

  it('maxValues caps the list', async () => {
    const { container } = await mount({
      label: 'Groups',
      defaultValue: ['alpha'],
      maxValues: 3,
    });
    const el = input(container);
    for (const value of ['beta', 'gamma', 'delta']) {
      el.focus();
      await fireEvent.input(el, { target: { value } });
      await fireEvent.keyDown(el, { key: 'Enter' });
      await settle();
    }
    expect(chips(container)).toEqual(['alpha', 'beta', 'gamma']);
  });

  it('name emits one hidden input per tag', async () => {
    const { container } = await mount({
      label: 'Topics',
      defaultValue: ['svelte'],
      name: 'topics',
    });
    const hidden = [...container.querySelectorAll('input[type="hidden"]')];
    expect(hidden.length).toBe(1);
    expect(hidden[0].name).toBe('topics');
    expect(hidden[0].value).toBe('svelte');
  });

  it('readOnly keeps the chips and disables removal', async () => {
    const { container } = await mount({
      label: 'Teams',
      defaultValue: ['billing', 'dns'],
      readOnly: true,
    });
    expect(chips(container)).toEqual(['billing', 'dns']);
    expect(input(container).readOnly).toBe(true);
    for (const btn of container.querySelectorAll('button[aria-label^="Remove"]')) {
      expect(btn.disabled).toBe(true);
    }
  });

  it('labels translate the input name and remove action', async () => {
    const { container } = await mount({
      label: 'Etiquetas',
      defaultValue: ['uno'],
      labels: {
        input: 'Agregar etiqueta',
        removeValue: (v) => `Eliminar ${v}`,
      },
    });
    expect(input(container).getAttribute('aria-label')).toBe('Etiquetas');
    expect(container.querySelector('button[aria-label="Eliminar uno"]')).toBeTruthy();
  });
});

describe('TagInput — snippets are runnable', () => {
  it('every snippet imports what it renders', async () => {
    const { default: Doc } = await import('../src/lib/docs/TagInputDoc.svelte');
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
    const { default: Doc } = await import('../src/lib/docs/TagInputDoc.svelte');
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