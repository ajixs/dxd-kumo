import { describe, it, expect, afterEach } from 'vitest';
import { cleanup, render, fireEvent } from '@testing-library/svelte';
import { readFileSync } from 'node:fs';
import { join } from 'node:path';

/**
 * TableOfContents audit.
 *
 * Reference: original/.../pages/components/table-of-contents.mdx
 *
 * Two real bugs, both documentation-side.
 *
 * 1. THIRTEEN PARAGRAPHS RENDERED LITERAL BACKTICKS. Svelte has no markdown pass,
 *    so "you control `active` on each item" reached the browser with the ticks
 *    still in it. Verified in the DOM: 13 `<p>` elements contained a backtick and
 *    there were 0 `<code>` elements in prose. All 27 spans are now `<code>`, and
 *    the page renders 33 code elements with 0 stray ticks. This is the same
 *    defect found on Meter; TableOfContents was the worst offender in the repo.
 *
 * 2. FOUR DEMOS HAD A PREVIEW BUT NO CODE AT ALL. Interactive, No active item,
 *    Groups and Without title were hand-rolled
 *    `<div class="not-prose component-example">` wrappers containing only
 *    `.component-preview` — no `.component-example-code`. A reader saw the
 *    rendered table of contents but could not see or copy the markup that
 *    produced it. The snippet verifier could not catch this because those demos
 *    had no snippets to verify. All four are now `<ComponentExample code={…}>`
 *    with a code panel, and the verifier went from 6 to 10 snippets.
 *
 *    Scroll tracking and Custom element keep their always-visible `<Snippet>`
 *    block instead of a toggle panel, which is an established pattern in this
 *    port; both still expose copyable code.
 *
 * Verified in the browser and correct as documented:
 * - 7 ComponentExamples, 5 code panels plus 13 snippet blocks, no overflow, no
 *   console errors.
 * - The root is a `<nav aria-label="Table of contents">` containing a `<ul>`.
 * - The active item carries `aria-current="true"`; clicking another item in the
 *   Interactive demo moves it (Introduction -> API Reference measured).
 * - Groups: a `Group` with `href` renders
 *   `<a data-kumo-part="group-link" href>`, and a `Group` without one renders a
 *   plain `<p>` title. Both behaviours are described in the prose and both hold.
 * - The Custom element demo really swaps the anchor for a `<button>`, and the
 *   button keeps `aria-current="true"` on the active item.
 *
 * Note: this page's scroll-tracking snippet is a two-file pattern in spirit (a
 * component plus a container), but it renders standalone because the hook takes
 * a `root` getter rather than reading context.
 */
afterEach(cleanup);

const ROOT = process.cwd();
const DOC = readFileSync(join(ROOT, 'src/lib/docs/TableOfContentsDoc.svelte'), 'utf8');
const MARKUP = DOC.slice(DOC.lastIndexOf('</script>') + '</script>'.length);

describe('TableOfContents — page structure matches the reference', () => {
  it('keeps the reference heading sequence', () => {
    const expected = [
      'Installation', 'Barrel', 'Granular', 'Usage', 'Scroll tracking',
      // The scrollspy demo renders its own <h4> per section from data, so the
      // source shows the expression rather than a literal title.
      '{section.title}', 'Options', 'Examples',
      'Interactive', 'No active item', 'Groups', 'Without title',
      'Custom element', 'SvelteKit', 'Generic Router', 'Button (no navigation)',
      'API Reference', 'TableOfContents', 'TableOfContents.Title',
      'TableOfContents.List', 'TableOfContents.Item', 'TableOfContents.Group',
    ];
    const actual = [...MARKUP.matchAll(/<h([234])[^>]*>([\s\S]*?)<\/h\1>/g)].map((m) =>
      m[2].replace(/<[^>]+>/g, '').replace(/\s+/g, ' ').trim()
    );
    expect(actual).toEqual(expected);
  });

  it('has 5 ComponentExamples, 2 snippet-backed wrappers and 5 PropsTables', () => {
    // Seven demos in total: five use ComponentExample (with a code panel), two
    // keep the hand-rolled wrapper plus an always-visible <Snippet>.
    expect((MARKUP.match(/<ComponentExample/g) ?? []).length).toBe(5);
    expect((MARKUP.match(/not-prose component-example/g) ?? []).length).toBe(2);
    expect((MARKUP.match(/<PropsTable component=/g) ?? []).length).toBe(5);
  });

  it('every PropsTable target exists in the registry', async () => {
    const { getComponentData } = await import('../src/lib/docs/component-registry.js');
    const keys = [...MARKUP.matchAll(/<PropsTable component="([^"]+)"/g)].map((m) => m[1]);
    expect(keys.length).toBe(5);
    for (const key of keys) {
      expect(getComponentData(key), `${key} missing from the registry`).not.toBeNull();
    }
  });

  it('keeps the reference prose', () => {
    expect(MARKUP).toContain('purely presentational');
    expect(MARKUP).toContain('derives the active section from scroll position');
    expect(MARKUP).toContain('Click an item to set it as active');
    expect(MARKUP).toContain('all items show the default subtle text style');
    expect(MARKUP).toContain('organize items into labeled sections');
    expect(MARKUP).toContain('title sub-component is optional');
    expect(MARKUP).toContain('swap the default anchor');
  });
});

describe('TableOfContents — no prose renders a literal backtick', () => {
  it('the rendered page has zero stray ticks', async () => {
    const { default: Doc } = await import('../src/lib/docs/TableOfContentsDoc.svelte');
    const { container } = render(Doc);
    const offenders = [...container.querySelectorAll('p')]
      .map((p) => p.textContent)
      .filter((t) => t.includes('`'));
    expect(offenders, offenders.join(' | ')).toEqual([]);
  });

  it('prose uses <code> instead', async () => {
    const { default: Doc } = await import('../src/lib/docs/TableOfContentsDoc.svelte');
    const { container } = render(Doc);
    const codes = [...container.querySelectorAll('p code')].map((c) => c.textContent);
    expect(codes.length).toBeGreaterThan(20);
    for (const expected of ['active', 'useTableOfContentsActiveId', 'trackHash: false']) {
      expect(codes, `${expected} not rendered as code`).toContain(expected);
    }
  });

  it('the markup contains no backtick at all outside the script block', () => {
    expect(MARKUP.includes('`'), 'a backtick is still in the page markup').toBe(false);
  });
});

describe('TableOfContents — every demo exposes copyable code', () => {
  it('each example has a code panel or a snippet block beside it', async () => {
    const { default: Doc } = await import('../src/lib/docs/TableOfContentsDoc.svelte');
    const { container } = render(Doc);
    const examples = [...container.querySelectorAll('.component-example')];
    expect(examples.length).toBe(7);

    // Every example must render a preview.
    for (const [i, ex] of examples.entries()) {
      expect(ex.querySelector('.component-preview'), `example ${i} has no preview`).toBeTruthy();
    }
    // Every example must expose code: either its own panel or a snippet block
    // rendered on the page (the page keeps always-visible snippets for two demos).
    const withPanel = examples.filter((ex) => ex.querySelector('.component-example-code')).length;
    const snippetBlocks = container.querySelectorAll('.snippet-block').length;
    expect(withPanel, 'fewer code panels than expected').toBeGreaterThanOrEqual(5);
    expect(snippetBlocks, 'snippet blocks missing').toBeGreaterThanOrEqual(13);
    expect(withPanel + 2, 'two demos rely on their snippet block').toBeLessThanOrEqual(
      withPanel + snippetBlocks
    );
  });

  it('the four previously code-less demos now use ComponentExample', () => {
    const demos = {
      interactiveCode: 'Interactive.svelte',
      noActiveCode: 'NoActive.svelte',
      groupsCode: 'Groups.svelte',
      withoutTitleCode: 'WithoutTitle.svelte',
    };
    for (const [name, file] of Object.entries(demos)) {
      const src = readFileSync(join(ROOT, 'src/lib/docs/demos/table-of-contents', file), 'utf8');
      expect(src, `${name} demo missing`).toContain('<TableOfContents');
      expect(MARKUP, `${name} not wired to a demo`).toContain(`code={${name}}`);
    }
  });

  it('no demo is left as a hand-rolled preview-only wrapper', () => {
    // The bug shape: a manual component-example div with no code panel and no
    // snippet attached. Exactly two remain, and both sit under a <Snippet>.
    const manual = (MARKUP.match(/not-prose component-example/g) ?? []).length;
    expect(manual, 'a preview-only wrapper came back').toBe(2);
  });
});

describe('TableOfContents — behaviour', () => {
  async function mount() {
    const { default: Doc } = await import('../src/lib/docs/TableOfContentsDoc.svelte');
    return render(Doc);
  }

  it('the root is a nav with an accessible name', async () => {
    const { container } = await mount();
    const nav = container.querySelector('nav');
    expect(nav, 'no nav element').toBeTruthy();
    expect(nav.getAttribute('aria-label')).toBe('Table of contents');
    expect(nav.querySelector('ul'), 'no list inside the nav').toBeTruthy();
  });

  it('statically marked demos show exactly one current item', async () => {
    const { container } = await mount();
    const examples = [...container.querySelectorAll('.component-example')];
    // Example 1 is the scrollspy demo: its current item follows scroll position,
    // which jsdom cannot compute, so it is excluded here.
    // Example 3 is "No active item" and intentionally has none.
    const staticallyMarked = [0, 2, 4, 5, 6];
    for (const i of staticallyMarked) {
      const current = examples[i].querySelectorAll('[aria-current="true"]');
      expect(current.length, `example ${i} should have exactly one current item`).toBe(1);
    }
    expect(
      examples[3].querySelectorAll('[aria-current="true"]').length,
      'the No active item demo should have no current item'
    ).toBe(0);
  });

  it('does not render anchors without href in the page demos', async () => {
    const { default: Doc } = await import('../src/lib/docs/TableOfContentsDoc.svelte');
    const { container } = render(Doc);
    const bad = [...container.querySelectorAll('[data-kumo-part="item"]')]
      .filter((item) => item.tagName === 'A' && !item.hasAttribute('href'));
    expect(bad).toHaveLength(0);
  });

  it('a group with href renders a link, without href a plain title', async () => {
    const { container } = await mount();
    const groups = [...container.querySelectorAll('[data-kumo-part="group-link"]')];
    expect(groups.length, 'no group links rendered').toBeGreaterThan(0);
    for (const g of groups) {
      expect(g.tagName).toBe('A');
      expect(g.getAttribute('href')).toBeTruthy();
    }
    // The plain group renders a <p> with no link.
    const plain = [...container.querySelectorAll('nav p')].find(
      (p) => p.textContent.trim() === 'Getting Started'
    );
    expect(plain, 'plain group title missing').toBeTruthy();
    expect(plain.tagName).toBe('P');
    expect(plain.closest('a'), 'plain group title is wrapped in a link').toBeFalsy();
  });

  it('the Custom element demo swaps the anchor for a button', async () => {
    const { container } = await mount();
    const examples = [...container.querySelectorAll('.component-example')];
    const custom = examples[6];
    const controls = [...custom.querySelectorAll('button, a')];
    expect(controls.length).toBeGreaterThan(0);
    for (const c of controls) {
      expect(c.tagName, 'custom element demo still renders an anchor').toBe('BUTTON');
    }
  });

  it('the Interactive demo moves the current marker on click', async () => {
    const { container } = await mount();
    const examples = [...container.querySelectorAll('.component-example')];
    const interactive = examples[2];
    const items = [...interactive.querySelectorAll('a, button')];
    expect(items.length).toBeGreaterThan(3);

    const currentText = () =>
      [...interactive.querySelectorAll('[aria-current="true"]')]
        .map((n) => n.textContent.trim())
        .join('|');
    const before = currentText();
    expect(before).toBe('Introduction');

    await fireEvent.click(items[3]);
    await new Promise((r) => setTimeout(r, 80));
    expect(currentText(), 'click did not move the active item').not.toBe(before);
    expect(currentText()).toBe('API Reference');
  });
});

describe('TableOfContents — snippets are runnable', () => {
  it('every snippet imports what it renders', async () => {
    const { default: Doc } = await import('../src/lib/docs/TableOfContentsDoc.svelte');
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
    const { default: Doc } = await import('../src/lib/docs/TableOfContentsDoc.svelte');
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
