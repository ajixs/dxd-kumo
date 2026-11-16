import { describe, it, expect } from 'vitest';
import { readFileSync } from 'node:fs';
import { join } from 'node:path';

/**
 * The docs shell's desktop navigation must SLIDE, not be squeezed.
 *
 * Upstream (MainLayout.astro + SidebarNav.tsx):
 *   - panel: `fixed inset-y-0 left-12 w-64` + `translate-x-0` / `-translate-x-full`,
 *     `transition-transform duration-300 ease-out`
 *   - content: `transition-[margin] duration-300`, margin-left 304px ↔ 48px
 *
 * The port used to collapse the wrapper's `width` under `overflow: hidden`,
 * which clipped the nav text instead of moving the panel: measured visible width
 * went 203 → 102 → 40 → 18 → 2px across the animation. These tests lock the
 * transform-based slide so that cannot come back.
 *
 * jsdom runs no layout, so this asserts the CSS contract directly. Real-browser
 * verification lives in `npm run test:layout` plus manual measurement.
 */
const ROOT = process.cwd();
const APP_CSS = readFileSync(join(ROOT, 'src/app.css'), 'utf8');

/** Extract one `@media (...) { ... }` block by its condition text. */
function mediaBlock(condition) {
  const start = APP_CSS.indexOf(`@media (${condition})`);
  if (start === -1) return '';
  let depth = 0;
  let i = APP_CSS.indexOf('{', start);
  const from = i;
  for (; i < APP_CSS.length; i += 1) {
    if (APP_CSS[i] === '{') depth += 1;
    else if (APP_CSS[i] === '}') {
      depth -= 1;
      if (depth === 0) return APP_CSS.slice(from, i + 1);
    }
  }
  return '';
}

const DESKTOP = mediaBlock('min-width: 768px');
const MOBILE = mediaBlock('max-width: 767px');

describe('desktop nav slides instead of clipping', () => {
  it('has a desktop media block at all', () => {
    expect(DESKTOP.length).toBeGreaterThan(100);
  });

  it('the wrapper is fixed and NOT clipped by overflow:hidden', () => {
    // `overflow: hidden` on the collapsing wrapper is what produced the squeeze.
    const wrapRule = DESKTOP.match(/\.sidebar-wrap\s*\{([^}]*)\}/)?.[1] ?? '';
    expect(wrapRule).toContain('position: fixed');
    expect(wrapRule).toContain('overflow: visible');
    expect(wrapRule).not.toMatch(/overflow:\s*hidden/);
  });

  it('collapsed state moves the panel with transform, not width', () => {
    const collapsed = DESKTOP.match(/\.sidebar-wrap\.collapsed\s*\{([^}]*)\}/)?.[1] ?? '';
    expect(collapsed).toContain('translateX(-100%)');
    expect(collapsed).not.toMatch(/(^|;)\s*width:\s*0/);
  });

  it('the wrapper animates transform, matching upstream transition-transform', () => {
    const wrapRule = DESKTOP.match(/\.sidebar-wrap\s*\{([^}]*)\}/)?.[1] ?? '';
    expect(wrapRule).toMatch(/transition:\s*transform/);
  });

  it('content is offset with an animated margin, like upstream main-content', () => {
    const contentRule = DESKTOP.match(/\.content\s*\{([^}]*)\}/)?.[1] ?? '';
    expect(contentRule).toContain('margin-left: 240px');
    expect(contentRule).toMatch(/transition:\s*margin/);
    // and it collapses to 0 when the sidebar is collapsed
    expect(DESKTOP).toMatch(/\.shell:has\(\.sidebar-wrap\.collapsed\)\s+\.content\s*\{\s*margin-left:\s*0/);
  });

  it('the panel is not `sticky`, which would fight the transform', () => {
    const panel = DESKTOP.match(/\.sidebar-wrap \.sidenav\s*\{([^}]*)\}/)?.[1] ?? '';
    expect(panel).toContain('position: relative');
    expect(panel).not.toContain('sticky');
  });
});

describe('mobile drawer is unaffected by the desktop rules', () => {
  it('keeps the drawer full width with no content margin', () => {
    expect(MOBILE).toContain('.content { margin-left: 0; transition: none; }');
  });

  it('keeps the 280px off-canvas drawer', () => {
    const navRule = MOBILE.match(/\.sidebar-wrap \.sidenav\s*\{([^}]*)\}/)?.[1] ?? '';
    expect(navRule).toContain('width: 280px');
    expect(navRule).toContain('translateX(-100%)');
  });

  it('neutralises the desktop transform when collapsed', () => {
    expect(MOBILE).toMatch(/\.sidebar-wrap\.collapsed\s*\{[^}]*transform:\s*none/);
  });
});

describe('component scoped styles do not re-declare shell layout', () => {
  it('SidebarNav.svelte styles visuals only', () => {
    // A `width` or `position` inside the component's scoped <style> silently
    // outranks app.css (Svelte adds a specificity-boosting class), which is how
    // the mobile drawer was stuck at 240px instead of 280px.
    const src = readFileSync(join(ROOT, 'src/lib/docs/SidebarNav.svelte'), 'utf8');
    const style = src.slice(src.indexOf('<style>'), src.lastIndexOf('</style>'));
    const sidenavRule = style.match(/\.sidenav\s*\{([^}]*)\}/)?.[1] ?? '';
    expect(sidenavRule, '.sidenav rule missing').not.toBe('');
    expect(sidenavRule).not.toMatch(/(^|\s)width:/);
    expect(sidenavRule).not.toMatch(/(^|\s)position:/);
    expect(sidenavRule).not.toMatch(/(^|\s)height:/);
  });
});
