import { describe, it, expect } from 'vitest';
import { readFileSync } from 'node:fs';
import { join } from 'node:path';

/**
 * The docs shell must match upstream MainLayout.astro + SidebarNav.tsx.
 *
 * Upstream geometry at `lg` (1024px):
 *   rail (always)   fixed inset-y-0 left-0 w-12  (48px)   z-50
 *   brand label     fixed top-0 left-12 h-12              z-50
 *   sliding panel   fixed inset-y-0 left-12 w-64 (256px)  z-40
 *   content offset  margin-left 304px <-> 48px, 300ms     transition-[margin]
 *   mobile drawer   fixed w-72 (288px), below lg
 *
 * The panel is `fixed`, so it overlays rather than sitting in the flow, AND the
 * content is pushed with an animated margin. Both, not either.
 *
 * History: the port used to collapse the wrapper's `width` under
 * `overflow: hidden`, which clipped the nav in place instead of sliding it
 * (measured visible width 203 -> 102 -> 40 -> 18 -> 2px). These tests lock the
 * transform-based slide and the upstream metrics so neither can regress.
 *
 * jsdom runs no layout, so this asserts the CSS contract directly. Real-browser
 * numbers are recorded in the commit that introduced each rule.
 */
const ROOT = process.cwd();
const APP_CSS = readFileSync(join(ROOT, 'src/app.css'), 'utf8');

/** Extract one `@media (...) { ... }` block by its condition text. */
function mediaBlock(condition) {
  const start = APP_CSS.indexOf(`@media (${condition})`);
  if (start === -1) return '';
  let depth = 0;
  const from = APP_CSS.indexOf('{', start);
  for (let i = from; i < APP_CSS.length; i += 1) {
    if (APP_CSS[i] === '{') depth += 1;
    else if (APP_CSS[i] === '}') {
      depth -= 1;
      if (depth === 0) return APP_CSS.slice(from, i + 1);
    }
  }
  return '';
}

const DESKTOP = mediaBlock('min-width: 1024px');

/** Rule body for a selector inside a given block. */
function rule(block, selector) {
  const escaped = selector.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
  return block.match(new RegExp(`${escaped}\\s*\\{([^}]*)\\}`))?.[1] ?? '';
}

describe('desktop shell uses upstream lg (1024px) geometry', () => {
  it('switches at 1024px, not 768px', () => {
    expect(DESKTOP.length).toBeGreaterThan(100);
    expect(APP_CSS).not.toContain('@media (min-width: 768px)');
    expect(APP_CSS).not.toContain('@media (max-width: 767px)');
  });

  it('has the always-visible 48px rail', () => {
    const rail = rule(DESKTOP, '.rail');
    expect(rail).toContain('position: fixed');
    expect(rail).toContain('width: 48px');
    expect(rail).toContain('z-index: 50');
  });

  it('puts the brand label at left:48px above the panel', () => {
    const brand = rule(DESKTOP, '.rail-brand');
    expect(brand).toContain('left: 48px');
    expect(brand).toContain('z-index: 50');
    // panel is z-40, so the brand stays on top while the panel slides under it
    expect(rule(DESKTOP, '.sidebar-wrap')).toContain('z-index: 40');
  });

  it('places the panel at left:48px and 256px wide', () => {
    const panel = rule(DESKTOP, '.sidebar-wrap');
    expect(panel).toContain('left: 48px');
    expect(panel).toContain('width: 256px');
  });

  it('the panel is fixed and NOT clipped by overflow:hidden', () => {
    // `overflow: hidden` on the collapsing wrapper is what produced the squeeze.
    // `position: fixed` lives in the mobile-first base rule; the desktop block
    // overrides geometry (left/width).
    const base = APP_CSS.slice(0, APP_CSS.indexOf('@media (min-width: 1024px)'));
    const basePanel = rule(base, '.sidebar-wrap');
    expect(basePanel).toContain('position: fixed');
    expect(basePanel).toContain('overflow: visible');
    expect(basePanel).not.toMatch(/overflow:\s*hidden/);
    expect(rule(DESKTOP, '.sidebar-wrap')).not.toMatch(/overflow:\s*hidden/);
  });

  it('collapsed state moves the panel with transform, not width', () => {
    const collapsed = rule(DESKTOP, '.sidebar-wrap.collapsed');
    expect(collapsed).toContain('translateX(-100%)');
    expect(collapsed).not.toMatch(/(^|;)\s*width:\s*0/);
  });

  it('animates transform with 300ms ease-out, like upstream', () => {
    expect(rule(DESKTOP, '.sidebar-wrap')).toMatch(/transition:\s*transform\s+0\.3s\s+ease-out/);
  });

  it('content margin animates 304px <-> 48px', () => {
    const content = rule(DESKTOP, '.content');
    expect(content).toContain('margin-left: 304px');
    // Declared in the desktop block only: a base-rule transition animated the
    // 304 -> 0 change on window resize and overflowed the page for ~120ms.
    expect(content).toMatch(/transition:\s*margin/);
    const base = APP_CSS.slice(0, APP_CSS.indexOf('@media (min-width: 1024px)'));
    expect(rule(base, '.content')).toContain('transition: none');
    expect(DESKTOP).toMatch(
      /\.shell:has\(\.sidebar-wrap\.collapsed\)\s+\.content\s*\{\s*margin-left:\s*48px/
    );
  });

  it('the panel is not `sticky`, which would fight the transform', () => {
    const panel = rule(DESKTOP, '.sidebar-wrap .sidenav');
    expect(panel).toContain('position: relative');
    expect(panel).not.toContain('sticky');
    expect(panel).not.toContain('transform: translateX');
  });
});

describe('mobile drawer matches upstream below lg', () => {
  it('is 288px (w-72), not 280px', () => {
    // base rule (mobile-first) carries the drawer geometry
    const base = APP_CSS.slice(0, APP_CSS.indexOf('@media (min-width: 1024px)'));
    expect(rule(base, '.sidebar-wrap .sidenav')).toContain('width: 288px');
    expect(base).toContain('translateX(-100%)');
  });

  it('keeps content unshifted on mobile', () => {
    const base = APP_CSS.slice(0, APP_CSS.indexOf('@media (min-width: 1024px)'));
    expect(rule(base, '.content')).toContain('margin-left: 0');
  });

  it('hides the rail and brand label by default', () => {
    expect(APP_CSS).toMatch(/\.rail,\s*\.rail-brand\s*\{\s*display:\s*none/);
  });
});

describe('component scoped styles do not re-declare shell layout', () => {
  it('SidebarNav.svelte styles visuals only', () => {
    // A `width` or `position` inside the component's scoped <style> silently
    // outranks app.css (Svelte adds a specificity-boosting class), which is how
    // the mobile drawer was once stuck at 240px instead of its real width.
    const src = readFileSync(join(ROOT, 'src/lib/docs/SidebarNav.svelte'), 'utf8');
    const style = src.slice(src.indexOf('<style>'), src.lastIndexOf('</style>'));
    const sidenavRule = rule(style, '.sidenav');
    expect(sidenavRule, '.sidenav rule missing').not.toBe('');
    expect(sidenavRule).not.toMatch(/(^|\s)width:/);
    expect(sidenavRule).not.toMatch(/(^|\s)position:/);
    expect(sidenavRule).not.toMatch(/(^|\s)height:/);
  });
});
