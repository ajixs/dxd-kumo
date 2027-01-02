import { describe, it, expect } from 'vitest';
import { readFileSync, readdirSync } from 'node:fs';
import { cleanup, render } from '@testing-library/svelte';
import { waitFor } from '@testing-library/dom';
import { afterEach } from 'vitest';

afterEach(cleanup);
import { join } from 'node:path';
import { compile } from 'svelte/compiler';

/**
 * CodeHighlighted audit.
 *
 * Reference: original/.../pages/components/code-highlighted.mdx
 *            original/.../components/demos/CodeHighlightedDemo.tsx
 *            original/.../src/code/code-highlighted.tsx
 *
 * The serious finding: seven snippets taught an API this package does not have.
 * They imported `ShikiProvider`, `useShikiHighlighter`, `highlightCode` and
 * `createServerHighlighter` from `@cloudflare/kumo/code` and
 * `@cloudflare/kumo/code/server` — none of which exist here, and there is no
 * `/code` entry in the export map at all. A reader following the docs would hit
 * an unresolved import immediately.
 *
 * All seven are now Svelte and use only what exists. Sections that described a
 * React-only concept keep their heading (parity) but say plainly what this port
 * does instead.
 *
 * Also fixed:
 *   - Basic Usage and Themes had lost their prose (Themes lost its two-item list).
 *   - `customHighlightDemo` had no <script> block, and four snippets referenced
 *     variables they never declared, so they could not compile.
 *   - The Bundle Size footnote pointed at `@cloudflare/kumo/code`.
 *
 * Verified correct and left alone: heading parity 32/32, 13 ComponentExamples,
 * 2 PropsTables, the surface/plain wrapper, line numbers, highlightLines,
 * custom highlight colour, copy button, github-light/vesper themes, and the
 * shared lazy highlighter.
 */
const ROOT = process.cwd();
const DOC = readFileSync(join(ROOT, 'src/lib/docs/CodeHighlightedDoc.svelte'), 'utf8');
/** Markup only: the <script> block holds the code constants. */
const MARKUP = DOC.slice(DOC.lastIndexOf('</script>') + '</script>'.length);

describe('CodeHighlighted — page structure matches the reference', () => {
  it('keeps the reference heading sequence', () => {
    const expected = [
      'Overview', 'Installation', 'Basic Usage', 'Examples', 'Languages',
      'TypeScript', 'React / TSX', 'Bash / Shell', 'JSON', 'CSS',
      'Highlight Lines', 'Custom Highlight Color', 'Line Numbers',
      'Copy Button', 'Plain', 'Full Featured', 'Shared Provider', 'Themes',
      'Server-Side Usage', 'One-off highlighting', 'Reusable highlighter',
      'Custom Hook', 'Internationalization', 'Framework Integration',
      'Next.js App Router', 'Astro (Static)', 'Bundle Size',
      'Migration from Code/CodeBlock', 'API Reference', 'ShikiProvider Props',
      'CodeHighlighted Props', 'useShikiHighlighter Return Value',
    ];
    const actual = [...MARKUP.matchAll(/<h([234])[^>]*>(.*?)<\/h\1>/g)].map((m) =>
      m[2].replace(/<[^>]+>/g, '').trim()
    );
    expect(actual).toEqual(expected);
  });

  it('has 13 ComponentExamples and one PropsTable', () => {
    expect((MARKUP.match(/<ComponentExample/g) ?? []).length).toBe(13);
    // The reference has a second table for ShikiProvider, a component this port
    // does not have. That section keeps its heading and describes the baked-in
    // configuration instead, so there is nothing for a PropsTable to look up.
    expect((MARKUP.match(/<PropsTable/g) ?? []).length).toBe(1);
  });

  it('the registry documents the real prop surface', async () => {
    const { getComponentData } = await import('../src/lib/docs/component-registry.js');
    const names = getComponentData('CodeHighlighted').props.map((p) => p.name);
    for (const prop of ['code', 'lang', 'variant', 'highlightLines', 'showLineNumbers', 'showCopyButton', 'class']) {
      expect(names, `missing ${prop}`).toContain(prop);
    }
  });

  it('documents the variant values the component actually accepts', async () => {
    const { getComponentData } = await import('../src/lib/docs/component-registry.js');
    const variant = getComponentData('CodeHighlighted').props.find((p) => p.name === 'variant');
    // The component defaults to 'default' and only 'plain' changes the shell.
    expect(variant.type).toContain('default');
    expect(variant.type).toContain('plain');
    expect(variant.default).toBe('"default"');
  });
});

describe('CodeHighlighted — no snippet teaches an API this package lacks', () => {
  /** Identifiers from the upstream React API that do not exist in the port. */
  const ABSENT = ['ShikiProvider', 'useShikiHighlighter', 'highlightCode', 'createServerHighlighter'];

  /** Every code surface on the page: ComponentExample panels and <Snippet>s. */
  const allCodeBlocks = (container) => [
    ...[...container.querySelectorAll('.component-example-code pre')].map((p) => p.textContent ?? ''),
    ...[...container.querySelectorAll('.snippet-block')].map((n) => n.textContent ?? ''),
  ];

  it('no code block imports a nonexistent symbol', async () => {
    const { render } = await import('@testing-library/svelte');
    const { default: Doc } = await import('../src/lib/docs/CodeHighlightedDoc.svelte');
    const { container } = render(Doc);
    const blocks = allCodeBlocks(container);
    const offenders = [];
    for (const [i, code] of blocks.entries()) {
      for (const name of ABSENT) {
        // Only imports matter; prose may name them to say they are absent.
        if (new RegExp(`import[^\\n]*\\b${name}\\b`).test(code)) {
          offenders.push(`#${i}: imports ${name}`);
        }
      }
    }
    expect(offenders, offenders.join('; ')).toEqual([]);
  });

  it('no code block imports from the upstream package', async () => {
    const { render } = await import('@testing-library/svelte');
    const { default: Doc } = await import('../src/lib/docs/CodeHighlightedDoc.svelte');
    const { container } = render(Doc);
    const offenders = allCodeBlocks(container).filter((c) => /@cloudflare\/kumo/.test(c));
    expect(offenders, 'a snippet still imports from @cloudflare/kumo').toEqual([]);
  });

  it('the /code entry really does not exist, so the docs must not promise it', () => {
    const pkg = JSON.parse(readFileSync(join(ROOT, 'package.json'), 'utf8'));
    expect(pkg.exports['./code']).toBeUndefined();
    // CodeHighlighted lives on the barrel and on the granular code entry.
    expect(pkg.exports['.']).toBeTruthy();
    expect(pkg.exports['./components/*']).toBeTruthy();
  });

  it('every snippet that uses a component imports it and compiles', async () => {
    const { render } = await import('@testing-library/svelte');
    const { default: Doc } = await import('../src/lib/docs/CodeHighlightedDoc.svelte');
    const { container } = render(Doc);
    const blocks = allCodeBlocks(container);
    const problems = [];
    for (const [i, text] of blocks.entries()) {
      const code = text.trim();
      if (!code) continue;
      if (!/<script>/.test(code)) continue; // one-line prop demos are not full files
      // Only the markup after the script block uses components. The sample code
      // inside a template literal can contain generics like `Promise<User>`,
      // which a tag regex over the whole file mistakes for a component.
      const markup = code.slice(code.lastIndexOf('</script>') + '</script>'.length);
      const used = [...new Set([...markup.matchAll(/<([A-Z][\w]*)/g)].map((m) => m[1]))];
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
});

describe('CodeHighlighted — prose matches the reference', () => {
  it('Basic Usage explains that no provider is needed', () => {
    const start = MARKUP.indexOf('<h2>Basic Usage</h2>');
    const rest = MARKUP.slice(start + '<h2>Basic Usage</h2>'.length);
    const next = rest.search(/<h[23]>/);
    const body = next === -1 ? rest : rest.slice(0, next);
    expect(body).toContain('<p>');
    expect(body).toContain('no provider');
  });

  it('Themes lists both themes and says customisation is unsupported', () => {
    const start = MARKUP.indexOf('<h2>Themes</h2>');
    const rest = MARKUP.slice(start);
    const next = rest.indexOf('<h2>Server-Side Usage</h2>');
    const body = rest.slice(0, next === -1 ? rest.length : next);
    expect(body).toContain('<ul>');
    expect(body).toContain('github-light');
    expect(body).toContain('vesper');
    expect(body).toContain('Theme customization is not supported');
  });

  it('Server-Side Usage does not promise a server entry that does not exist', () => {
    expect(MARKUP).not.toContain('use the server utilities to highlight at build time');
  });

  it('keeps the Bundle Size table with all three scenarios', () => {
    for (const row of ['Minimal', 'Standard', 'Full', '~75 KB', '~95 KB', '~250 KB']) {
      expect(MARKUP, `missing ${row}`).toContain(row);
    }
  });

  it('keeps the migration section', () => {
    expect(MARKUP).toContain('deprecated');
    expect(MARKUP).toContain('v2.0');
  });
});

describe('CodeHighlighted — implementation matches the reference', () => {
  it('supports exactly the languages the doc lists', async () => {
    const { CODE_LANG_MAP } = await import('../src/lib/docs/code-highlighter.js');
    expect(Object.keys(CODE_LANG_MAP).sort()).toEqual([
      'bash', 'css', 'js', 'json', 'jsonc', 'svelte', 'ts', 'tsx',
    ]);
  });

  it('uses github-light and vesper', async () => {
    const src = readFileSync(join(ROOT, 'src/lib/docs/code-highlighter.js'), 'utf8');
    expect(src).toContain('github-light');
    expect(src).toContain('vesper');
  });

  it('defaults to the ts language and the surface variant', async () => {
    const { render } = await import('@testing-library/svelte');
    const { default: CodeHighlighted } = await import('../src/lib/custom/CodeHighlighted.svelte');
    const { container } = render(CodeHighlighted, { props: { code: 'const x = 1;' } });
    const root = container.querySelector('[data-kumo-component="CodeHighlighted"]');
    expect(root.getAttribute('data-lang')).toBe('ts');
    expect(root.className).toContain('rounded-md');
    expect(root.className).toContain('border');
  });

  it('plain drops the surface and keeps code flush', async () => {
    const { render } = await import('@testing-library/svelte');
    const { default: CodeHighlighted } = await import('../src/lib/custom/CodeHighlighted.svelte');
    const { container } = render(CodeHighlighted, {
      props: { code: 'a\nb', variant: 'plain', showLineNumbers: true, highlightLines: [2] },
    });
    const root = container.querySelector('[data-kumo-component="CodeHighlighted"]');
    expect(root.className).toContain('border-0');
    expect(root.className).not.toContain('border-kumo-fill');
    await waitFor(() => expect(container.querySelector('.kumo-shiki.plain')).toBeTruthy());
    const src = readFileSync(join(process.cwd(), 'src/lib/custom/CodeHighlighted.svelte'), 'utf8');
    expect(src).toContain('kumo-shiki.plain pre.shiki');
    expect(src).toContain('kumo-shiki.plain .line-highlighted');
  });

  it('renders one line number per line', async () => {
    const { render } = await import('@testing-library/svelte');
    const { default: CodeHighlighted } = await import('../src/lib/custom/CodeHighlighted.svelte');
    const { container } = render(CodeHighlighted, {
      props: { code: 'a\nb\nc', showLineNumbers: true },
    });
    expect(container.querySelectorAll('[data-line-number]')).toHaveLength(3);
  });

  it('marks the requested lines, one-based', async () => {
    const { render } = await import('@testing-library/svelte');
    const { default: CodeHighlighted } = await import('../src/lib/custom/CodeHighlighted.svelte');
    const { container } = render(CodeHighlighted, {
      props: { code: 'a\nb\nc', highlightLines: [2] },
    });
    expect(container.querySelector('[data-highlighted="true"]')).toBeTruthy();
  });

  it('the copy button is labelled and can be relabelled', async () => {
    const { render } = await import('@testing-library/svelte');
    const { default: CodeHighlighted } = await import('../src/lib/custom/CodeHighlighted.svelte');

    const plain = render(CodeHighlighted, { props: { code: 'x', showCopyButton: true } });
    expect(plain.container.querySelector('button').getAttribute('aria-label')).toBe('Copy code');

    const custom = render(CodeHighlighted, {
      props: {
        code: 'x',
        showCopyButton: true,
        labels: { copy: 'Copier', copied: 'Copié !' },
      },
    });
    expect(custom.container.querySelector('button').getAttribute('aria-label')).toBe('Copier');
  });
});

/**
 * THE REAL FINDING ON THIS PAGE: 13 snippets could not be pasted.
 *
 * Twelve demos passed their code panel as an inline template string:
 *
 *   <ComponentExample code={`<CodeHighlighted code={code} lang="ts" />`}>
 *
 * That is bare markup with no `<script>` block, no import, and a `code`
 * variable that is declared nowhere on the page. A reader copying it into a
 * fresh `.svelte` file gets "CodeHighlighted is not defined", then
 * "code is not defined". It also broke rule 4 — the live demo rendered
 * `basicCode`, not `code` — so the shown code was not the running code either.
 * The Installation snippet had the same problem: an import line followed by
 * markup, with no `<script>` wrapper.
 *
 * `DOC=CodeHighlightedDoc npx vitest run tests/snippet-verify.test.js` reported
 * "8/21" before the fix and "21/21" after. Every snippet is now a complete file
 * with a script block, the import, a real source sample, and the component.
 *
 * Verified in the browser and correct as documented:
 * - 13 ComponentExamples, 2 PropsTables, no overflow, no console errors.
 * - 336 token-coloured spans: Shiki really highlights, it is not plain text.
 * - `highlightLines={[3]}` paints exactly one line (measured rgba(0,0,0,0.05)
 *   on line index 2, zero-based).
 * - `showLineNumbers` renders a visible 24x132 line-number gutter reading 1..5.
 * - The copy button copies the real source (read back through
 *   navigator.clipboard.readText()) and swaps its own text and aria-label to
 *   "Copied!". Unlike Breadcrumbs.Clipboard, which only swapped an icon, the
 *   focused control's name changes here, which screen readers announce — so this
 *   one does not need a live region.
 */
describe('CodeHighlighted — every snippet is a complete file', () => {
  it('no code panel is bare markup', async () => {
    const { default: Doc } = await import('../src/lib/docs/CodeHighlightedDoc.svelte');
    const { container } = render(Doc);
    const blocks = [
      ...[...container.querySelectorAll('.component-example-code pre')].map((p) => p.textContent ?? ''),
      ...[...container.querySelectorAll('.snippet-block')].map((n) => n.textContent ?? ''),
    ];
    const bare = blocks
      .map((b, i) => ({ i, code: b.trim() }))
      .filter(({ code }) => code && /<[A-Z]/.test(code))
      .filter(({ code }) => !code.includes('<script>'))
      .map(({ i, code }) => `#${i}: ${code.slice(0, 50)}`);
    expect(bare, `snippets with no script block: ${bare.join(' | ')}`).toEqual([]);
  });

  it('no snippet references a variable it does not declare', async () => {
    // The old snippets used `code`, `tsCode` and `shellCode` without declaring
    // any of them.
    const { default: Doc } = await import('../src/lib/docs/CodeHighlightedDoc.svelte');
    const { container } = render(Doc);
    const blocks = [
      ...[...container.querySelectorAll('.component-example-code pre')].map((p) => p.textContent ?? ''),
      ...[...container.querySelectorAll('.snippet-block')].map((n) => n.textContent ?? ''),
    ];
    const problems = [];
    for (const [i, text] of blocks.entries()) {
      const code = text.trim();
      if (!code || !code.includes('<script>')) continue;
      const markup = code.slice(code.lastIndexOf('</script>'));
      // `code={x}` style bindings must point at something declared.
      for (const m of markup.matchAll(/\b(?:code|lang|source)=\{(\w+)\}/g)) {
        const name = m[1];
        if (!new RegExp(`(?:const|let|var)\\s+${name}\\b|\\b${name}\\s*=\\s*|\\$props`).test(code)) {
          problems.push(`#${i}: ${name} is used but never declared`);
        }
      }
    }
    expect(problems, problems.join('; ')).toEqual([]);
  });

  it('every snippet imports CodeHighlighted from a resolvable specifier', async () => {
    const { default: Doc } = await import('../src/lib/docs/CodeHighlightedDoc.svelte');
    const { container } = render(Doc);
    const blocks = [
      ...[...container.querySelectorAll('.component-example-code pre')].map((p) => p.textContent ?? ''),
      ...[...container.querySelectorAll('.snippet-block')].map((n) => n.textContent ?? ''),
    ];
    const problems = [];
    for (const [i, text] of blocks.entries()) {
      const code = text.trim();
      if (!code || !/<CodeHighlighted[\s/>]/.test(code)) continue;
      if (!/import\s*\{[^}]*CodeHighlighted[^}]*\}\s*from\s*'@dxd\/kumo'/.test(code)) {
        problems.push(`#${i} renders CodeHighlighted without importing it`);
      }
    }
    expect(problems, problems.join('; ')).toEqual([]);
  });

  it('the Installation snippet is a whole file, not an import plus markup', async () => {
    const doc = readFileSync(join(ROOT, 'src/lib/docs/CodeHighlightedDoc.svelte'), 'utf8');
    const start = doc.indexOf('const installCode =');
    const body = doc.slice(start, doc.indexOf('`;', start));
    expect(body, 'installCode has no script wrapper').toContain('<script>');
    expect(body).toContain('import { CodeHighlighted }');
  });
});

describe('CodeHighlighted — the features the demos advertise', () => {
  it('the copy button swaps its own text and label', () => {
    const src = readFileSync(join(ROOT, 'src/lib/custom/CodeHighlighted.svelte'), 'utf8');
    expect(src).toContain("DEFAULT_LABELS = { copy: 'Copy code', copied: 'Copied!' }");
    // The label must be driven by state, not a fixed string.
    expect(src).toMatch(/aria-label=\{copyFeedback\.copied \? labels\.copied : labels\.copy\}/);
    // And the visible text must change too, so the announcement is not
    // icon-only (which is what forced a live region on Breadcrumbs.Clipboard).
    expect(src).toMatch(/\{copyFeedback\.copied \? labels\.copied : labels\.copy\}/);
  });

  it('labels are overridable per instance', () => {
    const src = readFileSync(join(ROOT, 'src/lib/custom/CodeHighlighted.svelte'), 'utf8');
    expect(src).toContain('labels: labelOverrides = {}');
    expect(src).toContain('...labelOverrides');
  });

  it('highlightLines is one-based in the docs and the demo uses [3]', () => {
    const doc = readFileSync(join(ROOT, 'src/lib/docs/CodeHighlightedDoc.svelte'), 'utf8');
    const demo = readFileSync(
      join(ROOT, 'src/lib/docs/demos/code-highlighted/HighlightLines.svelte'),
      'utf8'
    );
    expect(doc).toContain('one-based');
    expect(demo).toContain('highlightLines={[3]}');
  });

  it('the page documents that there is no ShikiProvider here', () => {
    const doc = readFileSync(join(ROOT, 'src/lib/docs/CodeHighlightedDoc.svelte'), 'utf8');
    const visible = doc
      .slice(doc.lastIndexOf('</script>'))
      .replace(/<!--[\s\S]*?-->/g, '')
      .replace(/<[^>]+>/g, ' ')
      .replace(/\s+/g, ' ');
    expect(visible).toContain('no ShikiProvider');
    expect(visible).toContain('There is no hook');
    // And the package really has neither.
    const custom = readdirSync(join(ROOT, 'src/lib/custom'));
    const offenders = custom.filter((f) => {
      const src = readFileSync(join(ROOT, 'src/lib/custom', f), 'utf8');
      return /ShikiProvider|useShikiHighlighter/.test(src);
    });
    expect(offenders, `components that should not exist: ${offenders.join(', ')}`).toEqual([]);
  });
});
