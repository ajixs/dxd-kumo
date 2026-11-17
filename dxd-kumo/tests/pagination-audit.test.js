import { describe, it, expect, afterEach } from 'vitest';
import { cleanup, render, fireEvent } from '@testing-library/svelte';
import { readFileSync } from 'node:fs';
import { join } from 'node:path';

/**
 * Pagination audit.
 *
 * Reference: original/.../pages/components/pagination.mdx
 *            original/.../components/pagination/pagination.tsx
 *
 * ONE REAL BUG, and it only affected the composed API.
 *
 * The shorthand <Pagination /> puts `aria-live="polite" aria-atomic="true"` on
 * its info slot, so the "Showing 11-20 of 100" text is announced when the page
 * changes. The compound <Pagination.Info> — which you must use to get the page
 * size selector, a custom layout, or the dropdown selector — had no live region
 * at all. Measured across the 14 demos: examples 0-7 announced, examples 8-13
 * (every composed one) were silent.
 *
 * Upstream has the same gap, so this is a deliberate port addition rather than a
 * parity fix. The reason to make it anyway is that it is an inconsistency inside
 * one component family: the same page announces its range in one API and goes
 * silent in the other, and the silent one is the only path to the richer
 * features. Now all 14 demos announce.
 *
 * Verified in the browser and correct as documented:
 * - 14 ComponentExamples, 5 tables, no overflow, no console errors.
 * - Next page moves the info text from "Showing 1-10 of 100" to "Showing 11-20
 *   of 100" and the live region carries the new text.
 * - Empty Results: no items, and all four nav buttons are disabled.
 * - Unknown Totals: "Page 1" with only Previous and Next — no First or Last,
 *   because there is no total to jump to.
 * - Page Size Selector: opening the combobox offers 25/50/100/250; picking 50
 *   changes the info to "Showing 1-50 of 500" and the label to "Per page: 50".
 * - Page Input has prose but NO demo, which matches upstream — do not invent one.
 * - Internationalization demo renders French text.
 */
afterEach(cleanup);

const ROOT = process.cwd();
const DOC = readFileSync(join(ROOT, 'src/lib/docs/PaginationDoc.svelte'), 'utf8');
const MARKUP = DOC.slice(DOC.lastIndexOf('</script>') + '</script>'.length);
const INFO = readFileSync(join(ROOT, 'src/lib/custom/PaginationInfo.svelte'), 'utf8');

describe('Pagination — page structure matches the reference', () => {
  it('keeps the reference heading sequence', () => {
    const expected = [
      'Installation', 'Barrel', 'Granular', 'Usage', 'Examples',
      'Full Controls (Default)', 'Simple Controls', 'Unknown Totals',
      'Mid-Page State', 'Empty Results', 'Page Input', 'Large Dataset',
      'Custom Text', 'Compound Components', 'Page Size Selector',
      'Custom Page Size Options', 'Custom Info Text', 'Custom Layout',
      'Dropdown Page Selector', 'Internationalization', 'API Reference',
    ];
    const actual = [...MARKUP.matchAll(/<h([234])[^>]*>([\s\S]*?)<\/h\1>/g)].map((m) =>
      m[2].replace(/<[^>]+>/g, '').replace(/\s+/g, ' ').trim()
    );
    expect(actual).toEqual(expected);
  });

  it('has 14 ComponentExamples and 5 PropsTables', () => {
    expect((MARKUP.match(/<ComponentExample/g) ?? []).length).toBe(14);
    expect((MARKUP.match(/<PropsTable component=/g) ?? []).length).toBe(5);
  });

  it('every PropsTable target exists in the registry', async () => {
    const { getComponentData } = await import('../src/lib/docs/component-registry.js');
    const keys = [...MARKUP.matchAll(/<PropsTable component="([^"]+)"/g)].map((m) => m[1]);
    const missing = keys.filter((k) => !getComponentData(k));
    expect(missing, `no registry entry: ${missing.join(', ')}`).toEqual([]);
  });

  it('Page Input documents the input rules without inventing a demo', () => {
    // Upstream has prose only here. A demo would be a parity break.
    expect(MARKUP).toContain('The page input accepts whole page numbers');
    expect(MARKUP).toContain('puts back the current page');
    const section = MARKUP.slice(MARKUP.indexOf('<h3>Page Input</h3>'));
    const upToNext = section.slice(0, section.indexOf('<h3>Large Dataset</h3>'));
    expect(upToNext, 'a demo was added where upstream has none').not.toContain(
      '<ComponentExample'
    );
  });

  it('the prose uses <code>, not literal backticks', () => {
    // Svelte has no markdown pass: backticks in <p> render as characters.
    expect(MARKUP).not.toMatch(/<p[^>]*>[^<]*`/);
  });

  it('no Svelte snippet is labelled tsx', () => {
    // The Unknown Totals snippet is Svelte (<script>, $state) but was labelled
    // lang="tsx", so the code panel highlighted it as React.
    const labelled = [...DOC.matchAll(/<Snippet code=\{(\w+)\} lang="tsx" \/>/g)].map(
      (m) => m[1]
    );
    for (const name of labelled) {
      const start = DOC.indexOf(`const ${name} = `);
      if (start === -1) continue;
      const body = DOC.slice(start, DOC.indexOf('`;', start));
      expect(body, `${name} is Svelte but labelled tsx`).not.toMatch(/\$state|<script>/);
    }
  });

  it('the docs are written in English, like the reference', () => {
    // A snippet comment had been left in Indonesian. Every other snippet on the
    // page is English, and the reference is English, so this reads as a stray
    // note rather than a localisation.
    const codeBlocks = [...DOC.matchAll(/const \w+Code = `([\s\S]*?)`;/g)].map((m) => m[1]);
    const indonesian = codeBlocks.filter((c) =>
      /\b(Ganti|dengan|lalu|muat|perbarui|jangan|pakai)\b/.test(c)
    );
    expect(indonesian, 'Indonesian text left in a snippet').toEqual([]);
  });

  it('the Unknown Totals snippet matches the live demo', () => {
    // Rule 4: shown code == running code. The snippet called `text` with a
    // destructured argument while the demo ignored it.
    const snippet = DOC.slice(DOC.indexOf('const unknownTotalCode = `'));
    const body = snippet.slice(0, snippet.indexOf('`;'));
    expect(body).toContain('text={({ page: current })');
    expect(MARKUP).toContain('text={({ page: current })');
  });
});

describe('Pagination — every demo announces its range (the bug)', () => {
  it('Pagination.Info carries a live region', () => {
    expect(INFO).toContain('aria-live="polite"');
    expect(INFO).toContain('aria-atomic="true"');
  });

  it('all 14 demos render a live region', async () => {
    const { default: Doc } = await import('../src/lib/docs/PaginationDoc.svelte');
    const { container } = render(Doc);
    const examples = [...container.querySelectorAll('.component-example')];
    expect(examples.length).toBe(14);
    const silent = examples
      .map((ex, i) => (ex.querySelector('[aria-live]') ? null : i))
      .filter((i) => i !== null);
    expect(silent, `demos with no live region: ${silent.join(', ')}`).toEqual([]);
  });

  it('the composed demos specifically announce a range or page', async () => {
    const { default: Doc } = await import('../src/lib/docs/PaginationDoc.svelte');
    const { container } = render(Doc);
    const examples = [...container.querySelectorAll('.component-example')];
    // 8 onwards are the compound ones.
    for (const i of [8, 9, 10, 11, 12, 13]) {
      const live = examples[i].querySelector('[aria-live]');
      expect(live, `demo ${i} silent`).toBeTruthy();
      expect(live.textContent.trim(), `demo ${i} announces nothing`).not.toBe('');
    }
  });
});

describe('Pagination — the shorthand works', () => {
  async function mount(props) {
    const { default: Host } = await import('./fixtures/PaginationHost.svelte');
    return render(Host, { props });
  }

  it('renders the range and the four nav buttons', async () => {
    const { container } = await mount({ mode: 'default' });
    expect(container.textContent).toContain('Showing 1-10 of 100');
    const labels = [...container.querySelectorAll('button')]
      .map((b) => b.getAttribute('aria-label'))
      .filter(Boolean);
    expect(labels).toContain('First page');
    expect(labels).toContain('Previous page');
    expect(labels).toContain('Next page');
    expect(labels).toContain('Last page');
  });

  it('Next page moves the range forward', async () => {
    const { container } = await mount({ mode: 'default' });
    const next = container.querySelector('button[aria-label="Next page"]');
    await fireEvent.click(next);
    await new Promise((r) => setTimeout(r, 80));
    expect(container.textContent).toContain('Showing 11-20 of 100');
    const live = container.querySelector('[aria-live]');
    expect(live.textContent).toContain('11-20');
  });

  it('First page is disabled on page one', async () => {
    const { container } = await mount({ mode: 'default' });
    expect(container.querySelector('button[aria-label="First page"]').disabled).toBe(true);
    expect(container.querySelector('button[aria-label="Previous page"]').disabled).toBe(true);
  });

  it('unknown totals offer only Previous and Next', async () => {
    const { container } = await mount({ mode: 'unknown' });
    const labels = [...container.querySelectorAll('button')]
      .map((b) => b.getAttribute('aria-label'))
      .filter(Boolean);
    expect(labels).toContain('Next page');
    expect(labels).not.toContain('First page');
    expect(labels).not.toContain('Last page');
    expect(container.textContent).toContain('Page 1');
  });

  it('an empty result set disables every nav button', async () => {
    const { container } = await mount({ mode: 'empty' });
    const navs = [...container.querySelectorAll('button')].filter((b) =>
      /page$/i.test(b.getAttribute('aria-label') ?? '')
    );
    expect(navs.length).toBe(4);
    expect(navs.every((b) => b.disabled), 'a nav button stayed enabled').toBe(true);
  });
});

describe('Pagination — the compound parts compose', () => {
  async function mount() {
    const { default: Host } = await import('./fixtures/PaginationHost.svelte');
    return render(Host, { props: { mode: 'compound' } });
  }

  it('renders the info, the page size selector and the controls', async () => {
    const { container } = await mount();
    expect(container.querySelector('[data-slot="pagination"]'), 'no root').toBeTruthy();
    expect(container.querySelector('[data-slot="pagination-info"]'), 'no info').toBeTruthy();
    expect(container.textContent).toContain('Per page');
  });

  it('the page size selector offers the configured sizes', async () => {
    const { container } = await mount();
    const trigger = container.querySelector('[role="combobox"], button[aria-haspopup]');
    expect(trigger, 'no page size trigger').toBeTruthy();
    expect(container.textContent).toContain('25');
  });
});

describe('Pagination — snippets are runnable', () => {
  it('every snippet imports what it renders', async () => {
    const { default: Doc } = await import('../src/lib/docs/PaginationDoc.svelte');
    const { container } = render(Doc);
    const blocks = [
      ...[...container.querySelectorAll('.component-example-code pre')].map((p) => p.textContent ?? ''),
      ...[...container.querySelectorAll('.snippet-block')].map((n) => n.textContent ?? ''),
    ];
    const problems = [];
    for (const [i, text] of blocks.entries()) {
      const code = text.trim();
      if (!code || !/<script>/.test(code)) continue;
      const used = [...new Set([...code.matchAll(/<([A-Z][\w]*)/g)].map((m) => m[1]))];
      const imported = [...code.matchAll(/import\s+\{([^}]*)\}\s+from/g)].flatMap((m) =>
        m[1].split(',').map((x) => x.trim()).filter(Boolean)
      );
      const missing = used.filter((u) => !imported.includes(u));
      if (missing.length) problems.push(`#${i}: missing import ${missing.join(', ')}`);
    }
    expect(problems, problems.join('; ')).toEqual([]);
  });

  it('no snippet uses a default import or React syntax', async () => {
    const { default: Doc } = await import('../src/lib/docs/PaginationDoc.svelte');
    const { container } = render(Doc);
    const blocks = [
      ...[...container.querySelectorAll('.component-example-code pre')].map((p) => p.textContent ?? ''),
      ...[...container.querySelectorAll('.snippet-block')].map((n) => n.textContent ?? ''),
    ];
    for (const code of blocks) {
      expect(code, 'default import').not.toMatch(/import\s+[A-Z]\w*\s+from\s+'@dxd\/kumo/);
      expect(code, 'React syntax').not.toMatch(/\buseState\b|\bReact\.|className=/);
    }
  });
});
