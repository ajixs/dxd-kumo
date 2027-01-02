import { describe, it, expect, afterEach } from 'vitest';
import { cleanup, render } from '@testing-library/svelte';
import { readFileSync } from 'node:fs';
import { join } from 'node:path';

/**
 * ResourceList audit.
 *
 * Reference: original/.../pages/blocks/resource-list.mdx
 *            original/.../blocks/resource-list/resource-list.tsx
 *
 * No component bug. One documentation gap, fixed.
 *
 * THE PAGE NEVER SHOWED THE SHIPPED BLOCK. Every preview on the page renders
 * the demo replicas under `demos/resource-list/`, with a 400px min height and an
 * `xl:grid-cols-[1fr_2fr]` split. The shipped block is `min-h-screen` with a
 * fixed 380px sidebar. A reader comparing the preview to a pasted snippet would
 * see a different height and a different sidebar width and conclude they had
 * done something wrong.
 *
 * Upstream does the same thing, and its demo source says so ("For this demo,
 * we're using a simplified inline version") — but that comment is invisible to
 * anyone reading the rendered page. So the port keeps the replica for visual
 * parity and adds a visible note naming the difference. Measured in the browser:
 * previews compute min-height 400px.
 *
 * One thing that looks like a bug and is not: `additionalContent` is rendered
 * TWICE in the markup — once inside `hidden xl:block` and once inside
 * `xl:hidden`. Upstream does the same. Exactly one copy is in the accessibility
 * tree at any viewport because Tailwind's `hidden` is `display: none`. jsdom runs
 * no CSS, so a test sees both; that is a testing trap, not a defect.
 *
 * Verified in the browser: 3 ComponentExamples, 1 API table, no overflow, no
 * console errors. The replica renders its icon, title, description, sidebar and
 * main content; on a 390px viewport the sidebar collapses above the content and
 * the duplicated `additionalContent` is not exposed.
 *
 * Not a bug either: ResourceList carries no `data-kumo-component`. Upstream has
 * no data attribute on its root either, so nothing was added.
 */
afterEach(cleanup);

const ROOT = process.cwd();
const DOC = readFileSync(join(ROOT, 'src/lib/docs/ResourceListDoc.svelte'), 'utf8');
// Strip `{#snippet}...{/snippet}` definitions before counting headings: several
// snippets here contain their own <h3>/<h4> (sidebar cards), which are demo
// content, not page structure.
const stripSnippets = (src) => {
  let out = src;
  for (;;) {
    const start = out.indexOf('{#snippet');
    if (start === -1) return out;
    const end = out.indexOf('{/snippet}', start);
    if (end === -1) return out;
    out = out.slice(0, start) + out.slice(end + '{/snippet}'.length);
  }
};
const MARKUP = stripSnippets(
  DOC.slice(DOC.lastIndexOf('</script>') + '</script>'.length)
);
const DEMO = readFileSync(join(ROOT, 'src/lib/docs/demos/resource-list/Complete.svelte'), 'utf8');
const BLOCK = readFileSync(join(ROOT, 'src/lib/custom/ResourceList.svelte'), 'utf8');

describe('ResourceList — page structure matches the reference', () => {
  it('keeps the reference heading sequence', () => {
    const expected = [
      'Installation', 'Usage', 'Examples', 'Basic', 'With Usage Sidebar',
      'API Reference',
    ];
    const actual = [...MARKUP.matchAll(/<h([234])[^>]*>([\s\S]*?)<\/h\1>/g)].map((m) =>
      m[2].replace(/<[^>]+>/g, '').replace(/\s+/g, ' ').trim()
    );
    expect(actual).toEqual(expected);
  });

  it('has 3 ComponentExamples, one of them the hero', () => {
    expect((MARKUP.match(/<ComponentExample/g) ?? []).length).toBe(3);
  });

  it('has a hand-written API table, not a PropsTable', () => {
    // Upstream documents the block's props in a plain table.
    expect((MARKUP.match(/<PropsTable/g) ?? []).length).toBe(0);
    expect(MARKUP).toContain('Page title displayed at the top');
    expect(MARKUP).toContain('Main content area for the resource list');
  });

  it('the API table says Snippet, not ReactNode', () => {
    // icon / usage / additionalContent / children are snippets in Svelte.
    expect(MARKUP).not.toContain('ReactNode');
    const rows = [...MARKUP.matchAll(/<td[^>]*>([\s\S]*?)<\/td>/g)].map((m) =>
      m[1].replace(/<[^>]+>/g, '').trim()
    );
    const snippetCells = rows.filter((r) => r === 'Snippet');
    expect(snippetCells.length, 'expected four Snippet-typed props').toBe(4);
  });

  it('keeps the Why blocks callout', () => {
    expect(MARKUP).toContain('Blocks give you full ownership of the code');
    expect(MARKUP).toContain("They're ideal");
  });
});

describe('ResourceList — the page is honest that previews are a replica', () => {
  it('the demo is a separate replica, not the shipped block', () => {
    expect(MARKUP).toContain('<ResourceListComplete');
    expect(MARKUP, 'the shipped block was imported into the page').not.toContain(
      'import ResourceList from'
    );
    // The replica's own marker: a fixed 400px height the shipped block lacks.
    expect(DEMO).toContain('min-h-[400px]');
    expect(BLOCK).not.toContain('min-h-[400px]');
  });

  it('the shipped block really is min-h-screen with a 380px sidebar', () => {
    expect(BLOCK).toContain('min-h-screen');
    expect(BLOCK).toContain('xl:w-[380px]');
  });

  it('a visible note names the difference', () => {
    expect(MARKUP).toContain('simplified inline replica');
    expect(MARKUP).toContain('Note for this port');
    expect(MARKUP).toContain('min-h-screen');
    expect(MARKUP).toContain('400px');
  });

  it('the note is inside the page body, not an HTML comment', () => {
    // A comment would be invisible to readers; this must render.
    const rendered = MARKUP.slice(MARKUP.indexOf('Note for this port') - 200, MARKUP.indexOf('Note for this port') + 50);
    expect(rendered).not.toContain('<!--');
  });
});

describe('ResourceList — the shipped block works', () => {
  async function mount(props) {
    const { default: Host } = await import('./fixtures/ResourceListHost.svelte');
    return render(Host, { props });
  }

  it('renders title, description and icon', async () => {
    const { container } = await mount({ mode: 'basic' });
    expect(container.querySelector('h1').textContent.trim()).toBe('KV Namespaces');
    expect(container.querySelector('p').textContent).toContain('Store key-value data');
    expect(container.querySelector('svg'), 'icon missing').toBeTruthy();
  });

  it('the title is an <h1>', async () => {
    const { container } = await mount({ mode: 'basic' });
    const h1 = container.querySelector('h1');
    expect(h1).toBeTruthy();
    expect(h1.textContent.trim()).toBe('KV Namespaces');
  });

  it('usage renders as sidebar content', async () => {
    const { container } = await mount({ mode: 'usage' });
    const h3s = [...container.querySelectorAll('h3')].map((n) => n.textContent.trim());
    expect(h3s).toContain('Quick Start');
  });

  it('additionalContent renders alongside usage', async () => {
    const { container } = await mount({ mode: 'additional' });
    const h3s = [...container.querySelectorAll('h3')].map((n) => n.textContent.trim());
    expect(h3s).toContain('Quick Start');
    expect(h3s).toContain('Learn More');
  });

  it('additionalContent is duplicated on purpose, CSS-gated', async () => {
    // One copy for the xl sidebar, one for below xl. Exactly one is exposed at
    // any viewport because `hidden` is display:none. Pin the pairing so nobody
    // "fixes" it by deleting a copy and breaking mobile.
    const { container } = await mount({ mode: 'additional' });
    const learnMore = [...container.querySelectorAll('h3')].filter(
      (n) => n.textContent.trim() === 'Learn More'
    );
    expect(learnMore.length, 'expected the responsive pair').toBe(2);
    expect(BLOCK).toContain('hidden xl:block');
    expect(BLOCK).toContain('xl:hidden');
  });

  it('main content renders in the body slot', async () => {
    const { container } = await mount({ mode: 'basic' });
    expect(container.textContent).toContain('Main content area');
  });
});

describe('ResourceList — snippets are runnable', () => {
  it('every snippet imports what it renders', async () => {
    const { default: Doc } = await import('../src/lib/docs/ResourceListDoc.svelte');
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

  it('both documented import paths exist', async () => {
    const barrel = await import('../src/lib/custom/index.js');
    expect(barrel.ResourceList, 'not on the barrel').toBeTruthy();
    const granular = await import('../src/lib/components/resource-list.js');
    expect(granular.ResourceList, 'not on the granular entry').toBeTruthy();
  });

  it('no snippet uses a default import or React syntax', async () => {
    const { default: Doc } = await import('../src/lib/docs/ResourceListDoc.svelte');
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
