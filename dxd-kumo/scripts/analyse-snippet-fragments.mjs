/**
 * Analyse doc snippets for "can a reader paste this and run it?".
 *
 * Reports, per page, every component snippet that is still a bare fragment and
 * what it would need to become standalone: the components to import, the state
 * its bindings reference, and any free variables it reads that nothing declares.
 *
 * Read-only. This does not rewrite anything — the fixes stay hand-reviewed.
 *
 * Run: node scripts/analyse-snippet-fragments.mjs [DocName ...]
 */
import { readFileSync, readdirSync } from 'node:fs';
import { join } from 'node:path';

const ROOT = join(import.meta.dirname, '..');
const DOCS = join(ROOT, 'src/lib/docs');

/** Docs whose snippets already have paste fixtures. */
const generator = readFileSync(join(ROOT, 'scripts/gen-pasted-snippets.mjs'), 'utf8');
const COVERED = new Set(
  [...generator.matchAll(/doc: '(\w+Doc\.svelte)'/g)].map((m) => m[1])
);

/** Root component name → import specifier. Barrel covers all of these. */
const BARREL = '@dxd/kumo';

function codeConsts(source, docDir) {
  const consts = [...source.matchAll(/const (\w+) = `([\s\S]*?)`;/g)].map((m) => ({
    name: m[1],
    code: m[2].replaceAll('\\/', '/').replaceAll('\\`', '`'),
  }));
  const re = /import\s+(\w+)\s+from\s+['"](\.\/[^'"]+\.svelte)\?raw['"]/g;
  for (const m of source.matchAll(re)) {
    consts.push({ name: m[1], code: readFileSync(join(docDir, m[2]), 'utf8') });
  }
  return consts;
}

/** Root names of components used in markup, e.g. `Select.Item` → `Select`. */
function usedComponents(code) {
  const roots = new Set();
  // `(?<![\w])` so a generic like `Promise<User>` is not read as a component tag.
  for (const m of code.matchAll(/(?<![\w])<([A-Z][\w]*)(?:\.\w+)?/g)) roots.add(m[1]);
  return [...roots].sort();
}

/** `bind:x` / `bind:x={y}` targets. */
function bindings(code) {
  const out = new Set();
  for (const m of code.matchAll(/\bbind:(\w+)(?:\s*=\s*\{([^}]*)\})?/g)) {
    out.add(m[2] ? m[2].trim() : m[1]);
  }
  return [...out].sort();
}

/** Snippet-local declarations: let/const/var/function/import. */
function declared(code) {
  const names = new Set();
  for (const m of code.matchAll(/\b(?:let|const|var)\s+(\w+)/g)) names.add(m[1]);
  for (const m of code.matchAll(/\bfunction\s+(\w+)/g)) names.add(m[1]);
  for (const m of code.matchAll(/import\s+(?:\{([^}]*)\}|(\w+))/g)) {
    if (m[1]) for (const p of m[1].split(',')) names.add(p.trim().split(/\s+as\s+/).pop());
    if (m[2]) names.add(m[2]);
  }
  // each-block locals
  for (const m of code.matchAll(/\{#each\s+[\w.]+\s+as\s+(\w+)/g)) names.add(m[1]);
  // snippet params
  for (const m of code.matchAll(/\{#snippet\s+\w+\(([^)]*)\)/g)) {
    for (const p of m[1].split(',')) if (p.trim()) names.add(p.trim());
  }
  // destructured props from $props()
  for (const m of code.matchAll(/\$props\(\)/g)) names.add('$props');
  return names;
}

/**
 * Free identifiers a fragment reads but never declares. Best effort: looks at
 * `{expression}` holes, prop values, and snippet bodies. Deliberately noisy —
 * the point is to surface candidates for a human to confirm.
 */
function freeVars(code, declaredNames) {
  const builtins = new Set([
    'true', 'false', 'null', 'undefined', 'new', 'Date', 'Math', 'String', 'Number',
    'Object', 'Array', 'JSON', 'console', 'await', 'async', 'function', 'return',
    'if', 'else', 'each', 'as', 'of', 'in', 'this', 'window', 'document', 'fetch',
    'item', 'index', 'i', 'group', 'preset', 'e', 'props', 'value', 'open',
  ]);
  const out = new Set();
  // {expression} holes and snippet bodies
  for (const m of code.matchAll(/\{([^{}]*)\}/g)) {
    const expr = m[1];
    if (/^#|^\/|^:|^@/.test(expr)) continue;
    for (const id of expr.matchAll(/(?<![\w.$])([a-zA-Z_$][\w$]*)/g)) {
      const n = id[1];
      if (builtins.has(n) || declaredNames.has(n)) continue;
      if (['props', 'class', 'style', 'href', 'id', 'type'].includes(n)) continue;
      out.add(n);
    }
  }
  return [...out].sort();
}

function main() {
  const only = process.argv.slice(2);
  const files = readdirSync(DOCS)
    .filter((f) => f.endsWith('Doc.svelte'))
    .filter((f) => (only.length ? only.some((o) => f.startsWith(o)) : true))
    .sort();

  let totalFrag = 0;
  let totalSnip = 0;

  for (const file of files) {
    const source = readFileSync(join(DOCS, file), 'utf8');
    const consts = codeConsts(source, DOCS);
    const frags = consts.filter((c) => /(?<![\w])<[A-Z]/.test(c.code) && !c.code.includes('<script>'));
    const componentSnips = consts.filter((c) => /(?<![\w])<[A-Z]/.test(c.code));
    if (!frags.length) continue;

    totalFrag += frags.length;
    totalSnip += componentSnips.length;

    const tag = COVERED.has(file) ? 'AUDITED' : '       ';
    console.log(`\n${tag} ${file}  (${frags.length}/${componentSnips.length} fragmen)`);
    for (const f of frags) {
      const comps = usedComponents(f.code);
      const binds = bindings(f.code);
      const free = freeVars(f.code, declared(f.code));
      const parts = [`import: { ${comps.join(', ')} }`];
      if (binds.length) parts.push(`state: ${binds.join(', ')}`);
      if (free.length) parts.push(`cek: ${free.join(', ')}`);
      console.log(`   ${f.name.padEnd(24)} ${parts.join('  |  ')}`);
    }
  }

  console.log(`\nTOTAL: ${totalFrag} fragmen dari ${totalSnip} snippet komponen`);
}

main();
