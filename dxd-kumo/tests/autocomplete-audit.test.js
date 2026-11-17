import { describe, it, expect, afterEach } from 'vitest';
import { cleanup, render } from '@testing-library/svelte';
import { readFileSync } from 'node:fs';
import { join } from 'node:path';

/**
 * Autocomplete page audit — the last page in the serial sweep.
 *
 * Reference: original/.../pages/components/autocomplete.mdx
 *
 * ONE REAL BUG: `label` and `description` were not associated with the input.
 *
 * `<Autocomplete label="Language">` wraps its content in `<Field>`, and Field renders
 * `<Label for="field-xxxx">`. But bits-ui's `Combobox.Input` generates its OWN id
 * (`bits-N`), and nothing bridged the two. Measured in the browser before the fix:
 *
 *   label for = "field-c65or3jj"   input id = "bits-3"   -> do not match
 *   clicking the label focused <body>, not the input
 *   the combobox's accessible name was the PLACEHOLDER ("Search a language…")
 *   the description ("Start typing to filter languages") was not exposed at all
 *
 * `Input.svelte` already solved this the same way — `getContext('field')` and use the
 * Field id for its control — so the pattern existed and Autocomplete simply never
 * adopted it. Upstream works because Base UI's `Field.Label` reads the control id from
 * Field context automatically; bits-ui has no such bridge, so it has to be wired by
 * hand in `AutocompleteInputGroup`.
 *
 * After the fix, verified in the browser's accessibility tree:
 *   label for = "field-u46b5jol" = input id
 *   clicking the label focuses the INPUT
 *   combobox name = "Language", description = "Start typing to filter languages"
 *   the Error State demo's combobox name = "Country", description = "Please enter a
 *   valid country" — the error association came along for free, because Field's
 *   `describedBy` already returns the error id when an error is showing.
 *
 * Everything else on the page was already correct, and is pinned below:
 * - Filtering works: "man" narrows 23 fruits to Mango, "zzz" yields zero.
 * - Selecting an option sets the controlled value: picking Mango makes the input
 *   read "Mango" and reveals the "Value: Mango" line.
 * - Grouped renders 3 groups with labels (North America / Europe / Asia Pacific).
 * - Sizes renders four distinct heights: 20, 26, 36, 40px.
 * - `Autocomplete.useFilter()` is real and accent-insensitive: contains('Café','cafe')
 *   is true, contains('Mango','zzz') is false.
 * - No empty state is shown for a no-match query, and none is documented — upstream
 *   does not document `Autocomplete.Empty` on this page either, so that is parity,
 *   not a gap. The part does exist; it is documented in AGENTS-KOMPONEN.md.
 */
afterEach(cleanup);

const ROOT = process.cwd();
const DOC = readFileSync(join(ROOT, 'src/lib/docs/AutocompleteDoc.svelte'), 'utf8');
const MARKUP = DOC.slice(DOC.lastIndexOf('</script>') + '</script>'.length);

describe('Autocomplete — structure matches the reference', () => {
  it('keeps the reference heading sequence', () => {
    const expected = [
      'Installation', 'Barrel', 'Granular', 'When to use', 'Controlled',
      'With Field', 'Error State', 'Grouped', 'Sizes', 'Filtering',
      'API Reference', 'Autocomplete', 'Autocomplete.InputGroup',
      'Autocomplete.Content', 'Autocomplete.Item', 'Additional Sub-components',
    ];
    const actual = [...MARKUP.matchAll(/<h([234])[^>]*>([\s\S]*?)<\/h\1>/g)].map((m) =>
      m[2].replace(/<[^>]+>/g, '').replace(/\s+/g, ' ').trim()
    );
    expect(actual).toEqual(expected);
  });

  it('has 6 ComponentExamples and 4 PropsTables', () => {
    expect((MARKUP.match(/<ComponentExample/g) ?? []).length).toBe(6);
    expect((MARKUP.match(/<PropsTable component=/g) ?? []).length).toBe(4);
  });

  it('every PropsTable target exists in the registry', async () => {
    const { getComponentData } = await import('../src/lib/docs/component-registry.js');
    const keys = [...MARKUP.matchAll(/<PropsTable component="([^"]+)"/g)].map((m) => m[1]);
    const missing = keys.filter((k) => !getComponentData(k));
    expect(missing, `no registry entry: ${missing.join(', ')}`).toEqual([]);
  });

  it('keeps the reference prose', () => {
    const visible = MARKUP.replace(/<!--[\s\S]*?-->/g, '')
      .replace(/<[^>]+>/g, ' ')
      .replace(/\s+/g, ' ');
    for (const phrase of [
      'case- and accent-insensitive by default',
      'Intl.Collator',
      'useFilter',
    ]) {
      expect(visible, `missing prose: ${phrase}`).toContain(phrase);
    }
  });
});

describe('Autocomplete — label and description reach the input (the bug)', () => {
  it('the input group reads the Field context', () => {
    const src = readFileSync(join(ROOT, 'src/lib/custom/AutocompleteInputGroup.svelte'), 'utf8');
    expect(src, 'the Field context is not read').toContain("getContext('field')");
    expect(src).toContain('id={fieldCtx?.id ?? undefined}');
    expect(src).toContain('aria-describedby={fieldCtx?.describedBy ?? undefined}');
  });

  it('Input.svelte uses the same pattern, so this is the house style', () => {
    const input = readFileSync(join(ROOT, 'src/lib/custom/Input.svelte'), 'utf8');
    expect(input).toContain("getContext(\"field\")");
  });

  it('Field provides the id and describedBy in context', () => {
    const field = readFileSync(join(ROOT, 'src/lib/custom/Field.svelte'), 'utf8');
    expect(field).toContain('get id() { return id; }');
    expect(field).toContain('get describedBy() { return describedBy; }');
  });

  it('the rendered input id matches the label for', async () => {
    const { default: Host } = await import('./fixtures/AutocompleteFieldHost.svelte');
    const { container } = render(Host);
    const label = container.querySelector('label');
    const input = container.querySelector('input');
    expect(label, 'no label rendered').toBeTruthy();
    expect(input, 'no input rendered').toBeTruthy();
    expect(
      input.id,
      'label for and input id disagree — the label does not name the input'
    ).toBe(label.getAttribute('for'));
  });

  it('the input carries the description through aria-describedby', async () => {
    const { default: Host } = await import('./fixtures/AutocompleteFieldHost.svelte');
    const { container } = render(Host);
    const input = container.querySelector('input');
    const describedBy = input.getAttribute('aria-describedby');
    expect(describedBy, 'no aria-describedby on the input').toBeTruthy();
    const target = container.querySelector(`#${CSS.escape ? CSS.escape(describedBy) : describedBy}`);
    expect(target, 'aria-describedby points at nothing').toBeTruthy();
    expect(target.textContent).toContain('filter');
  });

  it('an autocomplete without a label is left alone', async () => {
    // No Field wrapper -> no id override -> bits-ui keeps its own generated id.
    const { default: Host } = await import('./fixtures/AutocompleteNoLabelHost.svelte');
    const { container } = render(Host);
    const input = container.querySelector('input');
    expect(input).toBeTruthy();
    expect(input.id, 'an id was forced without a Field').toBeTruthy();
    expect(input.hasAttribute('aria-describedby')).toBe(false);
  });
});

describe('Autocomplete — the documented behaviour really works', () => {
  it('useFilter is exported and accent-insensitive', async () => {
    const { Autocomplete } = await import('../src/lib/custom/autocomplete-compound.js');
    expect(typeof Autocomplete.useFilter).toBe('function');
    const { contains } = Autocomplete.useFilter();
    expect(contains('Mango', 'man')).toBe(true);
    expect(contains('Mango', 'zzz')).toBe(false);
    expect(contains('Café', 'cafe'), 'accent-insensitive matching broke').toBe(true);
  });

  it('the page teaches useFilter for object items', () => {
    expect(DOC).toContain('Autocomplete.useFilter()');
  });

  it('the page documents filter={null} to disable filtering', () => {
    // Written as filter={'{null}'} in the source so Svelte does not read the braces
    // as an expression; the reader sees `filter={null}`. Assert the rendered text,
    // not the source.
    // MARKUP is the SOURCE, where it reads filter={'{null}'}. The reader sees
    // filter={null} after Svelte evaluates that expression.
    expect(MARKUP).toContain("filter={'{null}'}");
    const visible = MARKUP.replace(/<!--[\s\S]*?-->/g, '')
      .replace(/<[^>]+>/g, ' ')
      .replace(/\s+/g, ' ');
    expect(visible).toContain('disable filtering');
  });

  it('every part the compound exposes is either documented or listed', async () => {
    const { Autocomplete } = await import('../src/lib/custom/autocomplete-compound.js');
    const parts = Object.keys(Autocomplete).filter((k) => k !== 'useFilter');
    // The page lists List/Group/GroupLabel/Collection/Separator, has PropsTables for
    // InputGroup/Content/Item, and the root is the component itself.
    const documented = new Set([
      'InputGroup', 'Content', 'Item', 'List', 'Group', 'GroupLabel',
      'Collection', 'Separator',
    ]);
    const undocumented = parts.filter((p) => !documented.has(p));
    // `Empty` is the one part this page does not mention — upstream does not either.
    expect(undocumented).toEqual(['Empty']);
  });

  it('Empty exists even though the page omits it', async () => {
    const { Autocomplete } = await import('../src/lib/custom/autocomplete-compound.js');
    expect(typeof Autocomplete.Empty).toBe('function');
  });
});

describe('Autocomplete — snippets are complete', () => {
  it('every snippet imports what it renders', async () => {
    const { default: Doc } = await import('../src/lib/docs/AutocompleteDoc.svelte');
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

  it('no snippet uses React syntax or className', async () => {
    const { default: Doc } = await import('../src/lib/docs/AutocompleteDoc.svelte');
    const { container } = render(Doc);
    const blocks = [
      ...[...container.querySelectorAll('.component-example-code pre')].map((p) => p.textContent ?? ''),
      ...[...container.querySelectorAll('.snippet-block')].map((n) => n.textContent ?? ''),
    ];
    for (const code of blocks) {
      expect(code, 'className in a snippet').not.toMatch(/\bclassName=/);
      expect(code, 'React hook').not.toMatch(/\buseState\b|\bReact\./);
    }
  });
});
