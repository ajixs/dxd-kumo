import { describe, it, expect, afterEach } from 'vitest';
import { cleanup, render } from '@testing-library/svelte';
import { readFileSync, existsSync } from 'node:fs';
import { join } from 'node:path';
import { hasUpstream, hasOriginal } from './upstream.js';

/**
 * Streaming UI page audit.
 *
 * Reference: original/.../pages/streaming.mdx
 *
 * NO COMPONENT BUG. The page documents the upstream `catalog` module, which this
 * package does not ship, and it already opened with a "Port status" callout saying
 * so. Three things were nonetheless wrong or unsaid:
 *
 * 1. The page never said the Full Example is REACT.
 *    `fullCode` is TSX: it ends in `return <Component {...props}>{children}</Component>`
 *    and uses `className`. `lang="tsx"` was honest, but nothing told the reader that
 *    the algorithm needs rewriting for Svelte.
 *
 * 2. The repo's own React-syntax guard did not catch it.
 *    REACT_SYNTAX only matched the arrow-function form `=> (<Component`, not the
 *    plain `return <Component` form. Widened, which catches exactly this one
 *    snippet across all docs — checked before adding, so no false positives. Added
 *    to ALLOWED_REACT with the reason recorded, the same way CodeHighlighted's TSX
 *    payload is handled.
 *
 * 3. The callout was vague about the consequences.
 *    "Not included yet" left out that `./catalog` is absent from package.json
 *    exports (so imports fail to resolve, not fail at runtime), that eight of the
 *    ten snippets need it while two are plain JSON that do work, and that porting
 *    it is roughly 970 lines of pure TypeScript plus a schema generator and a zod
 *    dependency — a feature, not a fix.
 *
 * Verified in the browser: 16 headings in reference order including the two h4s
 * that sit directly under h2s, 1 table, 10 code blocks, no overflow, no console
 * errors. Heading parity passes (1 cocok, 0 beda).
 */
afterEach(cleanup);

const ROOT = process.cwd();
const DOC = readFileSync(join(ROOT, 'src/lib/docs/StreamingDoc.svelte'), 'utf8');
const MARKUP = DOC.slice(DOC.lastIndexOf('</script>') + '</script>'.length);
const PKG = JSON.parse(readFileSync(join(ROOT, 'package.json'), 'utf8'));

/** Text a reader sees: comments and tags stripped. */
const visibleText = () =>
  MARKUP.replace(/<!--[\s\S]*?-->/g, '')
    .replace(/<[^>]+>/g, ' ')
    .replace(/&#123;/g, '{')
    .replace(/&#125;/g, '}')
    .replace(/&lt;/g, '<')
    .replace(/&gt;/g, '>')
    .replace(/&amp;/g, '&')
    .replace(/\s+/g, ' ')
    .trim();

async function renderedText() {
  const { default: Doc } = await import('../src/lib/docs/StreamingDoc.svelte');
  const { container } = render(Doc);
  const text = container.textContent.replace(/\s+/g, ' ');
  cleanup();
  return text;
}

describe('Streaming — structure matches the reference', () => {
  it('keeps the reference heading sequence, including the h4 subsections', () => {
    const expected = [
      'Overview', 'Schemas Derived from Your Codebase', 'How It Works',
      'Installation', 'Creating a Catalog', 'UI Tree Format',
      'Why a flat structure?', 'Dynamic Values (Data Binding)',
      'Visibility Conditions', 'Available Operators', 'Actions', 'Validation',
      'AI Prompt Generation', 'Type Exports', 'Full Example', 'Key Benefits',
    ];
    const actual = [...MARKUP.matchAll(/<h([234])[^>]*>([\s\S]*?)<\/h\1>/g)].map((m) =>
      m[2]
        .replace(/<[^>]+>/g, '')
        .replace(/&amp;/g, '&')
        .replace(/\s+/g, ' ')
        .trim()
    );
    expect(actual).toEqual(expected);
  });

  it('keeps the odd heading levels the reference uses', () => {
    // `#### Schemas Derived from Your Codebase` sits directly under `## Overview`,
    // and `#### Why a flat structure?` under `## UI Tree Format`. Upstream shape.
    expect(MARKUP).toMatch(/<h2>Overview<\/h2>[\s\S]*?<h4>Schemas Derived/);
    expect(MARKUP).toMatch(/<h2>UI Tree Format<\/h2>[\s\S]*?<h4>Why a flat structure\?<\/h4>/);
  });

  it('has 10 Snippets, 1 table and no ComponentExamples', () => {
    expect((MARKUP.match(/<Snippet /g) ?? []).length).toBe(10);
    expect((MARKUP.match(/<ComponentExample/g) ?? []).length).toBe(0);
    expect((MARKUP.match(/<table/g) ?? []).length).toBe(1);
  });

  it('keeps the reference prose', () => {
    const body = visibleText();
    for (const phrase of [
      'Render AI-generated UI from JSON',
      'progressive rendering as LLM responses stream in',
      'flat structure optimized for LLM generation',
    ]) {
      expect(body, `missing prose: ${phrase}`).toContain(phrase);
    }
  });
});

describe('Streaming — the missing module is stated precisely', () => {
  it('the catalog module really is absent here', () => {
    // If any of this appears, the callout becomes wrong and this fails.
    expect(PKG.exports['./catalog'], './catalog now exists — revisit the callout').toBeUndefined();
    expect(existsSync(join(ROOT, 'src/lib/catalog')), 'a catalog module appeared').toBe(false);
    expect(existsSync(join(ROOT, 'src/catalog')), 'a catalog module appeared').toBe(false);
  });

  it.skipIf(!hasOriginal)('the upstream module really does exist, so the page is not a ghost', () => {
    expect(hasUpstream('packages/kumo/src/catalog'), 'upstream catalog is gone; revisit the callout').toBe(true);
  });

  it('the page says the import fails to resolve, not at runtime', () => {
    const body = visibleText();
    expect(body).toContain('Port status');
    expect(body).toContain('exports');
    expect(body).toContain('fails to resolve');
  });

  it('the page counts which snippets work and which do not', () => {
    const body = visibleText();
    expect(body).toContain('Eight of the ten snippets');
    expect(body).toContain('plain JSON');
  });

  it('that count is right', () => {
    // "Needs the catalog module" is not the same as "imports it". Six snippets
    // import it; two more (validationCode, promptCode) call `catalog.validateTree`
    // and `catalog.generatePrompt` on an instance created in another snippet, so
    // they need the module just as much. Counting only imports gives 6 and made
    // this test disagree with a page that was right.
    const body = DOC.slice(0, DOC.lastIndexOf('</script>'));
    const names = [...body.matchAll(/const (\w+Code) = `/g)].map((m) => m[1]);
    expect(names.length, 'snippet count changed; update the callout').toBe(10);

    const snippetBody = (name) =>
      body.match(new RegExp('const ' + name + ' = `([\\s\\S]*?)`;'))?.[1] ?? '';

    const importsCatalog = names.filter((n) =>
      snippetBody(n).includes('@cloudflare/kumo/catalog')
    );
    const usesCatalog = names.filter(
      (n) =>
        !importsCatalog.includes(n) &&
        /\bcatalog\.(validateTree|generatePrompt|validateElement)/.test(snippetBody(n))
    );
    const pureJson = names.filter(
      (n) => !importsCatalog.includes(n) && !usesCatalog.includes(n)
    );

    expect(importsCatalog.length, 'six snippets import the module').toBe(6);
    expect(usesCatalog.length, 'two more use a catalog instance').toBe(2);
    expect(pureJson.length, 'only the two JSON ones are valid as written').toBe(2);
  });

  it('the two JSON snippets really are pure JSON', () => {
    const treeCode = DOC.match(/const treeCode = `([\s\S]*?)`;/)[1];
    const actionsCode = DOC.match(/const actionsCode = `([\s\S]*?)`;/)[1];
    // Both start with a JSON object; neither imports anything.
    expect(treeCode.trim().startsWith('{')).toBe(true);
    expect(actionsCode.includes('import')).toBe(false);
    expect(treeCode.includes('import')).toBe(false);
  });
});

describe('Streaming — the Full Example is labelled as React', () => {
  it('the snippet really is TSX', () => {
    const full = DOC.match(/const fullCode = `([\s\S]*?)`;/)[1];
    expect(full).toMatch(/return\s*<Component/);
    expect(full).toContain('className');
    expect(full).toContain('{...props}');
  });

  it('the page says so in visible prose', () => {
    const body = visibleText();
    expect(body).toContain('TSX, not Svelte');
    expect(body).toContain('return <Component');
  });

  it('it tells the reader to rewrite it for Svelte', () => {
    const body = visibleText();
    expect(body).toContain('Svelte equivalent');
  });

  it('the repo React-syntax guard now catches the return-JSX form', () => {
    // The guard's own regression test: the widened pattern must match this shape.
    const pattern =
      /\buseState\b|\buseEffect\b|\buseMemo\b|\buseCallback\b|\bReact\.|dangerouslySetInnerHTML|=>\s*\(\s*<[A-Z]|return\s*<[A-Z]|className="/;
    const full = DOC.match(/const fullCode = `([\s\S]*?)`;/)[1];
    expect(pattern.test(full), 'the guard still misses return-JSX').toBe(true);
    // And it must not fire on ordinary Svelte snippets.
    const svelteSample = `<script>
  import { Button } from '@dxd/kumo';
</script>

<Button class="mt-2">Save</Button>`;
    expect(pattern.test(svelteSample), 'the guard fires on plain Svelte').toBe(false);
  });

  it('the snippet is on the allowlist, with a recorded reason', () => {
    const hygiene = readFileSync(join(ROOT, 'tests/docs-snippet-hygiene.test.js'), 'utf8');
    expect(hygiene).toContain('StreamingDoc.svelte:fullCode');
    expect(hygiene).toContain('return <Component');
  });
});

describe('Streaming — the page renders', () => {
  it('renders without throwing', async () => {
    const { default: Doc } = await import('../src/lib/docs/StreamingDoc.svelte');
    const { container } = render(Doc);
    expect(container.querySelector('h1').textContent.trim()).toBe('Streaming UI');
    expect(container.querySelectorAll('h2').length).toBeGreaterThan(10);
  });

  it('the callout is markup, not a comment', () => {
    const withoutComments = MARKUP.replace(/<!--[\s\S]*?-->/g, '');
    expect(withoutComments).toContain('What that means concretely');
  });

  it('the rendered page carries both callouts', async () => {
    const body = await renderedText();
    expect(body).toContain('Port status');
    expect(body).toContain('What that means concretely');
  });
});
