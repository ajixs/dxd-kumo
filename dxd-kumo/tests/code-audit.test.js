import { describe, it, expect, afterEach } from 'vitest';
import { cleanup, render } from '@testing-library/svelte';
import { readFileSync } from 'node:fs';
import { join } from 'node:path';

/**
 * Code page audit.
 *
 * Reference: none. There is no `code.mdx` upstream — `original/.../pages/
 * components/` contains only `code-highlighted.mdx`. This page is a port-only
 * addition documenting the deprecated `Code` component, so heading parity has no
 * reference to match; `check-heading-parity.mjs` reports "1 tanpa mdx upstream".
 *
 * ONE REAL DOCUMENTATION BUG: the page implied `lang` changes the rendering.
 *
 * It listed "Supported languages: ts, tsx, jsonc, bash, css" and showed three
 * demos side by side under a "Language Variants" heading. Measured in the
 * browser, all of them are identical: every entry in KUMO_CODE_VARIANTS.lang has
 * `classes: ''`, so `lang` contributes nothing to the class string, and the
 * computed colour (oklch(0.556 0 none)) and font are the same on every demo. A
 * reader would reasonably conclude the prop colours the code by language.
 *
 * The prop is not useless — it exists so a call site can be swapped to
 * `CodeHighlighted` without rewriting markup, and that component DOES use it
 * (CODE_LANG_MAP -> shiki). But the page never said so. Added a visible note.
 *
 * Verified in the browser and correct as documented:
 * - 4 ComponentExamples, 2 PropsTables (Code and CodeBlock), no overflow, no
 *   console errors.
 * - `Code` renders a bare <pre>; `Code.Block` renders a bordered <div> with
 *   `data-kumo-part="block"` wrapping a <pre>. Both carry
 *   `data-kumo-component="Code"`, which follows the family convention used
 *   across the package (component = family, part = member).
 * - Both documented import paths exist.
 *
 * Noted but NOT changed: `<h2>Basic Usage</h2>` and `<h3>Basic</h3>` show the
 * identical demo from the identical snippet constant. That is a deliberate
 * hero-then-example pattern on this page and `tests/code.test.js` asserts both
 * headings exist, so removing one would break an intentional test for no
 * functional gain.
 */
afterEach(cleanup);

const ROOT = process.cwd();
const DOC = readFileSync(join(ROOT, 'src/lib/docs/CodeDoc.svelte'), 'utf8');
const MARKUP = DOC.slice(DOC.lastIndexOf('</script>') + '</script>'.length);
const VARIANTS = readFileSync(join(ROOT, 'src/lib/custom/code-variants.js'), 'utf8');

/** The text a reader actually sees: no comments, no tags, collapsed whitespace. */
const visibleText = () =>
  MARKUP.replace(/<!--[\s\S]*?-->/g, '')
    .replace(/<[^>]+>/g, ' ')
    .replace(/&lt;/g, '<')
    .replace(/&gt;/g, '>')
    .replace(/\s+/g, ' ')
    .trim();

describe('Code — page structure', () => {
  it('keeps its own heading sequence', () => {
    const expected = [
      'Basic Usage', 'Installation', 'Barrel', 'Granular', 'Examples',
      'Basic', 'Code Block', 'Language Variants', 'API Reference',
    ];
    const actual = [...MARKUP.matchAll(/<h([234])[^>]*>([\s\S]*?)<\/h\1>/g)].map((m) =>
      m[2].replace(/<[^>]+>/g, '').replace(/\s+/g, ' ').trim()
    );
    expect(actual).toEqual(expected);
  });

  it('has 4 ComponentExamples and 2 PropsTables', () => {
    expect((MARKUP.match(/<ComponentExample/g) ?? []).length).toBe(4);
    const keys = [...MARKUP.matchAll(/<PropsTable component="([^"]+)"/g)].map((m) => m[1]);
    expect(keys).toEqual(['Code', 'CodeBlock']);
  });

  it('both PropsTable targets exist in the registry', async () => {
    const { getComponentData } = await import('../src/lib/docs/component-registry.js');
    for (const key of ['Code', 'CodeBlock']) {
      const data = getComponentData(key);
      expect(data, `${key} missing from the registry`).not.toBeNull();
      const names = data.props.map((p) => p.name);
      expect(names, `${key} does not document code`).toContain('code');
      expect(names, `${key} does not document lang`).toContain('lang');
    }
  });

  it('says the component is deprecated', () => {
    expect(MARKUP).toContain('Deprecated');
    expect(MARKUP).toContain('CodeHighlighted');
  });
});

describe('Code — lang really is inert here (the bug)', () => {
  it('every lang variant carries an empty class string', () => {
    // This is why the demos look identical. If a variant ever gains classes,
    // this test fails and the page note must be revisited.
    const entries = [...VARIANTS.matchAll(/(\w+): \{ classes: '([^']*)'/g)].map((m) => ({
      lang: m[1],
      classes: m[2],
    }));
    expect(entries.length, 'could not read the lang variants').toBe(5);
    for (const { lang, classes } of entries) {
      expect(classes, `${lang} gained classes; update the page note`).toBe('');
    }
  });

  it('the page says so, in visible markup', () => {
    // Strip comments AND tags: `<strong>no visual effect</strong>` splits the
    // phrase, so matching raw markup fails even though the text is present.
    const body = visibleText();
    expect(body).toContain('has no visual effect');
    expect(body).toContain('empty class string');
  });

  it('it points at CodeHighlighted as the component that does use lang', () => {
    const body = visibleText();
    expect(body).toContain('CodeHighlighted');
    expect(body).toContain('real grammar there');
  });

  it('CodeHighlighted really does use lang', () => {
    const hl = readFileSync(join(ROOT, 'src/lib/custom/CodeHighlighted.svelte'), 'utf8');
    expect(hl).toContain('CODE_LANG_MAP');
    expect(hl).toMatch(/codeToHtml\([^)]*lang:/);
  });

  it('all five documented languages exist as variants', () => {
    for (const lang of ['ts', 'tsx', 'jsonc', 'bash', 'css']) {
      expect(VARIANTS, `${lang} is documented but not a variant`).toContain(`${lang}: {`);
    }
  });
});

describe('Code — rendering', () => {
  it('Code renders a bare <pre>, not a container', async () => {
    const { default: Host } = await import('./fixtures/CodeHost.svelte');
    const { container } = render(Host, { props: { mode: 'plain' } });
    const el = container.querySelector('[data-kumo-component="Code"]');
    expect(el, 'no Code element').toBeTruthy();
    expect(el.tagName).toBe('PRE');
    expect(el.getAttribute('data-kumo-part'), 'plain Code should have no part').toBeNull();
    expect(el.textContent).toBe('const x = 1;');
  });

  it('Code.Block wraps the pre in a bordered container', async () => {
    const { default: Host } = await import('./fixtures/CodeHost.svelte');
    const { container } = render(Host, { props: { mode: 'block' } });
    const outer = container.querySelector('[data-kumo-part="block"]');
    expect(outer, 'no block container').toBeTruthy();
    expect(outer.tagName).toBe('DIV');
    expect(outer.className).toContain('rounded-md');
    expect(outer.className).toContain('border');
    const inner = outer.querySelector('pre');
    expect(inner, 'the block does not wrap a pre').toBeTruthy();
    expect(inner.textContent).toBe("const greeting = 'Hello!';");
  });

  it('Code.Block keeps the family component marker on both levels', async () => {
    // Convention across this package: component = family, part = member.
    const { default: Host } = await import('./fixtures/CodeHost.svelte');
    const { container } = render(Host, { props: { mode: 'block' } });
    const all = [...container.querySelectorAll('[data-kumo-component="Code"]')];
    expect(all.length, 'expected the container and the pre').toBe(2);
    expect(all.filter((n) => n.getAttribute('data-kumo-part') === 'block').length).toBe(1);
  });

  it('both documented import paths exist', async () => {
    const barrel = await import('../src/lib/custom/index.js');
    expect(barrel.Code, 'not on the barrel').toBeTruthy();
    const granular = await import('../src/lib/components/code.js');
    expect(granular.Code, 'not on the granular entry').toBeTruthy();
  });
});

describe('Code — snippets are runnable', () => {
  it('every snippet imports what it renders', async () => {
    const { default: Doc } = await import('../src/lib/docs/CodeDoc.svelte');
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
    const { default: Doc } = await import('../src/lib/docs/CodeDoc.svelte');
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
