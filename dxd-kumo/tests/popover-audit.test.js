import { describe, it, expect, afterEach } from 'vitest';
import { cleanup, render, fireEvent } from '@testing-library/svelte';
import { readFileSync } from 'node:fs';
import { join } from 'node:path';

/**
 * Popover audit.
 *
 * Reference: original/.../pages/components/popover.mdx
 *            original/.../components/popover/popover.tsx
 *
 * Three real bugs, all found in a browser.
 *
 * 1. The "Virtual Anchor" demo never opened its popover. `registerRow` was
 *    written as a Svelte action that only populated the row map inside
 *    `update()`, and an action's `update` does not run on first render — only
 *    when its parameter changes. `handleEdit` therefore found no row, never set
 *    `anchorRect`, and the popover stayed shut. Clicking "Actions for
 *    api-gateway" produced zero popups.
 *
 * 2. `Popover.Positioner` passed its `anchor` prop straight through to bits-ui,
 *    which calls that prop `customAnchor`. The object went into `...rest`,
 *    became the literal DOM attribute `anchor="[object Object]"`, and the
 *    floating layer stayed anchored to the trigger. Once bug 1 was fixed the
 *    popover did open, but at y = -8933, thousands of pixels off screen. Mapping
 *    `anchor` → `customAnchor` puts it next to the selected row.
 *
 * 3. Portaled floating layers mount on `<body>` with `position: absolute` and
 *    `z-index: auto`, while the docs chrome (topbar, sidenav) uses z-index 85-90.
 *    A popover that overlaps the sidebar painted underneath it and could not be
 *    clicked: `elementFromPoint` on the popover's own Close button returned the
 *    nav's collapse button. Fixed in the docs shell (`app.css`) by lifting the
 *    portal wrapper to z-index 95. `!important` is required because bits-ui
 *    writes `z-index: auto` into the same inline style attribute.
 *
 * Also constrained the demo popup to `w-72`. With a full-width table as the
 * anchor, `side="left"` on an unconstrained popup ran past the left edge of the
 * viewport; the live demo and its snippet both carry the class so the two still
 * match.
 *
 * Verified working and left alone: 10 ComponentExamples, hero popover with
 * arrow/title/description, Escape and outside click both close, the scrollable
 * demo keeps its heading fixed while the inner list scrolls (160px max-height,
 * 322px of content), Close button closes, `openOnHover` + `openDelay` opens on
 * hover after the delay, CSS variables are published on the popup.
 */
afterEach(cleanup);

const ROOT = process.cwd();
const DOC = readFileSync(join(ROOT, 'src/lib/docs/PopoverDoc.svelte'), 'utf8');
const MARKUP = DOC.slice(DOC.lastIndexOf('</script>') + '</script>'.length);
const VIRTUAL_ANCHOR = readFileSync(join(ROOT, 'src/lib/docs/demos/popover/VirtualAnchor.svelte'), 'utf8');
const POSITIONER = readFileSync(join(ROOT, 'src/lib/custom/PopoverPositioner.svelte'), 'utf8');
const APP_CSS = readFileSync(join(ROOT, 'src/app.css'), 'utf8');

describe('Popover — page structure matches the reference', () => {
  it('keeps the reference heading sequence', () => {
    const expected = [
      'Installation', 'Barrel', 'Granular', 'Usage', 'Popover vs Tooltip',
      'Examples', 'Basic Popover', 'Deprecated Content compatibility', 'Scrollable content',
      'CSS variables', 'With Close Button', 'Positioning', 'Custom Content',
      'Open on Hover', 'Virtual Anchor', 'API Reference', 'Popover.Root',
      'Popover.Trigger', 'Popover.Portal', 'Popover.Backdrop',
      'Popover.Positioner', 'Popover.Popup', 'Popover.Arrow', 'Popover.Viewport',
      'Popover.Content', 'Popover.Title', 'Popover.Description', 'Popover.Close',
    ];
    const actual = [...MARKUP.matchAll(/<h([234])[^>]*>([\s\S]*?)<\/h\1>/g)].map((m) =>
      m[2].replace(/<[^>]+>/g, '').replace(/\s+/g, ' ').trim()
    );
    expect(actual).toEqual(expected);
  });

  it('has 10 ComponentExamples', () => {
    expect((MARKUP.match(/<ComponentExample/g) ?? []).length).toBe(10);
  });

  it('every PropsTable target exists in the registry', async () => {
    const { getComponentData } = await import('../src/lib/docs/component-registry.js');
    const keys = [...MARKUP.matchAll(/<PropsTable component="([^"]+)"/g)].map((m) => m[1]);
    expect(keys.length).toBeGreaterThan(0);
    for (const key of keys) {
      expect(getComponentData(key), `${key} missing from the registry`).not.toBeNull();
    }
  });
});

describe('Popover — virtual anchor works', () => {
  it('registerRow fills the map on first render, not only in update()', () => {
    // A Svelte action's `update` does not run on mount, so registering only
    // there left the map empty and the popover never opened.
    const fn = VIRTUAL_ANCHOR.match(/function registerRow\([^)]*\)\s*\{[\s\S]*?\n  \}/);
    expect(fn, 'registerRow not found').toBeTruthy();
    const body = fn[0];
    const beforeUpdate = body.split('return {')[0];
    expect(beforeUpdate, 'no registration outside update()').toMatch(/rowRefs\.set\(/);
  });

  it('Positioner maps the upstream `anchor` name onto bits-ui customAnchor', () => {
    expect(POSITIONER, 'anchor not mapped').toMatch(/customAnchor=\{resolvedAnchor\}/);
    // Passing `anchor` straight through put "[object Object]" on the DOM.
    expect(POSITIONER, 'anchor still leaked to the DOM').not.toMatch(/^\s*\{anchor\}\s*$/m);
    expect(POSITIONER).toContain('customAnchor ?? anchor');
  });

  it('the demo popup is width-constrained so it stays on screen', () => {
    // Full-width table + side="left" pushed an unconstrained popup past the edge.
    expect(VIRTUAL_ANCHOR).toContain('<Popover.Popup class="w-72">');
  });
});

describe('Popover — portaled layers stay above the docs chrome', () => {
  it('the portal wrapper is lifted above the topbar and sidenav', () => {
    // Chrome uses z-index 85-90; the wrapper defaults to auto and lost.
    const rule = APP_CSS.match(
      /body > div\[style\*='--bits-floating-transform-origin'\]\s*\{[^}]*\}/
    );
    expect(rule, 'no z-index rule for the portal wrapper').toBeTruthy();
    expect(rule[0], 'needs !important to beat the inline z-index').toContain('!important');
    const z = Number(rule[0].match(/z-index:\s*(\d+)/)[1]);
    expect(z).toBeGreaterThan(90);
  });
});

describe('Popover — behaviour', () => {
  const settle = () => new Promise((r) => setTimeout(r, 150));

  async function mount() {
    const { default: Host } = await import('./fixtures/PopoverHost.svelte');
    return render(Host);
  }

  it('opens on trigger click and advertises the popup', async () => {
    const { container } = await mount();
    const trigger = container.querySelector('[data-kumo-part="trigger"]');
    expect(trigger.getAttribute('aria-expanded')).toBe('false');
    await fireEvent.click(trigger);
    await settle();
    expect(document.querySelector('[data-kumo-part="popup"]'), 'popup did not open').toBeTruthy();
    expect(trigger.getAttribute('aria-expanded')).toBe('true');
  });

  it('renders title, description and arrow', async () => {
    const { container } = await mount();
    await fireEvent.click(container.querySelector('[data-kumo-part="trigger"]'));
    await settle();
    expect(document.querySelector('[data-kumo-part="title"]').textContent.trim()).toBeTruthy();
    expect(document.querySelector('[data-kumo-part="description"]')).toBeTruthy();
    expect(document.querySelector('[data-kumo-part="arrow"]')).toBeTruthy();
  });

  it('Escape closes it', async () => {
    const { container } = await mount();
    await fireEvent.click(container.querySelector('[data-kumo-part="trigger"]'));
    await settle();
    await fireEvent.keyDown(document.body, { key: 'Escape' });
    await new Promise((r) => setTimeout(r, 300));
    expect(document.querySelector('[data-kumo-part="popup"]')).toBeFalsy();
  });

  it('Close closes it', async () => {
    const { container } = await mount();
    await fireEvent.click(container.querySelector('[data-kumo-part="trigger"]'));
    await settle();
    const close = document.querySelector('[data-kumo-part="close"]');
    expect(close, 'no close part').toBeTruthy();
    await fireEvent.click(close);
    await new Promise((r) => setTimeout(r, 300));
    expect(document.querySelector('[data-kumo-part="popup"]')).toBeFalsy();
  });
});

describe('Popover — snippets are runnable', () => {
  it('every snippet imports what it renders', async () => {
    const { default: Doc } = await import('../src/lib/docs/PopoverDoc.svelte');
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

  it('no snippet uses a default import or React syntax', async () => {
    const { default: Doc } = await import('../src/lib/docs/PopoverDoc.svelte');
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
