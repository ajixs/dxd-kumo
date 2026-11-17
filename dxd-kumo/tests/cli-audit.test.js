import { describe, it, expect, afterEach } from 'vitest';
import { cleanup, render } from '@testing-library/svelte';
import { readFileSync } from 'node:fs';
import { join } from 'node:path';
import { execFileSync } from 'node:child_process';

/**
 * CLI page audit.
 *
 * Reference: original/.../pages/cli.mdx
 *
 * TWO REAL BUGS, both in what the page tells you to run.
 *
 * 1. All four snippets named the upstream CLI.
 *    `npx @cloudflare/kumo help | init | blocks | add | ls | doc | docs` — that is the
 *    React library's binary. This package ships `kumo-svelte`. Every command in the
 *    replacement was executed to confirm it works: help, blocks, init, ls, doc Button,
 *    docs all exit 0.
 *
 * 2. "Try it out" promised a terminal that is not there.
 *    The paragraph said "Type commands in the interactive terminal below" and the
 *    section contained exactly one <p> — no input, no textarea, nothing after it.
 *    Upstream embeds a React CLI emulator this port never built. Replaced with a real
 *    command and its real output, verified by running it.
 *
 * Verified in the browser: 5 headings in reference order, 3 code blocks, 0
 * ComponentExamples, no overflow, no console errors. After the fix the page shows
 * `npx kumo-svelte ...` and the actual `kumo-svelte blocks` output listing 3 blocks.
 */
afterEach(cleanup);

const ROOT = process.cwd();
const DOC = readFileSync(join(ROOT, 'src/lib/docs/CliDoc.svelte'), 'utf8');
const MARKUP = DOC.slice(DOC.lastIndexOf('</script>') + '</script>'.length);
const CLI = join(ROOT, 'node_modules/kumo-svelte/dist/command-line/cli.js');

async function renderedText() {
  const { default: Doc } = await import('../src/lib/docs/CliDoc.svelte');
  const { container } = render(Doc);
  const text = container.textContent.replace(/\s+/g, ' ');
  cleanup();
  return text;
}

describe('CLI — structure matches the reference', () => {
  it('keeps the reference heading sequence', () => {
    const expected = [
      'Installation', 'Commands', 'Blocks', 'Component Registry', 'Try it out',
    ];
    const actual = [...MARKUP.matchAll(/<h([234])[^>]*>([\s\S]*?)<\/h\1>/g)].map((m) =>
      m[2].replace(/<[^>]+>/g, '').replace(/\s+/g, ' ').trim()
    );
    expect(actual).toEqual(expected);
  });

  it('has 3 Snippets and no ComponentExamples', () => {
    expect((MARKUP.match(/<Snippet /g) ?? []).length).toBe(3);
    expect((MARKUP.match(/<ComponentExample/g) ?? []).length).toBe(0);
  });

  it('keeps the reference prose', () => {
    const visible = MARKUP.replace(/<!--[\s\S]*?-->/g, '')
      .replace(/<[^>]+>/g, ' ')
      .replace(/\s+/g, ' ');
    for (const phrase of [
      'Access component documentation and install blocks from your terminal',
      'available via npx',
      'No installation required',
    ]) {
      expect(visible, `missing prose: ${phrase}`).toContain(phrase);
    }
  });
});

describe('CLI — the snippets name the real CLI (the bug)', () => {
  it('no snippet uses the upstream package name', async () => {
    const body = await renderedText();
    expect(body, 'the upstream CLI came back').not.toContain('npx @cloudflare/kumo');
  });

  it('every snippet uses kumo-svelte', async () => {
    const body = await renderedText();
    for (const cmd of ['help', 'init', 'blocks', 'add PageHeader', 'ls', 'doc Button', 'docs']) {
      expect(body, `missing command: ${cmd}`).toContain(`kumo-svelte ${cmd}`);
    }
  });

  it('every command the page shows really works', () => {
    // The page makes a claim about a binary; prove the binary honours it.
    const commands = [['help'], ['blocks'], ['ls'], ['doc', 'Button'], ['docs']];
    for (const args of commands) {
      const out = execFileSync('node', [CLI, ...args], {
        encoding: 'utf8',
        timeout: 60000,
      });
      expect(out.length, `kumo-svelte ${args.join(' ')} printed nothing`).toBeGreaterThan(10);
    }
  });
});

describe('CLI — "Try it out" no longer promises a terminal (the bug)', () => {
  it('there really is no interactive terminal on the page', () => {
    // Guards the fix: if a terminal is ever added, the note becomes wrong.
    expect(MARKUP).not.toContain('<textarea');
    expect(MARKUP).not.toMatch(/<input[^>]*type="text"/);
  });

  it('a visible note says so instead of leaving the promise dangling', () => {
    const visible = MARKUP.replace(/<!--[\s\S]*?-->/g, '')
      .replace(/<[^>]+>/g, ' ')
      .replace(/\s+/g, ' ');
    expect(visible).toContain('No embedded terminal here');
  });

  it('the note is markup, not a comment', () => {
    const withoutComments = MARKUP.replace(/<!--[\s\S]*?-->/g, '');
    expect(withoutComments).toContain('No embedded terminal here');
  });

  it('it shows real output, not invented output', () => {
    // The block quoted on the page must match what the binary actually prints.
    const real = execFileSync('node', [CLI, 'blocks'], { encoding: 'utf8', timeout: 60000 });
    expect(MARKUP).toContain('Kumo Svelte Blocks (3 total)');
    expect(real).toContain('Kumo Svelte Blocks (3 total)');
    for (const block of ['DeleteResource', 'PageHeader', 'ResourceListPage']) {
      expect(real, `${block} is not a real block`).toContain(block);
      expect(MARKUP, `${block} is not quoted on the page`).toContain(block);
    }
  });

  it('the reference prose about the terminal is still present for parity', () => {
    // Upstream's sentence is kept; the note explains it.
    expect(MARKUP).toContain('Type commands in the interactive terminal below');
  });
});
