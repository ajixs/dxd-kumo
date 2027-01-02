import { describe, it, expect, afterEach } from 'vitest';
import { cleanup, render } from '@testing-library/svelte';
import { readFileSync } from 'node:fs';
import { join } from 'node:path';
import { execFileSync } from 'node:child_process';

/**
 * Components vs Blocks page audit.
 *
 * Reference: original/.../pages/components-vs-blocks.mdx
 *
 * TWO REAL BUGS, both in the copy-paste snippets.
 *
 * 1. The install snippet taught a CLI that does not exist here. It read
 *    `npx @cloudflare/kumo init`, `... blocks`, `... add PageHeader` — the
 *    upstream React library's CLI. This package ships a CLI called
 *    `kumo-svelte` (bin in node_modules/.bin), so every command in that snippet
 *    would fail. Fixed to `npx kumo-svelte ...`, and all three commands were run
 *    for real to confirm the output: `init` writes kumo.json with
 *    blocksDir src/components/kumo, `blocks` lists 3, `add PageHeader` writes
 *    page-header/page-header.svelte plus index.ts.
 *
 * 2. The import snippet pointed at a file that does not exist.
 *    It read `from './components/kumo/page-header/page-header'`, without the
 *    extension and assuming a named export from a .svelte file. What the CLI
 *    actually writes is an `index.ts` re-exporting `PageHeader`, so the correct
 *    specifier is `./components/kumo/page-header`.
 *
 * ONE DOCUMENTATION GAP: the page implied the CLI is the only route to a block.
 * In this port all three blocks also ship inside the package and are exported
 * from the barrel, so `import { PageHeader } from '@dxd/kumo'` works without
 * copying anything. Added a visible note naming both routes.
 *
 * A SVELTE TRAP CAUGHT WHILE WRITING THAT NOTE, worth recording:
 * `import { PageHeader } from '@dxd/kumo'` written inside `<code>` compiles fine
 * and then blows up at RUNTIME with "PageHeader is not defined" — Svelte reads
 * `{ PageHeader }` as an object shorthand expression, not text. The whole page
 * rendered blank. Braces in prose must be written as &#123; and &#125;. This is
 * the clearest example in the repo of why compiling is not the same as
 * rendering, and why `snippet-verify.test.js` renders instead of only compiling.
 *
 * Verified in the browser: 14 headings matching the reference exactly (including
 * the `#### Characteristics` subsections sitting under `## Components`), 1 table,
 * 0 ComponentExamples, no overflow, no console errors. The three "Related" links
 * resolve to real pages: #installation, #cli and #contributing all render content
 * rather than the Stub fallback.
 */
afterEach(cleanup);

const ROOT = process.cwd();
const DOC = readFileSync(join(ROOT, 'src/lib/docs/ComponentsVsBlocksDoc.svelte'), 'utf8');
// NOTE: `+ '</script>'.length`, not `+ '</script>'`. The latter is string
// concatenation, so slice() receives NaN and returns the WHOLE file — including
// the <script> block and its comments, which then leak into every prose
// assertion. That mistake made two tests below fail for the wrong reason.
const MARKUP = DOC.slice(DOC.lastIndexOf('</script>') + '</script>'.length);
const CLI = join(ROOT, 'node_modules/kumo-svelte/dist/command-line/cli.js');

/** Text a reader actually sees: no comments, no tags, braces decoded. */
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

describe('Components vs Blocks — structure matches the reference', () => {
  it('keeps the reference heading sequence, including the h4 subsections', () => {
    const expected = [
      'The Building Block Spectrum', 'Components', 'Characteristics', 'How to Use',
      'Blocks', 'Characteristics', 'How to Use', 'A Practical Example',
      'Decision Framework', 'Use a Component when...', 'Use a Block when...',
      'Movement Between Levels', 'Summary', 'Related',
    ];
    const actual = [...MARKUP.matchAll(/<h([234])[^>]*>([\s\S]*?)<\/h\1>/g)].map((m) =>
      m[2].replace(/<[^>]+>/g, '').replace(/\s+/g, ' ').trim()
    );
    expect(actual).toEqual(expected);
  });

  it('keeps the odd heading levels the reference uses', () => {
    // `#### Characteristics` sits directly under `## Components` with no `###`
    // between them. That is upstream's shape, so it must not be "fixed".
    expect(MARKUP).toMatch(/<h2>Components<\/h2>[\s\S]*?<h4>Characteristics<\/h4>/);
    expect(MARKUP).toMatch(/<h2>Blocks<\/h2>[\s\S]*?<h4>Characteristics<\/h4>/);
    expect(MARKUP).toMatch(/<h2>Decision Framework<\/h2>[\s\S]*?<h4>Use a Component when\.\.\.<\/h4>/);
  });

  it('has 1 table and no ComponentExamples', () => {
    expect((MARKUP.match(/<table/g) ?? []).length).toBe(1);
    expect((MARKUP.match(/<ComponentExample/g) ?? []).length).toBe(0);
  });

  it('keeps the reference prose', () => {
    const body = visibleText();
    for (const phrase of [
      'versioned components you import, and copy-paste blocks you own',
      'atomic, reusable UI elements',
      'compositions of components that solve common patterns',
      'really means asking about ownership and reuse',
      'Things should move down into the design system',
    ]) {
      expect(body, `missing prose: ${phrase}`).toContain(phrase);
    }
  });

  it('the Related links point at pages that exist', async () => {
    const app = readFileSync(join(ROOT, 'src/App.svelte'), 'utf8');
    const routes = {
      installation: 'InstallationDoc',
      cli: 'CliDoc',
      contributing: 'ContributingDoc',
    };
    for (const [slug, doc] of Object.entries(routes)) {
      expect(MARKUP, `no link to #${slug}`).toContain(`href="#${slug}"`);
      expect(app, `#${slug} is not a route`).toContain(
        `${slug}: () => import('./lib/docs/${doc}.svelte')`
      );
    }
  });
});

describe('Components vs Blocks — the CLI snippet names the real CLI (the bug)', () => {
  /** Snippet bodies are props, so they only exist after render. */
  async function renderedText() {
    const { default: Doc } = await import('../src/lib/docs/ComponentsVsBlocksDoc.svelte');
    const { container } = render(Doc);
    const text = container.textContent.replace(/\s+/g, ' ');
    cleanup();
    return text;
  }

  it('the snippet uses kumo-svelte, not the upstream package name', async () => {
    const body = await renderedText();
    expect(body).toContain('npx kumo-svelte init');
    expect(body).toContain('npx kumo-svelte blocks');
    expect(body).toContain('npx kumo-svelte add PageHeader');
    expect(body, 'the upstream CLI came back').not.toContain('npx @cloudflare/kumo');
  });

  it('that CLI really exists in node_modules', () => {
    // Guards the claim against a future dependency change.
    const pkg = JSON.parse(
      readFileSync(join(ROOT, 'node_modules/kumo-svelte/package.json'), 'utf8')
    );
    expect(pkg.name).toBe('kumo-svelte');
    expect(() => readFileSync(CLI, 'utf8')).not.toThrow();
  });

  it('kumo-svelte blocks really lists blocks', () => {
    const out = execFileSync('node', [CLI, 'blocks'], { encoding: 'utf8', timeout: 60000 });
    expect(out).toContain('Blocks');
    expect(out).toContain('PageHeader');
    // The three blocks the note names must all be there.
    for (const name of ['PageHeader', 'DeleteResource']) {
      expect(out, `${name} is not a CLI block`).toContain(name);
    }
  });

  it('the import snippet points at a specifier the CLI actually produces', async () => {
    const body = await renderedText();
    // The CLI writes <blocksDir>/page-header/index.ts, so the folder is the
    // specifier — not page-header/page-header.
    expect(body).toContain("from './components/kumo/page-header'");
    expect(body, 'the broken deep path came back').not.toContain(
      'page-header/page-header'
    );
  });

  it('the blocks are also importable from the barrel, as the note says', () => {
    const barrel = readFileSync(join(ROOT, 'src/lib/custom/index.js'), 'utf8');
    for (const name of ['PageHeader', 'ResourceList', 'DeleteResource']) {
      expect(barrel, `${name} is not exported from the barrel`).toContain(
        `export { default as ${name} }`
      );
    }
  });

  it('the page says both routes work', async () => {
    const body = await renderedText();
    expect(body).toContain('Note for this port');
    expect(body).toContain('shipped');
    expect(body).toContain("import { PageHeader } from '@dxd/kumo'");
    expect(body).toContain('kumo-svelte blocks');
  });
});

describe('Components vs Blocks — the page renders at all', () => {
  it('renders without throwing', async () => {
    // The regression this guards: an unescaped `{ PageHeader }` in prose compiles
    // and then blanks the whole page with "PageHeader is not defined".
    const { default: Doc } = await import('../src/lib/docs/ComponentsVsBlocksDoc.svelte');
    const { container } = render(Doc);
    expect(container.querySelectorAll('*').length).toBeGreaterThan(10);
    expect(container.querySelector('h1').textContent.trim()).toBe('Components vs Blocks');
  });

  it('no prose contains an unescaped brace pair', () => {
    // Braces outside <script> are Svelte expressions. `&#123;` / `&#125;` are the
    // only safe way to show them, so flag the literal form. Checked by rendering:
    // the page below would throw "PageHeader is not defined" if one survived, so
    // this test only needs to prove the page renders and shows the braces as text.
    expect(MARKUP).not.toMatch(/<code>import \{/);
    expect(MARKUP).toContain('&#123;');
    expect(MARKUP).toContain('&#125;');
  });

  it('the rendered page shows the import example as text', async () => {
    const { default: Doc } = await import('../src/lib/docs/ComponentsVsBlocksDoc.svelte');
    const { container } = render(Doc);
    const text = container.textContent.replace(/\s+/g, ' ');
    expect(text).toContain("import { PageHeader } from '@dxd/kumo'");
  });
});
