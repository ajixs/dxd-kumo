import { describe, it, expect, afterEach } from 'vitest';
import { cleanup } from '@testing-library/svelte';
import { readFileSync } from 'node:fs';
import { join } from 'node:path';

/**
 * DropdownMenu audit.
 *
 * Reference: original/.../pages/components/dropdown.mdx
 *            original/.../components/demos/DropdownDemo.tsx
 *
 * One real bug, found by opening the "Long List" demo at a 600px viewport and
 * measuring: `max-height` computed to **none**, so 30 items ran off the bottom of
 * the screen with no way to scroll (`scrollHeight === clientHeight === 1002`,
 * and the menu's bottom edge was outside the viewport).
 *
 * Cause: bits-ui names its CSS variables after the primitive, and the primitives
 * differ. `DropdownMenu.Content` publishes
 * `--bits-dropdown-menu-content-available-height`, while `Menu.SubContent`
 * publishes `--bits-menu-content-available-height`. The class referenced only the
 * short name, which does not exist on the root menu, so `max-h-[var(...)]`
 * resolved to nothing.
 *
 * Fixed with a fallback chain that covers every variant and ends at
 * `--bits-floating-available-height`, which the floating wrapper always sets and
 * the menu inherits:
 *
 *   var(--bits-dropdown-menu-content-available-height,
 *       var(--bits-menu-content-available-height,
 *           var(--bits-floating-available-height)))
 *
 * Measured after the fix at the same viewport: max-height 414.97px,
 * scrollHeight 1002, clientHeight 415, scrollable, fully inside the viewport.
 * jsdom cannot verify any of that, so the assertion below guards the class string
 * and the browser measurement is recorded in the commit message.
 *
 * Verified working and left alone: heading parity, 9 ComponentExamples, trigger
 * `aria-haspopup="menu"`, ArrowDown highlight, Enter and click both select and
 * close, CheckboxItem toggling `aria-checked`, RadioItem submenu (8 languages,
 * hover and ArrowRight both open it), LinkItem rendering a real `<a href>`,
 * custom avatar trigger, and `render(props)` snippets.
 */
afterEach(cleanup);

const ROOT = process.cwd();
const DOC = readFileSync(join(ROOT, 'src/lib/docs/DropdownDoc.svelte'), 'utf8');
const MARKUP = DOC.slice(DOC.lastIndexOf('</script>') + '</script>'.length);

describe('DropdownMenu — page structure matches the reference', () => {
  it('keeps the reference heading sequence', () => {
    const expected = [
      'Installation', 'Barrel', 'Granular', 'Usage', 'Examples', 'Basic Dropdown',
      'Inset Items', 'Handling Item Clicks', 'Checkbox Items',
      'Nested Menu with Radio Selection', 'Custom Trigger with Avatar',
      'Navigation Links', 'Long List', 'API Reference', 'DropdownMenu',
      'DropdownMenu.Trigger', 'DropdownMenu.Content',
      'DropdownMenu.Portal, Positioner and Popup', 'DropdownMenu.Item',
      'DropdownMenu.LinkItem', 'DropdownMenu.CheckboxItem', 'DropdownMenu.Sub',
      'DropdownMenu.SubTrigger', 'DropdownMenu.SubContent', 'DropdownMenu.Separator',
      'DropdownMenu.RadioGroup', 'DropdownMenu.RadioItem',
      'DropdownMenu.RadioItemIndicator',
    ];
    const actual = [...MARKUP.matchAll(/<h([234])[^>]*>([\s\S]*?)<\/h\1>/g)].map((m) =>
      m[2].replace(/<[^>]+>/g, '').replace(/\s+/g, ' ').trim()
    );
    expect(actual).toEqual(expected);
  });

  it('has 9 ComponentExamples', () => {
    expect((MARKUP.match(/<ComponentExample/g) ?? []).length).toBe(9);
  });

  it('documents every part in the registry', async () => {
    const { getComponentData } = await import('../src/lib/docs/component-registry.js');
    const parts = [
      'DropdownMenu', 'DropdownMenuTrigger', 'DropdownMenuContent', 'DropdownMenuPopup',
      'DropdownMenuItem', 'DropdownMenuLinkItem', 'DropdownMenuCheckboxItem',
      'DropdownMenuSub', 'DropdownMenuSubTrigger', 'DropdownMenuSubContent',
      'DropdownMenuSeparator', 'DropdownMenuRadioGroup', 'DropdownMenuRadioItem',
      'DropdownMenuRadioItemIndicator',
    ];
    for (const part of parts) {
      expect(getComponentData(part), `${part} missing from the registry`).not.toBeNull();
    }
  });
});

describe('DropdownMenu — the menu can scroll instead of running off screen', () => {
  it('every content surface can resolve an available height', () => {
    // The bug: only the short `menu` prefix was referenced, which the root menu
    // does not publish. Each surface must be able to fall back.
    for (const file of [
      'DropdownMenuContent.svelte',
      'DropdownMenuPopup.svelte',
      'DropdownMenuSubContent.svelte',
    ]) {
      const src = readFileSync(join(ROOT, 'src/lib/custom', file), 'utf8');
      expect(src, `${file}: no max-height utility`).toContain('max-h-[');
      expect(src, `${file}: missing long prefix`).toContain(
        '--bits-dropdown-menu-content-available-height'
      );
      expect(src, `${file}: missing short prefix`).toContain(
        '--bits-menu-content-available-height'
      );
      expect(src, `${file}: missing floating fallback`).toContain(
        '--bits-floating-available-height'
      );
      expect(src, `${file}: not scrollable`).toContain('overflow-y-auto');
    }
  });
});

describe('DropdownMenu — nested radio mobile', () => {
  it('clamps submenus inside the viewport and closes on radio select like upstream', () => {
    const sub = readFileSync(join(ROOT, 'src/lib/custom/DropdownMenuSubContent.svelte'), 'utf8');
    const demo = readFileSync(join(ROOT, 'src/lib/docs/demos/dropdown/NestedRadio.svelte'), 'utf8');
    expect(sub).toContain('clampToViewport');
    expect(demo).not.toContain('closeOnSelect={false}');
  });
});

describe('DropdownMenu — behaviour', () => {
  async function mount() {
    const { render } = await import('@testing-library/svelte');
    const { default: Host } = await import('./fixtures/DropdownHost.svelte');
    const clicks = [];
    const checks = [];
    const radios = [];
    const utils = render(Host, {
      props: {
        onItemClick: (t) => clicks.push(t),
        onCheckedChange: (v) => checks.push(v),
        onRadioChange: (v) => radios.push(v),
      },
    });
    const { fireEvent } = await import('@testing-library/svelte');
    await fireEvent.click(utils.container.querySelector('button'));
    await new Promise((r) => setTimeout(r, 200));
    return { ...utils, clicks, checks, radios, fireEvent };
  }

  it('opens a menu with role="menu" and menuitems', async () => {
    await mount();
    const menu = document.querySelector('[role="menu"]');
    expect(menu, 'menu did not open').toBeTruthy();
    expect(menu.querySelectorAll('[role="menuitem"]').length).toBeGreaterThan(0);
  });

  it('the trigger advertises the popup', async () => {
    const { container } = await mount();
    const trigger = container.querySelector('button');
    expect(trigger.getAttribute('aria-haspopup')).toBe('menu');
    expect(trigger.getAttribute('aria-expanded')).toBe('true');
  });

  it('a menuitem click calls its handler and closes the menu', async () => {
    const { clicks, fireEvent } = await mount();
    const item = [...document.querySelectorAll('[role="menuitem"]')].find(
      (b) => b.textContent.trim() === 'Edit'
    );
    expect(item, 'no Edit item').toBeTruthy();
    await fireEvent.click(item);
    await new Promise((r) => setTimeout(r, 200));
    expect(clicks).toContain('Edit');
    expect(document.querySelector('[role="menu"]')).toBeFalsy();
  });

  it('CheckboxItem reports its new state and flips aria-checked', async () => {
    const { checks, fireEvent } = await mount();
    const box = document.querySelector('[role="menuitemcheckbox"]');
    expect(box, 'no checkbox item').toBeTruthy();
    expect(box.getAttribute('aria-checked')).toBe('true');

    await fireEvent.click(box);
    await new Promise((r) => setTimeout(r, 200));

    // The menu may close on select (bits-ui default), so assert the reported
    // value rather than the DOM node, then reopen and check the rendered state.
    expect(checks, 'onCheckedChange not called').toEqual([false]);

    const trigger = document.querySelector('button');
    await fireEvent.click(trigger);
    await new Promise((r) => setTimeout(r, 200));
    const reopened = document.querySelector('[role="menuitemcheckbox"]');
    expect(reopened, 'menu did not reopen').toBeTruthy();
    expect(reopened.getAttribute('aria-checked')).toBe('false');
  });

  it('LinkItem renders a real anchor with href', async () => {
    await mount();
    const link = document.querySelector('[role="menu"] a');
    expect(link, 'LinkItem did not render an <a>').toBeTruthy();
    expect(link.getAttribute('href')).toBe('/settings');
  });

  it('Escape closes the menu', async () => {
    const { fireEvent } = await mount();
    expect(document.querySelector('[role="menu"]')).toBeTruthy();
    await fireEvent.keyDown(document.body, { key: 'Escape' });
    await new Promise((r) => setTimeout(r, 250));
    expect(document.querySelector('[role="menu"]')).toBeFalsy();
  });
});

describe('DropdownMenu — snippets are runnable', () => {
  it('every snippet has a script block and imports what it uses', async () => {
    const { render } = await import('@testing-library/svelte');
    const { default: Doc } = await import('../src/lib/docs/DropdownDoc.svelte');
    const { container } = render(Doc);
    const blocks = [
      ...[...container.querySelectorAll('.component-example-code pre')].map((p) => p.textContent ?? ''),
      ...[...container.querySelectorAll('.snippet-block')].map((n) => n.textContent ?? ''),
    ];
    const problems = [];
    for (const [i, text] of blocks.entries()) {
      const code = text.trim();
      if (!code) continue;
      if (!/<script>/.test(code)) {
        if (!/^import \{/.test(code)) problems.push(`#${i}: no <script> block`);
        continue;
      }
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
    const { render } = await import('@testing-library/svelte');
    const { default: Doc } = await import('../src/lib/docs/DropdownDoc.svelte');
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
