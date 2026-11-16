import { describe, it, expect } from 'vitest';
import { render } from '@testing-library/svelte';
import { readFileSync, readdirSync } from 'node:fs';
import { join } from 'node:path';
import { compile } from 'svelte/compiler';

/**
 * A docs snippet is only useful if a reader can paste it into an empty .svelte
 * file and have it work. Compiling the string proves it parses — it does not
 * prove the imports resolve or that the component renders. So these fixtures are
 * the exact strings the ButtonGroup page displays, written out as real files and
 * imported like a user would.
 *
 * Fixtures come from `node scripts/gen-pasted-snippets.mjs`. If a doc snippet
 * changes, regenerate; the freshness test below fails otherwise.
 */
const ROOT = process.cwd();
const DIR = join(ROOT, 'tests/fixtures/pasted');

const FIXTURES = [
  { file: 'buttongroup-demosnippet.svelte', groups: 1, buttons: 2, label: 'Deploy' },
  { file: 'buttongroup-secondary.svelte', groups: 1, buttons: 2, label: 'Save' },
  { file: 'buttongroup-sizes.svelte', groups: 3, buttons: 6, label: 'Deploy' },
];

describe('ButtonGroup — a pasted snippet actually renders', () => {
  it('has fixtures for every runnable snippet', () => {
    const files = readdirSync(DIR).filter((f) => f.endsWith('.svelte'));
    expect(files.sort()).toEqual(FIXTURES.map((f) => f.file).sort());
  });

  it('fixtures are in sync with the docs source', () => {
    // Cheap freshness guard: the generated files must still carry the imports
    // the docs show. Regenerate with `node scripts/gen-pasted-snippets.mjs`.
    for (const { file } of FIXTURES) {
      const src = readFileSync(join(DIR, file), 'utf8');
      expect(src, `${file} lost its script block`).toMatch(/^<script>/);
      expect(src, `${file} lost its barrel import`).toContain("from '@dxd/kumo'");
      expect(() => compile(src, { generate: 'client' })).not.toThrow();
    }
  });

  it.each(FIXTURES)(
    '$file renders a working split button',
    async ({ file, groups, buttons, label }) => {
      const mod = await import(`./fixtures/pasted/${file}`);
      const { container } = render(mod.default);

      const found = container.querySelectorAll('[data-kumo-component="ButtonGroup"]');
      expect(found.length, `${file}: group count`).toBe(groups);
      expect(container.querySelectorAll('button').length, `${file}: button count`).toBe(buttons);

      const first = found[0];
      expect(first.getAttribute('role')).toBe('group');
      expect(first.getAttribute('aria-label')).toBe(label);

      // The caret must carry its own accessible name — it has no visible text.
      const caret = first.querySelector('button[aria-haspopup]');
      expect(caret, `${file}: no dropdown trigger`).toBeTruthy();
      expect(caret.getAttribute('aria-label')).toBeTruthy();
    }
  );
});

describe('ButtonGroup — interaction contract', () => {
  it('the trigger reports aria-haspopup and a closed aria-expanded', async () => {
    const mod = await import('./fixtures/pasted/buttongroup-demosnippet.svelte');
    const { container } = render(mod.default);
    const caret = container.querySelector('button[aria-haspopup]');
    expect(caret.getAttribute('aria-haspopup')).toBe('menu');
    expect(caret.getAttribute('aria-expanded')).toBe('false');
  });

  it('the primary button is a plain action, not a menu trigger', async () => {
    const mod = await import('./fixtures/pasted/buttongroup-demosnippet.svelte');
    const { container } = render(mod.default);
    const primary = container.querySelector('[data-kumo-component="ButtonGroup"] button');
    expect(primary.textContent.trim()).toBe('Deploy');
    expect(primary.hasAttribute('aria-haspopup')).toBe(false);
  });
});
