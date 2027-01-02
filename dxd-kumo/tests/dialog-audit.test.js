import { describe, it, expect, afterEach } from 'vitest';
import { cleanup } from '@testing-library/svelte';
import { readFileSync } from 'node:fs';
import { join } from 'node:path';

/**
 * Dialog audit.
 *
 * Reference: original/.../pages/components/dialog.mdx
 *            original/.../components/demos/DialogDemo.tsx
 *
 * The one real bug: **a DropdownMenu inside a Dialog never opened.** The docs
 * wrote `{#snippet render({ props })}` on `DropdownMenu.Trigger`, but that
 * component passed the props flat, so `props` destructured to `undefined` and
 * nothing was spread onto the button — no `aria-haspopup`, no click handler.
 * Measured in the browser: the "Actions" button had `aria-haspopup: null` and
 * clicking it produced 0 menu items.
 *
 * Root cause is two conflicting `render` conventions in the port: bits-ui's
 * native `child` snippets hand over `{ props }` (wrapped), which Popover and
 * Dialog follow, while DropdownMenu.Trigger and Collapsible.Trigger passed props
 * flat. Rather than rewrite ~30 snippets that use the flat form, both components
 * now hand over an object that satisfies both: the props, plus a non-enumerable
 * `props` self-reference. Spreading copies only enumerable keys, so it never
 * leaks onto the DOM. Both forms are tested below.
 *
 * Verified working and left alone: 10 ComponentExamples, 6 PropsTables, heading
 * parity, `role="alertdialog"`, `disablePointerDismissal` (clicking the backdrop
 * does not close), sizes (288/384/512px measured), `max-w-lg` capping at 512px,
 * focus trap (8 Tab presses stay inside), Escape closes, aria-labelledby →
 * `role="heading"` title, aria-describedby, and nested Select / Combobox /
 * Dropdown all functioning inside the dialog.
 *
 * Note for anyone testing this page: `Dialog.Title` renders a `<div
 * role="heading" aria-level="2">`, not an `<h2>`. Querying `h2` finds nothing.
 */
afterEach(cleanup);

const DOC = readFileSync(join(process.cwd(), 'src/lib/docs/DialogDoc.svelte'), 'utf8');
const MARKUP = DOC.slice(DOC.lastIndexOf('</script>') + '</script>'.length);

describe('Dialog — page structure matches the reference', () => {
  it('keeps the reference heading sequence', () => {
    const expected = [
      'Installation', 'Barrel', 'Granular', 'Usage', 'Dialog vs Alert Dialog',
      'Examples', 'Basic Dialog', 'Sizes', 'Alert Dialog (role="alertdialog")',
      'Confirmation Dialog (with disablePointerDismissal)', 'With Actions',
      'Custom Max Width', 'With Select', 'With Combobox', 'With Dropdown',
      'API Reference', 'Dialog', 'Dialog.Root', 'Dialog.Trigger', 'Dialog.Title',
      'Dialog.Description', 'Dialog.Close',
    ];
    const actual = [...MARKUP.matchAll(/<h([234])[^>]*>([\s\S]*?)<\/h\1>/g)].map((m) =>
      m[2].replace(/<[^>]+>/g, '').replace(/\s+/g, ' ').trim()
    );
    expect(actual).toEqual(expected);
  });

  it('has 10 ComponentExamples and 6 PropsTables', () => {
    expect((MARKUP.match(/<ComponentExample/g) ?? []).length).toBe(10);
    expect((MARKUP.match(/<PropsTable/g) ?? []).length).toBe(6);
  });

  it('documents every part in the registry', async () => {
    const { getComponentData } = await import('../src/lib/docs/component-registry.js');
    for (const part of [
      'Dialog', 'Dialog.Root', 'Dialog.Trigger', 'Dialog.Title',
      'Dialog.Description', 'Dialog.Close',
    ]) {
      expect(getComponentData(part), `${part} missing from the registry`).not.toBeNull();
    }
  });

  it('Root documents role and disablePointerDismissal', async () => {
    const { getComponentData } = await import('../src/lib/docs/component-registry.js');
    const names = getComponentData('Dialog.Root').props.map((p) => p.name);
    expect(names).toContain('role');
    expect(names).toContain('disablePointerDismissal');
  });
});

describe('Dialog — the render snippet accepts both signatures', () => {
  it('flat and wrapped both produce a working trigger, without leaking `props`', async () => {
    const { render, fireEvent } = await import('@testing-library/svelte');
    const { default: Host } = await import('./fixtures/TriggerRenderBothWays.svelte');
    const { container } = render(Host);

    for (const id of ['flat', 'wrapped']) {
      const box = container.querySelector(`[data-testid="${id}"]`);
      const btn = box.querySelector('button');
      expect(btn, `${id}: no trigger`).toBeTruthy();
      // The bug: props never reached the button, so it had no aria-haspopup.
      expect(btn.getAttribute('aria-haspopup'), `${id}: props not applied`).toBe('menu');
      // The shim must not turn into a DOM attribute.
      expect(btn.hasAttribute('props'), `${id}: leaked props attribute`).toBe(false);

      await fireEvent.click(btn);
      await new Promise((r) => setTimeout(r, 150));
      expect(
        document.querySelectorAll('[role="menuitem"]').length,
        `${id}: menu did not open`
      ).toBeGreaterThan(0);
      await fireEvent.keyDown(document.body, { key: 'Escape' });
      await new Promise((r) => setTimeout(r, 100));
    }
  });
});

describe('Dialog — demos match the upstream examples', () => {
  it('With Actions is the save flow, not a delete flow', async () => {
    const { render, fireEvent } = await import('@testing-library/svelte');
    const { default: Demo } = await import('../src/lib/docs/demos/dialog/WithActions.svelte');
    const { container } = render(Demo);
    expect(container.textContent).toContain('Save changes');
    await fireEvent.click(container.querySelector('button'));
    await new Promise((r) => setTimeout(r, 150));
    const dialog = document.querySelector('[role="dialog"]');
    expect(dialog, 'dialog did not open').toBeTruthy();
    expect(dialog.textContent).toContain('Save changes');
    expect(dialog.textContent).not.toContain('Delete');
  });

  it('the header close button renders an icon, not the literal text x', async () => {
    const { render, fireEvent } = await import('@testing-library/svelte');
    const { default: Demo } = await import('../src/lib/docs/demos/dialog/Basic.svelte');
    const { container } = render(Demo);
    await fireEvent.click(container.querySelector('button'));
    await new Promise((r) => setTimeout(r, 150));
    const close = document.querySelector('[role="dialog"] [data-kumo-part="close"]');
    expect(close, 'no close button').toBeTruthy();
    expect(close.querySelector('svg'), 'close button has no icon').toBeTruthy();
    expect(close.textContent.trim(), 'close button renders raw text').toBe('');
  });

  it.each(['WithSelect', 'WithCombobox'])('%s: Create closes the dialog', async (name) => {
    const { render, fireEvent } = await import('@testing-library/svelte');
    const { default: Demo } = await import(`../src/lib/docs/demos/dialog/${name}.svelte`);
    const { container } = render(Demo);
    await fireEvent.click(container.querySelector('button'));
    await new Promise((r) => setTimeout(r, 150));
    const dialog = document.querySelector('[role="dialog"]');
    expect(dialog, 'dialog did not open').toBeTruthy();
    const create = [...dialog.querySelectorAll('button')].find(
      (b) => b.textContent.trim() === 'Create'
    );
    expect(create, 'no Create action').toBeTruthy();
    await fireEvent.click(create);
    await new Promise((r) => setTimeout(r, 200));
    expect(document.querySelector('[role="dialog"]'), 'Create left the dialog open').toBeFalsy();
  });
});

describe('Dialog — behaviour', () => {
  async function mountHost() {
    const { render } = await import('@testing-library/svelte');
    const { default: Host } = await import('./fixtures/DialogHost.svelte');
    return render(Host, { props: {} });
  }

  it('renders role="dialog" with aria-modal and a labelled title', async () => {
    const { container, fireEvent } = await import('@testing-library/svelte');
    const { container: c } = await mountHost();
    await fireEvent.click(c.querySelector('button'));
    await new Promise((r) => setTimeout(r, 150));

    const dialog = document.querySelector('[role="dialog"]');
    expect(dialog, 'dialog did not open').toBeTruthy();
    expect(dialog.getAttribute('aria-modal')).toBe('true');

    const labelledBy = dialog.getAttribute('aria-labelledby');
    expect(labelledBy, 'no aria-labelledby').toBeTruthy();
    const title = document.getElementById(labelledBy);
    expect(title.getAttribute('role')).toBe('heading');
    expect(title.getAttribute('aria-level')).toBe('2');
    expect(title.textContent.trim()).toBe('Confirm Action');
  });

  it('role="alertdialog" is honoured', async () => {
    const { render, fireEvent } = await import('@testing-library/svelte');
    const { default: Host } = await import('./fixtures/DialogHost.svelte');
    const { container } = render(Host, { props: { role: 'alertdialog' } });
    await fireEvent.click(container.querySelector('button'));
    await new Promise((r) => setTimeout(r, 150));
    expect(document.querySelector('[role="alertdialog"]')).toBeTruthy();
  });

  it('Escape closes it', async () => {
    const { fireEvent } = await import('@testing-library/svelte');
    await mountHost();
    const trigger = document.querySelector('button');
    await fireEvent.click(trigger);
    await new Promise((r) => setTimeout(r, 150));
    expect(document.querySelector('[role="dialog"]')).toBeTruthy();
    await fireEvent.keyDown(document.querySelector('[role="dialog"]'), { key: 'Escape' });
    await new Promise((r) => setTimeout(r, 200));
    expect(document.querySelector('[role="dialog"]')).toBeFalsy();
  });

  it('Dialog.Close closes it', async () => {
    const { fireEvent } = await import('@testing-library/svelte');
    await mountHost();
    await fireEvent.click(document.querySelector('button'));
    await new Promise((r) => setTimeout(r, 150));
    const close = [...document.querySelectorAll('[role="dialog"] button')].find(
      (b) => b.textContent.trim() === 'Close'
    );
    expect(close, 'no Close button').toBeTruthy();
    await fireEvent.click(close);
    await new Promise((r) => setTimeout(r, 200));
    expect(document.querySelector('[role="dialog"]')).toBeFalsy();
  });
});

describe('Dialog — snippets are runnable', () => {
  it('every snippet has a script block and imports what it uses', async () => {
    const { render } = await import('@testing-library/svelte');
    const { default: Doc } = await import('../src/lib/docs/DialogDoc.svelte');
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
    const { default: Doc } = await import('../src/lib/docs/DialogDoc.svelte');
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
