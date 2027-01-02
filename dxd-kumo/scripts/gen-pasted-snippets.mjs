/**
 * Regenerate the "pasted snippet" fixtures used by tests/doc-snippet-paste.test.js.
 *
 * The point of these fixtures: a docs snippet is only useful if a reader can copy
 * it into an empty .svelte file and have it work. Compiling the string proves it
 * parses; it does not prove the imports resolve or that the component renders.
 * So we extract the exact strings the docs page displays, write them out as real
 * .svelte files, and let a test import and render them like a user would.
 *
 * Run: node scripts/gen-pasted-snippets.mjs
 * The test fails if these files are stale, so run it after editing a doc snippet.
 */
import { readFileSync, writeFileSync, mkdirSync, rmSync } from 'node:fs';
import { join, dirname } from 'node:path';

const ROOT = join(import.meta.dirname, '..');
const OUT = join(ROOT, 'tests/fixtures/pasted');

/** Docs whose displayed snippets must be renderable on their own. */
const TARGETS = [
  { doc: 'ButtonGroupDoc.svelte', snippets: 'button-group-snippets.js' },
  { doc: 'CheckboxDoc.svelte' },
  { doc: 'ClipboardTextDoc.svelte' },
  { doc: 'CodeHighlightedDoc.svelte' },
  { doc: 'CollapsibleDoc.svelte' },
  { doc: 'CommandPaletteDoc.svelte' },
  { doc: 'DatePickerDoc.svelte' },
];

/** Pull raw demo files imported with `?raw` out of a doc's source. */
function rawSnippets(docSrc) {
  const out = {};
  const re = /import\s+(\w+)\s+from\s+['"](\.\/[^'"]+\.svelte)\?raw['"]/g;
  for (const m of docSrc.matchAll(re)) {
    out[m[1]] = readFileSync(join(ROOT, 'src/lib/docs', m[2]), 'utf8');
  }
  return out;
}

/** Pull `const <name>Code = \`...\`;` out of a doc file. */
function constSnippets(source) {
  const out = {};
  // Any `const NAME = \`...\`` — snippets are not always suffixed with `Code`
  // (e.g. `customHighlightDemo`), and the `<script>` check below decides what is
  // actually runnable.
  // The body must stop only at an UNESCAPED backtick. A snippet that declares
  // its own template literal (the normal way to show multi-line sample code)
  // contains \` inside the outer literal, and a naive `([\s\S]*?)` stops at the
  // first one — which silently truncated the CodeHighlighted fixtures at the
  // inner sample and made the paste test compare a half file.
  const re = /const (\w+) = `((?:[^`\\]|\\.)*)`;/g;
  for (const m of source.matchAll(re)) out[m[1]] = m[2];
  return out;
}

/**
 * Undo template-literal escaping so the fixture is byte-identical to what the
 * page shows.
 *
 * The doc source is a template literal, so `\\` in the file is ONE backslash on
 * screen. Missing that turned `join('\\n')` (backslash + n, as displayed) into
 * `join('\\\\n')` (two backslashes) in the fixture — a different string, so the
 * paste test was running code nobody sees.
 *
 * Single pass on purpose: `\\` must not be re-scanned into another escape.
 */
const unescape = (s) => s.replace(/\\([\\/`])/g, '$1');

function main() {
  mkdirSync(OUT, { recursive: true });
  const written = [];

  for (const target of TARGETS) {
    const docSrc = readFileSync(join(ROOT, 'src/lib/docs', target.doc), 'utf8');
    const consts = constSnippets(docSrc);

    // Shared snippet modules export named strings used by several panels.
    if (target.snippets) {
      const modSrc = readFileSync(join(ROOT, 'src/lib/docs', target.snippets), 'utf8');
      for (const m of modSrc.matchAll(/export const (\w+) = `([\s\S]*?)`;/g)) {
        consts[m[1]] = m[2];
      }
    }

    // Aliases the doc points at a shared snippet (`const heroCode = demoSnippet`).
    for (const m of docSrc.matchAll(/const (\w+Code) = (\w+);/g)) {
      if (consts[m[2]] !== undefined) consts[m[1]] = consts[m[2]];
    }

    const seen = new Set();
    const entries = [
      ...Object.entries(consts).map(([name, raw]) => [name, unescape(raw)]),
      ...Object.entries(rawSnippets(docSrc)),
    ];
    for (const [name, code] of entries) {
      // Only markup snippets with a <script> block can stand alone.
      if (!code.includes('<script>')) continue;
      if (seen.has(code)) continue;
      seen.add(code);

      const slug = target.doc.replace(/Doc\.svelte$/, '').toLowerCase() + '-' +
        name.replace(/Code$/, '').toLowerCase();
      const file = `${slug}.svelte`;
      writeFileSync(join(OUT, file), code.trimEnd() + '\n');
      written.push(file);
    }
  }

  // Agent docs examples: an agent copies these, so they must render too.
  // Per-component API lives in AGENTS-KOMPONEN.md (AGENTS.md got too big for the
  // workspace instruction budget and was truncated), so both are scanned.
  const agentsOut = join(ROOT, 'tests/fixtures/agents');
  rmSync(agentsOut, { recursive: true, force: true });
  mkdirSync(agentsOut, { recursive: true });
  let n = 0;
  for (const file of ['AGENTS.md', 'AGENTS-KOMPONEN.md']) {
    const src = readFileSync(join(ROOT, file), 'utf8');
    const blocks = [...src.matchAll(/```svelte\n([\s\S]*?)```/g)].map((m) => m[1]);
    for (const [i, code] of blocks.entries()) {
      // Skip fragments: no script block, or no component to render.
      if (!code.includes('<script>')) continue;
      if (!/<[A-Z]/.test(code)) continue;
      const name = `${file === 'AGENTS.md' ? 'agents' : 'komponen'}-ex${i}.svelte`;
      writeFileSync(join(agentsOut, name), code.trimEnd() + '\n');
      written.push(`agents/${name}`);
      n++;
    }
  }

  console.log(`pasted snippets written: ${written.length}`);
  for (const f of written) console.log('  ' + f);
}

main();
