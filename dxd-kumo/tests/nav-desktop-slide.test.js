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
    // The shell must not switch at 768px. (A 768-1023px block may exist for
    // header padding only — that is not a shell switch.)
    expect(APP_CSS).not.toContain('@media (min-width: 768px) {');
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

describe('shell markup classes are all actually styled', () => {
  /**
   * Regression guard for a real incident: rewriting the shell CSS block silently
   * deleted `.topbar`, `.app-icon`, `.app-mark`, `.topbar-right`, `.build-badge`
   * and `.drawer-btn-inline`. Nothing failed, because a class with no rule still
   * "renders" — the header just computed to `display: block` / `position: static`
   * and the whole top nav looked like it had vanished.
   *
   * So: every static class used by App.svelte must have a rule somewhere in
   * app.css (or be a Tailwind utility / a component's own scoped class).
   */
  const APP = readFileSync(join(ROOT, 'src/App.svelte'), 'utf8');

  /** Static class tokens from `class="..."` attributes. */
  const used = (() => {
    const out = new Set();
    for (const m of APP.matchAll(/\bclass="([^"]*)"/g)) {
      for (const token of m[1].split(/\s+/)) {
        if (!token || token.includes('{')) continue;
        out.add(token);
      }
    }
    return [...out].sort();
  })();

  it('finds the shell classes (guards against a vacuous pass)', () => {
    expect(used.length).toBeGreaterThan(10);
    // `.sidenav` lives in SidebarNav.svelte, not here.
    for (const expected of ['shell', 'topbar', 'content', 'sidebar-wrap', 'rail', 'topbar-actions']) {
      expect(used, `App.svelte no longer uses .${expected}`).toContain(expected);
    }
  });

  it('every class used in App.svelte has a rule in app.css', () => {
    // Tailwind utilities are generated, not hand-written. Require the hyphen so
    // `topbar` is not mistaken for the `top-*` utility family — that exact
    // mistake made this guard miss a deleted `.topbar` rule.
    const TAILWIND =
      /^(?:(?:bg|text|ring|border|flex|grid|p|px|py|pt|pb|pl|pr|m|mx|my|mt|mb|ml|mr|w|h|min|max|gap|items|justify|self|place|order|col|row|space|divide|rounded|shadow|font|leading|tracking|overflow|absolute|relative|fixed|sticky|inset|top|left|right|bottom|z|opacity|transition|duration|ease|will|select|pointer|sr|not)-|prose$|flex$|grid$|hidden$|block$|inline$|isolate$|truncate$|uppercase$|relative$|absolute$|sticky$|fixed$)/;

    const missing = used.filter((cls) => {
      if (TAILWIND.test(cls)) return false;
      const escaped = cls.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
      return !new RegExp(`\\.${escaped}(?![\\w-])`).test(APP_CSS);
    });
    expect(missing, `styled nowhere in app.css: ${missing.join(', ')}`).toEqual([]);
  });

  it('the top nav keeps its upstream shape', () => {
    const topbar = rule(APP_CSS, '.topbar');
    expect(topbar).toContain('position: sticky');
    expect(topbar).toContain('display: flex');
    expect(topbar).toContain('height: 48px');
    expect(topbar).toContain('z-index: 10');
    expect(topbar).toContain('border-bottom: 1px solid var(--color-kumo-hairline)');
    expect(topbar).toContain('background: var(--color-kumo-canvas)');
  });

  it('the theme toggle is part of one continuous bar at lg', () => {
    // Was a fixed 48px column, then a padded column with a vertical divider.
    // The divider made the toggle read as a separate panel bolted on, so it is
    // gone: the header is one bar at every width.
    expect(rule(DESKTOP, '.topbar-actions')).toContain('padding: 0 16px 0 0');
    expect(rule(DESKTOP, '.topbar-main')).not.toContain('border-right');
  });

  it('the theme toggle is still reachable below lg', () => {
    const base = APP_CSS.slice(0, APP_CSS.indexOf('@media (min-width: 1024px)'));
    expect(rule(base, '.topbar-actions')).toContain('display: flex');
  });
});

describe('nav header composition matches upstream', () => {
  const SIDEBAR = readFileSync(join(ROOT, 'src/lib/docs/SidebarNav.svelte'), 'utf8');

  it('the desktop panel opens with a 48px header rule, like upstream', () => {
    // Upstream panel: <div className="h-12 flex-none border-b border-kumo-hairline" />
    expect(SIDEBAR).toContain('class="nav-spacer"');
    expect(SIDEBAR).toMatch(/@media \(min-width: 1024px\)[\s\S]*\.nav-spacer\s*\{[^}]*height:\s*48px/);
    expect(SIDEBAR).toMatch(/\.nav-spacer\s*\{[^}]*border-bottom:\s*1px solid var\(--color-kumo-hairline\)/);
  });

  it('the in-panel brand is hidden on desktop (it duplicates the fixed label)', () => {
    // Both used to render: .rail-brand "Kumo" at (48,0,69x48) and
    // .sidenav .brand "Kumo Svelte" at (60,16,231x50) — overlapping at the same
    // corner. Upstream shows the brand once, as a fixed label above the panel.
    expect(SIDEBAR).toMatch(/@media \(min-width: 1024px\)[\s\S]*\.brand\s*\{\s*display:\s*none/);
  });

  it('the drawer has an explicit close button, like upstream', () => {
    // Upstream mobile drawer header: <Button aria-label="Close menu"><XIcon /></Button>
    expect(SIDEBAR).toContain('class="brand-close"');
    expect(SIDEBAR).toContain('aria-label="Close menu"');
  });

  it('the close button is wired to the shell', () => {
    const APP = readFileSync(join(ROOT, 'src/App.svelte'), 'utf8');
    expect(APP).toContain('onClose={() => (drawerOpen = false)}');
  });
});

describe('native UI follows the app theme, not the OS', () => {
  const TOKENS = readFileSync(join(ROOT, 'src/tokens.css'), 'utf8');

  it(':root declares color-scheme: light, not "light dark"', () => {
    // Upstream kumo-binding.css:41-47. With `light dark` the browser defers to
    // prefers-color-scheme, so on a dark-OS machine the native scrollbars stayed
    // dark in light mode — near-black on a near-white canvas.
    expect(APP_CSS).toContain(':root { color-scheme: light; }');
    expect(APP_CSS).not.toContain('color-scheme: light dark');
    expect(TOKENS).not.toContain('color-scheme: light dark');
  });

  it('dark mode switches color-scheme via data-mode', () => {
    expect(APP_CSS).toMatch(/\[data-mode='dark'\]\s*\{\s*color-scheme:\s*dark/);
    // and the token file does the same for consumers
    expect(TOKENS).toMatch(/\[data-theme='kumo'\] \[data-mode='dark'\][\s\S]{0,200}color-scheme:\s*dark/);
  });
});

describe('no duplicate logo/brand at desktop', () => {
  it('the topbar logo is hidden at desktop', () => {
    // With the sidebar COLLAPSED the content moves to margin-left:48px, which put
    // the ⬢ app-icon at x=64 directly on top of the fixed "Kumo" label
    // (label 48..117, icon 64..91, both y 0..48). Measured overlap: true.
    // Upstream's desktop doc header has no logo — the brand label is the only
    // mark — so hiding it here is parity, not a workaround.
    expect(rule(DESKTOP, '.app-icon')).toContain('display: none');
  });

  it('the brand label and the panel never both show a brand', () => {
    // .rail-brand (fixed label) is shown at >=1024; .sidenav .brand is hidden
    // there. Below 1024 it is the reverse.
    const SIDEBAR = readFileSync(join(ROOT, 'src/lib/docs/SidebarNav.svelte'), 'utf8');
    expect(rule(DESKTOP, '.rail-brand')).toContain('z-index: 50');
    expect(SIDEBAR).toMatch(/@media \(min-width: 1024px\)[\s\S]*\.brand\s*\{\s*display:\s*none/);
  });
});

describe('header padding is symmetric at every breakpoint', () => {
  /**
   * The theme toggle looked "cut off" on tablet and PC because the right side was
   * always tighter than the left:
   *   mobile   left 12 / right 12  (fine)
   *   tablet   left 24 / right 12  <- cramped
   *   desktop  left 16 / right  8  <- cramped
   * The fix makes the actions area carry the same padding as the main area.
   */
  const TABLET = mediaBlock('min-width: 768px) and (max-width: 1023px');

  it('mobile keeps 12px on both sides', () => {
    const base = APP_CSS.slice(0, APP_CSS.indexOf('@media (min-width: 1024px)'));
    expect(rule(base, '.topbar-main')).toContain('padding: 0 12px');
    expect(rule(base, '.topbar-actions')).toContain('padding-right: 12px');
  });

  it('tablet uses 24px on both sides', () => {
    expect(TABLET.length).toBeGreaterThan(20);
    expect(rule(TABLET, '.topbar-main')).toContain('padding: 0 24px');
    expect(rule(TABLET, '.topbar-actions')).toContain('padding-right: 24px');
  });

  it('desktop uses 16px on both sides, not a fixed 48px column', () => {
    const actions = rule(DESKTOP, '.topbar-actions');
    expect(actions).toContain('padding: 0 16px');
    // the old rule pinned width/flex-basis to 48px and centred the 32px toggle,
    // leaving only 8px on the right
    expect(actions).not.toContain('width: 48px');
    expect(rule(DESKTOP, '.topbar-main')).toContain('padding: 0 16px');
  });
});

describe('the logo stays visible at every width', () => {
  const APP = readFileSync(join(ROOT, 'src/App.svelte'), 'utf8');

  it('below lg the topbar app-icon carries the mark', () => {
    expect(APP).toContain('class="app-icon"');
    expect(APP).toContain('class="app-mark"');
  });

  it('at lg the brand label carries the mark instead', () => {
    // The topbar logo is hidden at >=1024px so it cannot collide with the fixed
    // "Kumo" label (it used to overlap when the sidebar collapsed). Hiding it
    // without a replacement left tablet-landscape/desktop with no logo at all,
    // which is what "logonya hilang" was.
    expect(APP).toContain('class="rail-mark"');
    const brand = APP.slice(APP.indexOf('class="rail-brand"'), APP.indexOf('class="content"'));
    expect(brand).toContain('⬢');
    expect(brand).toContain('rail-title');
  });

  it('the rail mark is styled with the brand colour', () => {
    expect(APP_CSS).toMatch(/\.rail-brand \.rail-mark\s*\{[^}]*color:\s*var\(--text-color-kumo-brand\)/);
  });
});
