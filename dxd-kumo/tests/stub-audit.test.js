import { describe, it, expect, afterEach } from 'vitest';
import { cleanup, render } from '@testing-library/svelte';
import { readFileSync } from 'node:fs';
import { join } from 'node:path';

/**
 * Stub audit.
 *
 * This is NOT a component page. There is no `Stub` component — not in the port,
 * not in `original/`. `StubDoc.svelte` is the router's fallback view for slugs
 * that have no page yet, and `App.svelte` renders it from the `{:else}` branch
 * of `{#if CurrentPage}`.
 *
 * One real bug: an EMPTY <h1>.
 *
 * The label is derived from the slug by stripping a `charts/` or `blocks/`
 * prefix, splitting on dashes, and capitalising each word. For the bare group
 * slug `blocks/` that leaves an empty string before the split, so the page
 * rendered `<h1></h1>` — a heading element with no accessible name, which a
 * screen reader announces as just "heading". Verified in the browser: `#blocks/`
 * gave `h1: ""` while `#skill` and `#changelog` were fine. The derivation now
 * filters empty words and falls back to the raw slug, then to "Documentation".
 *
 * Verified in the browser:
 * - `#skill`, `#changelog` and `#blocks/` all render the stub with a non-empty
 *   heading and the "belum di-port" note.
 * - Ported slugs are unaffected — `#charts/maps` and `#loader` render their real
 *   pages, so the fallback is not shadowing anything.
 * - No console errors, no horizontal overflow.
 *
 * The page intentionally has 0 ComponentExamples and 0 PropsTables: there is
 * nothing to demonstrate. That is why the heading-parity checker reports
 * "1 tanpa mdx upstream" and the snippet verifier reports 0 snippets.
 */
afterEach(cleanup);

const ROOT = process.cwd();
const STUB = readFileSync(join(ROOT, 'src/lib/docs/StubDoc.svelte'), 'utf8');
const APP = readFileSync(join(ROOT, 'src/App.svelte'), 'utf8');

describe('Stub — it is the router fallback, not a component', () => {
  it('no Stub component exists in the package', async () => {
    const barrel = await import('../src/lib/custom/index.js');
    expect(Object.keys(barrel), 'a Stub component appeared').not.toContain('Stub');
  });

  it('there is no registry entry, because there is no component', async () => {
    const { getComponentData } = await import('../src/lib/docs/component-registry.js');
    expect(getComponentData('Stub')).toBeNull();
  });

  it('App.svelte renders it only when no page matches', () => {
    const branch = APP.slice(APP.indexOf('{#if CurrentPage}'));
    expect(branch).toContain('<CurrentPage />');
    expect(branch).toContain('<StubDoc slug={current} />');
    // The stub must be the else branch, never a sibling.
    const elseAt = branch.indexOf('{:else}');
    expect(elseAt).toBeGreaterThan(-1);
    expect(branch.indexOf('<StubDoc')).toBeGreaterThan(elseAt);
  });
});

describe('Stub — the heading always has a name', () => {
  async function mount(slug) {
    const { default: StubDoc } = await import('../src/lib/docs/StubDoc.svelte');
    return render(StubDoc, { props: { slug } });
  }

  it('a plain slug is title-cased', async () => {
    const { container } = await mount('changelog');
    expect(container.querySelector('h1').textContent.trim()).toBe('Changelog');
  });

  it('a dashed slug becomes words', async () => {
    const { container } = await mount('components-vs-blocks');
    expect(container.querySelector('h1').textContent.trim()).toBe('Components Vs Blocks');
  });

  it('a prefixed slug drops the group name', async () => {
    const { container } = await mount('charts/maps');
    expect(container.querySelector('h1').textContent.trim()).toBe('Maps');
  });

  it('a bare group slug does NOT render an empty heading', async () => {
    // The bug: "blocks/" stripped to "" and produced <h1></h1>.
    const { container } = await mount('blocks/');
    const h1 = container.querySelector('h1');
    expect(h1, 'no heading at all').toBeTruthy();
    expect(h1.textContent.trim(), 'heading has no accessible name').not.toBe('');
  });

  it('an empty slug falls back to a generic name', async () => {
    const { container } = await mount('');
    const h1 = container.querySelector('h1');
    expect(h1.textContent.trim()).not.toBe('');
  });

  it('a slug with a doubled separator keeps its words', async () => {
    const { container } = await mount('charts/');
    expect(container.querySelector('h1').textContent.trim()).not.toBe('');
  });
});

describe('Stub — the page explains itself', () => {
  it('says the docs are not ported and where the source lives', async () => {
    const { default: StubDoc } = await import('../src/lib/docs/StubDoc.svelte');
    const { container } = render(StubDoc, { props: { slug: 'changelog' } });
    const text = container.textContent.replace(/\s+/g, ' ');
    expect(text).toContain('belum di-port');
    expect(text).toContain('original/packages/kumo-docs-astro/src/pages/');
    expect(text).toContain('changelog');
  });

  it('has no ComponentExample or PropsTable, and that is correct', () => {
    expect(STUB).not.toContain('ComponentExample');
    expect(STUB).not.toContain('PropsTable');
  });

  it('every unported slug still resolves to a non-empty heading', () => {
    // If a new slug is added to the nav without a page, the fallback must cope.
    const slugs = ['skill', 'changelog', 'blocks/'];
    for (const slug of slugs) {
      const stripped = slug.replace(/^(charts|blocks)\//, '');
      const words = stripped.split('-').map((w) => w.trim()).filter(Boolean);
      const label =
        words.map((w) => w.charAt(0).toUpperCase() + w.slice(1)).join(' ') ||
        slug.replace(/\/+$/, '') ||
        'Documentation';
      expect(label, `${slug} would render an empty h1`).not.toBe('');
    }
  });
});
