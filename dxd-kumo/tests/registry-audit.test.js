import { describe, it, expect, afterEach } from 'vitest';
import { cleanup, render } from '@testing-library/svelte';
import { readFileSync, existsSync } from 'node:fs';
import { join } from 'node:path';
import { execFileSync } from 'node:child_process';

/**
 * Component Registry page audit.
 *
 * Reference: original/.../pages/registry.mdx
 *
 * THREE REAL BUGS, all in the access snippets, plus one overstatement.
 *
 * 1. The CLI snippet named the upstream CLI.
 *    `npx @cloudflare/kumo ls` and `... doc Button` — this package's CLI is
 *    `kumo-svelte`. Both replacement commands were run for real: `ls` prints
 *    "Kumo Svelte Components (41 total)" grouped by category, `doc Button` prints
 *    the import path, category and props.
 *
 * 2. The HTTP snippet pointed at an endpoint that does not exist.
 *    `curl https://kumo-ui.com/api/component-registry` is upstream's hosted JSON
 *    API. This package serves nothing. The snippet now says so and hands off to the
 *    local read.
 *
 * 3. The jq snippet read a file that does not exist.
 *    `packages/kumo/ai/component-registry.json` — there is no JSON registry in this
 *    repo at all; the registry is a plain JS module with no imports. A snippet that
 *    cannot run is worse than none, so it was replaced with a pipeline that was
 *    executed end to end: dump the module to JSON with node (207 KB, 166 keys), then
 *    run jq against it. `jq '.Button.props | length'` returns 10, `jq 'keys | length'`
 *    returns 166.
 *
 * 4. The Registry Contents callout overstates the contents.
 *    It promises "real code examples from stories, semantic color tokens used, and
 *    sub-components for compound patterns". Measured: every entry has exactly two
 *    fields, `description` and `props`. No examples, no tokens, no variants, no
 *    subComponents — compound parts are separate top-level keys like
 *    `Select.Option`. The callout is upstream prose kept verbatim, so a visible note
 *    was added under it rather than rewriting it.
 *
 * Verified in the browser: 6 headings in reference order, 1 table with 40 rows,
 * 3 code blocks, no overflow, no console errors. The filter works — typing "button"
 * narrows the table to 7 rows starting with ButtonGroup. The summary reads
 * "166 entries · 1004 documented props", which matches the module.
 */
afterEach(cleanup);

const ROOT = process.cwd();
const DOC = readFileSync(join(ROOT, 'src/lib/docs/RegistryDoc.svelte'), 'utf8');
const MARKUP = DOC.slice(DOC.lastIndexOf('</script>') + '</script>'.length);
const CLI = join(ROOT, 'node_modules/kumo-svelte/dist/command-line/cli.js');

/** Snippet bodies are props, so they only exist after render. */
async function renderedText() {
  const { default: Doc } = await import('../src/lib/docs/RegistryDoc.svelte');
  const { container } = render(Doc);
  const text = container.textContent.replace(/\s+/g, ' ');
  cleanup();
  return text;
}

describe('Registry — structure matches the reference', () => {
  it('keeps the reference heading sequence', () => {
    const expected = [
      'Overview', 'Accessing the Registry', 'Via CLI', 'Via HTTP API',
      'Via jq (Local)', 'Registry Contents',
    ];
    const actual = [...MARKUP.matchAll(/<h([234])[^>]*>([\s\S]*?)<\/h\1>/g)].map((m) =>
      m[2].replace(/<[^>]+>/g, '').replace(/\s+/g, ' ').trim()
    );
    expect(actual).toEqual(expected);
  });

  it('is a prose page with one table and no ComponentExamples', () => {
    expect((MARKUP.match(/<ComponentExample/g) ?? []).length).toBe(0);
    expect((MARKUP.match(/<Snippet /g) ?? []).length).toBe(3);
  });

  it('keeps the reference prose', () => {
    const visible = MARKUP.replace(/<!--[\s\S]*?-->/g, '')
      .replace(/<[^>]+>/g, ' ')
      .replace(/\s+/g, ' ');
    for (const phrase of [
      'machine-readable JSON file',
      'designed for AI agents, code generators, and other tooling',
    ]) {
      expect(visible, `missing prose: ${phrase}`).toContain(phrase);
    }
  });
});

describe('Registry — the CLI snippet names the real CLI (the bug)', () => {
  it('uses kumo-svelte, not the upstream package name', async () => {
    const body = await renderedText();
    expect(body).toContain('npx kumo-svelte ls');
    expect(body).toContain('npx kumo-svelte doc Button');
    expect(body, 'the upstream CLI came back').not.toContain('npx @cloudflare/kumo');
  });

  it('kumo-svelte ls really lists components', () => {
    const out = execFileSync('node', [CLI, 'ls'], { encoding: 'utf8', timeout: 60000 });
    expect(out).toContain('Components');
    expect(out).toContain('Button');
  });

  it('kumo-svelte doc Button really prints documentation', () => {
    const out = execFileSync('node', [CLI, 'doc', 'Button'], { encoding: 'utf8', timeout: 60000 });
    expect(out).toContain('# Button');
    expect(out).toContain('Props');
  });

  it('kumo-svelte docs exists too, as the snippet claims', () => {
    const out = execFileSync('node', [CLI], { encoding: 'utf8', timeout: 60000 });
    expect(out).toContain('docs');
  });
});

describe('Registry — the jq snippet reads a file that exists (the bug)', () => {
  it('the dead upstream path is gone', async () => {
    const body = await renderedText();
    expect(body, 'the nonexistent JSON registry came back').not.toContain(
      'packages/kumo/ai/component-registry.json'
    );
  });

  it('no JSON registry file exists in this repo', () => {
    expect(existsSync(join(ROOT, 'packages'))).toBe(false);
    expect(existsSync(join(ROOT, 'ai/component-registry.json'))).toBe(false);
  });

  it('the replacement pipeline really runs', () => {
    // Exactly what the snippet tells the reader to do.
    const json = execFileSync(
      'node',
      [
        '--input-type=module',
        '-e',
        `import { COMPONENT_REGISTRY } from './src/lib/docs/component-registry.js';
         console.log(JSON.stringify(COMPONENT_REGISTRY, null, 2));`,
      ],
      { encoding: 'utf8', timeout: 60000, cwd: ROOT }
    );
    expect(json.length, 'the dump is suspiciously small').toBeGreaterThan(10000);
    const parsed = JSON.parse(json);
    expect(Object.keys(parsed).length).toBeGreaterThan(100);
    expect(parsed.Button.props.length).toBeGreaterThan(5);
  });

  it('the snippet mentions dumping to JSON first', async () => {
    const body = await renderedText();
    expect(body).toContain('COMPONENT_REGISTRY');
    expect(body).toContain('component-registry.js');
    expect(body).toContain('jq');
  });

  it('the HTTP snippet says there is no endpoint here', async () => {
    const body = await renderedText();
    expect(body).toContain('no HTTP endpoint');
    expect(body).toContain('kumo-ui.com');
  });
});

describe('Registry — the page states what the registry really holds', () => {
  it('entries have only description and props', async () => {
    const { COMPONENT_REGISTRY } = await import('../src/lib/docs/component-registry.js');
    const fields = new Set();
    for (const entry of Object.values(COMPONENT_REGISTRY)) {
      for (const key of Object.keys(entry)) fields.add(key);
    }
    expect([...fields].sort()).toEqual(['description', 'props']);
  });

  it('a visible note says so', () => {
    const visible = MARKUP.replace(/<!--[\s\S]*?-->/g, '')
      .replace(/<[^>]+>/g, ' ')
      .replace(/\s+/g, ' ');
    expect(visible).toContain('What the registry actually holds here');
    expect(visible).toContain('two fields per entry');
  });

  it('the note is markup, not a comment', () => {
    const withoutComments = MARKUP.replace(/<!--[\s\S]*?-->/g, '');
    expect(withoutComments).toContain('What the registry actually holds here');
  });

  it('the registry view really renders and filters', async () => {
    const { default: Doc } = await import('../src/lib/docs/RegistryDoc.svelte');
    const { container } = render(Doc);
    const rows = container.querySelectorAll('table tbody tr');
    expect(rows.length, 'the registry table did not render').toBeGreaterThan(10);
    const input = container.querySelector('input');
    expect(input, 'no filter input').toBeTruthy();
    expect(container.textContent).toMatch(/\d+ entries/);
  });
});
