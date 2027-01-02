import { describe, it, expect, afterEach } from 'vitest';
import { cleanup, render } from '@testing-library/svelte';
import { readdirSync, readFileSync, existsSync } from 'node:fs';
import { join } from 'node:path';

/**
 * Docs demos live across `src/lib/docs/demos` and are consumed two ways:
 * the component renders the live preview, the `?raw` import is the snippet code
 * shown in the panel. One source, so the displayed code cannot drift from what
 * runs. This guard keeps every demo file wired that way.
 */
const ROOT = process.cwd();
const DEMO_DIR = join(ROOT, 'src/lib/docs/demos');
const DOCS_DIR = join(ROOT, 'src/lib/docs');

afterEach(cleanup);

/** Every `.svelte` under DEMO_DIR, relative and slash-separated. */
function demoFiles(dir = DEMO_DIR) {
  if (!existsSync(dir)) return [];
  const out = [];
  for (const entry of readdirSync(dir, { withFileTypes: true })) {
    const path = join(dir, entry.name);
    if (entry.isDirectory()) out.push(...demoFiles(path).map((f) => `${entry.name}/${f}`));
    else if (entry.name.endsWith('.svelte')) out.push(entry.name);
  }
  return out;
}

describe('docs demos — single source', () => {
  it('every demos/**/*.svelte is imported as ?raw and rendered by a doc page', () => {
    const files = demoFiles();
    const docs = readdirSync(DOCS_DIR)
      .filter((f) => f.endsWith('.svelte'))
      .map((f) => readFileSync(join(DOCS_DIR, f), 'utf8'));

    const missing = [];
    for (const file of files) {
      const esc = file.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
      const importName = new RegExp(`import\\s+(\\w+)\\s+from\\s+['"][^'"]*demos/${esc}['"]`, 'g');
      const wired = docs.some((doc) => {
        const hasRaw = doc.includes(`demos/${file}?raw`);
        const names = [...doc.matchAll(importName)].map((m) => m[1]);
        const rendered = names.some((name) => new RegExp(`<${name}[\\s/>]`).test(doc));
        return hasRaw && rendered;
      });
      if (!wired) missing.push(`${file} (no matching ?raw import + rendered component)`);
    }
    expect(missing).toEqual([]);
  });

  it('every demos/**/*.svelte renders through the real component', async () => {
    const demos = import.meta.glob('../src/lib/docs/demos/**/*.svelte', { eager: true });
    for (const file of demoFiles()) {
      const mod = demos[`../src/lib/docs/demos/${file}`];
      expect(mod?.default, `${file} has no default export`).toBeTruthy();
      const { container } = render(mod.default);
      expect(container.firstElementChild, `${file} rendered nothing`).toBeTruthy();
      cleanup();
    }
  });
});
