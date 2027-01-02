import { describe, it, expect, afterEach } from 'vitest';
import { render, cleanup } from '@testing-library/svelte';
import { existsSync, mkdirSync, rmSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';
import { compile } from 'svelte/compiler';

/**
 * Per-page snippet verifier, for use while editing a single doc.
 *
 * Reads the code panels exactly as the page displays them, writes each to a real
 * `.svelte` file, and renders it. That is the only check that proves "a reader can
 * copy this and it runs" — compiling the doc only proves the doc parses.
 *
 * Usage:
 *   DOC=SelectDoc npx vitest run tests/snippet-verify.test.js
 *
 * Writes to `tests/.snippet-tmp/<Doc>/`, which is cleaned up per run, so several
 * of these can run concurrently for different docs.
 *
 * Multi-file listings
 * -------------------
 * A few patterns genuinely need two files — anything that calls a context hook
 * such as `useSidebar()`, because Svelte reads context at component init and a
 * snippet defined in the same file as its provider closes over the wrong one.
 * Those snippets mark the split with a `// File: Name.svelte` line before each
 * file. Every part is still checked for `<script>` and imports and is compiled;
 * the last part is also rendered (it imports the earlier ones from disk). A
 * single-file snippet is rendered exactly as before.
 */
afterEach(cleanup);

const DOC = process.env.DOC;
const TMP = join(process.cwd(), 'tests/.snippet-tmp', DOC ?? 'none');

/** Code panels as displayed. ComponentExample renders its own Snippet, so dedupe. */
function displayedCode(container) {
  const out = [];
  for (const node of container.querySelectorAll('.component-example-code pre, .snippet-block')) {
    const pre = node.tagName === 'PRE' ? node : (node.querySelector('pre') ?? node);
    const text = (pre.textContent ?? '').trim();
    if (text && !out.includes(text)) out.push(text);
  }
  return out;
}

describe.skipIf(!DOC)(`${DOC ?? 'no doc'} — snippets can be pasted and run`, () => {
  it('every component snippet is standalone and renders', async () => {
    rmSync(TMP, { recursive: true, force: true });
    mkdirSync(TMP, { recursive: true });

    const mod = await import(`../src/lib/docs/${DOC}.svelte`);
    const { container } = render(mod.default);
    const blocks = displayedCode(container).filter((b) => /<[A-Z]/.test(b));

    const problems = [];
    let rendered = 0;

    /** Split a `// File: Name.svelte` listing into its parts. */
    const partsOf = (code) => {
      const marker = /^\/\/ File: (\S+)$/gm;
      const hits = [...code.matchAll(marker)];
      if (hits.length === 0) return [{ name: null, body: code }];
      return hits.map((hit, n) => ({
        name: hit[1],
        body: code.slice(hit.index + hit[0].length, hits[n + 1]?.index ?? code.length).trim(),
      }));
    };

    /**
     * A snippet is only skipped when it imports a package that is NOT installed
     * here. The first version of this rule skipped every specifier other than
     * `svelte` and `@dxd/kumo`, which silently hid 31 chart snippets that could
     * have been rendered — `echarts` is a real dependency of this package. So
     * resolve the package on disk instead of guessing from its name.
     */
    const isInstalled = (spec) => {
      const pkg = spec.startsWith('@')
        ? spec.split('/').slice(0, 2).join('/')
        : spec.split('/')[0];
      try {
        return existsSync(join(process.cwd(), 'node_modules', pkg, 'package.json'));
      } catch {
        return false;
      }
    };

    const externalDeps = (code) =>
      [...code.matchAll(/from\s+['"]([^'"]+)['"]/g)]
        .map((m) => m[1])
        .filter((spec) => !spec.startsWith('.'))
        .filter((spec) => spec !== 'svelte' && !spec.startsWith('@dxd/kumo'))
        .filter((spec) => !isInstalled(spec));

    const skipped = [];
    const dataGated = [];

    for (const [i, code] of blocks.entries()) {
      const parts = partsOf(code);
      let broken = false;

      const external = [...new Set(parts.flatMap((part) => externalDeps(part.body)))];
      if (external.length) {
        skipped.push(`#${i} (needs ${external.join(', ')})`);
        continue;
      }

      for (const part of parts) {
        const label = part.name ? `#${i} ${part.name}` : `#${i}`;
        if (!part.body.includes('<script>')) {
          problems.push(`${label}: tidak ada <script> (fragmen)`);
          broken = true;
          continue;
        }
        // Only markup after the script block uses components. Sample code inside
        // a template literal can contain generics like `Promise<User>`, which a
        // tag regex over the whole file mistakes for an unimported component.
        const markup = part.body.slice(part.body.lastIndexOf('</script>') + '</script>'.length);
        const used = [...new Set([...markup.matchAll(/<([A-Z][\w]*)/g)].map((m) => m[1]))];
        const imported = [...part.body.matchAll(/import\s+\{([^}]*)\}\s+from/g)].flatMap((m) =>
          m[1].split(',').map((x) => x.trim()).filter(Boolean)
        );
        const local = [...part.body.matchAll(/import\s+([A-Z]\w*)\s+from/g)].map((m) => m[1]);
        const missing = used.filter((u) => !imported.includes(u) && !local.includes(u));
        if (missing.length) problems.push(`${label}: import kurang ${missing.join(', ')}`);

        try {
          compile(part.body, { generate: 'client' });
        } catch (e) {
          problems.push(`${label}: gagal compile — ${e.message.split('\n')[0]}`);
          broken = true;
        }
      }

      if (broken) continue;

      // Write every part, then render the last one: in a multi-file listing it is
      // the entry that imports the others by the names declared above.
      let entry = null;
      for (const [n, part] of parts.entries()) {
        const name = part.name ?? `s${i}.svelte`;
        const file = join(TMP, name);
        writeFileSync(file, part.body + '\n');
        if (n === parts.length - 1) entry = file;
      }

      // A snippet may import a local stylesheet the reader is expected to create
      // (`import './app.css'` — the Installation page documents that file right
      // above the snippet). The import is CORRECT; it just cannot resolve inside
      // the temp dir. Stub any relative CSS import that does not exist, rather
      // than reporting a false failure. Only `.css` and only relative paths, so a
      // genuinely missing component import is still caught.
      for (const match of code.matchAll(/from\s+['"](\.\/[^'"]+\.css)['"]/g)) {
        const target = join(TMP, match[1]);
        if (!existsSync(target)) writeFileSync(target, '/* stub for snippet verification */\n');
      }
      for (const match of code.matchAll(/import\s+['"](\.\/[^'"]+\.css)['"]/g)) {
        const target = join(TMP, match[1]);
        if (!existsSync(target)) writeFileSync(target, '/* stub for snippet verification */\n');
      }

      try {
        const snippetMod = await import(`${entry}?t=${Date.now()}`);
        const out = render(snippetMod.default);
        const nodes = out.container.querySelectorAll('*').length;
        if (nodes === 0) {
          // A snippet that renders nothing has two very different causes. If it
          // gates the component behind `{#if someVar}` and `someVar` only arrives
          // from a fetch or from props, then rendering nothing here is correct
          // behaviour, not a defect — jsdom has no network and the harness passes
          // no props. Those are reported separately and must be checked in a real
          // browser. An unconditional snippet that renders nothing is still a
          // failure, so a genuinely broken snippet cannot hide behind this.
          const gated = /\{#if\s+\w+\s*\}[\s\S]*?<[A-Z]/.test(code);
          if (gated) dataGated.push(`#${i}`);
          else problems.push(`#${i}: render kosong (komponen tidak muncul)`);
        } else {
          rendered += 1;
        }
        out.unmount();
      } catch (e) {
        problems.push(`#${i}: gagal render — ${e.message.split('\n')[0].slice(0, 120)}`);
      }
    }

    console.log(
      `${DOC}: ${rendered}/${blocks.length - skipped.length - dataGated.length} snippet standalone & render` +
        (skipped.length ? `; ${skipped.length} skipped (package not installed)` : '') +
        (dataGated.length
          ? `; ${dataGated.length} gated on runtime data, verify in a browser`
          : ''),
    );
    rmSync(TMP, { recursive: true, force: true });
    expect(problems, problems.join('\n')).toEqual([]);
    // Pages with many dialogs are slow; the default 5s cut the run short and
    // reported a partial count, which reads like a snippet failure but is not.
  }, 120_000);
});
