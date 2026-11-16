import { describe, it, expect } from 'vitest';
import { readFileSync } from 'node:fs';
import {
  NAV_STATIC,
  NAV_COMPONENTS,
  NAV_CHARTS,
  NAV_BLOCKS,
  AVAILABLE_PAGES,
} from '../src/lib/docs/nav-data.js';

/**
 * The sidebar disables any nav item whose slug is missing from
 * `AVAILABLE_PAGES`. That list is maintained by hand, so porting a page and
 * forgetting to enable it leaves a dead menu item that looks intentional.
 *
 * These tests make that failure loud: every slug that has a real page
 * registered in App.svelte must be clickable, and every deliberately disabled
 * slug must be a known, listed exception.
 */
function navSlugs() {
  return [
    ...NAV_STATIC.map((x) => x.slug),
    ...NAV_COMPONENTS.map((x) => (typeof x === 'string' ? x : x.slug)),
    ...NAV_CHARTS.map((x) => x.slug),
    ...NAV_BLOCKS.map((x) => (typeof x === 'string' ? `blocks/${x}` : x.slug)),
  ].filter((s) => s && !s.endsWith('/'));
}

function registeredPages() {
  const src = readFileSync(`${process.cwd()}/src/App.svelte`, 'utf8');
  const block = src.match(/const PAGES = \{([\s\S]*?)\} ;/);
  if (!block) throw new Error('could not locate the PAGES map in App.svelte');
  return [...block[1].matchAll(/(?:^|,)\s*'?([a-z0-9/-]+)'?\s*:/g)].map((m) => m[1]);
}

/**
 * Slugs that are in the nav but intentionally not clickable yet: upstream has
 * the page, this port has not ported it, so it renders `StubDoc`.
 * Remove a slug from here as soon as its page lands.
 */
const KNOWN_UNPORTED = ['skill', 'changelog'];

describe('sidebar navigation availability', () => {
  it('enables every nav item that has a real page', () => {
    const pages = new Set(registeredPages());
    const shouldBeEnabled = navSlugs().filter(
      (s) => pages.has(s) && !KNOWN_UNPORTED.includes(s)
    );
    const disabled = shouldBeEnabled.filter((s) => !AVAILABLE_PAGES.has(s));
    expect(disabled, `ported but disabled in the sidebar: ${disabled.join(', ')}`).toEqual([]);
  });

  it('only disables slugs that are explicitly listed as unported', () => {
    const disabled = navSlugs().filter((s) => !AVAILABLE_PAGES.has(s));
    for (const slug of disabled) {
      expect(
        KNOWN_UNPORTED,
        `"${slug}" is disabled but not in KNOWN_UNPORTED — either enable it or list it`
      ).toContain(slug);
    }
  });

  it('does not leave an unported slug in KNOWN_UNPORTED after it is ported', () => {
    const pages = new Set(registeredPages());
    const stale = KNOWN_UNPORTED.filter((s) => pages.has(s));
    expect(stale, `ported already, remove from KNOWN_UNPORTED: ${stale.join(', ')}`).toEqual([]);
  });

  it('keeps AVAILABLE_SLUGS free of typos', () => {
    // Every enabled slug must actually be reachable from the nav, otherwise it
    // is dead weight (or a typo that silently never matches).
    const nav = new Set(navSlugs());
    const enabled = [...AVAILABLE_PAGES];
    const orphaned = enabled.filter((s) => !nav.has(s));
    // `surface` and `code` are reachable from in-page links only, not the nav.
    const ALLOWED_ORPHANS = ['surface', 'code', 'streaming'];
    expect(orphaned.filter((s) => !ALLOWED_ORPHANS.includes(s))).toEqual([]);
  });

  it('exposes Sidebar in the component nav (upstream has it)', () => {
    expect(navSlugs()).toContain('sidebar');
    expect(AVAILABLE_PAGES.has('sidebar')).toBe(true);
  });
});
