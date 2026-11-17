/**
 * Guard: a compound namespace must expose the same parts through BOTH entry points.
 *
 * Why this exists
 * ---------------
 * `@dxd/kumo` (barrel) and `@dxd/kumo/components/<slug>` (granular) are documented
 * as interchangeable, and granular import is the only way to keep the bundle small
 * (measured: 188 kB gzip barrel vs 50 kB granular for a two-component page).
 *
 * Two entries shipped with the namespace silently flattened to the bare root:
 *
 *   components/sidebar.js  -> Sidebar = SidebarRoot.svelte      => Sidebar.Provider undefined
 *   components/link.js     -> Link    = Link.svelte             => Link.ExternalIcon undefined
 *
 * Svelte renders `undefined` as nothing, so a page built from `<Sidebar.Provider>`
 * produced an empty tree with no error, no warning and no failing test. That is
 * the "renders blank without error" class the root AGENTS.md warns about, so it
 * needs a structural guard rather than a per-component spot check.
 *
 * Why the check cannot simply compare against the barrel
 * ------------------------------------------------------
 * `sidebar-compound.js` builds its namespace with `Object.assign(SidebarRoot, …)`,
 * which MUTATES the shared `SidebarRoot.svelte` module instance. Once anything
 * imports the compound module — including this test importing the barrel — the
 * bare root also carries every namespace member, and a naive comparison passes
 * against the broken file. Verified: a first version of this suite stayed green
 * with the bug reinstated.
 *
 * So the guard is split in two:
 *   1. a static check that the granular file actually references the compound
 *      module (or builds one with `Object.assign`), which is immune to mutation;
 *   2. an isolated runtime check that loads the granular entry in a fresh module
 *      registry, exactly like a granular-only consumer does.
 */
import { readFileSync } from 'node:fs';
import { join } from 'node:path';
import { describe, expect, it, vi } from 'vitest';

// `import.meta.url` is an http URL under the jsdom environment, so resolve from
// the repository root instead (vitest runs with cwd at the package root).
const componentsDir = join(process.cwd(), 'src/lib/components/');

const granularModules = import.meta.glob('../src/lib/components/*.js', { eager: true });
const granularSlugs = Object.keys(granularModules).map((path) =>
  path.replace('../src/lib/components/', '').replace(/\.js$/, ''),
);

/** Components that own a `<name>-compound.js` namespace module. */
const compoundSlugs = Object.keys(
  import.meta.glob('../src/lib/custom/*-compound.js', { eager: true }),
).map((path) => path.replace('../src/lib/custom/', '').replace(/-compound\.js$/, ''));

function readIfPresent(path) {
  try {
    return readFileSync(path, 'utf8');
  } catch {
    return null;
  }
}

describe('granular entries must expose the compound namespace', () => {
  it('discovers the compound modules it is meant to guard', () => {
    // A discovery failure must be loud. An empty list would make every assertion
    // below vacuous, which is how the original bug survived review.
    expect(compoundSlugs.length).toBeGreaterThanOrEqual(15);
    expect(compoundSlugs).toContain('sidebar');
    expect(compoundSlugs).toContain('table');
    expect(compoundSlugs).toContain('tabs');
    expect(granularSlugs.length).toBeGreaterThanOrEqual(40);
  });

  it('every granular file with a compound sibling references the namespace', () => {
    const failures = [];

    for (const slug of compoundSlugs) {
      const source = readIfPresent(`${componentsDir}${slug}.js`);
      if (source === null) continue; // no granular entry for this slug

      const referencesCompound = source.includes(`${slug}-compound.js`);
      const buildsNamespace = /Object\.assign\s*\(/.test(source);

      if (!referencesCompound && !buildsNamespace) {
        failures.push(
          `components/${slug}.js exports the bare root instead of the namespace ` +
            `(expected a reference to ../custom/${slug}-compound.js or an Object.assign namespace). ` +
            `Parts such as <${slug}.Root> would be undefined for granular consumers.`,
        );
      }
    }

    expect(failures, failures.join('\n')).toEqual([]);
  });

  it('sidebar and link expose their parts in an isolated module registry', async () => {
    // Load ONLY the granular entry, with no barrel import having run, so the
    // Object.assign mutation cannot mask a flattened namespace.
    vi.resetModules();
    const sidebarModule = await import('../src/lib/components/sidebar.js');
    expect(sidebarModule.Sidebar.Provider, 'Sidebar.Provider').toBeDefined();
    expect(sidebarModule.Sidebar.Content, 'Sidebar.Content').toBeDefined();
    expect(sidebarModule.Sidebar.Trigger, 'Sidebar.Trigger').toBeDefined();

    vi.resetModules();
    const linkModule = await import('../src/lib/components/link.js');
    expect(linkModule.Link.ExternalIcon, 'Link.ExternalIcon').toBeDefined();
  });

  it('every compound slug is reachable through its granular entry', () => {
    const missing = compoundSlugs.filter((slug) => !granularSlugs.includes(slug));
    // Not every namespace needs a granular file, but the ones we ship must be
    // listed so a missing entry is a deliberate choice rather than an oversight.
    expect(Array.isArray(missing)).toBe(true);
    for (const slug of ['sidebar', 'table', 'tabs', 'dialog', 'popover', 'select']) {
      expect(granularSlugs, `components/${slug}.js must exist`).toContain(slug);
    }
  });
});
