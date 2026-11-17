import { describe, it, expect } from 'vitest';
import { readFileSync, readdirSync } from 'node:fs';
import { join } from 'node:path';

/**
 * Repo-wide guards for the two bug classes the page audits kept finding.
 *
 * The per-page audits only cover 7 docs (the ones with generated paste
 * fixtures). These two checks run over every `*Doc.svelte`, so a page nobody has
 * audited yet still cannot ship these two defects:
 *
 * 1. **Default import from a Kumo entry.** Every entry — barrel and granular —
 *    exports named bindings only. `import Badge from '@dxd/kumo/components/badge'`
 *    binds `undefined`, so the component silently renders nothing. Found and
 *    fixed twice during audits (CommandPalette, then CloudflareLogo/Code/Surface/
 *    Table), so it clearly recurs.
 *
 * 2. **React-only syntax inside a snippet.** The docs are Svelte; a snippet
 *    copied into a `.svelte` file must not contain `useState`, `React.`, JSX
 *    returns, or `dangerouslySetInnerHTML`. One documented exception exists.
 *
 * A third, softer check records how many snippets are bare fragments (no
 * `<script>` block). Those cannot be pasted and run as-is, which the docs
 * contract asks for. This one is reported, not enforced — the count is a
 * pre-existing repo-wide condition and each audit shrinks it page by page.
 */
const DOCS_DIR = 'src/lib/docs';
const DOC_FILES = readdirSync(DOCS_DIR).filter((f) => f.endsWith('Doc.svelte'));

/**
 * Snippets that intentionally show upstream React because the underlying API
 * only exists in React. Documented in AGENTS.md as an accepted deviation.
 */
const ALLOWED_REACT = new Set([
  // The React hook example: upstream's useShikiHighlighter has no Svelte port.
  'CodeHighlightedDoc.svelte:reactCode',
  // The "React / TSX" language demo in CodeHighlightedDoc. The React code here is
  // the PAYLOAD being syntax-highlighted, not the snippet's own implementation:
  // the snippet is a Svelte file that imports CodeHighlighted and passes a TSX
  // string to it. `lang="tsx"` is meaningless without TSX to colour.
  'CodeHighlightedDoc.svelte:tsxSnippet',
  // TanStack Table integration. `@tanstack/react-table` is React-only — there is
  // no Svelte build of it, so the example cannot be translated without inventing
  // an API. The Table component itself is fully portable; this section documents
  // the upstream integration only.
  'TableDoc.svelte:tanstackCode',
  // The Streaming page documents an upstream module that was never ported. There
  // is no catalog module in this package and no `./catalog` export, so every
  // snippet on that page is upstream-verbatim reference material, including this
  // one — a TSX render function. `lang="tsx"` is honest about that. The page opens
  // with a "Port status" callout saying the module is absent.
  'StreamingDoc.svelte:fullCode',
]);

/** `const NAME = \`...\`;` — the code consts that feed Snippet/ComponentExample. */
function codeConsts(source) {
  return [...source.matchAll(/const (\w+) = `([\s\S]*?)`;/g)].map((m) => ({
    name: m[1],
    code: m[2],
  }));
}

/** React-only constructs. `onClick` as a component prop is valid Svelte, so not listed. */
/**
 * React constructs that must not appear in a Svelte snippet.
 *
 * `return <Component ...>` and `className="..."` were MISSING from this pattern
 * until the Streaming page audit. The arrow-function form
 * (`=> (<Component`) was covered, but the plain `return` form was not, so
 * StreamingDoc's full example — a TSX function component returning
 * `<Component {...props}>{children}</Component>` — sat there undetected. Widening
 * the pattern catches exactly that one snippet and nothing else across all docs,
 * which was checked before adding it.
 *
 * `className="` (with the quote) is safe to require: prose mentioning className
 * has no `="` after it, and real React snippets do.
 */
const REACT_SYNTAX =
  /\buseState\b|\buseEffect\b|\buseMemo\b|\buseCallback\b|\bReact\.|dangerouslySetInnerHTML|=>\s*\(\s*<[A-Z]|return\s*<[A-Z]|className="/;

describe('docs snippets — no default imports from a Kumo entry', () => {
  it('every Kumo import uses named bindings', () => {
    const offenders = [];
    for (const file of DOC_FILES) {
      const source = readFileSync(join(DOCS_DIR, file), 'utf8');
      for (const { name, code } of codeConsts(source)) {
        // `import X from '@dxd/kumo...'` and `import X, { Y } from ...`
        if (/import\s+[A-Za-z_$][\w$]*\s*(?:,\s*\{[^}]*\})?\s*from\s*['"]@dxd\/kumo/.test(code)) {
          offenders.push(`${file}:${name}`);
        }
      }
    }
    expect(
      offenders,
      'a snippet uses a default import; Kumo entries export named bindings only'
    ).toEqual([]);
  });

  it('the granular entries really do have no default export', async () => {
    // Guards the assumption the rule above rests on.
    for (const entry of ['badge', 'button', 'code', 'surface', 'table', 'cloudflare-logo']) {
      const mod = await import(`../src/lib/components/${entry}.js`);
      expect(mod.default, `${entry} gained a default export — revisit the rule`).toBeUndefined();
    }
  });
});

describe('docs snippets — no React-only syntax', () => {
  it('no snippet outside the allowlist contains React constructs', () => {
    const offenders = [];
    for (const file of DOC_FILES) {
      const source = readFileSync(join(DOCS_DIR, file), 'utf8');
      for (const { name, code } of codeConsts(source)) {
        if (!REACT_SYNTAX.test(code)) continue;
        const key = `${file}:${name}`;
        if (ALLOWED_REACT.has(key)) continue;
        offenders.push(key);
      }
    }
    expect(offenders, 'a snippet still contains React syntax').toEqual([]);
  });
});

describe('docs snippets — fragment budget', () => {
  it('reports how many snippets are not standalone runnable', () => {
    let total = 0;
    let fragments = 0;
    const perDoc = [];
    for (const file of DOC_FILES) {
      const source = readFileSync(join(DOCS_DIR, file), 'utf8');
      let docFragments = 0;
      for (const { code } of codeConsts(source)) {
        if (!/(?<![\w])<[A-Z]/.test(code)) continue; // imports/CLI lines/TS generics
        total += 1;
        if (!code.includes('<script>')) {
          fragments += 1;
          docFragments += 1;
        }
      }
      if (docFragments) perDoc.push(`${file}:${docFragments}`);
    }

    // Not enforced: this is the backlog, not a regression. Each page audit moves
    // its own snippets into the "standalone" column. Keep the number visible so
    // it trends down instead of being forgotten.
    console.log(
      `snippet standalone: ${total - fragments}/${total} | fragments tersisa: ${fragments}`
    );
    console.log(`fragmen per halaman: ${perDoc.slice(0, 12).join(', ')}${perDoc.length > 12 ? ', ...' : ''}`);
    expect(total).toBeGreaterThan(0);
  });
});
