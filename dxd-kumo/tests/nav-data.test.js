import { readFileSync } from 'node:fs';
import { describe, expect, it } from 'vitest';
import { AVAILABLE_SLUGS, NAV_COMPONENTS } from '../src/lib/docs/nav-data.js';

const appSource = readFileSync(`${process.cwd()}/src/App.svelte`, 'utf8');

// Parse the PAGES map from App.svelte so a nav slug can never point at a stub
// while its doc component exists.
function pageKeys() {
  const start = appSource.indexOf('const PAGES = {');
  expect(start).toBeGreaterThan(-1);
  const body = appSource.slice(start, appSource.indexOf('};', start));
  return [...body.matchAll(/(?:'([^']+)'|([a-z][a-z0-9-]*))\s*:/g)].map(
    (m) => m[1] ?? m[2]
  );
}

describe('documentation availability', () => {
  it('lists every advertised slug exactly once', () => {
    expect(new Set(AVAILABLE_SLUGS).size).toBe(AVAILABLE_SLUGS.length);
  });

  it('routes every advertised slug to a real doc component', () => {
    const keys = pageKeys();
    for (const slug of AVAILABLE_SLUGS) {
      expect(keys, `${slug} is advertised but not routed`).toContain(slug);
    }
  });

  it('advertises every nav slug that has a doc component', () => {
    const keys = pageKeys();
    for (const slug of NAV_COMPONENTS) {
      if (keys.includes(slug)) {
        expect(AVAILABLE_SLUGS, `${slug} routed but still marked unavailable`).toContain(slug);
      }
    }
  });

  it('covers the M1c components', () => {
    for (const slug of ['collapsible', 'code-highlighted', 'cloudflare-logo', 'link', 'surface']) {
      expect(AVAILABLE_SLUGS).toContain(slug);
    }
  });
});
