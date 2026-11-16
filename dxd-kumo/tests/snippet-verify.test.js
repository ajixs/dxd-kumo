import { describe, it, expect, afterEach } from 'vitest';
import { render, cleanup } from '@testing-library/svelte';
import { mkdirSync, rmSync, writeFileSync } from 'node:fs';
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

    for (const [i, code] of blocks.entries()) {
      if (!code.includes('<script>')) {
        problems.push(`#${i}: tidak ada <script> (fragmen)`);
        continue;
      }
      const used = [...new Set([...code.matchAll(/<([A-Z][\w]*)/g)].map((m) => m[1]))];
      const imported = [...code.matchAll(/import\s+\{([^}]*)\}\s+from/g)].flatMap((m) =>
        m[1].split(',').map((x) => x.trim()).filter(Boolean)
      );
      const missing = used.filter((u) => !imported.includes(u));
      if (missing.length) problems.push(`#${i}: import kurang ${missing.join(', ')}`);

      try {
        compile(code, { generate: 'client' });
      } catch (e) {
        problems.push(`#${i}: gagal compile — ${e.message.split('\n')[0]}`);
        continue;
      }

      const file = join(TMP, `s${i}.svelte`);
      writeFileSync(file, code + '\n');
      try {
        const snippetMod = await import(`${file}?t=${Date.now()}`);
        const out = render(snippetMod.default);
        const nodes = out.container.querySelectorAll('*').length;
        if (nodes === 0) problems.push(`#${i}: render kosong (komponen tidak muncul)`);
        else rendered += 1;
        out.unmount();
      } catch (e) {
        problems.push(`#${i}: gagal render — ${e.message.split('\n')[0].slice(0, 120)}`);
      }
    }

    console.log(`${DOC}: ${rendered}/${blocks.length} snippet standalone & render`);
    rmSync(TMP, { recursive: true, force: true });
    expect(problems, problems.join('\n')).toEqual([]);
    // Pages with many dialogs are slow; the default 5s cut the run short and
    // reported a partial count, which reads like a snippet failure but is not.
  }, 120_000);
});
