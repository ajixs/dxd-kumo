import { describe, it, expect, afterEach } from 'vitest';
import { cleanup, render, fireEvent } from '@testing-library/svelte';
import { readFileSync } from 'node:fs';
import { join } from 'node:path';

/**
 * Table audit.
 *
 * Reference: original/.../pages/components/table.mdx
 *
 * One real bug, and it was the worst kind for a port: THE TANSTACK SECTION
 * SHOWED REACT CODE.
 *
 * Upstream is a React library, so its example uses `useReactTable`, `flexRender`
 * and JSX. The port copied it and only swapped the import specifier to
 * `@dxd/kumo`. A Svelte user landing on "TanStack Table Integration" got code
 * they cannot paste, cannot compile, and cannot run — on a page whose every other
 * snippet is Svelte. Rewritten against `@tanstack/svelte-table`
 * (`createSvelteTable` + `FlexRender`), which is the Svelte binding for the same
 * headless core, with a visible note naming the package to install.
 *
 * That snippet imports a package this repo does not install, so the per-page
 * snippet verifier cannot render it. Rather than let it fail or silently pass,
 * `tests/snippet-verify.test.js` now reports third-party integration snippets
 * separately: "10/10 snippet standalone & render; 1 skipped as third-party
 * integration". The rule is explicit and general — anything importing a specifier
 * other than `svelte` or `@dxd/kumo` is documented integration, not a pasteable
 * standalone.
 *
 * Also fixed: the migration snippet was labelled `lang="tsx"` while its content
 * is Svelte (`<script>`, `$state`), so the code panel highlighted it as React.
 *
 * Verified in the browser and correct as documented:
 * - 8 ComponentExamples, no overflow, no console errors.
 * - Semantic markup: 17 `<thead>`, 17 `<tbody>`, 68 `<th>`, 264 `<td>` across the
 *   demos, which is what the Accessibility section promises.
 * - Checkboxes are bits-ui buttons with `role="checkbox"` and real labels
 *   ("Select all rows", "Select row"). Clicking one row takes the header to
 *   `aria-checked="mixed"`; clicking select-all takes all four to `true`.
 * - `Table.Row variant="selected"` swaps the row to `bg-kumo-tint`, which is the
 *   "Selected Row" demo.
 * - `layout="fixed"` really applies `table-fixed` plus a `<colgroup>`.
 * - Sticky Column demos apply `sticky` to six cells.
 * - `Table.ResizeHandle` renders a `<button aria-label="Resize column">`, though
 *   no demo uses it — upstream has no live demo for it either, only the API row.
 */
afterEach(cleanup);

const ROOT = process.cwd();
const DOC = readFileSync(join(ROOT, 'src/lib/docs/TableDoc.svelte'), 'utf8');
const MARKUP = DOC.slice(DOC.lastIndexOf('</script>') + '</script>'.length);

describe('Table — page structure matches the reference', () => {
  it('keeps the reference heading sequence', () => {
    const expected = [
      'Installation', 'Barrel', 'Granular', 'Usage', 'Examples',
      'With Checkboxes', 'Compact Header', 'Selected Row',
      'Fixed Layout with Column Sizes', 'Sticky Column',
      'Compact Header with Sticky Column', 'Full Example', 'API Reference',
      'Table', 'Table.Header', 'Table.Body', 'Table.Row', 'Table.Head',
      'Table.Cell', 'Table.CheckHead', 'Table.CheckCell', 'Table.ResizeHandle',
      'TanStack Table Integration', 'Accessibility', 'Semantic HTML',
      'Checkbox Labels', 'Keyboard Navigation',
    ];
    const actual = [...MARKUP.matchAll(/<h([234])[^>]*>([\s\S]*?)<\/h\1>/g)].map((m) =>
      m[2].replace(/<[^>]+>/g, '').replace(/\s+/g, ' ').trim()
    );
    expect(actual).toEqual(expected);
  });

  it('has 8 ComponentExamples and 9 PropsTables', () => {
    expect((MARKUP.match(/<ComponentExample/g) ?? []).length).toBe(8);
    expect((MARKUP.match(/<PropsTable component=/g) ?? []).length).toBe(9);
  });

  it('every documented part has a registry entry', async () => {
    const { getComponentData } = await import('../src/lib/docs/component-registry.js');
    const keys = [...MARKUP.matchAll(/<PropsTable component="([^"]+)"/g)].map((m) => m[1]);
    const missing = keys.filter((k) => !getComponentData(k));
    expect(missing, `no registry entry: ${missing.join(', ')}`).toEqual([]);
  });

  it('keeps the Accessibility prose', () => {
    expect(MARKUP).toContain('semantic <code>&lt;table&gt;</code>');
    expect(MARKUP).toContain('Always provide <code>aria-label</code>');
    expect(MARKUP).toContain('moves focus through interactive elements');
  });
});

describe('Table — the TanStack section teaches Svelte, not React', () => {
  it('the snippet uses the Svelte binding', () => {
    expect(DOC).toContain('createSvelteTable');
    expect(DOC).toContain('@tanstack/svelte-table');
  });

  it('the snippet is not React', () => {
    // Pull just the snippet body, not the comment that explains the rewrite.
    const start = DOC.indexOf('const tanstackCode = `');
    const body = DOC.slice(start, DOC.indexOf('`;', start));
    expect(body, 'React hook left in the snippet').not.toContain('useReactTable');
    // `getResizeHandler()` is TanStack's own API and is valid in both bindings;
    // the JSX shape to look for is the React-only `key=` attribute and the
    // camelCase event handlers React uses.
    expect(body, 'React key attribute left in').not.toContain('key={headerGroup.id}');
    expect(body, 'React event handler left in').not.toContain('onMouseDown=');
    expect(body, 'React event handler left in').not.toContain('onTouchStart=');
    // Svelte-specific shapes must be present instead.
    expect(body).toContain('$props()');
    expect(body).toContain('{#each');
  });

  it('the page says the package must be installed', () => {
    expect(MARKUP).toContain('npm install @tanstack/svelte-table');
    expect(MARKUP).toContain('Note for this port');
  });

  it('the snippet is labelled svelte, not tsx', () => {
    expect(DOC).toContain('<Snippet code={tanstackCode} lang="svelte" />');
    expect(DOC).not.toContain('<Snippet code={tanstackCode} lang="tsx" />');
  });

  it('the migration snippet is labelled svelte too', () => {
    // Its content is Svelte ($state, <script>), so tsx highlighted it wrongly.
    expect(DOC).toContain('<Snippet code={migrationCode} lang="svelte" />');
  });

  it('no Svelte snippet is labelled tsx', () => {
    // A `lang="tsx"` label on a block containing $state or <script> is a lie.
    const labelled = [...DOC.matchAll(/<Snippet code=\{(\w+)\} lang="tsx" \/>/g)].map((m) => m[1]);
    for (const name of labelled) {
      const start = DOC.indexOf(`const ${name} = `);
      if (start === -1) continue;
      const body = DOC.slice(start, DOC.indexOf('`;', start));
      expect(body, `${name} is Svelte but labelled tsx`).not.toMatch(/\$state|<script>/);
    }
  });
});

describe('Table — rendering', () => {
  async function mount() {
    const { default: Doc } = await import('../src/lib/docs/TableDoc.svelte');
    return render(Doc);
  }

  it('uses semantic table markup', async () => {
    const { container } = await mount();
    expect(container.querySelectorAll('thead').length).toBeGreaterThan(0);
    expect(container.querySelectorAll('tbody').length).toBeGreaterThan(0);
    expect(container.querySelectorAll('th').length).toBeGreaterThan(0);
    expect(container.querySelectorAll('td').length).toBeGreaterThan(0);
  });

  it('checkboxes carry real labels', async () => {
    const { container } = await mount();
    const boxes = [...container.querySelectorAll('[role="checkbox"]')];
    expect(boxes.length).toBeGreaterThan(0);
    for (const box of boxes) {
      expect(box.getAttribute('aria-label'), 'checkbox without a name').toBeTruthy();
    }
  });

  it('selecting one row makes the header checkbox mixed', async () => {
    const { container } = await mount();
    const examples = [...container.querySelectorAll('.component-example')];
    const withCheckboxes = examples[1];
    const boxes = [...withCheckboxes.querySelectorAll('[role="checkbox"]')];
    expect(boxes.length).toBeGreaterThan(1);
    expect(boxes[0].getAttribute('aria-checked')).toBe('false');

    await fireEvent.click(boxes[1]);
    await new Promise((r) => setTimeout(r, 80));
    expect(boxes[0].getAttribute('aria-checked'), 'header did not go mixed').toBe('mixed');
  });

  it('select-all checks every row', async () => {
    const { container } = await mount();
    const examples = [...container.querySelectorAll('.component-example')];
    const boxes = [...examples[1].querySelectorAll('[role="checkbox"]')];
    await fireEvent.click(boxes[0]);
    await new Promise((r) => setTimeout(r, 80));
    const states = boxes.map((b) => b.getAttribute('aria-checked'));
    expect(states.every((s) => s === 'true'), `states: ${states}`).toBe(true);
  });

  it('the Selected Row demo tints the chosen row', async () => {
    const { container } = await mount();
    const examples = [...container.querySelectorAll('.component-example')];
    const demo = examples[3];
    const rows = [...demo.querySelectorAll('tbody tr')];
    expect(rows[0].className).not.toContain('bg-kumo-tint');

    const boxes = [...demo.querySelectorAll('[role="checkbox"]')];
    await fireEvent.click(boxes[1]);
    await new Promise((r) => setTimeout(r, 80));
    const tinted = [...demo.querySelectorAll('tbody tr')].filter((r) =>
      r.className.includes('bg-kumo-tint')
    );
    expect(tinted.length, 'no row was tinted').toBe(1);
  });

  it('the fixed-layout demo applies table-fixed and a colgroup', async () => {
    const { container } = await mount();
    const examples = [...container.querySelectorAll('.component-example')];
    const demo = examples[4];
    const table = demo.querySelector('table');
    expect(table.className).toContain('table-fixed');
    expect(demo.querySelectorAll('colgroup col').length).toBe(3);
  });

  it('the sticky-column demo really sticks cells', async () => {
    const { container } = await mount();
    const examples = [...container.querySelectorAll('.component-example')];
    const sticky = [...examples[5].querySelectorAll('th, td')].filter((c) =>
      c.className.includes('sticky')
    );
    expect(sticky.length, 'no sticky cells').toBeGreaterThan(0);
  });

  it('Table.ResizeHandle renders a labelled button', async () => {
    const { default: Table } = await import('../src/lib/custom/table-compound.js');
    const Host = (await import('./fixtures/TableResizeHandleHost.svelte')).default;
    const { container } = render(Host);
    const handle = container.querySelector('button[aria-label="Resize column"]');
    expect(handle, 'resize handle did not render').toBeTruthy();
    expect(Table.ResizeHandle).toBeTruthy();
  });
});
